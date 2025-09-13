import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Phone, Globe, Plane, Calendar, Clock, Hotel, ShoppingBag, ExternalLink } from 'lucide-react';

interface ItemPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: any;
  type: 'places' | 'flights' | 'hotels' | 'shopping';
  onAdd: (item: any) => void;
}

const ItemPreviewModal = ({ open, onOpenChange, item, type, onAdd }: ItemPreviewModalProps) => {
  if (!item) return null;

  const handleAdd = () => {
    onAdd(item);
    onOpenChange(false);
  };

  const renderPlacePreview = () => (
    <div className="space-y-4">
      {item.photos && item.photos.length > 0 && (
        <img 
          src={item.photos[0]} 
          alt={item.name}
          className="w-full h-48 object-cover rounded-lg"
        />
      )}
      
      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <MapPin size={16} className="text-gray-500 mt-1" />
          <p className="text-sm text-gray-600">{item.formatted_address}</p>
        </div>

        {item.rating && (
          <div className="flex items-center gap-2">
            <Star size={16} className="text-yellow-500" />
            <span className="text-sm">{item.rating}/5</span>
          </div>
        )}

        {item.opening_hours && (
          <div className="space-y-1">
            <h4 className="text-sm font-medium">เวลาเปิด-ปิด</h4>
            <div className="text-sm text-gray-600">
              {item.opening_hours.weekday_text.slice(0, 3).map((hours: string, index: number) => (
                <p key={index}>{hours}</p>
              ))}
            </div>
          </div>
        )}

        {item.formatted_phone_number && (
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-gray-500" />
            <span className="text-sm">{item.formatted_phone_number}</span>
          </div>
        )}

        {item.website && (
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-gray-500" />
            <a 
              href={item.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              เว็บไซต์
            </a>
          </div>
        )}
      </div>
    </div>
  );

  const renderFlightPreview = () => (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium">{item.airline}</span>
          <Badge variant="outline">{item.flightNumber}</Badge>
        </div>
        <div className="text-lg font-bold">
          {item.origin} → {item.destination}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-500" />
          <span className="text-sm">
            {new Date(item.departureTime).toLocaleDateString('th-TH')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Clock size={16} className="text-gray-500" />
          <span className="text-sm">
            {new Date(item.departureTime).toLocaleTimeString('th-TH', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })} - {new Date(item.arrivalTime).toLocaleTimeString('th-TH', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Plane size={16} className="text-gray-500" />
          <span className="text-sm">ระยะเวลาบิน: {item.duration}</span>
        </div>

        {item.price && (
          <div className="text-lg font-bold text-green-600">
            {item.price}
          </div>
        )}
      </div>
    </div>
  );

  const renderHotelPreview = () => (
    <div className="space-y-4">
      {item.photos && item.photos.length > 0 && (
        <img 
          src={item.photos[0]} 
          alt={item.name}
          className="w-full h-48 object-cover rounded-lg"
        />
      )}

      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <Hotel size={16} className="text-gray-500 mt-1" />
          <p className="text-sm text-gray-600">{item.address}</p>
        </div>

        {item.rating && (
          <div className="flex items-center gap-2">
            <Star size={16} className="text-yellow-500" />
            <span className="text-sm">{item.rating}/5</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-500" />
          <span className="text-sm">
            {new Date(item.checkIn).toLocaleDateString('th-TH')} - {new Date(item.checkOut).toLocaleDateString('th-TH')}
          </span>
        </div>

        {item.price && (
          <div className="text-lg font-bold text-green-600">
            {item.price}
          </div>
        )}

        {item.amenities && (
          <div>
            <h4 className="text-sm font-medium mb-2">สิ่งอำนวยความสะดวก</h4>
            <div className="flex flex-wrap gap-1">
              {item.amenities.map((amenity: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderShoppingPreview = () => (
    <div className="space-y-4">
      {item.image && (
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-48 object-cover rounded-lg"
        />
      )}

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <ShoppingBag size={16} className="text-gray-500" />
          <span className="text-sm">{item.seller}</span>
        </div>

        {item.rating && (
          <div className="flex items-center gap-2">
            <Star size={16} className="text-yellow-500" />
            <span className="text-sm">{item.rating}/5</span>
          </div>
        )}

        <div className="text-lg font-bold text-green-600">
          {item.price}
        </div>

        {item.url && (
          <div className="flex items-center gap-2">
            <ExternalLink size={16} className="text-gray-500" />
            <a 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              ดูในเว็บไซต์
            </a>
          </div>
        )}
      </div>
    </div>
  );

  const getTitle = () => {
    switch (type) {
      case 'places': return '📍 ' + item.name;
      case 'flights': return '✈️ ' + item.airline + ' ' + item.flightNumber;
      case 'hotels': return '🏨 ' + item.name;
      case 'shopping': return '🛍️ ' + item.name;
      default: return item.name;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg">{getTitle()}</DialogTitle>
        </DialogHeader>

        {type === 'places' && renderPlacePreview()}
        {type === 'flights' && renderFlightPreview()}
        {type === 'hotels' && renderHotelPreview()}
        {type === 'shopping' && renderShoppingPreview()}

        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ปิด
          </Button>
          <Button onClick={handleAdd}>
            เพิ่มลงคอลเลกชัน
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ItemPreviewModal;