/**
 * Authentication utility for managing login state in localStorage
 */

const AUTH_KEY = "clip-video-auth";
const USER_KEY = "clip-video-user";

export interface User {
  email: string;
  // Add more user fields as needed
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

/**
 * Get authentication state from localStorage
 */
export function getAuthState(): AuthState {
  if (typeof window === "undefined") {
    return { isAuthenticated: false, user: null };
  }

  const authData = localStorage.getItem(AUTH_KEY);
  const userData = localStorage.getItem(USER_KEY);

  if (authData === "true" && userData) {
    try {
      const user = JSON.parse(userData) as User;
      return { isAuthenticated: true, user };
    } catch {
      return { isAuthenticated: false, user: null };
    }
  }

  return { isAuthenticated: false, user: null };
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getAuthState().isAuthenticated;
}

/**
 * Login user and store in localStorage
 */
export function login(user: User): void {
  if (typeof window === "undefined") return;
  
  localStorage.setItem(AUTH_KEY, "true");
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Logout user and clear localStorage
 */
export function logout(): void {
  if (typeof window === "undefined") return;
  
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Get current user from localStorage
 */
export function getCurrentUser(): User | null {
  return getAuthState().user;
}

