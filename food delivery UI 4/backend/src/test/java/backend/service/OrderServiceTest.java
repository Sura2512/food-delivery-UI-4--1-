package backend.service;

import backend.dto.PlaceOrderItemRequest;
import backend.dto.PlaceOrderRequest;
import backend.entity.Food;
import backend.entity.Order;
import backend.entity.Restaurant;
import backend.entity.User;
import backend.repository.FoodRepository;
import backend.repository.OrderRepository;
import backend.repository.RestaurantRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private FoodRepository foodRepository;

    @Mock
    private RestaurantRepository restaurantRepository;

    @Mock
    private UserService userService;

    @InjectMocks
    private OrderService orderService;

    @Test
    void placeOrderShouldAcceptItemsAndSaveOrder() {
        User user = new User();
        user.setId(1L);
        user.setFullName("John Doe");
        user.setPhoneNumber("9876543210");
        user.setHouseNumber("10");
        user.setStreet("Main Street");
        user.setCity("Mumbai");
        user.setState("Maharashtra");
        user.setPincode("400001");
        user.setEmail("john@example.com");
        user.setMobile("9876543210");
        user.setRole("BUYER");

        Restaurant restaurant = new Restaurant();
        restaurant.setId(2L);
        restaurant.setName("Pizza Hub");

        Food food = new Food();
        food.setId(3L);
        food.setName("Margherita");
        food.setPrice(199.0);

        PlaceOrderItemRequest itemRequest = new PlaceOrderItemRequest();
        itemRequest.setFoodItemId(3L);
        itemRequest.setQuantity(2);

        PlaceOrderRequest request = new PlaceOrderRequest();
        request.setRestaurantId(2L);
        request.setPaymentMethod("COD");
        request.setItems(List.of(itemRequest));

        when(userService.getById(1L)).thenReturn(user);
        when(restaurantRepository.findById(2L)).thenReturn(Optional.of(restaurant));
        when(foodRepository.findById(3L)).thenReturn(Optional.of(food));
        when(orderRepository.findFirstByOrderByIdDesc()).thenReturn(null);
        when(orderRepository.save(any(Order.class))).thenAnswer(invocation -> {
            Order saved = invocation.getArgument(0);
            saved.setId(100L);
            return saved;
        });

        var result = orderService.placeOrder(request, 1L);

        assertEquals("PENDING", result.getOrderStatus());
        assertEquals(2, result.getItems().size());
    }
}
