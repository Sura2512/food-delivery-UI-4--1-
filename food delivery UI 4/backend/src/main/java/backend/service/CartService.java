package backend.service;

import backend.entity.Cart;
import backend.exception.NotFoundException;
import backend.exception.BadRequestException;
import backend.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    public Cart addToCart(Cart cart) {
        return cartRepository.save(cart);
    }

    public List<Cart> getCartItemsByUser(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public void deleteItem(Long id) {
        cartRepository.deleteById(id);
    }

    public Cart updateQuantity(Long cartId, Integer quantity) {
        if (quantity == null || quantity <= 0) {
            throw new BadRequestException("Quantity must be greater than zero");
        }

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new NotFoundException("Cart item not found"));

        cart.setQuantity(quantity);

        return cartRepository.save(cart);
    }
}