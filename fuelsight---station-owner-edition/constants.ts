import { PriceDataPoint, Region, Station } from './types';

export const REGIONS: Region[] = [
  { id: 'national', name: 'U.S. National', avgPrice: 3.45, trend: 'up', volatility: 'Medium' },
  { id: 'midwest', name: 'Midwest', avgPrice: 3.22, trend: 'stable', volatility: 'Low' },
  { id: 'texas', name: 'Texas', avgPrice: 2.98, trend: 'down', volatility: 'Medium' },
  { id: 'california', name: 'California', avgPrice: 4.89, trend: 'up', volatility: 'High' },
  { id: 'northeast', name: 'Northeast', avgPrice: 3.55, trend: 'up', volatility: 'Medium' },
];

// Generate 30 days of historical + 10 days of forecast data
const generateMockData = (): PriceDataPoint[] => {
  const data: PriceDataPoint[] = [];
  let basePrice = 3.40;
  const today = new Date();
  
  // Historical
  for (let i = 30; i > 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const volatility = (Math.random() - 0.5) * 0.10;
    basePrice += volatility;
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: Number(basePrice.toFixed(2)),
      forecast: null
    });
  }

  // Current Day
  data.push({
    date: 'Today',
    price: Number(basePrice.toFixed(2)),
    forecast: Number(basePrice.toFixed(2)),
  });

  // Forecast
  let forecastPrice = basePrice;
  for (let i = 1; i <= 10; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    // Simulate a trend
    const trend = 0.02; // Upward trend
    const volatility = (Math.random() - 0.3) * 0.10; // Slight randomness
    forecastPrice += trend + volatility;
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: 0, // No actual price for future
      forecast: Number(forecastPrice.toFixed(2)),
      confidence: 90 - (i * 2) // Decreasing confidence
    });
  }
  return data;
};

export const MOCK_PRICE_DATA = generateMockData();

export const STATIONS: Station[] = [
  { id: 1, name: "Station #104 - Downtown", location: "Chicago, IL", inventoryLevel: 15, capacity: 20000, lastDelivery: "3 days ago", status: "Critical" },
  { id: 2, name: "Station #201 - Highway Exit", location: "Naperville, IL", inventoryLevel: 65, capacity: 30000, lastDelivery: "Yesterday", status: "Optimal" },
  { id: 3, name: "Station #155 - Suburbs", location: "Evanston, IL", inventoryLevel: 42, capacity: 15000, lastDelivery: "2 days ago", status: "Low" },
  { id: 4, name: "Station #300 - Logistics Hub", location: "Joliet, IL", inventoryLevel: 88, capacity: 50000, lastDelivery: "Today", status: "High" },
  { id: 5, name: "Station #112 - Airport", location: "O'Hare, IL", inventoryLevel: 50, capacity: 40000, lastDelivery: "1 day ago", status: "Optimal" },
];
