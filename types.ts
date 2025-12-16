
export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImage?: string;
  
  // Packing
  packingList: TaskItem[];
  preDepartureTasks: TaskItem[];
  
  // Bucket List
  bucketList: TaskItem[];
  
  // Logistics
  transport: {
    outbound: TransportDetails;
    inbound: TransportDetails;
  };
  accommodation: AccommodationDetails;
  
  // Budget
  budget: BudgetItem[];
  
  // Journal
  notes: string;
  
  // Review
  review: {
    rating: number; // 1-5
    bestMoment: string;
    bestPlace: string;
    learned: string;
    nextTime: string; // "Co bych příště udělal jinak"
    summaryWords: string; // "Pět slov, která nejlépe vystihují..."
  };
}

export interface TaskItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface TransportDetails {
  departureTime: string;
  departurePlace: string;
  arrivalTime: string;
  arrivalPlace: string;
  ticketNumber: string;
}

export interface AccommodationDetails {
  name: string;
  reservationNumber: string;
  address: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  planned: number;
  real: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export interface MapMarker {
  id: string;
  x: number;
  y: number;
  color?: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TRIP_DETAIL = 'TRIP_DETAIL',
  MAP = 'MAP',
  ADDRESS_BOOK = 'ADDRESS_BOOK',
}