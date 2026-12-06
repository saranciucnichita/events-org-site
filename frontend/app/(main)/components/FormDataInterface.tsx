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
};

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
};
