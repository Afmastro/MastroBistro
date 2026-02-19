import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { User } from "../models/user";
import * as UsersService from "../services/users";
import * as AuthService from "../services/auth";
import axios from "axios";

type UserContextType = {
  user: User | null;
  setUser: (u: User | null) => void;
  register: (payload: Partial<User> & { password?: string; id: number; rol?: string }) => Promise<any>;
  login: (email: string, password: string) => Promise<any>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // if token exists on load, set axios header
    const token = localStorage.getItem("token");
    if (token) axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }, []);

  async function register(payload: Partial<User> & { password?: string; id: number; rol?: string }) {
    const res = await UsersService.createUser(payload as any);
    // after creating user, perform login to obtain token
    if (payload.email && payload.password) {
      const auth = await AuthService.login(payload.email as string, payload.password as string);
      const token = auth?.access_token;
      if (token) {
        localStorage.setItem("token", token);
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      }
    }
    return res;
  }

  async function login(email: string, password: string) {
    const auth = await AuthService.login(email, password);
    const token = auth?.access_token;
    if (token) {
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
    return auth;
  }

  return (
    <UserContext.Provider value={{ user, setUser, register, login }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
