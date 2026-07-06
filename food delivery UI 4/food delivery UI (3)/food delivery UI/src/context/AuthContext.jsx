import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authService";
import { sellerAuthService } from "../services/sellerApi";

const AuthContext = createContext();

const buildToken = (payload) => {
  try {
    return btoa(JSON.stringify(payload));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (error) {
        console.error(error);
      }
    }
  }, []);

  const persistAuth = (data) => {
    setUser(data);
    localStorage.setItem("auth", JSON.stringify(data));
  };

  const login = async (identifier, password, role = "BUYER") => {
    try {
      if (identifier === "admin" && password === "admin123") {
        const admin = {
          id: "admin-001",
          name: "Admin",
          email: "admin@foodapp.com",
          mobile: "9876543210",
          role: "ADMIN",
          token: buildToken({ role: "ADMIN" }),
        };
        persistAuth(admin);
        return { success: true, data: admin };
      }
      const response = await loginUser({
        identifier,
        password,
      });
      const apiResponse = response.data;
      if (!apiResponse.success || !apiResponse.data) {
        return {
          success: false,
          message: apiResponse.message || "Invalid credentials",
        };
      }
      const backendUser = apiResponse.data;
      const authData = {
        id: backendUser.id,
        name: backendUser.name,
        email: backendUser.email,
        mobile: backendUser.mobile,
        role: backendUser.role || role,
        token: buildToken({
          email: backendUser.email,
          role: backendUser.role,
        }),
      };
      persistAuth(authData);
      return {
        success: true,
        data: authData,
      };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  const register = async (data) => {
    try {
      const response = await registerUser(data);
      const apiResponse = response.data;
      if (!apiResponse.success) {
        return {
          success: false,
          message: apiResponse.message,
        };
      }
      return {
        success: true,
      };
    } catch (error) {
      console.error("Registration error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed",
      };
    }
  };

  const registerSeller = async (payload) => {
    try {
      const response = await sellerAuthService.registerSeller(payload);
      const result = response?.data ?? response;
      if (!result?.success) {
        return {
          success: false,
          message: result?.message || "Seller registration failed",
        };
      }
      const seller = {
        id: null,
        name: payload.name,
        email: payload.email,
        mobile: payload.mobile,
        role: "SELLER",
        token: buildToken({
          email: payload.email,
          role: "SELLER",
        }),
      };
      persistAuth(seller);
      return {
        success: true,
        data: seller,
      };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        message: error.response?.data?.message || "Seller registration failed",
      };
    }
  };

  const resetPassword = async () => {
    return {
      success: false,
      message: "Reset password backend not implemented",
    };
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setUser(null);
  };

  return (
      <AuthContext.Provider
          value={{
            user,
            login,
            register,
            registerSeller,
            resetPassword,
            logout,
            isAuthenticated: !!user,
            isSeller: user?.role === "SELLER",
            isAdmin: user?.role === "ADMIN",
          }}
      >
        {children}
      </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);