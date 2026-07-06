package backend.repository;

import backend.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface RestaurantRepository
        extends JpaRepository<Restaurant, Long>, JpaSpecificationExecutor<Restaurant> {

    List<Restaurant> findByRatingGreaterThanEqual(
            Double rating
    );

    List<Restaurant> findByDeliveryTimeLessThanEqual(
            String deliveryTime
    );

    // Seller's restaurants
    List<Restaurant> findBySeller_Id(Long sellerId);

    List<Restaurant> findByPureVegTrue();

    List<Restaurant> findByOfferTrue();

    List<Restaurant> findByCuisineContainingIgnoreCase(
            String cuisine
    );

    List<Restaurant> findByNameContainingIgnoreCase(
            String name
    );
}
