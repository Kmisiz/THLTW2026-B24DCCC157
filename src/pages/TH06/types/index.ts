export type DestinationType = 'Beach' | 'Mountain' | 'City' | 'Island' | 'Urban';

export interface Destination {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  type: DestinationType;
  description: string;
  visitTime: number; // In hours
  priceLevel: number; // 1-5
  costs: {
    dining: number;
    accommodation: number;
    transport: number;
    other: number;
  };
  createdAt: string;
}

export interface PlanItem {
  id: string;
  destinationId: string;
  day: number;
  startTime: string;
  duration: number;
  order: number;
}

export interface TravelPlan {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  budgetLimit: number;
  items: PlanItem[];
}

export interface CategoryAllocation {
  category: string;
  amount: number;
}

export interface MonthlyStats {
  month: string;
  count: number;
  revenue: number;
}
