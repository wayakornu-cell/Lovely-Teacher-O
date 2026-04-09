import { useState, useEffect, FormEvent } from 'react';
import { GameMode, Student, LeaderboardEntry, MatchingItem, QuizQuestion, FillInBlanksQuestion } from './types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  Trophy, 
  BookOpen, 
  Settings, 
  User, 
  ChevronRight, 
  LogOut,
  Gamepad2,
  CheckCircle2,
  HelpCircle,
  Type,
  Lock
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';

// Game Components
import MatchingGame from './components/MatchingGame';
import QuizGame from './components/QuizGame';
import FillInBlanks from './components/FillInBlanks';
import Leaderboard from './components/Leaderboard';
import AdminPanel from './components/AdminPanel';

// Data helpers
import { 
  loadData, 
  defaultMatchingData, 
  defaultQuizQuestions, 
  defaultFillInBlanksData 
} from './data';

export default function App() {
  const [mode, setMode] = useState<GameMode>('menu');
  const [studentId, setStudentId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [score, setScore] = useState(50);
  const [completedGames, setCompletedGames] = useState<Set<string>>(new Set());
  
  // Admin states
  const [isAdminDialogOpen, setIsAdminDialogOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  // Dynamic Data
  const [matchingData, setMatchingData] = useState<MatchingItem[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [fillInBlanksData, setFillInBlanksData] = useState<FillInBlanksQuestion[]>([]);

  useEffect(() => {
    const savedId = localStorage.getItem('studentId');
    if (savedId) {
      setStudentId(savedId);
      setIsLoggedIn(true);
    }
    
    // Initial data load
    refreshData();
  }, []);

  const refreshData = () => {
    setMatchingData(loadData('matchingData', defaultMatchingData));
    setQuizQuestions(loadData('quizQuestions', defaultQuizQuestions));
    setFillInBlanksData(loadData('fillInBlanksData', defaultFillInBlanksData));
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (studentId.trim().length < 5) {
      toast.error('กรุณากรอกรหัสนักศึกษาที่ถูกต้อง');
      return;
    }
    localStorage.setItem('studentId', studentId);
    setIsLoggedIn(true);
    toast.success('ยินดีต้อนรับเข้าสู่ระบบ');
  };

  const handleLogout = () => {
    localStorage.removeItem('studentId');
    setIsLoggedIn(false);
    setStudentId('');
    setMode('menu');
    setScore(50);
    setCompletedGames(new Set());
  };

  const updateScore = (delta: number) => {
    setScore(prev => prev + delta);
  };

  const finishGame = (gameId: string) => {
    setCompletedGames(prev => new Set(prev).add(gameId));
    setMode('menu');
    
    // Save to leaderboard
    const entry: LeaderboardEntry = {
      studentId,
      score,
      timestamp: Date.now()
    };
    const leaderboard: LeaderboardEntry[] = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    leaderboard.push(entry);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
  };

  const handleAdminAuth = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword === '0123') {
      setIsAdminDialogOpen(false);
      setAdminPassword('');
      setMode('admin');
      toast.success('เข้าสู่โหมดผู้ดูแลระบบ');
    } else {
      toast.error('รหัสผ่านไม่ถูกต้อง');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-600 to-indigo-900">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="glass-card border-none shadow-2xl">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Wrench className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-slate-800">AutoTech Master</CardTitle>
              <CardDescription>สื่อการเรียนรู้ปฏิบัติงานช่างยนต์เบื้องต้น</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="studentId">รหัสนักศึกษา</Label>
                  <Input 
                    id="studentId" 
                    placeholder="กรอกรหัสนักศึกษาของคุณ" 
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="h-12 text-lg"
                  />
                </div>
                <Button type="submit" className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700">
                  เข้าสู่บทเรียน
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
        <Toaster position="top-center" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-lg hidden sm:inline">AutoTech Master</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs text-slate-500">คะแนนสะสม</span>
              <Badge variant="secondary" className="text-lg font-bold text-blue-600">
                {score}
              </Badge>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsAdminDialogOpen(true)}>
              <Settings className="w-5 h-5 text-slate-500" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="w-5 h-5 text-slate-500" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <AnimatePresence mode="wait">
          {mode === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">เลือกเกมการเรียนรู้</h2>
                <Button variant="outline" size="sm" onClick={() => setMode('leaderboard')}>
                  <Trophy className="w-4 h-4 mr-2" />
                  อันดับคะแนน
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Game 1 */}
                <GameCard 
                  title="จับคู่เครื่องยนต์"
                  description="จับคู่ภาพการทำงานของเครื่องยนต์ 2 จังหวะ และ 4 จังหวะ"
                  icon={<Gamepad2 className="w-6 h-6" />}
                  color="bg-orange-500"
                  completed={completedGames.has('matching')}
                  onClick={() => setMode('matching')}
                />

                {/* Game 2 */}
                <GameCard 
                  title="ตอบคำถามช่างยนต์"
                  description="ทดสอบความรู้การบำรุงรักษารถยนต์เบื้องต้น"
                  icon={<HelpCircle className="w-6 h-6" />}
                  color="bg-blue-500"
                  completed={completedGames.has('quiz')}
                  onClick={() => setMode('quiz')}
                />

                {/* Game 3 */}
                <GameCard 
                  title="เติมคำศัพท์เทคนิค"
                  description="ฝึกฝนคำศัพท์เฉพาะทางช่างยนต์"
                  icon={<Type className="w-6 h-6" />}
                  color="bg-green-500"
                  completed={completedGames.has('fill-in-blanks')}
                  onClick={() => setMode('fill-in-blanks')}
                />
              </div>

              <Card className="bg-blue-50 border-blue-100">
                <CardContent className="p-4 flex gap-4 items-start">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900">กติกาการเล่น</h3>
                    <ul className="text-sm text-blue-700 space-y-1 mt-1">
                      <li>• เริ่มต้นที่ 50 คะแนน</li>
                      <li>• ตอบถูก +5 คะแนน</li>
                      <li>• ตอบผิด -3 คะแนน</li>
                      <li>• ใช้ตัวช่วย -2 คะแนน</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {mode === 'matching' && (
            <MatchingGame 
              data={matchingData}
              onBack={() => setMode('menu')} 
              onUpdateScore={updateScore}
              onFinish={() => finishGame('matching')}
            />
          )}

          {mode === 'quiz' && (
            <QuizGame 
              data={quizQuestions}
              onBack={() => setMode('menu')} 
              onUpdateScore={updateScore}
              onFinish={() => finishGame('quiz')}
            />
          )}

          {mode === 'fill-in-blanks' && (
            <FillInBlanks 
              data={fillInBlanksData}
              onBack={() => setMode('menu')} 
              onUpdateScore={updateScore}
              onFinish={() => finishGame('fill-in-blanks')}
            />
          )}

          {mode === 'leaderboard' && (
            <Leaderboard onBack={() => setMode('menu')} />
          )}

          {mode === 'admin' && (
            <AdminPanel onBack={() => {
              refreshData();
              setMode('menu');
            }} />
          )}
        </AnimatePresence>
      </main>

      {/* Admin Auth Dialog */}
      <Dialog open={isAdminDialogOpen} onOpenChange={setIsAdminDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              เข้าสู่โหมดผู้ดูแลระบบ
            </DialogTitle>
            <DialogDescription>
              กรุณากรอกรหัสผ่านเพื่อจัดการข้อมูลในระบบ
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdminAuth}>
            <div className="py-4">
              <Label htmlFor="adminPass">รหัสผ่าน</Label>
              <Input 
                id="adminPass" 
                type="password" 
                placeholder="0000" 
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="mt-2"
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsAdminDialogOpen(false)}>ยกเลิก</Button>
              <Button type="submit" className="bg-blue-600">ยืนยัน</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Toaster position="top-center" />
    </div>
  );
}

function GameCard({ title, description, icon, color, onClick, completed }: any) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all group overflow-hidden relative"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        
        {completed && (
          <div className="absolute top-4 right-4 text-green-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        )}
        
        <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
          เริ่มเล่นเลย
          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </CardContent>
    </Card>
  );
}
