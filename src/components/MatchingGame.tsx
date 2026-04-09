import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MatchingItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  data: MatchingItem[];
  onBack: () => void;
  onUpdateScore: (delta: number) => void;
  onFinish: () => void;
}

export default function MatchingGame({ data, onBack, onUpdateScore, onFinish }: Props) {
  const [items, setItems] = useState<MatchingItem[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Shuffle items
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    setItems(shuffled);
  }, [data]);

  const handleSelect = (id: string) => {
    if (isChecking || matched.includes(id) || selected.includes(id)) return;

    const newSelected = [...selected, id];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setIsChecking(true);
      const [id1, id2] = newSelected;
      const item1 = items.find(i => i.id === id1);
      const item2 = items.find(i => i.id === id2);

      if (item1 && item2 && item1.pairId === item2.pairId) {
        // Match!
        setTimeout(() => {
          setMatched(prev => [...prev, id1, id2]);
          setSelected([]);
          setIsChecking(false);
          onUpdateScore(5);
          toast.success('ถูกต้อง! +5 คะแนน');
          
          if (matched.length + 2 === items.length) {
            toast.success('ยินดีด้วย! คุณจับคู่ครบทั้งหมดแล้ว');
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setSelected([]);
          setIsChecking(false);
          onUpdateScore(-3);
          toast.error('ยังไม่ถูกนะ -3 คะแนน');
        }, 800);
      }
    }
  };

  const resetGame = () => {
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setMatched([]);
    setSelected([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับหน้าหลัก
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={resetGame}>
            <RefreshCw className="w-4 h-4 mr-2" />
            เริ่มใหม่
          </Button>
          {matched.length === items.length && items.length > 0 && (
            <Button size="sm" onClick={onFinish} className="bg-green-600 hover:bg-green-700">
              บันทึกคะแนน
            </Button>
          )}
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">จับคู่เครื่องยนต์</h2>
        <p className="text-slate-500">เลือกภาพและข้อความที่สัมพันธ์กัน</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((item) => {
          const isSelected = selected.includes(item.id);
          const isMatched = matched.includes(item.id);

          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: isMatched ? 1 : 1.05 }}
              whileTap={{ scale: isMatched ? 1 : 0.95 }}
            >
              <Card 
                className={`h-32 cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isMatched 
                    ? 'bg-green-50 border-green-200 opacity-60' 
                    : isSelected 
                      ? 'ring-4 ring-blue-500 border-blue-500' 
                      : 'hover:border-blue-300'
                }`}
                onClick={() => handleSelect(item.id)}
              >
                <CardContent className="p-2 h-full flex items-center justify-center text-center">
                  {item.type === 'image' ? (
                    <img 
                      src={item.content} 
                      alt="Engine" 
                      className="max-h-full rounded object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="font-bold text-slate-700">{item.content}</span>
                  )}
                  
                  {isMatched && (
                    <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
