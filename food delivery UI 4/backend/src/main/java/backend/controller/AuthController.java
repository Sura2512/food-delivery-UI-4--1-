package backend.controller;

import backend.dto.ApiResponse;
import backend.dto.LoginRequest;
import backend.dto.RegisterRequest;
import backend.entity.User;
import java.lang.reflect.Field;
import backend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ApiResponse<String> register(@RequestBody RegisterRequest request) {

        // Email validation
        if (request.getEmail() != null &&
                !request.getEmail().isBlank() &&
                userRepository.findByEmail(request.getEmail()).isPresent()) {

            return ApiResponse.error("Email already exists");
        }

        // Mobile validation
        if (request.getMobile() != null &&
                !request.getMobile().isBlank() &&
                userRepository.findByMobile(request.getMobile()).isPresent()) {

            return ApiResponse.error("Mobile already exists");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setPassword(hashPassword(request.getPassword()));

        String role = request.getRole();

        if (role == null || role.isBlank()) {
            role = "BUYER";
        }

        user.setRole(role.toUpperCase());

        userRepository.save(user);

        return ApiResponse.success(null, "Registration successful");
    }

    @PostMapping("/login")
    public ApiResponse<User> login(@RequestBody LoginRequest request) {

        Optional<User> userOptional;

        String identifier = request.getIdentifier();

        if (identifier == null || identifier.isBlank()) {
            return ApiResponse.error("Identifier is required");
        }

        if (identifier.contains("@")) {
            userOptional = userRepository.findByEmail(identifier);
        } else {
            userOptional = userRepository.findByMobile(identifier);
        }

        if (userOptional.isPresent()) {

            User user = userOptional.get();

            if (passwordMatches(request.getPassword(), user.getPassword())) {

                // Never send password to frontend
                user.setPassword(null);

                return ApiResponse.success(user, "Login successful");
            }
        }

        return ApiResponse.error("Invalid credentials");
    }

    @GetMapping("/users")
    public Iterable<User> getAllUsers() {
        return userRepository.findAll();
    }

    private String hashPassword(String password) {
        if (password == null) {
            return null;
        }

        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encodedHash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : encodedHash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            return password;
        }
    }

    private boolean passwordMatches(String rawPassword, String storedPassword) {
        if (rawPassword == null || storedPassword == null) {
            return false;
        }

        return storedPassword.equals(rawPassword) || storedPassword.equals(hashPassword(rawPassword));
    }
}