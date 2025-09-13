import { useState, useEffect } from 'react';
import { Plus, Dice6, Calendar, MapPin, Trash2, Share, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { StorageService } from '@/services/storageService';
import { TravelCollection } from '@/types/travel';
import CreateCollectionDialog from '@/components/CreateCollectionDialog';
import RandomProvinceWheel from '@/components/RandomProvinceWheel';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [collections, setCollections] = useState<TravelCollection[]>([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showRandomWheel, setShowRandomWheel] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = () => {
    const data = StorageService.getAllCollections();
    setCollections(data);
  };

  const handleCreateCollection = (collection: TravelCollection) => {
    StorageService.saveCollection(collection);
    loadCollections();
    setShowCreateDialog(false);
    toast({
      title: "สร้างคอลเลกชันสำเร็จ",
      description: `คอลเลกชัน "${collection.name}" ถูกสร้างแล้ว`
    });
  };

  const handleDeleteCollection = (id: string) => {
    if (window.confirm('คุณต้องการลบคอลเลกชันนี้หรือไม่?')) {
      StorageService.deleteCollection(id);
      loadCollections();
      toast({
        title: "ลบคอลเลกชันสำเร็จ",
        description: "คอลเลกชันถูกลบแล้ว"
      });
    }
  };

  const handleShareCollection = (id: string) => {
    const jsonData = StorageService.exportCollection(id);
    navigator.clipboard.writeText(jsonData).then(() => {
      toast({
        title: "คัดลอกข้อมูลสำเร็จ",
        description: "ข้อมูลคอลเลกชันถูกคัดลอกไปยังคลิปบอร์ดแล้ว"
      });
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Short Trip': 'bg-blue-500',
      'Road Trip': 'bg-green-500',
      'Family': 'bg-purple-500',
      'Backpacker': 'bg-orange-500',
      'Business': 'bg-gray-500'
    };
    return colors[category as keyof typeof colors] || 'bg-blue-500';
  };

  const getTotalItems = (collection: TravelCollection) => {
    return collection.places.length + collection.flights.length + 
           collection.hotels.length + collection.shopping.length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">🌍 Travel Planner</h1>
            <p className="text-gray-600">จัดการแผนการเดินทางของคุณ</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setShowRandomWheel(true)}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Dice6 size={20} />
              สุ่มจังหวัด
            </Button>
            <Button
              onClick={() => setShowCreateDialog(true)}
              className="flex items-center gap-2"
            >
              <Plus size={20} />
              สร้างคอลเลกชันใหม่
            </Button>
          </div>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <Badge className={`${getCategoryColor(collection.category)} text-white`}>
                      {collection.category}
                    </Badge>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `/collection/${collection.id}`;
                        }}
                      >
                        <Eye size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShareCollection(collection.id);
                        }}
                      >
                        <Share size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCollection(collection.id);
                        }}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{collection.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={16} />
                      {formatDate(collection.startDate)} - {formatDate(collection.endDate)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} />
                      {getTotalItems(collection)} รายการ
                    </div>
                    <div className="text-xs text-gray-500">
                      อัปเดตล่าสุด: {formatDate(collection.updatedAt)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {collections.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-6xl mb-4">✈️</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">ยังไม่มีคอลเลกชัน</h2>
            <p className="text-gray-500 mb-6">เริ่มต้นสร้างแผนการเดินทางแรกของคุณ</p>
            <Button onClick={() => setShowCreateDialog(true)} className="px-8 py-3">
              <Plus size={20} className="mr-2" />
              สร้างคอลเลกชันแรก
            </Button>
          </motion.div>
        )}
      </div>

      {/* Dialogs */}
      <CreateCollectionDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onCreateCollection={handleCreateCollection}
      />

      <RandomProvinceWheel
        open={showRandomWheel}
        onOpenChange={setShowRandomWheel}
      />
    </div>
  );
};

export default Dashboard;