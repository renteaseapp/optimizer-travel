import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TravelCollection, DailyPlan, DailyPlanItem } from '@/types/travel';
import { MapPin, Plane, Hotel, ShoppingBag, Plus, X } from 'lucide-react';
import { StorageService } from '@/services/storageService';
import { useToast } from '@/hooks/use-toast';

interface TimelinePlannerProps {
  collection: TravelCollection;
  onUpdateCollection: (collection: TravelCollection) => void;
}

const TimelinePlanner = ({ collection, onUpdateCollection }: TimelinePlannerProps) => {
  const { toast } = useToast();
  
  // Generate date range
  const startDate = new Date(collection.startDate);
  const endDate = new Date(collection.endDate);
  const dateRange: string[] = [];
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    dateRange.push(new Date(d).toISOString().split('T')[0]);
  }

  const getDailyPlan = (date: string): DailyPlan => {
    return collection.dailyPlans.find(plan => plan.date === date) || {
      date,
      items: []
    };
  };

  const addItemToDay = (date: string, type: string, itemId: string) => {
    const updatedCollection = { ...collection };
    const dailyPlanIndex = updatedCollection.dailyPlans.findIndex(plan => plan.date === date);
    
    const newItem: DailyPlanItem = {
      id: Date.now().toString(),
      type: type as any,
      itemId,
      startTime: '09:00',
      endTime: '10:00'
    };

    if (dailyPlanIndex >= 0) {
      updatedCollection.dailyPlans[dailyPlanIndex].items.push(newItem);
    } else {
      updatedCollection.dailyPlans.push({
        date,
        items: [newItem]
      });
    }

    StorageService.saveCollection(updatedCollection);
    onUpdateCollection(updatedCollection);
    toast({
      title: "เพิ่มกิจกรรมสำเร็จ",
      description: "เพิ่มรายการลงในแผนรายวันแล้ว"
    });
  };

  const removeItemFromDay = (date: string, itemId: string) => {
    const updatedCollection = { ...collection };
    const dailyPlanIndex = updatedCollection.dailyPlans.findIndex(plan => plan.date === date);
    
    if (dailyPlanIndex >= 0) {
      updatedCollection.dailyPlans[dailyPlanIndex].items = 
        updatedCollection.dailyPlans[dailyPlanIndex].items.filter(item => item.id !== itemId);
    }

    StorageService.saveCollection(updatedCollection);
    onUpdateCollection(updatedCollection);
  };

  const getItemDetails = (type: string, itemId: string) => {
    switch (type) {
      case 'place':
        return collection.places.find(p => p.id === itemId);
      case 'flight':
        return collection.flights.find(f => f.id === itemId);
      case 'hotel':
        return collection.hotels.find(h => h.id === itemId);
      case 'shopping':
        return collection.shopping.find(s => s.id === itemId);
      default:
        return null;
    }
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'place':
        return <MapPin size={14} className="text-blue-500" />;
      case 'flight':
        return <Plane size={14} className="text-green-500" />;
      case 'hotel':
        return <Hotel size={14} className="text-purple-500" />;
      case 'shopping':
        return <ShoppingBag size={14} className="text-orange-500" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-4">
      {/* Available Items */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">รายการที่สามารถเพิ่มได้</h3>
        
        {/* Places */}
        {collection.places.length > 0 && (
          <div>
            <h4 className="text-xs font-medium text-gray-600 mb-2">สถานที่ ({collection.places.length})</h4>
            <div className="space-y-1">
              {collection.places.slice(0, 3).map(place => (
                <div key={place.id} className="flex items-center justify-between text-xs p-2 bg-blue-50 rounded">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {place.name}
                  </span>
                  <Button size="sm" variant="ghost" className="h-4 w-4 p-0">
                    <Plus size={10} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Flights */}
        {collection.flights.length > 0 && (
          <div>
            <h4 className="text-xs font-medium text-gray-600 mb-2">เที่ยวบิน ({collection.flights.length})</h4>
            <div className="space-y-1">
              {collection.flights.slice(0, 2).map(flight => (
                <div key={flight.id} className="flex items-center justify-between text-xs p-2 bg-green-50 rounded">
                  <span className="flex items-center gap-1">
                    <Plane size={12} />
                    {flight.flightNumber}
                  </span>
                  <Button size="sm" variant="ghost" className="h-4 w-4 p-0">
                    <Plus size={10} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hotels */}
        {collection.hotels.length > 0 && (
          <div>
            <h4 className="text-xs font-medium text-gray-600 mb-2">โรงแรม ({collection.hotels.length})</h4>
            <div className="space-y-1">
              {collection.hotels.slice(0, 2).map(hotel => (
                <div key={hotel.id} className="flex items-center justify-between text-xs p-2 bg-purple-50 rounded">
                  <span className="flex items-center gap-1">
                    <Hotel size={12} />
                    {hotel.name}
                  </span>
                  <Button size="sm" variant="ghost" className="h-4 w-4 p-0">
                    <Plus size={10} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Daily Timeline */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">แผนรายวัน</h3>
        
        {dateRange.map(date => {
          const dailyPlan = getDailyPlan(date);
          
          return (
            <Card key={date} className="text-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center justify-between">
                  {formatDate(date)}
                  <Badge variant="outline" className="text-xs">
                    {dailyPlan.items.length} กิจกรรม
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {dailyPlan.items.length === 0 ? (
                    <p className="text-xs text-gray-500 italic">ยังไม่มีกิจกรรม</p>
                  ) : (
                    dailyPlan.items.map(item => {
                      const details = getItemDetails(item.type, item.itemId);
                      if (!details) return null;
                      
                      return (
                        <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-2 flex-1">
                            {getItemIcon(item.type)}
                            <div className="flex-1">
                              <div className="text-xs font-medium">{(details as any)?.name || 'Unknown'}</div>
                              <div className="text-xs text-gray-500">
                                {item.startTime} - {item.endTime}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeItemFromDay(date, item.id)}
                            className="h-4 w-4 p-0"
                          >
                            <X size={10} />
                          </Button>
                        </div>
                      );
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TimelinePlanner;