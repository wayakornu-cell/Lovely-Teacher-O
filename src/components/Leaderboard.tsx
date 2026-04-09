import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LeaderboardEntry } from '../types';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Medal, User, Calendar } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export default function Leaderboard({ onBack }: Props) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    // Sort by score (desc) then timestamp (desc)
    const sorted = data.sort((a: LeaderboardEntry, b: LeaderboardEntry) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.timestamp - a.timestamp;
    });
    // Take top 10
    setEntries(sorted.slice(0, 10));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับหน้าหลัก
        </Button>
      </div>

      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-2">
          <Trophy className="w-8 h-8 text-amber-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">อันดับคะแนนสูงสุด</h2>
        <p className="text-slate-500">10 อันดับนักศึกษาที่ทำคะแนนได้ดีที่สุด</p>
      </div>

      <Card className="border-none shadow-lg overflow-hidden">
        <CardContent className="p-0">
          {entries.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              ยังไม่มีข้อมูลคะแนนในขณะนี้
            </div>
          ) : (
            <div className="divide-y">
              {entries.map((entry, index) => (
                <motion.div
                  key={`${entry.studentId}-${entry.timestamp}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center p-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="w-10 flex justify-center">
                    {index === 0 && <Medal className="w-6 h-6 text-amber-500" />}
                    {index === 1 && <Medal className="w-6 h-6 text-slate-400" />}
                    {index === 2 && <Medal className="w-6 h-6 text-amber-700" />}
                    {index > 2 && <span className="font-bold text-slate-400">{index + 1}</span>}
                  </div>
                  
                  <div className="flex-1 ml-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="font-bold text-slate-700">{entry.studentId}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(entry.timestamp).toLocaleDateString('th-TH')}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-black text-blue-600">
                      {entry.score}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                      คะแนน
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="bg-slate-100 p-4 rounded-lg text-center text-sm text-slate-500 italic">
        * ข้อมูลคะแนนจะถูกบันทึกไว้ในเครื่องของคุณเท่านั้น
      </div>
    </div>
  );
}
