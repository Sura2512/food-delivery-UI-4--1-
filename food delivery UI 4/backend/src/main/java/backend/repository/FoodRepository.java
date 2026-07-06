package backend.repository;
import backend.entity.Food;
import backend.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
public interface FoodRepository extends JpaRepository<Food, Long>{
    List<Food> findByRestaurant(Restaurant restaurant);
    List<Food> findByRestaurantId(Long restaurantId);
    void deleteByRestaurantId(Long restaurantId);
    List<Food> findByCategory(String category);
    List<Food> findByRestaurantSellerId(Long sellerId);
    @Query("SELECT DISTINCT f.category FROM Food f WHERE f.category IS NOT NULL")
    List<String> findDistinctCategories();
}