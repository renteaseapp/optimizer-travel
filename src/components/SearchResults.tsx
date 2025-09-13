import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Plus, MapPin, Star, Clock, Phone, Globe, Plane, Calendar, Hotel as HotelIcon, ShoppingBag } from 'lucide-react';

interface SearchResultsProps {
  results: any[];
  type: 'places' | 'flights' | 'hotels' | 'shopping';
  loading: boolean;
  onPreview: (item: any) => void;
  onAdd: (item: any) => void;
}

const SearchResults = ({ results, type, loading, onPreview, onAdd }: SearchResultsProps) => {
  const renderPlaceResult = (place: any) => (
    <Card key={place.place_id} className="mb-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-start justify-between">
          <span className="flex-1">{place.name}</span>
          <div className="flex gap-1 ml-2">
            <Button size="sm" variant="ghost" onClick={() => onPreview(place)} className="h-6 w-6 p-0">
              <Eye size={12} />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onAdd(place)} className="h-6 w-6 p-0">
              <Plus size={12} />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-1">
          <div className="flex items-start gap-1">
            <MapPin size={12} className="mt-0.5 text-gray-500" />
            <p className="text-xs text-gray-600">{place.formatted_address}</p>
          </div>
          {place.rating && (
            <div className="flex items-center gap-1">
              <Star size={12} className="text-yellow-500" />
              <span className="text-xs">{place.rating}/5</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const renderFlightResult = (flight: any) => (
    <Card key={flight.id} className="mb-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-start justify-between">
          <span className="flex-1">{flight.airline} {flight.flightNumber}</span>
          <div className="flex gap-1 ml-2">
            <Button size="sm" variant="ghost" onClick={() => onPreview(flight)} className="h-6 w-6 p-0">
              <Eye size={12} />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onAdd(flight)} className="h-6 w-6 p-0">
              <Plus size={12} />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <Plane size={12} className="text-blue-500" />
            <span className="text-xs">{flight.origin} → {flight.destination}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={12} className="text-gray-500" />
            <span className="text-xs">
              {new Date(flight.departureTime).toLocaleTimeString('th-TH', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })} - {new Date(flight.arrivalTime).toLocaleTimeString('th-TH', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-gray-500" />
            <span className="text-xs">{flight.duration}</span>
          </div>
          {flight.price && (
            <Badge variant="secondary" className="text-xs">{flight.price}</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const renderHotelResult = (hotel: any) => (
    <Card key={hotel.id} className="mb-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-start justify-between">
          <span className="flex-1">{hotel.name}</span>
          <div className="flex gap-1 ml-2">
            <Button size="sm" variant="ghost" onClick={() => onPreview(hotel)} className="h-6 w-6 p-0">
              <Eye size={12} />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onAdd(hotel)} className="h-6 w-6 p-0">
              <Plus size={12} />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-1">
          <div className="flex items-start gap-1">
            <HotelIcon size={12} className="mt-0.5 text-gray-500" />
            <p className="text-xs text-gray-600">{hotel.address}</p>
          </div>
          {hotel.rating && (
            <div className="flex items-center gap-1">
              <Star size={12} className="text-yellow-500" />
              <span className="text-xs">{hotel.rating}/5</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar size={12} className="text-gray-500" />
            <span className="text-xs">
              {new Date(hotel.checkIn).toLocaleDateString('th-TH')} - {new Date(hotel.checkOut).toLocaleDateString('th-TH')}
            </span>
          </div>
          {hotel.price && (
            <Badge variant="secondary" className="text-xs">{hotel.price}</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const renderShoppingResult = (item: any) => (
    <Card key={item.id} className="mb-3">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-start justify-between">
          <span className="flex-1">{item.name}</span>
          <div className="flex gap-1 ml-2">
            <Button size="sm" variant="ghost" onClick={() => onPreview(item)} className="h-6 w-6 p-0">
              <Eye size={12} />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onAdd(item)} className="h-6 w-6 p-0">
              <Plus size={12} />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-1">
          {item.image && (
            <img src={item.image} alt={item.name} className="w-full h-20 object-cover rounded" />
          )}
          <div className="flex items-center gap-1">
            <ShoppingBag size={12} className="text-green-500" />
            <span className="text-xs">{item.seller}</span>
          </div>
          {item.rating && (
            <div className="flex items-center gap-1">
              <Star size={12} className="text-yellow-500" />
              <span className="text-xs">{item.rating}/5</span>
            </div>
          )}
          <Badge variant="secondary" className="text-xs">{item.price}</Badge>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">กำลังค้นหา...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-2">🔍</div>
        <p className="text-sm text-gray-600">
          {type === 'places' && 'ค้นหาสถานที่ท่องเที่ยว'}
          {type === 'flights' && 'ค้นหาเที่ยวบิน'}
          {type === 'hotels' && 'ค้นหาโรงแรม'}
          {type === 'shopping' && 'ค้นหาสินค้า'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        ผลการค้นหา ({results.length} รายการ)
      </h3>
      {results.map(result => {
        switch (type) {
          case 'places':
            return renderPlaceResult(result);
          case 'flights':
            return renderFlightResult(result);
          case 'hotels':
            return renderHotelResult(result);
          case 'shopping':
            return renderShoppingResult(result);
          default:
            return null;
        }
      })}
    </div>
  );
};

export default SearchResults;