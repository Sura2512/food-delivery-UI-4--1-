package backend.service;

import backend.entity.OrderItem;
import backend.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderItemService {

    private final OrderItemRepository repository;

    public OrderItemService(OrderItemRepository repository) {
        this.repository = repository;
    }

    public OrderItem save(OrderItem item) {
        return repository.save(item);
    }

    public List<OrderItem> getAll() {
        return repository.findAll();
    }
}