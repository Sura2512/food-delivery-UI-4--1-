package backend.repository;

import backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByRestaurantSellerId(Long sellerId);
    List<Order> findByRestaurantId(Long restaurantId);
    List<Order> findByUserId(Long userId);
    List<Order> findByUserIdAndOrderStatusIn(Long userId, List<String> statuses);
    Order findFirstByOrderByIdDesc();
}
