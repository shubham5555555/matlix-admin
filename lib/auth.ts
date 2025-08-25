export interface User {
  _id: string
  email: string
  name: string
  contactNumber: string
  address: string
  city: string
  state: string
  country: string
  pinCode: string
  role: string | null
  status: string
}

export interface AuthResponse {
  status: number
  message: string
  data: {
    email: string
    _id: string
    accessToken: string
    refreshToken: string
    user: User
  }
}

export interface LoginCredentials {
  email: string
  password: string
}

const BASE_URL = "http://localhost:3005"

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(`${BASE_URL}/v1/api/admin-auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      throw new Error("Login failed")
    }

    return response.json()
  }

  static setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem("accessToken", accessToken)
    localStorage.setItem("refreshToken", refreshToken)
  }

  static getAccessToken(): string | null {
    return localStorage.getItem("accessToken")
  }

  static getRefreshToken(): string | null {
    return localStorage.getItem("refreshToken")
  }

  static clearTokens() {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    localStorage.removeItem("user")
  }

  static setUser(user: User) {
    localStorage.setItem("user", JSON.stringify(user))
  }

  static getUser(): User | null {
    const user = localStorage.getItem("user")
    return user ? JSON.parse(user) : null
  }

  static isAuthenticated(): boolean {
    return !!this.getAccessToken()
  }
}
