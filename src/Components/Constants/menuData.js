import { Users, ClipboardCheck, Calendar, FileText, Newspaper, BookOpen, Settings, Sliders } from 'lucide-react';

export const MENU_ITEMS = [{ id: 1, label: 'Attendance', path: '/attendance', icon: Users, color: 'bg-red-500' },
  { id: 2, label: 'Class List', path: '/class-list', icon: ClipboardCheck, color: 'bg-emerald-500' },
  { id: 3, label: 'Timetable', path: '/timetable', icon: Calendar, color: 'bg-pink-500' },
  { id: 4, label: 'Exam', path: '/exam', icon: FileText, color: 'bg-blue-500' },
  { id: 5, label: 'Calendar', path: '/calendar', icon: Calendar, color: 'bg-orange-500' },
  { id: 6, label: 'News', path: '/news', icon: Newspaper, color: 'bg-green-500' },
  { id: 7, label: 'Homework', path: '/homework', icon: BookOpen, color: 'bg-purple-500' },
  { id: 8, label: 'Exam Result', path: '/result', icon: FileText, color: 'bg-indigo-500' },
  { id: 9, label: 'Settings', path: '/settings', icon: Settings, color: 'bg-red-400' },
  { id: 10, label: 'Configuration', path: '/config', icon: Sliders, color: 'bg-teal-500' },
]; 