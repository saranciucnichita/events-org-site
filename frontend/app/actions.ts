"use server";
import { cookies } from "next/headers";
import { form } from "./(main)/components/FormDataInterface";

export async function registerUser(formData: form) {
  try {
    const response = await fetch("http://localhost:4000/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      const data = await response.json();
      const cookieStore = await cookies();
      cookieStore.set("auth_token", data.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60, // 1 hour
        path: "/",
      });

      return { success: true };
    }
    const err = await response.json();
    console.error("Server error response:", response.status);
    return { success: false, error: err };
  } catch (error) {
    console.error("Network error on server:", error);
    return { success: false, error: error };
  }
}

export async function loginUser(loginData: {username: string, pass: string}) {
  try {
    const response = await fetch("http://localhost:4000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });

    if (response.ok) {
      const data = await response.json();
      const cookieStore = await cookies();
      cookieStore.set("auth_token", data.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60, // 1 hour
        path: "/",
      });

      return { success: true };
    }
    const err = await response.json();
    console.error("Server error response:", response.status);
    return { success: false, error: err };
  } catch (error) {
    console.error("Network error on server:", error);
    return { success: false, error: error };
  }
}

export async function getLocations() {
  try {
    const response = await fetch("http://localhost:4000/locations", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const data = await response.json();
      const locations = Array.isArray(data) ? data : data.data || [];
      return { success: true, data: locations };
    }
    const err = await response.json();
    console.error("Server error response:", response.status);
    return { success: false, error: err };
  } catch (error) {
    console.error("Network error on server:", error);
    return { success: false, error: error };
  }
}

export async function getAccountData() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) return null;
    const response = await fetch("http://localhost:4000/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
  
    if (response.ok) {
      return response.json() as Promise<form>;
    }
    
    return null;
}
