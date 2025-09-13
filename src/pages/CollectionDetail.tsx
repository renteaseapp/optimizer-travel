import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, MapPin, Plane, Hotel, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { StorageService } from '@/services/storageService';
import { GoogleMapsService } from '@/services/googleMapsService';
import { RapidApiService } from '@/services/rapidApiService';
import { TravelCollection, Place, Flight, Hotel as HotelType, ShoppingItem } from '@/types/travel';
import MapComponent from '@/components/MapComponent';
import SearchResults from '@/components/SearchResults';
import TimelinePlanner from '@/components/TimelinePlanner';
import ItemPreviewModal from '@/components/ItemPreviewModal';

const CollectionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  

  const [collection, setCollection] = useState<TravelCollection | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'places' | 'flights' | 'hotels' | 'shopping'>('places');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Flight search state
  const [flightSearch, setFlightSearch] = useState({
    origin: '',
    destination: '',
    date: ''
  });

  // Hotel search state
  const [hotelSearch, setHotelSearch] = useState({
    destination: '',
    checkIn: '',
    checkOut: ''
  });

  useEffect(() => {
    if (id) {
      const data = StorageService.getCollectionById(id);
      if (data) {
        setCollection(data);
      } else {
        toast({
          title: "ไม่พบคอลเลกชัน",
          description: "คอลเลกชันที่ค้นหาไม่มีอยู่",
          variant: "destructive"
        });
        navigate('/');
      }
    }
  }, [id, navigate, toast]);


  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    try {
      if (activeTab === 'places') {
        const results = await GoogleMapsService.searchPlaces(searchQuery);
        setSearchResults(results);
      } else if (activeTab === 'flights') {
        if (!flightSearch.origin || !flightSearch.destination || !flightSearch.date) {
          toast({
            title: "กรุณากรอกข้อมูลให้ครบ",
            description: "กรุณากรอกต้นทาง ปลายทาง และวันเดินทาง",
            variant: "destructive"
          });
          return;
        }
        const results = await RapidApiService.searchFlights(
          flightSearch.origin,
          flightSearch.destination,
          flightSearch.date
        );
        setSearchResults(results);
      } else if (activeTab === 'hotels') {
        if (!hotelSearch.destination || !hotelSearch.checkIn || !hotelSearch.checkOut) {
          toast({
            title: "กรุณากรอกข้อมูลให้ครบ",
            description: "กรุณากรอกจุดหมาย วันเข้าพัก และวันออก",
            variant: "destructive"
          });
          return;
        }
        const results = await RapidApiService.searchHotels(
          hotelSearch.destination,
          hotelSearch.checkIn,
          hotelSearch.checkOut
        );
        setSearchResults(results);
      } else if (activeTab === 'shopping') {
        const results = await RapidApiService.searchLazadaItems(searchQuery);
        setSearchResults(results);
      }
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถค้นหาได้ในขณะนี้",
        variant: "destructive"
      });
    }
    setSearchLoading(false);
  };

  const handlePreviewItem = (item: any) => {
    setSelectedItem(item);
    setShowPreviewModal(true);
  };

  const handleAddItem = (item: any) => {
    if (!collection) return;

    const updatedCollection = { ...collection };
    
    if (activeTab === 'places') {
      const place: Place = {
        id: Date.now().toString(),
        placeId: item.place_id,
        name: item.name,
        address: item.formatted_address,
        lat: item.geometry.location.lat,
        lng: item.geometry.location.lng,
        rating: item.rating,
        photos: item.photos?.map((p: any) => p.photo_reference),
        openingHours: item.opening_hours?.weekday_text,
        website: item.website,
        phoneNumber: item.formatted_phone_number,
        addedAt: new Date().toISOString()
      };
      updatedCollection.places.push(place);
    } else if (activeTab === 'flights') {
      updatedCollection.flights.push(item);
    } else if (activeTab === 'hotels') {
      updatedCollection.hotels.push(item);
    } else if (activeTab === 'shopping') {
      updatedCollection.shopping.push(item);
    }

    StorageService.saveCollection(updatedCollection);
    setCollection(updatedCollection);
    
    toast({
      title: "เพิ่มรายการสำเร็จ",
      description: `เพิ่ม ${item.name} ลงในคอลเลกชันแล้ว`
    });
  };

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/')}>
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{collection.name}</h1>
              <p className="text-gray-600">
                {new Date(collection.startDate).toLocaleDateString('th-TH')} - {new Date(collection.endDate).toLocaleDateString('th-TH')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - 3 Column Layout */}
      <div className="max-w-7xl mx-auto p-4 grid grid-cols-12 gap-6 h-[calc(100vh-120px)]">
        
        {/* Left Column - Timeline Planner */}
        <div className="col-span-3 bg-white rounded-lg shadow-sm p-4 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">📅 แผนรายวัน</h2>
          <TimelinePlanner collection={collection} onUpdateCollection={setCollection} />
        </div>

        {/* Center Column - Map & Search */}
        <div className="col-span-6 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="h-full flex flex-col">
            {/* Search Bar */}
            <div className="p-4 border-b">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    placeholder={activeTab === 'places' ? "ค้นหาสถานที่..." : 
                                activeTab === 'shopping' ? "ค้นหาสินค้า..." : ""}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} disabled={searchLoading}>
                  <Search size={20} />
                </Button>
              </div>

              {/* Flight Search Form */}
              {activeTab === 'flights' && (
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <Input
                    placeholder="ต้นทาง"
                    value={flightSearch.origin}
                    onChange={(e) => setFlightSearch(prev => ({ ...prev, origin: e.target.value }))}
                  />
                  <Input
                    placeholder="ปลายทาง"
                    value={flightSearch.destination}
                    onChange={(e) => setFlightSearch(prev => ({ ...prev, destination: e.target.value }))}
                  />
                  <Input
                    type="date"
                    value={flightSearch.date}
                    onChange={(e) => setFlightSearch(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
              )}

              {/* Hotel Search Form */}
              {activeTab === 'hotels' && (
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <Input
                    placeholder="จุดหมาย"
                    value={hotelSearch.destination}
                    onChange={(e) => setHotelSearch(prev => ({ ...prev, destination: e.target.value }))}
                  />
                  <Input
                    type="date"
                    placeholder="เข้าพัก"
                    value={hotelSearch.checkIn}
                    onChange={(e) => setHotelSearch(prev => ({ ...prev, checkIn: e.target.value }))}
                  />
                  <Input
                    type="date"
                    placeholder="ออก"
                    value={hotelSearch.checkOut}
                    onChange={(e) => setHotelSearch(prev => ({ ...prev, checkOut: e.target.value }))}
                  />
                </div>
              )}
            </div>

            {/* Map */}
            <div className="flex-1">
              <MapComponent
                places={collection.places}
                onPlaceClick={handlePreviewItem}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Search Results & Tabs */}
        <div className="col-span-3 bg-white rounded-lg shadow-sm overflow-hidden">
          <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-4 m-4 mb-0">
              <TabsTrigger value="places" className="p-2">
                <MapPin size={16} />
              </TabsTrigger>
              <TabsTrigger value="flights" className="p-2">
                <Plane size={16} />
              </TabsTrigger>
              <TabsTrigger value="hotels" className="p-2">
                <Hotel size={16} />
              </TabsTrigger>
              <TabsTrigger value="shopping" className="p-2">
                <ShoppingBag size={16} />
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto p-4 pt-2">
              <TabsContent value="places" className="m-0">
                <SearchResults
                  results={searchResults}
                  type="places"
                  loading={searchLoading}
                  onPreview={handlePreviewItem}
                  onAdd={handleAddItem}
                />
              </TabsContent>

              <TabsContent value="flights" className="m-0">
                <SearchResults
                  results={searchResults}
                  type="flights"
                  loading={searchLoading}
                  onPreview={handlePreviewItem}
                  onAdd={handleAddItem}
                />
              </TabsContent>

              <TabsContent value="hotels" className="m-0">
                <SearchResults
                  results={searchResults}
                  type="hotels"
                  loading={searchLoading}
                  onPreview={handlePreviewItem}
                  onAdd={handleAddItem}
                />
              </TabsContent>

              <TabsContent value="shopping" className="m-0">
                <SearchResults
                  results={searchResults}
                  type="shopping"
                  loading={searchLoading}
                  onPreview={handlePreviewItem}
                  onAdd={handleAddItem}
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Preview Modal */}
      <ItemPreviewModal
        open={showPreviewModal}
        onOpenChange={setShowPreviewModal}
        item={selectedItem}
        type={activeTab}
        onAdd={handleAddItem}
      />
    </div>
  );
};

export default CollectionDetail;