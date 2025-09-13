import { GoogleGenerativeAI } from '@google/generative-ai';
import { ProvinceResult } from '@/types/travel';

const GEMINI_API_KEY = 'AIzaSyDxOtuESZB_IeWBbaB3aljbLV7hDXtGFRY';

export class GeminiService {
  private static genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

  // API Endpoint: Google Gemini API
  // https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent
  static async getProvinceRecommendations(provinceName: string): Promise<ProvinceResult> {
    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const prompt = `
        สร้างรายการสถานที่ท่องเที่ยวในจังหวัด${provinceName} ประเทศไทย 10 แห่ง
        ตอบกลับในรูปแบบ JSON ดังนี้:
        {
          "name": "${provinceName}",
          "places": [
            {
              "name": "ชื่อสถานที่",
              "description": "คำอธิบายสั้นๆ",
              "type": "ประเภท (วัด/ตลาด/ชายหาด/ภูเขา/อื่นๆ)"
            }
          ]
        }
        
        ให้ข้อมูลเป็นภาษาไทยและเน้นสถานที่ที่มีชื่อเสียงจริงๆ
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const jsonData = JSON.parse(jsonMatch[0]);
        return jsonData;
      }
      
      // Fallback if JSON parsing fails
      return {
        name: provinceName,
        places: [
          {
            name: `สถานที่ท่องเที่ยวยอดนิยมใน${provinceName}`,
            description: 'ไม่สามารถโหลดข้อมูลได้ในขณะนี้',
            type: 'อื่นๆ'
          }
        ]
      };
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw new Error('ไม่สามารถเชื่อมต่อ AI ได้ในขณะนี้');
    }
  }
}