import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { QuizQuestion } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Lightbulb, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  data: QuizQuestion[];
  onBack: () => void;
  onUpdateScore: (delta: number) => void;
  onFinish: () => void;
}

export default function QuizGame({ data, onBack, onUpdateScore, onFinish }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentQuestion = data[currentIndex];
  const progress = ((currentIndex + 1) / data.length) * 100;

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    setIsAnswered(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      onUpdateScore(5);
      toast.success('ถูกต้อง! +5 คะแนน');
    } else {
      onUpdateScore(-3);
      toast.error('ผิดแล้ว! -3 คะแนน');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < data.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowHint(false);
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl leading-relaxed text-slate-800">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                {currentQuestion.options.map((option, index) => {
                  let variant: "outline" | "default" | "secondary" = "outline";
                  let className = "h-14 justify-start text-lg px-6 transition-all";
                  
                  if (isAnswered) {
                    if (index === currentQuestion.correctAnswer) {
                      className += " bg-green-100 border-green-500 text-green-700 hover:bg-green-100";
                    } else if (index === selectedOption) {
                      className += " bg-red-100 border-red-500 text-red-700 hover:bg-red-100";
                    } else {
                      className += " opacity-50";
                    }
                  } else if (selectedOption === index) {
                    className += " border-blue-500 bg-blue-50 text-blue-700";
                  }

                  return (
                    <Button
                      key={index}
                      variant={variant}
                      className={className}
                      onClick={() => handleOptionSelect(index)}
                      disabled={isAnswered}
                    >
                      <div className="flex items-center w-full">
                        <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-4 text-sm font-bold text-slate-500">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                        {isAnswered && index === currentQuestion.correctAnswer && (
                          <CheckCircle2 className="ml-auto w-5 h-5 text-green-600" />
                        )}
                        {isAnswered && index === selectedOption && index !== currentQuestion.correctAnswer && (
                          <XCircle className="ml-auto w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </Button>
                  );
                })}
              </div>

              {showHint && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm flex gap-2"
                >
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">คำใบ้:</span> {currentQuestion.hint}
                  </div>
                </motion.div>
              )}

              <div className="flex gap-3 pt-4">
                {!isAnswered ? (
                  <>
                    <Button 
                      variant="outline" 
                      className="flex-1 h-12" 
                      onClick={handleHint}
                      disabled={showHint}
                    >
                      <Lightbulb className="w-4 h-4 mr-2" />
                      ใช้ตัวช่วย (-2)
                    </Button>
                    <Button 
                      className="flex-1 h-12 bg-blue-600" 
                      disabled={selectedOption === null}
                      onClick={handleSubmit}
                    >
                      ส่งคำตอบ
                    </Button>
                  </>
                ) : (
                  <Button className="w-full h-12 bg-blue-600" onClick={handleNext}>
                    {currentIndex + 1 === data.length ? 'ดูผลสรุป' : 'ข้อถัดไป'}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
