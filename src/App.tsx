import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Building2, Newspaper, Grid3X3, FileText, MessageCircle,
  Search, Clock, Gift, Users, Plane, Briefcase, Headphones,
  ChevronRight, X, Send, Droplets, Wrench, Mail, Calendar,
  Vote, FolderOpen, BookOpen, Shield, FileCheck, ArrowLeft,
  UserPlus, UserCheck, MapPin, Phone, AtSign, PartyPopper,
  ChevronLeft, Heart, Star, Clock3, Globe
} from 'lucide-react';
import {
  societies, birthdays, news, photoReports, newEmployees,
  onVacation, onBusinessTrip, employeeDetails, structure,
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
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <Clock className="w-5 h-5" />
        <span className="font-semibold text-sm">Время</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-blue-200">Местное</p>
          <p className="text-2xl font-bold font-mono">{localTime}</p>
        </div>
        <div>
          <p className="text-xs text-blue-200">Москва</p>
          <p className="text-2xl font-bold font-mono">{moscowTime}</p>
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
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Поиск по корпоративному порталу..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white shadow-sm"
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
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all flex items-center gap-3"
    >
      <div className="text-2xl">{person.avatar}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-800 truncate">{person.name}</p>
        <p className="text-xs text-gray-500 truncate">{person.department}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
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
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{person.avatar || '👤'}</div>
            <div>
              <h3 className="font-bold text-lg">{details.fullName}</h3>
              <p className="text-sm text-gray-500">{details.position}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">{details.department}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <AtSign className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">{details.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Внутр. {details.phoneInternal}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Gift className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">{details.birthday}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <UserCheck className="w-4 h-4 text-gray-400" />
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              details.status === 'На работе' ? 'bg-green-100 text-green-700' :
              details.status === 'Отпуск' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>{details.status}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Star className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Руководитель: {details.manager}</span>
          </div>
          <div className="text-sm">
            <p className="text-gray-500 mb-1">Коллеги:</p>
            <div className="flex flex-wrap gap-1">
              {details.colleagues?.map((c: string, i: number) => (
                <span key={i} className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">{c}</span>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={onChat}
          className="mt-5 w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          Написать в чат
        </button>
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
        <div className="p-4 border-b flex items-center justify-between bg-blue-600 text-white rounded-t-2xl">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <span className="font-semibold">Чат</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-blue-700 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                msg.from === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-1 ${msg.from === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</p>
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
            className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-blue-500"
          />
          <button onClick={sendMessage} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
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
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Headphones className="w-5 h-5 text-blue-600" />
            Техподдержка
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        {submitted ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">✅</div>
            <p className="font-medium text-green-700">Обращение отправлено!</p>
            <p className="text-sm text-gray-500 mt-1">Специалист свяжется с вами в ближайшее время</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <label className="text-sm text-gray-600 mb-1 block">Заявитель</label>
              <input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            </div>
            <div className="mb-4">
              <label className="text-sm text-gray-600 mb-1 block">Описание проблемы</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm h-24 resize-none outline-none focus:border-blue-500"
                placeholder="Опишите вашу проблему..."
              />
            </div>
            <button
              onClick={() => setSubmitted(true)}
              disabled={!description.trim()}
              className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Отправить
            </button>
          </>
        )}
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
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2"><Droplets className="w-5 h-5 text-blue-500" />Заявка на воду</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        {submitted ? (
          <div className="text-center py-6"><div className="text-4xl mb-3">💧</div><p className="font-medium text-green-700">Заявка отправлена!</p></div>
        ) : (
          <>
            <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Заявитель</label><input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border text-sm" /></div>
            <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Кабинет</label><input defaultValue="305" className="w-full px-3 py-2 rounded-lg border text-sm" /></div>
            <div className="mb-4">
              <label className="text-sm text-gray-600 mb-1 block">Количество бутылей</label>
              <div className="flex items-center gap-3">
                <button onClick={() => setBottles(Math.max(1, bottles - 1))} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200">-</button>
                <span className="text-xl font-bold">{bottles}</span>
                <button onClick={() => setBottles(bottles + 1)} className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200">+</button>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">История обращений</p>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {waterRequests.map(r => (
                  <div key={r.id} className="flex justify-between text-xs bg-gray-50 px-2 py-1.5 rounded">
                    <span>{r.date} — {r.bottles} бут.</span><span className="text-green-600">{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setSubmitted(true)} className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700">Заказать</button>
          </>
        )}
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
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2"><Wrench className="w-5 h-5 text-orange-500" />Хоз. работы</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        {submitted ? (
          <div className="text-center py-6"><div className="text-4xl mb-3">🔧</div><p className="font-medium text-green-700">Заявка отправлена!</p></div>
        ) : (
          <>
            <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Заявитель</label><input defaultValue="Иванов И.И." className="w-full px-3 py-2 rounded-lg border text-sm" /></div>
            <div className="mb-4"><label className="text-sm text-gray-600 mb-1 block">Описание задачи</label>
              <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-sm h-24 resize-none outline-none focus:border-blue-500" placeholder="Опишите задачу..." /></div>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">История обращений</p>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {maintenanceRequests.map(r => (
                  <div key={r.id} className="text-xs bg-gray-50 px-2 py-1.5 rounded">
                    <div className="flex justify-between"><span>{r.date}</span><span className={r.status === 'Выполнено' ? 'text-green-600' : 'text-yellow-600'}>{r.status}</span></div>
                    <p className="text-gray-600 mt-0.5">{r.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setSubmitted(true)} disabled={!desc.trim()} className="w-full bg-orange-500 text-white py-2.5 rounded-xl font-medium hover:bg-orange-600 disabled:opacity-50">Отправить</button>
          </>
        )}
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
      className="text-xs px-2 py-1 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-blue-500">
      <option value="all">Все общества</option>
      {societies.map(s => <option key={s} value={s}>{s}</option>)}
    </select>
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
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-800 text-lg leading-tight">КорПортал</h1>
              <p className="text-[10px] text-gray-400 leading-tight">Корпоративный портал</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button key={item.id} onClick={() => setPage(item.id as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  page === item.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                }`}>
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
          <button onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Чат</span>
          </button>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden flex border-t border-gray-100 overflow-x-auto">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setPage(item.id as any)}
              className={`flex-1 min-w-0 px-2 py-2 text-[11px] font-medium flex flex-col items-center gap-0.5 transition-all ${
                page === item.id ? 'text-blue-700 bg-blue-50' : 'text-gray-500'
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
                <SectionCard title="Дни рождения" icon={<Gift className="w-4 h-4 text-pink-500" />}>
                  <div className="flex items-center justify-between mb-2">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2 max-h-36 overflow-y-auto">
                    {filterBySociety(birthdays).map(b => (
                      <div key={b.id} className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{b.avatar}</span>
                        <div className="min-w-0">
                          <p className="font-medium truncate text-xs">{b.name}</p>
                          <p className="text-[10px] text-gray-400">{b.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
                <SectionCard title="Техподдержка" icon={<Headphones className="w-4 h-4 text-red-500" />}>
                  <p className="text-sm text-gray-600 mb-3">Нужна помощь? Опишите проблему, и мы решим её.</p>
                  <button onClick={() => setSupportOpen(true)}
                    className="w-full bg-red-50 text-red-700 py-2 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                    <Headphones className="w-4 h-4" />
                    Связаться с поддержкой
                  </button>
                </SectionCard>
              </div>

              {/* News + Structure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <SectionCard title="Новости" icon={<Newspaper className="w-4 h-4 text-blue-500" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                    <button onClick={() => setPage('news')} className="text-xs text-blue-600 hover:underline">Все →</button>
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(news).slice(0, 3).map(n => (
                      <div key={n.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <span className="text-xl">{n.image}</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{n.title}</p>
                          <p className="text-[10px] text-gray-400">{n.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Структура Общества" icon={<Users className="w-4 h-4 text-purple-500" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="text-sm space-y-1">
                    {structure.map(dept => (
                      <div key={dept.id}>
                        <div className="flex items-center gap-2 font-medium text-gray-800">
                          <ChevronRight className="w-3 h-3" />{dept.name}
                        </div>
                        {dept.children.map(child => (
                          <div key={child.id} className="ml-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <ChevronRight className="w-3 h-3" />{child.name}
                            </div>
                            {child.children.map(sub => (
                              <div key={sub.id} className="ml-4 flex items-center gap-2 text-gray-500 text-xs">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />{sub.name}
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
                <SectionCard title="Новые работники" icon={<UserPlus className="w-4 h-4 text-green-500" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(newEmployees).map(e => (
                      <EmployeeCard key={e.id} person={e} onClick={() => setSelectedEmployee(e)} />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="В отпуске" icon={<Plane className="w-4 h-4 text-yellow-500" />}>
                  <div className="flex items-center justify-between mb-3">
                    <SocietySelector value={society} onChange={setSociety} />
                  </div>
                  <div className="space-y-2">
                    {filterBySociety(onVacation).map(e => (
                      <EmployeeCard key={e.id} person={e} onClick={() => setSelectedEmployee(e)} />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="В командировке" icon={<Briefcase className="w-4 h-4 text-indigo-500" />}>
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
                <Building2 className="w-7 h-7 text-blue-600" />Компания
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Задачи компании</h3>
                  <p className="text-sm text-gray-600">Стратегические цели и задачи развития компании на текущий период. Основные направления деятельности и приоритеты.</p>
                  <div className="mt-4 text-sm text-blue-600 font-medium flex items-center gap-1">Подробнее <ChevronRight className="w-4 h-4" /></div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                    <FileCheck className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Реестр доверенностей</h3>
                  <p className="text-sm text-gray-600">Действующие доверенности компании. Поиск и просмотр информации о выданных доверенностях.</p>
                  <div className="mt-4 text-sm text-amber-600 font-medium flex items-center gap-1">Открыть реестр <ChevronRight className="w-4 h-4" /></div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">База знаний</h3>
                  <p className="text-sm text-gray-600">Полезные материалы, книги, инструкции и методические пособия для сотрудников компании.</p>
                  <div className="mt-4 text-sm text-green-600 font-medium flex items-center gap-1">Перейти <ChevronRight className="w-4 h-4" /></div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* ==================== NEWS PAGE ==================== */}
          {page === 'news' && (
            <motion.div key="news" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Newspaper className="w-7 h-7 text-blue-600" />Новости
              </h2>
              <div className="flex items-center gap-3 mb-6">
                <SocietySelector value={society} onChange={setSociety} />
              </div>

              {/* News Section */}
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Newspaper className="w-5 h-5 text-blue-500" />Новости Общества</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {filterBySociety(news).map(n => (
                  <motion.div key={n.id} whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-all">
                    <div className="h-32 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-5xl">
                      {n.image}
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-sm mb-1">{n.title}</h4>
                      <p className="text-xs text-gray-500 mb-2">{n.date}</p>
                      <p className="text-xs text-gray-600 line-clamp-2">{n.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Photo Reports */}
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><PartyPopper className="w-5 h-5 text-pink-500" />Фотоотчёты мероприятий</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {photoReports.map(p => (
                  <motion.div key={p.id} whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-all">
                    <div className="h-28 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-4xl">
                      📸
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm mb-1">{p.title}</h4>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-gray-500">{p.date}</p>
                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">{p.photos} фото</span>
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
                <Grid3X3 className="w-7 h-7 text-blue-600" />Приложения
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <AppCard icon={<UserCheck className="w-6 h-6" />} color="bg-blue-100 text-blue-600" title="Отсутствующие работники" desc="Подача заявки на отсутствие" onClick={() => {}} />
                <AppCard icon={<Calendar className="w-6 h-6" />} color="bg-green-100 text-green-600" title="Отпуска работников" desc="График отпусков на текущий год" onClick={() => {}} />
                <AppCard icon={<Droplets className="w-6 h-6" />} color="bg-cyan-100 text-cyan-600" title="Заявка на воду" desc="Заказ бутылей воды" onClick={() => setWaterOpen(true)} />
                <AppCard icon={<Wrench className="w-6 h-6" />} color="bg-orange-100 text-orange-600" title="Хоз. работы" desc="Заявка на хозяйственные работы" onClick={() => setMaintenanceOpen(true)} />
                <AppCard icon={<Mail className="w-6 h-6" />} color="bg-purple-100 text-purple-600" title="Экспресс-почта" desc="Отправка корреспонденции" onClick={() => {}} />
                <AppCard icon={<Users className="w-6 h-6" />} color="bg-indigo-100 text-indigo-600" title="Совещания" desc="Планирование встреч" onClick={() => {}} />
                <AppCard icon={<FolderOpen className="w-6 h-6" />} color="bg-gray-100 text-gray-600" title="Утилиты" desc="Вспомогательные инструменты" onClick={() => {}} />
                <AppCard icon={<Vote className="w-6 h-6" />} color="bg-rose-100 text-rose-600" title="Голосования" desc="Проведение голосования" onClick={() => {}} badge="new" />
              </div>

              {/* Meetings preview */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Ближайшие совещания</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {meetings.map(m => (
                    <div key={m.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <h4 className="font-medium text-sm mb-2">{m.title}</h4>
                      <div className="space-y-1 text-xs text-gray-500">
                        <p className="flex items-center gap-1"><Calendar className="w-3 h-3" />{m.date} в {m.time}</p>
                        <p className="flex items-center gap-1"><MapPin className="w-3 h-3" />{m.room}</p>
                        <p className="flex items-center gap-1"><Users className="w-3 h-3" />{m.participants} участников</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Votes preview */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Активные голосования</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {votes.map(v => (
                    <div key={v.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-sm">{v.title}</h4>
                        <span className="text-[10px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">new</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3">До: {v.endDate}</p>
                      <div className="space-y-2">
                        {v.options.map((opt, i) => (
                          <label key={i} className="flex items-center gap-2 text-sm cursor-pointer">
                            <input type="radio" name={`vote-${v.id}`} className="accent-rose-500" />
                            {opt}
                          </label>
                        ))}
                      </div>
                      <button className="mt-3 w-full bg-rose-50 text-rose-700 py-1.5 rounded-lg text-xs font-medium hover:bg-rose-100">Проголосовать</button>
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
                <FileText className="w-7 h-7 text-blue-600" />Документы
              </h2>

              {/* Moved to 1C */}
              <div className="mb-8">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 flex items-center gap-3">
                  <div className="text-2xl">📋</div>
                  <div>
                    <p className="font-medium text-amber-800 text-sm">Перенесено в 1С:Документооборот</p>
                    <p className="text-xs text-amber-600">Данные разделы теперь доступны в системе 1С:Документооборот</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {['Не исполненные', 'Входящие документы', 'Исходящие документы', 'Внутренние документы', 'ОРД', 'НРД', 'ДП ПП', 'Договоры', 'Согласования', 'Ознакомления', 'Справочная информация'].map(doc => (
                    <div key={doc} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3 opacity-60">
                      <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{doc}</span>
                      <ArrowLeft className="w-3 h-3 text-gray-400 ml-auto flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* New sections */}
              <h3 className="text-lg font-semibold mb-4">Доступно на портале</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                    <FileCheck className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1">План по ЛНД</h4>
                  <p className="text-xs text-gray-500">План локальных нормативных документов (обновляется)</p>
                  <span className="inline-block mt-2 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">new</span>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                    <FolderOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Реестр ЛНД</h4>
                  <p className="text-xs text-gray-500">Реестр локальных нормативных документов компании</p>
                  <span className="inline-block mt-2 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">new</span>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Глоссарий (по ЛНД)</h4>
                  <p className="text-xs text-gray-500">Термины и определения по локальным нормативным документам</p>
                  <span className="inline-block mt-2 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">new</span>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
                    <FolderOpen className="w-5 h-5 text-amber-600" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1">Справочная информация</h4>
                  <p className="text-xs text-gray-500">Папки подразделений с информацией для общего пользования</p>
                  <span className="inline-block mt-2 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">new</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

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

// ==================== APP CARD COMPONENT ====================
function AppCard({ icon, color, title, desc, onClick, badge }: { icon: React.ReactNode; color: string; title: string; desc: string; onClick: () => void; badge?: string }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all relative">
      {badge && <span className="absolute top-3 right-3 text-[10px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-medium">{badge}</span>}
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-3`}>{icon}</div>
      <h4 className="font-semibold text-sm mb-1">{title}</h4>
      <p className="text-xs text-gray-500">{desc}</p>
    </motion.div>
  );
}
