package backend.service;

import backend.entity.Food;
import backend.entity.Restaurant;
import backend.exception.NotFoundException;
import backend.repository.FoodRepository;
import backend.repository.RestaurantRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodService {
    private final FoodRepository foodRepository;
    private final RestaurantRepository restaurantRepository;

    public FoodService(FoodRepository foodRepository, RestaurantRepository restaurantRepository) {
        this.foodRepository = foodRepository;
        this.restaurantRepository = restaurantRepository;
    }

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    public List<String> getCategories() {
        return foodRepository.findDistinctCategories();
    }

    public List<Food> getFoodsByRestaurant(Long restaurantId) {
        return foodRepository.findByRestaurantId(restaurantId);
    }

    public List<Food> getFoodsBySeller(Long sellerId) {
        return foodRepository.findByRestaurantSellerId(sellerId);
    }

    public Food getFoodById(Long id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Food not found"));
    }

    public Food addFood(Long restaurantId, Food food) {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new NotFoundException("Restaurant not found"));
        food.setRestaurant(restaurant);
        return foodRepository.save(food);
    }

    public Food updateFood(Long id, Food updatedFood) {
        Food food = foodRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Food not found"));
        food.setName(updatedFood.getName());
        food.setDescription(updatedFood.getDescription());
        food.setPrice(updatedFood.getPrice());
        food.setImageUrl(updatedFood.getImageUrl());
        food.setCategory(updatedFood.getCategory());
        if (updatedFood.getRestaurant() != null) {
            food.setRestaurant(updatedFood.getRestaurant());
        }
        return foodRepository.save(food);
    }

    public void deleteFood(Long id) {
        if (!foodRepository.existsById(id)) {
            throw new NotFoundException("Food not found");
        }
        foodRepository.deleteById(id);
    }
}
