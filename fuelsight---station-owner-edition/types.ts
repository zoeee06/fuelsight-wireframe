export interface PriceDataPoint {
  date: string;
  price: number;
  forecast: number | null;
  confidence?: number;
}

export interface Region {
  id: string;
  name: string;
  avgPrice: number;
  trend: 'up' | 'down' | 'stable';
  volatility: 'Low' | 'Medium' | 'High';
}

export interface Station {
  id: number;
  name: string;
  location: string;
  inventoryLevel: number; // Percentage
  capacity: number;
  lastDelivery: string;
  status: 'Critical' | 'Low' | 'Optimal' | 'High';
}

export type ViewState = 'dashboard' | 'planner' | 'roi' | 'settings';

export interface User {
  name: string;
  title: string;
  avatar: string;
  age: number;
  roleDescription: string;
  location: string;
}