import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Building2, Newspaper, Grid3X3, FileText, MessageCircle,
  Search, Clock, Gift, Users, Plane, Briefcase, Headphones,
  ChevronRight, X, Send, Droplets, Wrench, Mail, Calendar,
  Vote, FolderOpen, BookOpen, Shield, FileCheck, ArrowLeft,
  UserPlus, UserCheck, MapPin, Phone, AtSign, PartyPopper,
  Star
} from 'lucide-react';
import {
  societies, birthdays, news, photoReports, newEmployees,
  onVacation, onBusinessTrip, structure,
  waterRequests, maintenanceRequests, meetings, votes
} from './data/mockData';

// ==================== CLOCK COMPONENT ====================
function ClockWidget() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const localTime = time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const moscowOffset = 3;
  const utc = time.getTime() + time.getTimezoneOffset() * 60000;
  const moscow = new Date(utc + moscowOffset * 3600000);
  const moscowTime = moscow.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="bg-gradient-to-br from-[#1CA3C2] to-[#158aa5] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5" />
          <span className="font-semibold text-sm">Время</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-white/70">Местное</p>
            <p className="text-2xl font-bold font-mono">{localTime}</p>
          </div>
          <div>
            <p className="text-xs text-white/70">Москва</p>
            <p className="text-2xl font-bold font-mono">{moscowTime}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SEARCH COMPONENT ====================
function SearchBar() {
  const [query, setQuery] = useState('');
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1CA3C2]" />
      <input
        type="text"
        placeholder="Поиск по корпоративному порталу..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-[#1CA3C2]/20 focus:border-[#1CA3C2] focus:ring-4 focus:ring-[#1CA3C2]/10 outline-none transition-all bg-white shadow-sm text-sm"
      />
    </div>
  );
}

