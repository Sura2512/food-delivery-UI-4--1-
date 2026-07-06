package backend.controller;

import backend.entity.OrderItem;
import backend.service.OrderItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/order-items")
@CrossOrigin(origins = "*")
public class OrderItemController {

    private final OrderItemService service;

    public OrderItemController(OrderItemService service) {
        this.service = service;
    }

    @PostMapping
    public OrderItem create(@RequestBody OrderItem item) {
        return service.save(item);
    }

    @GetMapping
    public List<OrderItem> getAll() {
        return service.getAll();
    }
}