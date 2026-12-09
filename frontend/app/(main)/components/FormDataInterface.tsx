type raw = {
  id: number;
  name: string;
};

type username = {
  username: string;
};

export interface form {
  id: number;
  username: string;
  email: string;
  role?: string;
  password: string;
  locationId?: number | string;
  location?: raw | null;
}

export interface formclear {
  username: string;
  email: string;
  role?: string;
  password: string;
  locationId?: number | string;
}

export interface eventdata {
  id: number;
  clientId: number;
  organizerId: number | null;
  categoryId: number | null;
  name: string;
  address: string;
  locationId: number | null;
  startTime: string; // JSON sends an ISO string, not a Date instance
  duration: number | null;
  status: string;
  estimatedBudget: number | string | null;
  organizer: username | null;
  category: raw | null;
  location: raw | null;
}

/*
export interface eventdata {
  id: number;
  clientId: number;
  organizerId?: number;
  categoryId?: number;
  name: string;
  address: string;
  locationId: number;
  startTime: Date;
  duration: number;
  status: string;
  estimatedBudget: number;
  organizer: username;
  category: raw;
  location: raw;
} */

export interface eventclear {
  clientId: number;
  organizerId?: number | string;
  categoryId?: number | string;
  name: string;
  address: string;
  locationId: number;
  startTime: Date;
  duration: number;
  status: string;
  estimatedBudget: number;
}
