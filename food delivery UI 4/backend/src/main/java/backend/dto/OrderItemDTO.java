package backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemDTO {
    private Long id;
    private Long foodItemId;
    private String foodName;
    private Integer quantity;
    private Double price;
    private Double totalPrice;
}
