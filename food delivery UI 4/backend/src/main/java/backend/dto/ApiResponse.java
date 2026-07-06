package backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;

    /**
     * @param <T>
     * @param data
     * @param message
     * @return
     */
    public static <T> ApiResponse<T> success(T data, String message) {
        return new ApiResponse<T>(true, message, data);
    }

    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<T>(true, null, data);
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<T>(false, message, null);
    }
}
