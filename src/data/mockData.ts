export const societies = ['ООО «Главное»', 'ООО «Северное»', 'ООО «Южное»', 'АО «Центральное»'];

export const birthdays = [
  { id: 1, name: 'Иванов Иван Иванович', department: 'Отдел разработки', position: 'Ведущий разработчик', date: '15 января', society: 'ООО «Главное»', avatar: '👨‍💻' },
  { id: 2, name: 'Петрова Мария Сергеевна', department: 'Бухгалтерия', position: 'Главный бухгалтер', date: '15 января', society: 'ООО «Главное»', avatar: '👩‍💼' },
  { id: 3, name: 'Сидоров Алексей Петрович', department: 'Отдел кадров', position: 'Начальник отдела', date: '16 января', society: 'ООО «Северное»', avatar: '👨‍💼' },
  { id: 4, name: 'Козлова Елена Дмитриевна', department: 'IT-отдел', position: 'Системный администратор', date: '17 января', society: 'ООО «Южное»', avatar: '👩‍💻' },
  { id: 5, name: 'Морозов Дмитрий Александрович', department: 'Отдел логистики', position: 'Менеджер', date: '18 января', society: 'АО «Центральное»', avatar: '🧑‍💼' },
];

export const news = [
  { id: 1, title: 'Открытие нового офиса в Москве', date: '2025-01-10', image: '🏢', society: 'ООО «Главное»', content: 'Состоялось торжественное открытие нового офиса компании в деловом центре Москвы.' },
  { id: 2, title: 'Итоги года: достижения и планы', date: '2025-01-08', image: '📊', society: 'ООО «Главное»', content: 'Подведены итоги работы за 2024 год. Компания показала рост на 15%.' },
  { id: 3, title: 'Корпоративный турнир по боулингу', date: '2025-01-05', image: '🎳', society: 'ООО «Северное»', content: 'Прошёл ежегодный корпоративный турнир. Победила команда отдела продаж.' },
  { id: 4, title: 'Внедрение новой системы учёта', date: '2025-01-03', image: '💻', society: 'ООО «Южное»', content: 'Успешно завершён проект по внедрению системы электронного документооборота.' },
  { id: 5, title: 'Благотворительная акция', date: '2024-12-25', image: '❤️', society: 'АО «Центральное»', content: 'Сотрудники компании приняли участие в благотворительной акции.' },
  { id: 6, title: 'Обучение персонала', date: '2024-12-20', image: '📚', society: 'ООО «Главное»', content: 'Проведён курс повышения квалификации для 50 сотрудников.' },
];

export const photoReports = [
  { id: 1, title: 'Новогодний корпоратив 2025', date: '2024-12-28', event: 'Новогодний вечер', photos: 24 },
  { id: 2, title: 'Тимбилдинг на природе', date: '2024-11-15', event: 'Тимбилдинг', photos: 45 },
  { id: 3, title: 'Конференция партнёров', date: '2024-10-20', event: 'Конференция', photos: 32 },
  { id: 4, title: 'Спортивный день', date: '2024-09-10', event: 'Спорт', photos: 56 },
];

export const newEmployees = [
  { id: 1, name: 'Новиков Артём Владимирович', department: 'Отдел маркетинга', position: 'Специалист', date: '2025-01-10', society: 'ООО «Главное»', avatar: '👨' },
  { id: 2, name: 'Белова Анастасия Игоревна', department: 'Финансовый отдел', position: 'Аналитик', date: '2025-01-08', society: 'ООО «Северное»', avatar: '👩' },
  { id: 3, name: 'Кузнецов Павел Олегович', department: 'IT-отдел', position: 'Разработчик', date: '2025-01-05', society: 'ООО «Южное»', avatar: '👨‍💻' },
];

export const onVacation = [
  { id: 1, name: 'Смирнов Олег Николаевич', department: 'Отдел продаж', position: 'Менеджер', until: '2025-01-20', society: 'ООО «Главное»', avatar: '🏖️' },
  { id: 2, name: 'Волкова Ирина Михайловна', department: 'Бухгалтерия', position: 'Бухгалтер', until: '2025-01-22', society: 'ООО «Северное»', avatar: '🏖️' },
  { id: 3, name: 'Лебедев Сергей Викторович', department: 'Отдел логистики', position: 'Координатор', until: '2025-01-25', society: 'ООО «Южное»', avatar: '🏖️' },
];

export const onBusinessTrip = [
  { id: 1, name: 'Григорьев Андрей Павлович', department: 'Отдел развития', position: 'Директор', until: '2025-01-18', destination: 'Санкт-Петербург', society: 'ООО «Главное»', avatar: '✈️' },
  { id: 2, name: 'Фёдорова Ольга Александровна', department: 'Отдел закупок', position: 'Руководитель', until: '2025-01-19', destination: 'Казань', society: 'АО «Центральное»', avatar: '✈️' },
];

export const employeeDetails = {
  id: 1,
  fullName: 'Иванов Иван Иванович',
  department: 'Отдел разработки',
  position: 'Ведущий разработчик',
  email: 'ivanov@company.ru',
  phoneInternal: '1234',
  birthday: '15 января 1985',
  status: 'На работе' as 'На работе' | 'Отпуск' | 'Больничный',
  colleagues: ['Петров П.П.', 'Сидоров С.С.', 'Козлова Е.Д.'],
  manager: 'Директоров Д.Д.',
};

export const structure = [
  { id: 1, name: 'Генеральный директор', children: [
    { id: 2, name: 'Зам. по развитию', children: [
      { id: 5, name: 'Отдел маркетинга', children: [] },
      { id: 6, name: 'Отдел продаж', children: [] },
    ]},
    { id: 3, name: 'Зам. по финансам', children: [
      { id: 7, name: 'Бухгалтерия', children: [] },
      { id: 8, name: 'Финансовый отдел', children: [] },
    ]},
    { id: 4, name: 'Технический директор', children: [
      { id: 9, name: 'IT-отдел', children: [] },
      { id: 10, name: 'Отдел разработки', children: [] },
    ]},
  ]},
];

export const waterRequests = [
  { id: 1, date: '2025-01-10', bottles: 2, status: 'Выполнено' },
  { id: 2, date: '2025-01-08', bottles: 1, status: 'Выполнено' },
  { id: 3, date: '2025-01-05', bottles: 3, status: 'Выполнено' },
];

export const maintenanceRequests = [
  { id: 1, date: '2025-01-09', description: 'Замена лампочки в кабинете 305', status: 'Выполнено' },
  { id: 2, date: '2025-01-07', description: 'Ремонт принтера', status: 'В работе' },
];

export const meetings = [
  { id: 1, title: 'Планёрка отдела', date: '2025-01-15', time: '10:00', room: 'Переговорная 1', participants: 8 },
  { id: 2, title: 'Совещание руководства', date: '2025-01-16', time: '14:00', room: 'Конференц-зал', participants: 12 },
  { id: 3, title: 'Презентация проекта', date: '2025-01-17', time: '11:00', room: 'Переговорная 2', participants: 15 },
];

export const votes = [
  { id: 1, title: 'Лучший сотрудник месяца', endDate: '2025-01-31', options: ['Иванов И.И.', 'Петрова М.С.', 'Сидоров А.П.'], voted: false },
  { id: 2, title: 'Место проведения корпоратива', endDate: '2025-02-15', options: ['Загородный клуб', 'Ресторан "Центральный"', 'Боулинг-клуб'], voted: false },
];
