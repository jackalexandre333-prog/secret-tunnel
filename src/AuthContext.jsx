import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // Signup
  async function signup(username) {
    const response = await fetch(
      "https://fsa-jwt-practice.herokuapp.com/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: "practice-password",
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Failed to sign up");
    }

    const result = await response.json();

    if (!result.token) {
      throw new Error("No token received");
    }

    setToken(result.token);
    setLocation("TABLET");
  }

  // Authenticate
  async function authenticate() {
    if (!token) {
      throw new Error("No token available");
    }

    const response = await fetch(
      "https://fsa-jwt-practice.herokuapp.com/authenticate",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      throw new Error("Authentication failed");
    }

    setLocation("TUNNEL");
  }

  const value = { location, signup, authenticate };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
