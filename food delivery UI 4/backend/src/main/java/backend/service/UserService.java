package backend.service;

import backend.dto.UserProfileDTO;
import backend.entity.User;
import backend.exception.NotFoundException;
import backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public User getById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new NotFoundException("User not found"));
    }

    public User getByEmail(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new NotFoundException("User not found"));
    }

    public UserProfileDTO getProfile(Long userId) {
        User user = getById(userId);
        return convertToProfileDTO(user);
    }

    @Transactional
    public UserProfileDTO updateProfile(Long userId, UserProfileDTO profileDTO) {
        User user = getById(userId);
        
        // Update delivery fields
        user.setFullName(profileDTO.getFullName());
        user.setPhoneNumber(profileDTO.getPhoneNumber());
        user.setHouseNumber(profileDTO.getHouseNumber());
        user.setStreet(profileDTO.getStreet());
        user.setLandmark(profileDTO.getLandmark());
        user.setCity(profileDTO.getCity());
        user.setState(profileDTO.getState());
        user.setCountry(profileDTO.getCountry() != null ? profileDTO.getCountry() : "India");
        user.setPincode(profileDTO.getPincode());
        
        User updatedUser = userRepository.save(user);
        return convertToProfileDTO(updatedUser);
    }

    private UserProfileDTO convertToProfileDTO(User user) {
        UserProfileDTO dto = new UserProfileDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setMobile(user.getMobile());
        dto.setRole(user.getRole());
        dto.setFullName(user.getFullName());
        dto.setPhoneNumber(user.getPhoneNumber());
        dto.setHouseNumber(user.getHouseNumber());
        dto.setStreet(user.getStreet());
        dto.setLandmark(user.getLandmark());
        dto.setCity(user.getCity());
        dto.setState(user.getState());
        dto.setCountry(user.getCountry());
        dto.setPincode(user.getPincode());
        return dto;
    }
}
