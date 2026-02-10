
export type BudgetLevel = 'Economy' | 'Moderate' | 'Luxury';
export type TravelStyle = 'Relaxed' | 'Active' | 'Cultural' | 'Foodie' | 'Nature';

export interface UserPreferences {
  destination: string;
  duration: number;
  budget: BudgetLevel;
  style: TravelStyle[];
  companions: string;
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  costEstimate: string;
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  tripTitle: string;
  summary: string;
  days: DayPlan[];
  groundingSources?: { title: string; uri: string }[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
