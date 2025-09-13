import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { GeminiService } from '@/services/geminiService';
import { ProvinceResult } from '@/types/travel';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Plus } from 'lucide-react';

interface RandomProvinceWheelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const provinces = [
  'กรุงเทพมหานคร', 'เชียงใหม่', 'เชียงราย', 'ภูเก็ต', 'สุราษฎร์ธานี', 'กระบี่',
  'พังงา', 'ระนอง', 'ชุมพร', 'ประจวบคีรีขันธ์', 'เพชรบุรี', 'ราชบุรี',
  'กาญจนบุรี', 'สุพรรณบุรี', 'นครปฐม', 'สมุทรสาคร', 'สมุทรสงคราม', 'อยุธยา',
  'ลพบุรี', 'สิงห์บุรี', 'ชัยนาท', 'สระบุรี', 'นครนายก', 'ปทุมธานี',
  'พระนครศรีอยุธยา', 'อ่างทอง', 'นครสวรรค์', 'อุทัยธานี', 'กำแพงเพชร', 'ตาก',
  'สุโขทัย', 'พิษณุโลก', 'พิจิตร', 'เพชรบูรณ์', 'หนองคาย', 'เลย', 'อุดรธานี',
  'นครพนม', 'สกลนคร', 'บึงกาฬ', 'มุกดาหาร', 'ยโสธร', 'อำนาจเจริญ',
  'ศรีสะเกษ', 'อุบลราชธานี', 'สุรินทร์', 'บุรีรัมย์', 'นครราชสีมา', 'ชัยภูมิ',
  'ขอนแก่น', 'กาฬสินธุ์', 'มหาสารคาม', 'ร้อยเอ็ด', 'จันทบุรี', 'ตราด',
  'ฉะเชิงเทรา', 'ปราจีนบุรี', 'นครนายก', 'สระแก้ว', 'ระยอง', 'ชลบุรี',
  'สมุทรปราการ', 'นนทบุรี', 'ปทุมธานี', 'ลำปาง', 'ลำพูน', 'แม่ฮ่องสอน',
  'น่าน', 'พะเยา', 'แพร่', 'อุตรดิตถ์', 'นครศรีธรรมราช', 'พัทลุง',
  'สงขลา', 'สตูล', 'ตรัง', 'นราธิวาส', 'ปัตตานี', 'ยะลา'
];

const RandomProvinceWheel = ({ open, onOpenChange }: RandomProvinceWheelProps) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [provinceData, setProvinceData] = useState<ProvinceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const spinWheel = async () => {
    setIsSpinning(true);
    setSelectedProvince('');
    setProvinceData(null);
    
    // Simulate wheel spinning
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const randomProvince = provinces[Math.floor(Math.random() * provinces.length)];
    setSelectedProvince(randomProvince);
    setIsSpinning(false);
    
    // Get recommendations from Gemini
    setLoading(true);
    try {
      const data = await GeminiService.getProvinceRecommendations(randomProvince);
      setProvinceData(data);
    } catch (error) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลจังหวัดได้",
        variant: "destructive"
      });
    }
    setLoading(false);
  };

  const reset = () => {
    setSelectedProvince('');
    setProvinceData(null);
    setIsSpinning(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center">🎲 สุ่มจังหวัดท่องเที่ยว</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Wheel */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg"
              animate={isSpinning ? { rotate: 360 * 5 } : {}}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              {selectedProvince ? selectedProvince : (isSpinning ? "กำลังสุ่ม..." : "🌍")}
            </motion.div>

            <div className="flex gap-3">
              <Button onClick={spinWheel} disabled={isSpinning} className="px-8">
                {isSpinning ? "กำลังสุ่ม..." : "สุ่มจังหวัด"}
              </Button>
              {selectedProvince && (
                <Button onClick={reset} variant="outline">
                  สุ่มใหม่
                </Button>
              )}
            </div>
          </div>

          {/* Results */}
          <AnimatePresence>
            {selectedProvince && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-blue-600 mb-2">
                    🎉 จังหวัด{selectedProvince}
                  </h3>
                  <p className="text-gray-600">สถานที่ท่องเที่ยวแนะนำ</p>
                </div>

                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                    <p>กำลังโหลดข้อมูล...</p>
                  </div>
                ) : provinceData ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                    {provinceData.places.map((place, index) => (
                      <Card key={index} className="text-sm">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex items-start justify-between">
                            <span>{place.name}</span>
                            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                              <Plus size={14} />
                            </Button>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex items-center gap-1 mb-1">
                            <MapPin size={12} />
                            <span className="text-xs text-blue-600">{place.type}</span>
                          </div>
                          <p className="text-xs text-gray-600">{place.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RandomProvinceWheel;