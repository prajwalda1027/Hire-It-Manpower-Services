export type ServiceType = 'standard' | 'deep' | 'move_out' | 'part_time_maid' | 'live_in_maid' | 'babysitter' | 'nursing_care' | 'cook_chef';

export interface ServiceDetail {
  id: ServiceType;
  name: string;
  shortDesc: string;
  longDesc: string;
  basePrice: number; // base estimation in INR
  multiplier: number; // multiplier per unit
  image: string;
  whatsIncluded: string[];
  unitLabel: string; // e.g., 'BHK', 'Hours/Day', 'Months'
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  role: string;
  location: string;
  verified: boolean;
}

export interface BangaloreArea {
  name: string;
  pincode: string;
  popular: boolean;
}
