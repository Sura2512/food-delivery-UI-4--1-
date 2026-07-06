package backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderDTO {
    private Long orderId;
    private String orderNumber;
    private String orderStatus;
    private Double totalAmount;
    private String restaurantName;
    // Delivery information from user profile
    private UserProfileDTO user;
    private List<OrderItemDTO> items;
    private LocalDateTime createdAt;
    private String paymentMethod;
    private String paymentStatus;
}
