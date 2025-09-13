export interface TravelCollection {
  id: string;
  name: string;
  category: 'Short Trip' | 'Road Trip' | 'Family' | 'Backpacker' | 'Business';
  startDate: string;
  endDate: string;
  places: Place[];
  flights: Flight[];
  hotels: Hotel[];
  shopping: ShoppingItem[];
  dailyPlans: DailyPlan[];
  createdAt: string;
  updatedAt: string;
}

export interface Place {
  id: string;
  placeId?: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating?: number;
  photos?: string[];
  openingHours?: string[];
  website?: string;
  phoneNumber?: string;
  addedAt: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price?: string;
  duration?: string;
  addedAt: string;
}

export interface Hotel {
  id: string;
  name: string;
  address: string;
  rating?: number;
  price?: string;
  checkIn: string;
  checkOut: string;
  photos?: string[];
  amenities?: string[];
  addedAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  price: string;
  image?: string;
  url?: string;
  seller?: string;
  rating?: number;
  addedAt: string;
}

export interface DailyPlan {
  date: string;
  items: DailyPlanItem[];
}

export interface DailyPlanItem {
  id: string;
  type: 'place' | 'flight' | 'hotel' | 'shopping';
  itemId: string;
  startTime?: string;
  endTime?: string;
  notes?: string;
}

export interface GooglePlaceResult {
  place_id: string;
  name: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  rating?: number;
  photos?: { photo_reference: string }[];
  opening_hours?: {
    weekday_text: string[];
  };
  website?: string;
  formatted_phone_number?: string;
}

export interface ProvinceResult {
  name: string;
  places: {
    name: string;
    description: string;
    type: string;
  }[];
}