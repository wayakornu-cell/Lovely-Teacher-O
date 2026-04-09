import { useState, FormEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { FillInBlanksQuestion } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Lightbulb, CheckCircle2, XCircle, ChevronRight, Send } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  data: FillInBlanksQuestion[];
  onBack: () => void;
  onUpdateScore: (delta: number) => void;
  onFinish: () => void;
}

export default function FillInBlanks({ data, onBack, onUpdateScore, onFinish }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = data[currentIndex];
  const progress = ((currentIndex + 1) / data.length) * 100;

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim() || isAnswered) return;

    const correct = userInput.trim() === currentQuestion.answer;
    setIsCorrect(correct);
    setIsAnswered(true);

    if (correct) {
      onUpdateScore(5);
      toast.success('ถูกต้อง! +5 คะแนน');
    } else {
      onUpdateScore(-3);
      toast.error(`ยังไม่ถูกนะ คำตอบคือ: ${currentQuestion.answer} (-3 คะแนน)`);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < data.length) {
      setCurrentIndex(prev => prev + 1);
      setUserInput('');
      setIsAnswered(false);
      setShowHint(false);
      setIsCorrect(false);
    } else {
      onFinish();
    }
  };

  const handleHint = () => {
    if (showHint) return;
    setShowHint(true);
    onUpdateScore(-2);
    toast.info('ใช้ตัวช่วย -2 คะแนน');
  };

  // Split sentence to show the blank
  const parts = currentQuestion.sentence.split('[blank]');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับหน้าหลัก
        </Button>
        <div className="text-sm font-medium text-slate-500">
          คำถามที่ {currentIndex + 1} / {data.length}
        </div>
      </div>

      <Progress value={progress} className="h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
        >
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl leading-relaxed text-slate-800 text-center">
                เติมคำในช่องว่างให้ถูกต้อง
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 py-8">
              <div className="text-2xl font-medium text-slate-700 text-center leading-loose">
                {parts[0]}
                <span className="inline-block mx-2 px-4 py-1 border-b-4 border-blue-500 min-w-[120px] text-blue-600 bg-blue-50/50 rounded-t-lg">
                  {isAnswered ? currentQuestion.answer : userInput || '...'}
                </span>
                {parts[1]}
              </div>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <div className="relative">
                  <Input
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="พิมพ์คำตอบที่นี่..."
                    className={`h-14 text-xl text-center pr-12 ${
                      isAnswered 
                        ? isCorrect 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : ''
                    }`}
                    disabled={isAnswered}
                    autoFocus
                  />
                  {!isAnswered && (
                    <Button 
                      type="submit" 
                      size="icon" 
                      className="absolute right-2 top-2 h-10 w-10 bg-blue-600"
                      disabled={!userInput.trim()}
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  )}
                </div>

                {showHint && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm flex gap-2"
                  >
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">คำใบ้:</span> {currentQuestion.hint}
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-3">
                  {!isAnswered ? (
                    <Button 
                      type="button"
                      variant="outline" 
                      className="w-full h-12" 
                      onClick={handleHint}
                      disabled={showHint}
                    >
                      <Lightbulb className="w-4 h-4 mr-2" />
                      ใช้ตัวช่วย (-2)
                    </Button>
                  ) : (
                    <Button className="w-full h-12 bg-blue-600" onClick={handleNext}>
                      {currentIndex + 1 === data.length ? 'ดูผลสรุป' : 'ข้อถัดไป'}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