// ==================== EMPLOYEE CARD ====================
function EmployeeCard({ person, onClick }: { person: any; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all flex items-center gap-3"
    >
      <div className="text-2xl">{person.avatar}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-800 truncate">{person.name}</p>
        <p className="text-xs text-gray-500 truncate">{person.department}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-[#1CA3C2] flex-shrink-0" />
    </motion.div>
  );
}

// ==================== EMPLOYEE DETAIL MODAL ====================
function EmployeeDetailModal({ person, onClose, onChat }: { person: any; onClose: () => void; onChat: () => void }) {
  const details = person.fullName ? person : {
    fullName: person.name,
    department: person.department,
    position: person.position,
    email: `${person.name.split(' ')[0].toLowerCase()}@company.ru`,
    phoneInternal: '1234',
    birthday: person.date || '—',
    status: 'На работе',
    colleagues: ['Петров П.П.', 'Сидоров С.С.'],
    manager: 'Директоров Д.Д.',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] p-5 rounded-t-2xl text-white relative">
          <button onClick={onClose} className="absolute top-3 right-3 p-1 hover:bg-white/20 rounded-full">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="text-4xl bg-white/20 rounded-full w-14 h-14 flex items-center justify-center">{person.avatar || '👤'}</div>
            <div>
              <h3 className="font-bold text-lg">{details.fullName}</h3>
              <p className="text-sm text-white/80">{details.position}</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="w-4 h-4 text-[#1CA3C2]" />
            <span className="text-gray-600">{details.department}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <AtSign className="w-4 h-4 text-[#1CA3C2]" />
            <span className="text-gray-600">{details.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-[#1CA3C2]" />
            <span className="text-gray-600">Внутр. {details.phoneInternal}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Gift className="w-4 h-4 text-[#F18700]" />
            <span className="text-gray-600">{details.birthday}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <UserCheck className="w-4 h-4 text-[#1CA3C2]" />
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              details.status === 'На работе' ? 'bg-green-100 text-green-700' :
              details.status === 'Отпуск' ? 'bg-[#F18700]/10 text-[#F18700]' :
              'bg-red-100 text-red-700'
            }`}>{details.status}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Star className="w-4 h-4 text-[#F18700]" />
            <span className="text-gray-600">Руководитель: {details.manager}</span>
          </div>
          <div className="text-sm">
            <p className="text-gray-500 mb-1">Коллеги:</p>
            <div className="flex flex-wrap gap-1">
              {details.colleagues?.map((c: string, i: number) => (
                <span key={i} className="px-2 py-1 bg-[#1CA3C2]/10 text-[#1CA3C2] rounded-full text-xs font-medium">{c}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onChat}
            className="w-full bg-[#1CA3C2] text-white py-2.5 rounded-xl font-medium hover:bg-[#158aa5] transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Написать в чат
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== CHAT MODAL ====================
function ChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Здравствуйте! Чем могу помочь?', from: 'support', time: '10:00' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text: input, from: 'user', time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: 'Ваше обращение принято. Специалист ответит в ближайшее время.', from: 'support', time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl flex flex-col h-[500px]"
      >
        <div className="p-4 border-b flex items-center justify-between bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] text-white rounded-t-2xl">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <span className="font-semibold">Чат</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                msg.from === 'user' ? 'bg-[#1CA3C2] text-white' : 'bg-gray-100 text-gray-800'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-1 ${msg.from === 'user' ? 'text-white/70' : 'text-gray-400'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 border-t flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Введите сообщение..."
            className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#1CA3C2]"
          />
          <button onClick={sendMessage} className="p-2 bg-[#F18700] text-white rounded-lg hover:bg-[#d47600]">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== SUPPORT MODAL ====================
function SupportModal({ onClose }: { onClose: () => void }) {
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] p-5 text-white">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Headphones className="w-5 h-5" />
              Техподдержка
            </h3>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full"><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="p-5">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">✅</div>
              <p className="font-medium text-[#1CA3C2]">Обращение отправлено!</p>
              <p className="text-sm text-gray-500 mt-1">Специалист свяжется с вами в ближайшее время</p>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 block">Заявитель</label>
                <input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#1CA3C2]" />
              </div>
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 block">Описание проблемы</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm h-24 resize-none outline-none focus:border-[#1CA3C2]"
                  placeholder="Опишите вашу проблему..."
                />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                disabled={!description.trim()}
                className="w-full bg-[#F18700] text-white py-2.5 rounded-xl font-medium hover:bg-[#d47600] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Отправить
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== WATER MODAL ====================
function WaterModal({ onClose }: { onClose: () => void }) {
  const [bottles, setBottles] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] p-5 text-white">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2"><Droplets className="w-5 h-5" />Заявка на воду</h3>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full"><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="p-5">
          {submitted ? (
            <div className="text-center py-6"><div className="text-4xl mb-3">💧</div><p className="font-medium text-[#1CA3C2]">Заявка отправлена!</p></div>
          ) : (
            <>
              <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Заявитель</label><input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-[#1CA3C2]" /></div>
              <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Кабинет</label><input defaultValue="305" className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-[#1CA3C2]" /></div>
              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-1 block">Количество бутылей</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setBottles(Math.max(1, bottles - 1))} className="w-9 h-9 rounded-lg bg-[#1CA3C2]/10 text-[#1CA3C2] flex items-center justify-center hover:bg-[#1CA3C2]/20 font-bold">-</button>
                  <span className="text-xl font-bold text-[#1CA3C2]">{bottles}</span>
                  <button onClick={() => setBottles(bottles + 1)} className="w-9 h-9 rounded-lg bg-[#1CA3C2]/10 text-[#1CA3C2] flex items-center justify-center hover:bg-[#1CA3C2]/20 font-bold">+</button>
                </div>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">История обращений</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {waterRequests.map(r => (
                    <div key={r.id} className="flex justify-between text-xs bg-gray-50 px-2 py-1.5 rounded">
                      <span>{r.date} — {r.bottles} бут.</span><span className="text-[#1CA3C2] font-medium">{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => setSubmitted(true)} className="w-full bg-[#F18700] text-white py-2.5 rounded-xl font-medium hover:bg-[#d47600]">Заказать</button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== MAINTENANCE MODAL ====================
function MaintenanceModal({ onClose }: { onClose: () => void }) {
  const [desc, setDesc] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#F18700] to-[#d47600] p-5 text-white">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2"><Wrench className="w-5 h-5" />Хоз. работы</h3>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full"><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="p-5">
          {submitted ? (
            <div className="text-center py-6"><div className="text-4xl mb-3">🔧</div><p className="font-medium text-[#F18700]">Заявка отправлена!</p></div>
          ) : (
            <>
              <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Заявитель</label><input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-[#1CA3C2]" /></div>
              <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Описание задачи</label>
                <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm h-24 resize-none outline-none focus:border-[#1CA3C2]" placeholder="Опишите задачу..." /></div>
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">История обращений</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {maintenanceRequests.map(r => (
                    <div key={r.id} className="text-xs bg-gray-50 px-2 py-1.5 rounded">
                      <div className="flex justify-between"><span>{r.date}</span><span className={r.status === 'Выполнено' ? 'text-[#1CA3C2] font-medium' : 'text-[#F18700] font-medium'}>{r.status}</span></div>
                      <p className="text-gray-600 mt-0.5">{r.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => setSubmitted(true)} disabled={!desc.trim()} className="w-full bg-[#F18700] text-white py-2.5 rounded-xl font-medium hover:bg-[#d47600] disabled:opacity-50">Отправить</button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ==================== SECTION WRAPPER ====================
function SectionCard({ title, icon, children, className = '' }: { title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
      <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
        {icon}
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

// ==================== SOCIETY SELECTOR ====================
function SocietySelector({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="text-xs px-2 py-1 rounded-lg border border-[#1CA3C2]/30 bg-white outline-none focus:border-[#1CA3C2] text-[#1CA3C2] font-medium">
      <option value="all">Все общества</option>
      {societies.map(s => <option key={s} value={s}>{s}</option>)}
    </select>
  );
}

// ==================== APP CARD ====================
function AppCard({ icon, title, desc, onClick, badge, accent = 'teal' }: { icon: React.ReactNode; title: string; desc: string; onClick: () => void; badge?: string; accent?: 'teal' | 'orange' }) {
  const bg = accent === 'orange' ? 'bg-[#F18700]/10 text-[#F18700]' : 'bg-[#1CA3C2]/10 text-[#1CA3C2]';
  return (
    <motion.div whileHover={{ scale: 1.02 }} onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all relative group">
      {badge && <span className="absolute top-3 right-3 text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">new</span>}
      <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>{icon}</div>
      <h4 className="font-semibold text-sm mb-1 text-gray-800">{title}</h4>
      <p className="text-xs text-gray-500">{desc}</p>
    </motion.div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [page, setPage] = useState<'home' | 'company' | 'news' | 'apps' | 'docs'>('home');
  const [chatOpen, setChatOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [waterOpen, setWaterOpen] = useState(false);
  const [maintenanceOpen, setMaintenanceOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [society, setSociety] = useState('all');

  const filterBySociety = (items: any[]) => society === 'all' ? items : items.filter(i => i.society === society);

  const navItems = [
    { id: 'home', label: 'Домой', icon: Home },
    { id: 'company', label: 'Компания', icon: Building2 },
    { id: 'news', label: 'Новости', icon: Newspaper },
    { id: 'apps', label: 'Приложения', icon: Grid3X3 },
    { id: 'docs', label: 'Документы', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* HEADER */}
      <header className="bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <span className="font-bold text-[#1CA3C2] text-sm">СТС</span>
            </div>
            <div>
              <h1 className="font-bold text-white text-lg leading-tight">КорПортал</h1>
              <p className="text-[10px] text-white/70 leading-tight">АО «СТС»</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button key={item.id} onClick={() => setPage(item.id as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  page === item.id ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}>
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
          <button onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#F18700] text-white rounded-xl text-sm font-bold hover:bg-[#d47600] transition-colors shadow-md">
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Чат</span>
          </button>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden flex border-t border-white/20 overflow-x-auto">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setPage(item.id as any)}
              className={`flex-1 min-w-0 px-2 py-2 text-[11px] font-medium flex flex-col items-center gap-0.5 transition-all ${
                page === item.id ? 'text-white bg-white/15' : 'text-white/70'
              }`}>
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {/* ==================== HOME PAGE ==================== */}
          {page === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {/* Search */}
              <div className="mb-6">
                <SearchBar />
              </div>

              {/* Top row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <ClockWidget />
                <SectionCard title="Дни рождения" icon={<Gift className="w-4 h-4 text-[#F18700]" />}>
                  <div className="flex items-center justify-between mb-2">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2 max-h-36 overflow-y-auto">
                    {filterBySociety(birthdays).map(b => (
                      <div key={b.id} className="flex items-center gap-2 text-sm p-1.5 rounded-lg hover:bg-[#1CA3C2]/5 transition-colors">
                        <span className="text-lg">{b.avatar}</span>
                        <div className="min-w-0">
                          <p className="font-medium truncate text-xs">{b.name}</p>
                          <p className="text-[10px] text-[#F18700] font-medium">{b.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
                <SectionCard title="Техподдержка" icon={<Headphones className="w-4 h-4 text-[#F18700]" />}>
                  <p className="text-sm text-gray-600 mb-3">Нужна помощь? Опишите проблему, и мы решим её.</p>
                  <button onClick={() => setSupportOpen(true)}
                    className="w-full bg-[#F18700] text-white py-2.5 rounded-xl text-sm font-bold hover:bg-[#d47600] transition-colors flex items-center justify-center gap-2 shadow-sm">
                    <Headphones className="w-4 h-4" />
                    Связаться с поддержкой
                  </button>
                </SectionCard>
              </div>

              {/* News + Structure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <SectionCard title="Новости" icon={<Newspaper className="w-4 h-4 text-[#1CA3C2]" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                    <button onClick={() => setPage('news')} className="text-xs text-[#1CA3C2] hover:underline font-medium">Все →</button>
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(news).slice(0, 3).map(n => (
                      <div key={n.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#1CA3C2]/5 cursor-pointer transition-colors">
                        <span className="text-xl">{n.image}</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{n.title}</p>
                          <p className="text-[10px] text-gray-400">{n.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Структура Общества" icon={<Users className="w-4 h-4 text-[#1CA3C2]" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="text-sm space-y-1">
                    {structure.map(dept => (
                      <div key={dept.id}>
                        <div className="flex items-center gap-2 font-medium text-gray-800">
                          <ChevronRight className="w-3 h-3 text-[#F18700]" />{dept.name}
                        </div>
                        {dept.children.map(child => (
                          <div key={child.id} className="ml-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <ChevronRight className="w-3 h-3 text-[#1CA3C2]" />{child.name}
                            </div>
                            {child.children.map(sub => (
                              <div key={sub.id} className="ml-4 flex items-center gap-2 text-gray-500 text-xs">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#1CA3C2]" />{sub.name}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </div>

              {/* Employees sections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <SectionCard title="Новые работники" icon={<UserPlus className="w-4 h-4 text-[#1CA3C2]" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(newEmployees).map(e => (
                      <EmployeeCard key={e.id} person={e} onClick={() => setSelectedEmployee(e)} />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="В отпуске" icon={<Plane className="w-4 h-4 text-[#F18700]" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(onVacation).map(e => (
                      <EmployeeCard key={e.id} person={e} onClick={() => setSelectedEmployee(e)} />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="В командировке" icon={<Briefcase className="w-4 h-4 text-[#1CA3C2]" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(onBusinessTrip).map(e => (
                      <EmployeeCard key={e.id} person={e} onClick={() => setSelectedEmployee(e)} />
                    ))}
                  </div>
                </SectionCard>
              </div>
            </motion.div>
          )}

          {/* ==================== COMPANY PAGE ==================== */}
          {page === 'company' && (
            <motion.div key="company" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Building2 className="w-7 h-7 text-[#1CA3C2]" />Компания
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="w-12 h-12 bg-[#1CA3C2]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1CA3C2] group-hover:text-white text-[#1CA3C2] transition-all">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Задачи компании</h3>
                  <p className="text-sm text-gray-600">Стратегические цели и задачи развития компании на текущий период. Основные направления деятельности и приоритеты.</p>
                  <div className="mt-4 text-sm text-[#1CA3C2] font-medium flex items-center gap-1">Подробнее <ChevronRight className="w-4 h-4" /></div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#F18700]/30 transition-all group">
                  <div className="w-12 h-12 bg-[#F18700]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#F18700] group-hover:text-white text-[#F18700] transition-all">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Реестр доверенностей</h3>
                  <p className="text-sm text-gray-600">Действующие доверенности компании. Поиск и просмотр информации о выданных доверенностях.</p>
                  <div className="mt-4 text-sm text-[#F18700] font-medium flex items-center gap-1">Открыть реестр <ChevronRight className="w-4 h-4" /></div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="w-12 h-12 bg-[#1CA3C2]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1CA3C2] group-hover:text-white text-[#1CA3C2] transition-all">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">База знаний</h3>
                  <p className="text-sm text-gray-600">Полезные материалы, книги, инструкции и методические пособия для сотрудников компании.</p>
                  <div className="mt-4 text-sm text-[#1CA3C2] font-medium flex items-center gap-1">Перейти <ChevronRight className="w-4 h-4" /></div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* ==================== NEWS PAGE ==================== */}
          {page === 'news' && (
            <motion.div key="news" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Newspaper className="w-7 h-7 text-[#1CA3C2]" />Новости
              </h2>
              <div className="flex items-center gap-3 mb-6">
                <SocietySelector value={society} onChange={setSociety} />
              </div>

              {/* News Section */}
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Newspaper className="w-5 h-5 text-[#1CA3C2]" />Новости Общества</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {filterBySociety(news).map(n => (
                  <motion.div key={n.id} whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all">
                    <div className="h-32 bg-gradient-to-br from-[#1CA3C2]/10 to-[#1CA3C2]/20 flex items-center justify-center text-5xl">
                      {n.image}
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-sm mb-1">{n.title}</h4>
                      <p className="text-xs text-[#F18700] font-medium mb-2">{n.date}</p>
                      <p className="text-xs text-gray-600 line-clamp-2">{n.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Photo Reports */}
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><PartyPopper className="w-5 h-5 text-[#F18700]" />Фотоотчёты мероприятий</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {photoReports.map(p => (
                  <motion.div key={p.id} whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md hover:border-[#F18700]/30 transition-all">
                    <div className="h-28 bg-gradient-to-br from-[#F18700]/10 to-[#F18700]/20 flex items-center justify-center text-4xl">
                      📸
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm mb-1">{p.title}</h4>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-[#F18700] font-medium">{p.date}</p>
                        <span className="text-xs bg-[#1CA3C2]/10 text-[#1CA3C2] px-2 py-0.5 rounded-full font-medium">{p.photos} фото</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== APPS PAGE ==================== */}
          {page === 'apps' && (
            <motion.div key="apps" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Grid3X3 className="w-7 h-7 text-[#1CA3C2]" />Приложения
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <AppCard icon={<UserCheck className="w-6 h-6" />} title="Отсутствующие работники" desc="Подача заявки на отсутствие" onClick={() => {}} />
                <AppCard icon={<Calendar className="w-6 h-6" />} title="Отпуска работников" desc="График отпусков на текущий год" onClick={() => {}} />
                <AppCard icon={<Droplets className="w-6 h-6" />} title="Заявка на воду" desc="Заказ бутылей воды" onClick={() => setWaterOpen(true)} />
                <AppCard icon={<Wrench className="w-6 h-6" />} accent="orange" title="Хоз. работы" desc="Заявка на хозяйственные работы" onClick={() => setMaintenanceOpen(true)} />
                <AppCard icon={<Mail className="w-6 h-6" />} title="Экспресс-почта" desc="Отправка корреспонденции" onClick={() => {}} />
                <AppCard icon={<Users className="w-6 h-6" />} title="Совещания" desc="Планирование встреч" onClick={() => {}} />
                <AppCard icon={<FolderOpen className="w-6 h-6" />} title="Утилиты" desc="Вспомогательные инструменты" onClick={() => {}} />
                <AppCard icon={<Vote className="w-6 h-6" />} accent="orange" title="Голосования" desc="Проведение голосования" onClick={() => {}} badge="new" />
              </div>

              {/* Meetings preview */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-[#1CA3C2]" />Ближайшие совещания</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {meetings.map(m => (
                    <div key={m.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-[#1CA3C2]/30 transition-all">
                      <h4 className="font-medium text-sm mb-2">{m.title}</h4>
                      <div className="space-y-1 text-xs text-gray-500">
                        <p className="flex items-center gap-1"><Calendar className="w-3 h-3 text-[#1CA3C2]" />{m.date} в {m.time}</p>
                        <p className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#F18700]" />{m.room}</p>
                        <p className="flex items-center gap-1"><Users className="w-3 h-3 text-[#1CA3C2]" />{m.participants} участников</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Votes preview */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Vote className="w-5 h-5 text-[#F18700]" />Активные голосования</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {votes.map(v => (
                    <div key={v.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-[#F18700]/30 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-sm">{v.title}</h4>
                        <span className="text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase">new</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3">До: {v.endDate}</p>
                      <div className="space-y-2">
                        {v.options.map((opt, i) => (
                          <label key={i} className="flex items-center gap-2 text-sm cursor-pointer hover:text-[#1CA3C2] transition-colors">
                            <input type="radio" name={`vote-${v.id}`} className="accent-[#F18700]" />
                            {opt}
                          </label>
                        ))}
                      </div>
                      <button className="mt-3 w-full bg-[#F18700] text-white py-1.5 rounded-lg text-xs font-bold hover:bg-[#d47600]">Проголосовать</button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== DOCS PAGE ==================== */}
          {page === 'docs' && (
            <motion.div key="docs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <FileText className="w-7 h-7 text-[#1CA3C2]" />Документы
              </h2>

              {/* Moved to 1C */}
              <div className="mb-8">
                <div className="bg-gradient-to-r from-[#F18700]/10 to-[#F18700]/5 border border-[#F18700]/30 rounded-xl p-4 mb-4 flex items-center gap-3">
                  <div className="text-2xl">📋</div>
                  <div>
                    <p className="font-medium text-[#F18700] text-sm">Перенесено в 1С:Документооборот</p>
                    <p className="text-xs text-gray-500">Данные разделы теперь доступны в системе 1С:Документооборот</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {['Не исполненные', 'Входящие документы', 'Исходящие документы', 'Внутренние документы', 'ОРД', 'НРД', 'ДП ПП', 'Договоры', 'Согласования', 'Ознакомления', 'Справочная информация'].map(doc => (
                    <div key={doc} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3 opacity-60 hover:opacity-80 transition-opacity">
                      <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-600 flex-1">{doc}</span>
                      <ArrowLeft className="w-3 h-3 text-[#F18700] flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* New sections */}
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><FolderOpen className="w-5 h-5 text-[#1CA3C2]" />Доступно на портале</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-[#1CA3C2]/10 rounded-xl flex items-center justify-center group-hover:bg-[#1CA3C2] group-hover:text-white text-[#1CA3C2] transition-all">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase">new</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">План по ЛНД</h4>
                  <p className="text-xs text-gray-500">План локальных нормативных документов (обновляется)</p>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-[#1CA3C2]/10 rounded-xl flex items-center justify-center group-hover:bg-[#1CA3C2] group-hover:text-white text-[#1CA3C2] transition-all">
                      <FolderOpen className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase">new</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Реестр ЛНД</h4>
                  <p className="text-xs text-gray-500">Реестр локальных нормативных документов компании</p>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-[#1CA3C2]/10 rounded-xl flex items-center justify-center group-hover:bg-[#1CA3C2] group-hover:text-white text-[#1CA3C2] transition-all">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase">new</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Глоссарий (по ЛНД)</h4>
                  <p className="text-xs text-gray-500">Термины и определения по локальным нормативным документам</p>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-[#1CA3C2]/30 transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-[#F18700]/10 rounded-xl flex items-center justify-center group-hover:bg-[#F18700] group-hover:text-white text-[#F18700] transition-all">
                      <FolderOpen className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] bg-[#F18700] text-white px-2 py-0.5 rounded-full font-bold uppercase">new</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Справочная информация</h4>
                  <p className="text-xs text-gray-500">Папки подразделений с информацией для общего пользования</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#1CA3C2] to-[#158aa5] text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="font-bold text-[#1CA3C2] text-xs">СТС</span>
            </div>
            <span className="text-sm font-medium">АО «СТС» — Корпоративный портал</span>
          </div>
          <p className="text-xs text-white/70">© 2025 Все права защищены</p>
        </div>
      </footer>

      {/* MODALS */}
      <AnimatePresence>
        {chatOpen && <ChatModal onClose={() => setChatOpen(false)} />}
        {supportOpen && <SupportModal onClose={() => setSupportOpen(false)} />}
        {waterOpen && <WaterModal onClose={() => setWaterOpen(false)} />}
        {maintenanceOpen && <MaintenanceModal onClose={() => setMaintenanceOpen(false)} />}
        {selectedEmployee && <EmployeeDetailModal person={selectedEmployee} onClose={() => setSelectedEmployee(null)} onChat={() => { setSelectedEmployee(null); setChatOpen(true); }} />}
      </AnimatePresence>
    </div>
  );
}
