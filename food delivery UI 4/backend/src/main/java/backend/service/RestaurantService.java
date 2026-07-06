package backend.service;

import backend.entity.Food;
import backend.entity.Restaurant;
import backend.exception.NotFoundException;
import backend.repository.FoodRepository;
import backend.repository.RestaurantRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class RestaurantService {

    private final RestaurantRepository repository;
    private final FoodRepository foodRepository;
    private final OrderService orderService;

    public RestaurantService(RestaurantRepository repository, FoodRepository foodRepository, OrderService orderService) {
        this.repository = repository;
        this.foodRepository = foodRepository;
        this.orderService = orderService;
    }

    public List<Restaurant> getRestaurants(
            Double rating,
            String deliveryTime,
            Boolean pureVeg,
            Boolean offer,
            String cuisine,
            String search
    ) {
        Specification<Restaurant> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (rating != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("rating"), rating));
            }

            if (deliveryTime != null && !deliveryTime.isBlank()) {
                predicates.add(cb.lessThanOrEqualTo(root.get("deliveryTime"), deliveryTime));
            }

            if (Boolean.TRUE.equals(pureVeg)) {
                predicates.add(cb.isTrue(root.get("pureVeg")));
            }

            if (Boolean.TRUE.equals(offer)) {
                predicates.add(cb.isTrue(root.get("offer")));
            }

            if (cuisine != null && !cuisine.isBlank()) {
                predicates.add(cb.like(
                        cb.lower(root.get("cuisine")),
                        "%" + cuisine.toLowerCase() + "%"
                ));
            }

            if (search != null && !search.isBlank()) {
                predicates.add(cb.like(
                        cb.lower(root.get("name")),
                        "%" + search.toLowerCase() + "%"
                ));
            }

            return cb.and(predicates.toArray(Predicate[]::new));
        };

        return repository.findAll(spec);
    }

    public Restaurant getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Restaurant not found with id: " + id));
    }

    @Transactional
    public Restaurant create(Restaurant restaurant) {
        return repository.save(restaurant);
    }

    @Transactional
    public Restaurant update(Long id, Restaurant restaurant) {
        Restaurant existing = getById(id);

        existing.setName(restaurant.getName());
        existing.setRating(restaurant.getRating());
        existing.setCuisine(restaurant.getCuisine());
        existing.setDeliveryTime(restaurant.getDeliveryTime());
        existing.setImage(restaurant.getImage());
        existing.setAddress(restaurant.getAddress());
        existing.setPureVeg(restaurant.getPureVeg());
        existing.setOffer(restaurant.getOffer());

        if (restaurant.getSeller() != null) {
            existing.setSeller(restaurant.getSeller());
        }

        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Restaurant not found with id: " + id);
        }

        // First delete associated orders
        orderService.deleteRestaurantOrders(id);

        // Then delete associated foods
        List<Food> foods = foodRepository.findByRestaurantId(id);
        foodRepository.deleteAll(foods);

        // Finally delete restaurant
        repository.deleteById(id);
    }

    public List<Restaurant> getSellerRestaurants(Long sellerId) {
        return repository.findBySeller_Id(sellerId);
    }

    public List<String> getCuisines() {
        return repository.findAll()
                .stream()
                .map(Restaurant::getCuisine)
                .filter(c -> c != null && !c.isBlank())
                .distinct()
                .toList();
    }
}
