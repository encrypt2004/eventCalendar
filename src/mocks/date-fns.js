// Mock date-fns functions for development
export const format = (date, formatStr) => {
  if (!date) return '';
  
  const d = new Date(date);
  
  switch (formatStr) {
    case 'MMMM yyyy':
      return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    case 'MMM d':
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    case 'MMM d, yyyy':
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    case 'EEEE, MMMM d, yyyy':
      return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    case 'EEEE':
      return d.toLocaleDateString('en-US', { weekday: 'long' });
    case 'HH:mm':
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    case 'dd':
      return d.getDate().toString().padStart(2, '0');
    case 'yyyy-MM-dd\'T\'HH:mm':
      return d.toISOString().slice(0, 16);
    default:
      return d.toLocaleDateString();
  }
};

export const startOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

export const endOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + 6;
  return new Date(d.setDate(diff));
};

export const startOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export const endOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

export const eachDayOfInterval = ({ start, end }) => {
  const days = [];
  const current = new Date(start);
  const endDate = new Date(end);
  
  while (current <= endDate) {
    days.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  
  return days;
};

export const isSameDay = (date1, date2) => {
  return date1.toDateString() === date2.toDateString();
};

export const isToday = (date) => {
  return isSameDay(date, new Date());
};

export const isTomorrow = (date) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return isSameDay(date, tomorrow);
};

export const isThisWeek = (date) => {
  const now = new Date();
  const startOfThisWeek = startOfWeek(now);
  const endOfThisWeek = endOfWeek(now);
  return date >= startOfThisWeek && date <= endOfThisWeek;
};

export const differenceInMinutes = (date1, date2) => {
  return Math.floor((date1.getTime() - date2.getTime()) / (1000 * 60));
};

export const addMonths = (date, months) => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
};

export const subMonths = (date, months) => {
  return addMonths(date, -months);
};

export const addWeeks = (date, weeks) => {
  const result = new Date(date);
  result.setDate(result.getDate() + (weeks * 7));
  return result;
};

export const subWeeks = (date, weeks) => {
  return addWeeks(date, -weeks);
};

export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const subDays = (date, days) => {
  return addDays(date, -days);
};

export const isAfter = (date1, date2) => {
  return date1.getTime() > date2.getTime();
};

export const isBefore = (date1, date2) => {
  return date1.getTime() < date2.getTime();
};

export const startOfDay = (date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

export const endOfDay = (date) => {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
};
