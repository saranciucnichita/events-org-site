"use server";
import { cookies } from "next/headers";
import {
  form,
  formclear,
  eventdata,
} from "./(main)/components/FormDataInterface";
import { redirect } from "next/navigation";

const PORT: number = 4000;

export async function registerUser(formData: formclear) {
  try {
    const response = await fetch(`http://localhost:${PORT}/user`, {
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

export async function loginUser(loginData: { username: string; pass: string }) {
  try {
    const response = await fetch(`http://localhost:${PORT}/auth/login`, {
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

interface Location {
  id: number;
  name: string;
}

export async function getLocations(): Promise<{
  success: boolean;
  data?: Array<Location>;
  error?: unknown;
}> {
  try {
    const response = await fetch(`http://localhost:${PORT}/locations`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const data = await response.json();
      const locations = Array.isArray(data) ? data : data.data || [];
      return { success: true, data: locations };
    }
    const err = await response.json();
    console.error("Server error response: ", response.status);
    return { success: false, error: err };
  } catch (error) {
    console.error("Network error on server: ", error);
    return { success: false, error: error };
  }
}

export async function getAccountData(): Promise<form | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) return null;
    else {
      const response = await fetch(`http://localhost:${PORT}/me`, {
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
  } catch (error) {
    console.error("Account data retrieval failed: ", error);
    if (error instanceof AggregateError) {
      redirect("/");
    }
    return null;
  }
}

export async function requestDelete(id: number) {
  try {
    const response = await fetch(`http://localhost:${PORT}/user/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const cookieStore = await cookies();
      cookieStore.delete("auth_token");
      return { success: true };
    }
    const err = await response.json();
    console.error("Server error response: ", response.status);
    return { success: false, error: err };
  } catch (error) {
    console.error("Network error on server: ", error);
    return { success: false, error: error };
  }
}

/*
export async function getAccountData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;


  try {
    const response = await fetch("http://localhost:4000/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Backend error (${response.status}):`, errorBody);
      throw new Error(`Failed to load account data: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as form;
  } catch (error) {
    // AggregateError holds the actual network errors in an array with an empty .message
    if (error instanceof AggregateError) {
      const reasons = error.errors.map((e) => e.message || e.code).join(", ");
      console.error("Network AggregateError:", error.errors);
      throw new Error(`Cannot reach backend at port ${PORT}: ${reasons}`);
    }

    console.error("getAccountData failed:", error);
    throw error instanceof Error
      ? error
      : new Error("Unknown error fetching account data");
  }
}
*/

export async function getEventsByUser(clientId: number): Promise<eventdata[]> {
  try {
    const response = await fetch(
      `http://localhost:${PORT}/events/user/${clientId}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      },
    );

    if (response.ok) {
      const data: eventdata[] = await response.json();
      return data;
    }
    const err = await response.json();
    console.error("Server error response: ", response.status, err);
  } catch (error) {
    console.error("Network error on server:", error);
  }
  return [];
}

export async function getCompanyWorkers(): Promise<Array<number>> {
  try {
    const response = await fetch(`http://localhost:${PORT}/company-members`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const data = await response.json();
      const ids = Array.isArray(data) ? data : data.data || [];
      return ids;
    }
    const err = await response.json();
    console.error("Server error response: ", response.status, err);
  } catch (error) {
    console.error("Network error on server: ", error);
  }
  return [];
}

export async function getEventCategories(): Promise<Location[]> {
  try {
    const response = await fetch(`http://localhost:${PORT}/categories`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const data = await response.json();
      const categories = Array.isArray(data) ? data : data.data || [];
      return categories;
    }
    const err = await response.json();
    console.error("Server error response: ", response.status, err);
  } catch (error) {
    console.error("Network error on server: ", error);
  }
  return [];
}

export async function getStatuses(): Promise<Location[]> {
  try {
    const response = await fetch(`http://localhost:${PORT}/statuses`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (response.ok) {
      const data = await response.json();
      const statuses = Array.isArray(data) ? data : data.data || [];
      return statuses;
    }
    const err = await response.json();
    console.error("Server error response: ", response.status, err);
  } catch (error) {
    console.error("Network error on server: ", error);
  }
  return [];
}
