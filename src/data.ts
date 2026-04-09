import { MatchingItem, QuizQuestion, FillInBlanksQuestion } from './types';

export const defaultMatchingData: MatchingItem[] = [
  { id: 'm1-img', type: 'image', content: 'https://picsum.photos/seed/engine2stroke/200/200', pairId: 'm1' },
  { id: 'm1-txt', type: 'text', content: 'เครื่องยนต์ 2 จังหวะ', pairId: 'm1' },
  { id: 'm2-img', type: 'image', content: 'https://picsum.photos/seed/engine4stroke/200/200', pairId: 'm2' },
  { id: 'm2-txt', type: 'text', content: 'เครื่องยนต์ 4 จังหวะ', pairId: 'm2' },
  { id: 'm3-img', type: 'image', content: 'https://picsum.photos/seed/gasoline/200/200', pairId: 'm3' },
  { id: 'm3-txt', type: 'text', content: 'เครื่องยนต์เบนซิน', pairId: 'm3' },
  { id: 'm4-img', type: 'image', content: 'https://picsum.photos/seed/diesel/200/200', pairId: 'm4' },
  { id: 'm4-txt', type: 'text', content: 'เครื่องยนต์ดีเซล', pairId: 'm4' },
];

export const defaultQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'ควรเปลี่ยนน้ำมันเครื่องทุกๆ กี่กิโลเมตร (โดยประมาณ)?',
    options: ['1,000 กม.', '5,000 - 10,000 กม.', '20,000 กม.', '50,000 กม.'],
    correctAnswer: 1,
    hint: 'ระยะทางที่เหมาะสมสำหรับการบำรุงรักษาทั่วไป',
  },
  {
    id: 'q2',
    question: 'สัญญาณไฟเตือนรูป "กาน้ำมัน" บนแผงหน้าปัดหมายถึงอะไร?',
    options: ['น้ำมันเชื้อเพลิงใกล้หมด', 'ความดันน้ำมันเครื่องต่ำ', 'อุณหภูมิเครื่องยนต์สูง', 'แบตเตอรี่เสื่อม'],
    correctAnswer: 1,
    hint: 'เกี่ยวข้องกับระบบหล่อลื่นเครื่องยนต์',
  },
  {
    id: 'q3',
    question: 'การตรวจเช็คลมยางควรทำบ่อยแค่ไหน?',
    options: ['ปีละครั้ง', 'ทุกๆ 6 เดือน', 'อย่างน้อยเดือนละครั้ง', 'เมื่อยางแบนเท่านั้น'],
    correctAnswer: 2,
    hint: 'เพื่อความปลอดภัยและประหยัดน้ำมัน',
  },
];

export const defaultFillInBlanksData: FillInBlanksQuestion[] = [
  {
    id: 'f1',
    sentence: 'อุปกรณ์ที่ทำหน้าที่จุดระเบิดในเครื่องยนต์เบนซินคือ [blank]',
    answer: 'หัวเทียน',
    hint: 'Spark Plug',
  },
  {
    id: 'f2',
    sentence: 'ระบบที่ทำหน้าที่ระบายความร้อนออกจากเครื่องยนต์คือระบบ [blank]',
    answer: 'หล่อเย็น',
    hint: 'Cooling System',
  },
  {
    id: 'f3',
    sentence: 'ชิ้นส่วนที่เคลื่อนที่ขึ้นลงภายในกระบอกสูบเรียกว่า [blank]',
    answer: 'ลูกสูบ',
    hint: 'Piston',
  },
];

export const loadData = <T>(key: string, defaultValue: T): T => {
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error(`Error parsing ${key} from localStorage`, e);
    }
  }
  return defaultValue;
};

export const saveData = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};
