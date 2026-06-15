export interface ExpenseItem {
  id: string;
  description: string;
  category: 'Transport' | 'Food' | 'Energy' | 'Shopping' | 'Other';
  amount: number;
  timestamp: string;
}

export interface DailyActivityLog {
  commuteDistance: number;
  transportMode: 'local' | 'auto' | 'bus' | 'walk';
  fanHours: number;
  acHours: number;
  deviceHours: number;
  mealType: 'veg' | 'nonveg';
  orderedOutside: boolean;
  foodWaste: 'none' | 'half';
  shoppingCount: number;
  raddiSold: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  streak: number;
  points: number;
  photoURL?: string;
  loggedIn: boolean;
}

export interface BadgeItem {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
}

export interface ChallengeItem {
  id: string;
  title: string;
  reward: number;
  description: string;
  progress: number;
  maxProgress: number;
  status: 'active' | 'joined' | 'completed' | 'claimed';
}

export interface DailyQuote {
  quote: string;
  author: string;
}

export interface CarbonExpenseStats {
  co2: number;
  greenScore: number;
  cashSaved: number;
  totalExpense: number;
  categoryExpenses: Record<string, number>;
}
