package backend.controller;

import backend.entity.Food;
import backend.service.FoodService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "*")
public class FoodController {

    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @GetMapping
    public List<Food> getAllFoods() {
        return foodService.getAllFoods();
    }

    @GetMapping("/categories")
    public List<String> getCategories() {
        return foodService.getCategories();
    }

    @GetMapping("/restaurant/{restaurantId}")
    public List<Food> getFoodsByRestaurant(
            @PathVariable Long restaurantId) {

        return foodService.getFoodsByRestaurant(
                restaurantId);
    }

    @GetMapping("/seller/{sellerId}")
    public List<Food> getFoodsBySeller(
            @PathVariable Long sellerId) {

        return foodService.getFoodsBySeller(
                sellerId);
    }

    @GetMapping("/{id}")
    public Food getFoodById(
            @PathVariable Long id) {

        return foodService.getFoodById(id);
    }

    @PostMapping("/{restaurantId}")
    public Food addFood(
            @PathVariable Long restaurantId,
            @RequestBody Food food) {

        return foodService.addFood(
                restaurantId,
                food);
    }

    @PutMapping("/{id}")
    public Food updateFood(
            @PathVariable Long id,
            @RequestBody Food food) {

        return foodService.updateFood(
                id,
                food);
    }

    @DeleteMapping("/{id}")
    public String deleteFood(
            @PathVariable Long id) {

        foodService.deleteFood(id);

        return "Food deleted successfully";
    }
}