import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MatchingItem, QuizQuestion, FillInBlanksQuestion } from '../types';
import { 
  loadData, 
  saveData, 
  defaultMatchingData, 
  defaultQuizQuestions, 
  defaultFillInBlanksData 
} from '../data';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  Image as ImageIcon, 
  Type, 
  HelpCircle 
} from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: Props) {
  const [matching, setMatching] = useState<MatchingItem[]>([]);
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([]);
  const [fillBlanks, setFillBlanks] = useState<FillInBlanksQuestion[]>([]);

  useEffect(() => {
    setMatching(loadData('matchingData', defaultMatchingData));
    setQuizzes(loadData('quizQuestions', defaultQuizQuestions));
    setFillBlanks(loadData('fillInBlanksData', defaultFillInBlanksData));
  }, []);

  const saveAll = () => {
    saveData('matchingData', matching);
    saveData('quizQuestions', quizzes);
    saveData('fillInBlanksData', fillBlanks);
    toast.success('บันทึกข้อมูลทั้งหมดเรียบร้อยแล้ว');
  };

  // --- Matching Game Management ---
  const addMatchingPair = () => {
    const pairId = `m${Date.now()}`;
    const newItems: MatchingItem[] = [
      { id: `${pairId}-img`, type: 'image', content: 'https://picsum.photos/seed/new/200/200', pairId },
      { id: `${pairId}-txt`, type: 'text', content: 'หัวข้อใหม่', pairId }
    ];
    setMatching([...matching, ...newItems]);
  };

  const updateMatching = (id: string, content: string) => {
    setMatching(matching.map(item => item.id === id ? { ...item, content } : item));
  };

  const deleteMatchingPair = (pairId: string) => {
    setMatching(matching.filter(item => item.pairId !== pairId));
  };

  // --- Quiz Management ---
  const addQuiz = () => {
    const newQuiz: QuizQuestion = {
      id: `q${Date.now()}`,
      question: 'คำถามใหม่?',
      options: ['ตัวเลือก 1', 'ตัวเลือก 2', 'ตัวเลือก 3', 'ตัวเลือก 4'],
      correctAnswer: 0,
      hint: 'คำใบ้ใหม่'
    };
    setQuizzes([...quizzes, newQuiz]);
  };

  const updateQuiz = (id: string, field: keyof QuizQuestion, value: any) => {
    setQuizzes(quizzes.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const updateQuizOption = (quizId: string, optIndex: number, value: string) => {
    setQuizzes(quizzes.map(q => {
      if (q.id === quizId) {
        const newOptions = [...q.options];
        newOptions[optIndex] = value;
        return { ...q, options: newOptions };
      }
      return q;
    }));
  };

  const deleteQuiz = (id: string) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
  };

  // --- Fill in Blanks Management ---
  const addFillBlank = () => {
    const newFB: FillInBlanksQuestion = {
      id: `f${Date.now()}`,
      sentence: 'ประโยคที่มี [blank] อยู่ด้วย',
      answer: 'คำตอบ',
      hint: 'คำใบ้'
    };
    setFillBlanks([...fillBlanks, newFB]);
  };

  const updateFillBlank = (id: string, field: keyof FillInBlanksQuestion, value: string) => {
    setFillBlanks(fillBlanks.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  const deleteFillBlank = (id: string) => {
    setFillBlanks(fillBlanks.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับหน้าหลัก
        </Button>
        <Button onClick={saveAll} className="bg-green-600 hover:bg-green-700">
          <Save className="w-4 h-4 mr-2" />
          บันทึกทั้งหมด
        </Button>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">จัดการข้อมูลระบบ</h2>
        <p className="text-slate-500">แก้ไขเนื้อหาของเกมต่างๆ ในระบบ</p>
      </div>

      <Tabs defaultValue="matching" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="matching" className="gap-2">
            <ImageIcon className="w-4 h-4" />
            <span className="hidden sm:inline">จับคู่เครื่องยนต์</span>
          </TabsTrigger>
          <TabsTrigger value="quiz" className="gap-2">
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">ตอบคำถาม</span>
          </TabsTrigger>
          <TabsTrigger value="fill" className="gap-2">
            <Type className="w-4 h-4" />
            <span className="hidden sm:inline">เติมคำศัพท์</span>
          </TabsTrigger>
        </TabsList>

        {/* Matching Content */}
        <TabsContent value="matching" className="space-y-4 pt-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-700">รายการคู่ภาพและข้อความ</h3>
            <Button size="sm" onClick={addMatchingPair}>
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มคู่ใหม่
            </Button>
          </div>
          <div className="grid gap-4">
            {(Array.from(new Set(matching.map(m => m.pairId))) as string[]).map(pairId => {
              const imgItem = matching.find(m => m.pairId === pairId && m.type === 'image');
              const txtItem = matching.find(m => m.pairId === pairId && m.type === 'text');
              if (!imgItem || !txtItem) return null;

              return (
                <Card key={pairId} className="overflow-hidden">
                  <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="w-full sm:w-32 h-32 bg-slate-100 rounded overflow-hidden relative group">
                      <img src={imgItem.content} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 space-y-3 w-full">
                      <div className="space-y-1">
                        <Label className="text-xs">URL รูปภาพ</Label>
                        <Input 
                          value={imgItem.content} 
                          onChange={(e) => updateMatching(imgItem.id, e.target.value)}
                          placeholder="https://..."
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">ข้อความที่คู่กัน</Label>
                        <Input 
                          value={txtItem.content} 
                          onChange={(e) => updateMatching(txtItem.id, e.target.value)}
                          placeholder="ชื่อเครื่องยนต์..."
                        />
                      </div>
                    </div>
                    <Button variant="destructive" size="icon" onClick={() => deleteMatchingPair(pairId)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Quiz Content */}
        <TabsContent value="quiz" className="space-y-4 pt-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-700">รายการคำถาม</h3>
            <Button size="sm" onClick={addQuiz}>
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มคำถาม
            </Button>
          </div>
          <div className="grid gap-6">
            {quizzes.map((quiz, qIdx) => (
              <Card key={quiz.id}>
                <CardContent className="p-4 space-y-4">
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <Label>คำถามที่ {qIdx + 1}</Label>
                      <Input 
                        value={quiz.question} 
                        onChange={(e) => updateQuiz(quiz.id, 'question', e.target.value)}
                      />
                    </div>
                    <Button variant="destructive" size="icon" onClick={() => deleteQuiz(quiz.id)} className="mt-6">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    {quiz.options.map((opt, oIdx) => (
                      <div key={oIdx} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <Label className="text-xs">ตัวเลือก {oIdx + 1}</Label>
                          <div className="flex items-center gap-1">
                            <input 
                              type="radio" 
                              name={`correct-${quiz.id}`} 
                              checked={quiz.correctAnswer === oIdx}
                              onChange={() => updateQuiz(quiz.id, 'correctAnswer', oIdx)}
                              className="w-3 h-3"
                            />
                            <span className="text-[10px] text-slate-500">คำตอบที่ถูก</span>
                          </div>
                        </div>
                        <Input 
                          value={opt} 
                          onChange={(e) => updateQuizOption(quiz.id, oIdx, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs">คำใบ้</Label>
                    <Input 
                      value={quiz.hint} 
                      onChange={(e) => updateQuiz(quiz.id, 'hint', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Fill in Blanks Content */}
        <TabsContent value="fill" className="space-y-4 pt-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-700">รายการเติมคำ</h3>
            <Button size="sm" onClick={addFillBlank}>
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มโจทย์ใหม่
            </Button>
          </div>
          <div className="grid gap-4">
            {fillBlanks.map((fb, fIdx) => (
              <Card key={fb.id}>
                <CardContent className="p-4 space-y-4">
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <Label>โจทย์ที่ {fIdx + 1} (ใช้ [blank] สำหรับช่องว่าง)</Label>
                      <Input 
                        value={fb.sentence} 
                        onChange={(e) => updateFillBlank(fb.id, 'sentence', e.target.value)}
                      />
                    </div>
                    <Button variant="destructive" size="icon" onClick={() => deleteFillBlank(fb.id)} className="mt-6">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-xs">คำตอบที่ถูกต้อง</Label>
                      <Input 
                        value={fb.answer} 
                        onChange={(e) => updateFillBlank(fb.id, 'answer', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">คำใบ้</Label>
                      <Input 
                        value={fb.hint} 
                        onChange={(e) => updateFillBlank(fb.id, 'hint', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
