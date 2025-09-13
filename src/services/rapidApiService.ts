import { Flight, Hotel, ShoppingItem } from '@/types/travel';

const RAPID_API_KEY = '554d58f9camsh3e8d343e5db1ccep163327jsn553f0f626807';

export class RapidApiService {
  
  // API Endpoint: Skyscanner Flight Search API via RapidAPI
  // https://skyscanner-skyscanner-flight-search-v1.p.rapidapi.com/apiservices/browsequotes/v1.0/{country}/{currency}/{locale}/{originPlace}/{destinationPlace}/{outboundPartialDate}
  static async searchFlights(origin: string, destination: string, departureDate: string): Promise<Flight[]> {
    try {
      // Using mock data for demonstration since flight APIs require specific setup
      const mockFlights: Flight[] = [
        {
          id: Date.now().toString() + '1',
          airline: 'การบินไทย',
          flightNumber: 'TG101',
          origin: origin,
          destination: destination,
          departureTime: departureDate + 'T08:00:00',
          arrivalTime: departureDate + 'T10:30:00',
          price: '₿3,500',
          duration: '2h 30m',
          addedAt: new Date().toISOString()
        },
        {
          id: Date.now().toString() + '2',
          airline: 'นกแอร์',
          flightNumber: 'DD7804',
          origin: origin,
          destination: destination,
          departureTime: departureDate + 'T14:15:00',
          arrivalTime: departureDate + 'T16:45:00',
          price: '₿2,890',
          duration: '2h 30m',
          addedAt: new Date().toISOString()
        }
      ];

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockFlights;
    } catch (error) {
      console.error('Error searching flights:', error);
      throw new Error('ไม่สามารถค้นหาเที่ยวบินได้');
    }
  }

  // API Endpoint: Booking.com Hotels API via RapidAPI  
  // https://booking-com.p.rapidapi.com/v1/hotels/search
  static async searchHotels(destination: string, checkIn: string, checkOut: string): Promise<Hotel[]> {
    try {
      // Using mock data for demonstration
      const mockHotels: Hotel[] = [
        {
          id: Date.now().toString() + '1',
          name: `โรงแรมหรู ${destination}`,
          address: `123 ถนนใหญ่ ${destination}`,
          rating: 4.5,
          price: '₿2,500/คืน',
          checkIn: checkIn,
          checkOut: checkOut,
          photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
          amenities: ['WiFi ฟรี', 'สระว่ายน้ำ', 'ฟิตเนส', 'ที่จอดรถ'],
          addedAt: new Date().toISOString()
        },
        {
          id: Date.now().toString() + '2',
          name: `รีสอร์ท ${destination}`,
          address: `456 ถนนรอง ${destination}`,
          rating: 4.2,
          price: '₿1,800/คืน',
          checkIn: checkIn,
          checkOut: checkOut,
          photos: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d'],
          amenities: ['WiFi ฟรี', 'อาหารเช้า', 'สปา'],
          addedAt: new Date().toISOString()
        }
      ];

      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockHotels;
    } catch (error) {
      console.error('Error searching hotels:', error);
      throw new Error('ไม่สามารถค้นหาโรงแรมได้');
    }
  }

  // API Endpoint: Lazada Product Search API via RapidAPI
  // https://lazada-api.p.rapidapi.com/search
  static async searchLazadaItems(keyword: string): Promise<ShoppingItem[]> {
    try {
      // Using mock data for demonstration
      const mockItems: ShoppingItem[] = [
        {
          id: Date.now().toString() + '1',
          name: `${keyword} สำหรับการเดินทาง`,
          price: '₿599',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
          url: 'https://www.lazada.co.th',
          seller: 'Official Store',
          rating: 4.3,
          addedAt: new Date().toISOString()
        },
        {
          id: Date.now().toString() + '2',
          name: `${keyword} พกพาสะดวก`,
          price: '₿299',
          image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30',
          url: 'https://www.lazada.co.th',
          seller: 'Travel Gear',
          rating: 4.1,
          addedAt: new Date().toISOString()
        },
        {
          id: Date.now().toString() + '3',
          name: `${keyword} คุณภาพดี`,
          price: '₿1,299',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
          url: 'https://www.lazada.co.th',
          seller: 'Premium Shop',
          rating: 4.6,
          addedAt: new Date().toISOString()
        }
      ];

      await new Promise(resolve => setTimeout(resolve, 800));
      return mockItems;
    } catch (error) {
      console.error('Error searching Lazada items:', error);
      throw new Error('ไม่สามารถค้นหาสินค้าได้');
    }
  }
}