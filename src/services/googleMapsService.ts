import { GooglePlaceResult } from '@/types/travel';

const GOOGLE_MAPS_API_KEY = 'AIzaSyBph4Z7Pj0rEq9oe5xGi-8eY24ogZlw3GY';

export class GoogleMapsService {
  private static service: google.maps.places.PlacesService | null = null;
  private static map: google.maps.Map | null = null;

  static async initializeService(mapElement: HTMLElement): Promise<void> {
    await new Promise<void>((resolve) => {
      if (!window.google) {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&language=th`;
        script.onload = () => resolve();
        document.head.appendChild(script);
      } else {
        resolve();
      }
    });

    this.map = new google.maps.Map(mapElement, {
      center: { lat: 13.7563, lng: 100.5018 }, // Bangkok
      zoom: 6
    });

    this.service = new google.maps.places.PlacesService(this.map);
  }

  // API Endpoint: Google Places API - Text Search
  // https://maps.googleapis.com/maps/api/place/textsearch/json
  static async searchPlaces(query: string, location?: { lat: number; lng: number }): Promise<GooglePlaceResult[]> {
    return new Promise((resolve, reject) => {
      if (!this.service) {
        reject(new Error('Places service not initialized'));
        return;
      }

      const request: google.maps.places.TextSearchRequest = {
        query: query + ' ประเทศไทย',
        location: location ? new google.maps.LatLng(location.lat, location.lng) : undefined,
        radius: location ? 50000 : undefined
      };

      this.service.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const mappedResults: GooglePlaceResult[] = results.slice(0, 10).map(place => ({
            place_id: place.place_id!,
            name: place.name!,
            formatted_address: place.formatted_address!,
            geometry: {
              location: {
                lat: place.geometry!.location!.lat(),
                lng: place.geometry!.location!.lng()
              }
            },
            rating: place.rating,
            photos: place.photos?.map(photo => ({ photo_reference: photo.getUrl() })),
            opening_hours: place.opening_hours ? { weekday_text: [] } : undefined,
            website: place.website,
            formatted_phone_number: place.international_phone_number
          }));
          resolve(mappedResults);
        } else {
          reject(new Error(`Places search failed: ${status}`));
        }
      });
    });
  }

  // API Endpoint: Google Places API - Place Details
  // https://maps.googleapis.com/maps/api/place/details/json
  static async getPlaceDetails(placeId: string): Promise<GooglePlaceResult | null> {
    return new Promise((resolve, reject) => {
      if (!this.service) {
        reject(new Error('Places service not initialized'));
        return;
      }

      const request: google.maps.places.PlaceDetailsRequest = {
        placeId: placeId,
        fields: ['name', 'formatted_address', 'geometry', 'rating', 'photos', 'opening_hours', 'website', 'international_phone_number']
      };

      this.service.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && place) {
          const result: GooglePlaceResult = {
            place_id: placeId,
            name: place.name!,
            formatted_address: place.formatted_address!,
            geometry: {
              location: {
                lat: place.geometry!.location!.lat(),
                lng: place.geometry!.location!.lng()
              }
            },
            rating: place.rating,
            photos: place.photos?.map(photo => ({ photo_reference: photo.getUrl() })),
            opening_hours: place.opening_hours ? { weekday_text: place.opening_hours.weekday_text } : undefined,
            website: place.website,
            formatted_phone_number: place.international_phone_number
          };
          resolve(result);
        } else {
          resolve(null);
        }
      });
    });
  }

  static getMap(): google.maps.Map | null {
    return this.map;
  }
}