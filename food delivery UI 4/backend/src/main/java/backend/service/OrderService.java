package backend.service;

import backend.dto.*;
import backend.entity.*;
import backend.exception.BadRequestException;
import backend.exception.NotFoundException;
import backend.exception.UnauthorizedException;
import backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Year;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepository;
    private final FoodRepository foodRepository;
    private final RestaurantRepository restaurantRepository;
    private final UserService userService;

    @Transactional
    public OrderDTO placeOrder(PlaceOrderRequest request, Long userId) {
        if (request == null) {
            throw new BadRequestException("Order request cannot be null");
        }
        if (request.getRestaurantId() == null) {
            throw new BadRequestException("Restaurant ID is required");
        }
        if (request.getPaymentMethod() == null || request.getPaymentMethod().isBlank()) {
            throw new BadRequestException("Payment method is required");
        }
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new BadRequestException("Order must contain at least one item");
        }
        if (request.getDiscountAmount() != null && request.getDiscountAmount() < 0) {
            throw new BadRequestException("Discount amount cannot be negative");
        }

        User user = userService.getById(userId);
        
        // Validate delivery fields
        if (user.getFullName() == null || ((String) user.getFullName()).isBlank()) {
            throw new BadRequestException("Please set your full name in profile before ordering");
        }
        if (user.getPhoneNumber() == null || ((String) user.getPhoneNumber()).isBlank()) {
            throw new BadRequestException("Please set your phone number in profile before ordering");
        }
        if (user.getHouseNumber() == null || ((String) user.getHouseNumber()).isBlank()) {
            throw new BadRequestException("Please set your house number in profile before ordering");
        }
        if (user.getStreet() == null || ((String) user.getStreet()).isBlank()) {
            throw new BadRequestException("Please set your street in profile before ordering");
        }
        if (user.getCity() == null || ((String) user.getCity()).isBlank()) {
            throw new BadRequestException("Please set your city in profile before ordering");
        }
        if (user.getState() == null || ((String) user.getState()).isBlank()) {
            throw new BadRequestException("Please set your state in profile before ordering");
        }
        if (user.getPincode() == null || ((String) user.getPincode()).isBlank()) {
            throw new BadRequestException("Please set your pincode in profile before ordering");
        }
        
        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() -> new NotFoundException("Restaurant not found"));

        Order order = new Order();
        order.setOrderNumber(generateOrderNumber());
        order.setUser(user);
        order.setRestaurant(restaurant);

        order.setPaymentMethod(request.getPaymentMethod());
        order.setPaymentStatus("PENDING");
        order.setOrderStatus("PENDING");
        order.setDeliveryFee(40.0);
        order.setTaxAmount(20.0);
        order.setDiscountAmount(request.getDiscountAmount() != null ? request.getDiscountAmount() : 0.0);

        List<OrderItem> orderItems = request.getItems().stream()
                .map(itemReq -> {
                    if (itemReq.getFoodItemId() == null) {
                        throw new BadRequestException("Each order item must have a food item ID");
                    }
                    if (itemReq.getQuantity() == null || itemReq.getQuantity() <= 0) {
                        throw new BadRequestException("Each order item must have a quantity greater than zero");
                    }
                    Food food = foodRepository.findById(itemReq.getFoodItemId())
                            .orElseThrow(() -> new NotFoundException("Food not found"));
                    OrderItem orderItem = new OrderItem();
                    orderItem.setOrder(order);
                    orderItem.setFood(food);
                    orderItem.setFoodName(food.getName());
                    orderItem.setQuantity(itemReq.getQuantity());
                    orderItem.setPrice(food.getPrice());
                    orderItem.setTotalPrice(food.getPrice() * itemReq.getQuantity());
                    return orderItem;
                }).collect(Collectors.toList());

        order.setItems(orderItems);

        double subtotal = orderItems.stream()
                .mapToDouble(OrderItem::getTotalPrice)
                .sum();

        order.setSubtotal(subtotal);
        double total = subtotal + order.getDeliveryFee() + order.getTaxAmount() - order.getDiscountAmount();
        order.setTotalAmount(total);

        Order savedOrder = orderRepository.save(order);
        return convertToDTO(savedOrder);
    }

    public List<OrderDTO> getMyOrders(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public OrderDTO getOrderById(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order not found"));

        if (!order.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("Unauthorized");
        }

        return convertToDTO(order);
    }

    public List<OrderDTO> getActiveOrders(Long userId) {
        return orderRepository.findByUserIdAndOrderStatusIn(
                userId,
                List.of("PENDING", "CONFIRMED", "PREPARING", "PACKED", "OUT_FOR_DELIVERY")
        ).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<OrderDTO> getOrderHistory(Long userId) {
        return orderRepository.findByUserIdAndOrderStatusIn(
                userId,
                List.of("DELIVERED", "CANCELLED")
        ).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<OrderDTO> getSellerOrders(Long sellerId) {
        return orderRepository.findByRestaurantSellerId(sellerId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public OrderDTO updateOrderStatus(Long orderId, String status) {
        if (status == null || status.isBlank()) {
            throw new BadRequestException("Status is required");
        }

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order not found"));

        order.setOrderStatus(status.toUpperCase());
        return convertToDTO(orderRepository.save(order));
    }

    @Transactional
    public OrderDTO cancelOrder(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new NotFoundException("Order not found"));

        if (!order.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("Unauthorized");
        }

        if (!List.of("PENDING", "CONFIRMED").contains(order.getOrderStatus())) {
            throw new BadRequestException("Cannot cancel order at this stage");
        }

        order.setOrderStatus("CANCELLED");
        Order saved = orderRepository.save(order);
        return convertToDTO(saved);
    }

    private String generateOrderNumber() {
        Order lastOrder = orderRepository.findFirstByOrderByIdDesc();
        int nextNumber = 1;
        if (lastOrder != null && lastOrder.getOrderNumber() != null) {
            try {
                String[] parts = lastOrder.getOrderNumber().split("(?<=\\D)(?=\\d)|(?<=\\d)(?=\\D)");
                if (parts.length >= 3) {
                    nextNumber = Integer.parseInt(parts[2]) + 1;
                }
            } catch (Exception e) {
                nextNumber = 1;
            }
        }
        return "BB" + Year.now().getValue() + String.format("%04d", nextNumber);
    }

    private OrderDTO convertToDTO(Order order) {
        OrderDTO dto = new OrderDTO();
        dto.setOrderId(order.getId());
        dto.setOrderNumber(order.getOrderNumber());
        dto.setOrderStatus(order.getOrderStatus());
        dto.setTotalAmount(order.getTotalAmount());
        if (order.getRestaurant() != null) {
            dto.setRestaurantName(order.getRestaurant().getName());
        }
        // Set user profile (delivery info)
        if (order.getUser() != null) {
            UserProfileDTO userDTO = new UserProfileDTO();
            userDTO.setId(order.getUser().getId());
            userDTO.setName(order.getUser().getName());
            userDTO.setEmail(order.getUser().getEmail());
            userDTO.setMobile(order.getUser().getMobile());
            userDTO.setRole(order.getUser().getRole());
            userDTO.setFullName(order.getUser().getFullName());
            userDTO.setPhoneNumber(order.getUser().getPhoneNumber());
            userDTO.setHouseNumber(order.getUser().getHouseNumber());
            userDTO.setStreet(order.getUser().getStreet());
            userDTO.setLandmark(order.getUser().getLandmark());
            userDTO.setCity(order.getUser().getCity());
            userDTO.setState(order.getUser().getState());
            userDTO.setCountry(order.getUser().getCountry());
            userDTO.setPincode(order.getUser().getPincode());
            dto.setUser(userDTO);
        }
        
        if (order.getItems() != null) {
            dto.setItems(order.getItems().stream()
                    .map(this::convertOrderItemToDTO)
                    .collect(Collectors.toList()));
        }
        dto.setCreatedAt(order.getCreatedAt());
        dto.setPaymentMethod(order.getPaymentMethod());
        dto.setPaymentStatus(order.getPaymentStatus());
        return dto;
    }

    private OrderItemDTO convertOrderItemToDTO(OrderItem item) {
        OrderItemDTO dto = new OrderItemDTO();
        dto.setId(item.getId());
        if (item.getFood() != null) {
            dto.setFoodItemId(item.getFood().getId());
        }
        dto.setFoodName(item.getFoodName());
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice());
        dto.setTotalPrice(item.getTotalPrice());
        return dto;
    }

    @Transactional
    public void deleteRestaurantOrders(Long restaurantId) {
        List<Order> orders = orderRepository.findByRestaurantId(restaurantId);
        orderRepository.deleteAll(orders);
    }
}
