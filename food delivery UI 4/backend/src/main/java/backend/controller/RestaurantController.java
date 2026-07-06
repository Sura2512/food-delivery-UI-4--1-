package backend.controller;

import backend.entity.Restaurant;
import backend.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class RestaurantController {

    private final RestaurantService service;

    @GetMapping
    public List<Restaurant> getAll(
            @RequestParam(required = false)
            Double rating,

            @RequestParam(required = false)
            String deliveryTime,

            @RequestParam(required = false)
            Boolean pureVeg,

            @RequestParam(required = false)
            Boolean offer,

            @RequestParam(required = false)
            String cuisine,

            @RequestParam(required = false)
            String search
    ) {
        return service.getRestaurants(
                rating,
                deliveryTime,
                pureVeg,
                offer,
                cuisine,
                search
        );
    }

    @GetMapping("/cuisines")
    public List<String> cuisines() {
        return service.getCuisines();
    }

    @GetMapping("/{id}")
    public Restaurant getById(
            @PathVariable Long id
    ) {
        return service.getById(id);
    }

    @GetMapping("/seller/{sellerId}")
    public List<Restaurant> getSellerRestaurants(
            @PathVariable Long sellerId
    ) {
        return service.getSellerRestaurants(sellerId);
    }

    @PostMapping
    public Restaurant create(
            @RequestBody Restaurant restaurant
    ) {
        return service.create(restaurant);
    }

    @PutMapping("/{id}")
    public Restaurant update(
            @PathVariable Long id,
            @RequestBody Restaurant restaurant
    ) {
        return service.update(id, restaurant);
    }

    @DeleteMapping("/{id}")
    public void delete(
            @PathVariable Long id
    ) {
        service.delete(id);
    }
}
