package backend;

import backend.dto.PlaceOrderRequest;
import backend.entity.User;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class EntityIntegrationTest {

    @Test
    void userAndOrderRequestShouldExposeExpectedAccessors() {
        User user = new User();
        user.setName("Alice");
        user.setEmail("alice@example.com");
        user.setPassword("secret");
        user.setRole("BUYER");

        assertEquals("Alice", user.getName());
        assertEquals("alice@example.com", user.getEmail());
        assertEquals("secret", user.getPassword());
        assertEquals("BUYER", user.getRole());

        PlaceOrderRequest request = new PlaceOrderRequest();
        request.setRestaurantId(10L);
        request.setPaymentMethod("COD");
        request.setDiscountAmount(4.5);

        assertEquals(10L, request.getRestaurantId());
        assertEquals("COD", request.getPaymentMethod());
        assertEquals(4.5, request.getDiscountAmount());
    }
}
