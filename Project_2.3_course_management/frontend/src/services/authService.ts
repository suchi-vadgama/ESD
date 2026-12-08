import axios from "axios";
import type { AuthUser } from "../types/Auth";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export const getCurrentUser = async (): Promise<AuthUser> => {
  const response = await api.get<AuthUser>("/me");
  return response.data;
};

export const logout = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to logout?"
  );

  if (!confirmed) {
    return;
  }

  try {
    // Fetch CSRF token
    const csrfResponse = await api.get<{ token: string }>("/csrf");

    // Send POST request to Spring Security logout
    await axios.post("/logout", null, {
      withCredentials: true,
      headers: {
        "X-XSRF-TOKEN": csrfResponse.data.token,
      },
    });

    // Return to React frontend
    window.location.href = "/";
  } catch (error) {
    console.error("Logout failed:", error);
    alert("Unable to logout. Please try again.");
  }
};