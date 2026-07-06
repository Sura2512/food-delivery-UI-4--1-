package backend.controller;

import backend.dto.OrderDTO;
import backend.dto.PlaceOrderRequest;
import backend.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrderController {
    private final OrderService orderService;

    @PostMapping("/place")
    public ResponseEntity<OrderDTO> placeOrder(@Valid @RequestBody PlaceOrderRequest request, @RequestParam Long userId) {
        return ResponseEntity.ok(orderService.placeOrder(request, userId));
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDTO>> getMyOrders(@RequestParam Long userId) {
        return ResponseEntity.ok(orderService.getMyOrders(userId));
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable Long orderId, @RequestParam Long userId) {
        return ResponseEntity.ok(orderService.getOrderById(orderId, userId));
    }

    @GetMapping("/active")
    public ResponseEntity<List<OrderDTO>> getActiveOrders(@RequestParam Long userId) {
        return ResponseEntity.ok(orderService.getActiveOrders(userId));
    }

    @GetMapping("/history")
    public ResponseEntity<List<OrderDTO>> getOrderHistory(@RequestParam Long userId) {
        return ResponseEntity.ok(orderService.getOrderHistory(userId));
    }

    @GetMapping("/seller/{sellerId}")
    public ResponseEntity<List<OrderDTO>> getSellerOrders(@PathVariable Long sellerId) {
        return ResponseEntity.ok(orderService.getSellerOrders(sellerId));
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderDTO> updateOrderStatus(@PathVariable Long orderId, @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(orderId, status));
    }

    @PutMapping("/cancel/{orderId}")
    public ResponseEntity<OrderDTO> cancelOrder(@PathVariable Long orderId, @RequestParam Long userId) {
        return ResponseEntity.ok(orderService.cancelOrder(orderId, userId));
    }
}
