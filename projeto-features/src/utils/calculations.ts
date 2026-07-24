import { Wish, WishStats } from '../types';

// WISHLIST CALCULATIONS
export function calculateWishProgress(current: number, target: number): number {
  if (target === 0) return 0;
  const progress = (current / target) * 100;
  return Math.min(Math.round(progress), 100);
}

export function calculateRemainingAmount(current: number, target: number): number {
  return Math.max(0, target - current);
}

export function estimateJobsNeeded(current: number, target: number, avgJobValue: number): number {
  if (avgJobValue === 0) return 0;
  const remaining = calculateRemainingAmount(current, target);
  return Math.ceil(remaining / avgJobValue);
}

export function calculateWishStats(wishes: Wish[]): WishStats {
  const completed = wishes.filter(w => w.progress === 100).length;
  const inProgress = wishes.filter(w => w.progress > 0 && w.progress < 100).length;
  const totalSaved = wishes.reduce((sum, w) => sum + w.current_amount, 0);
  const averageProgress = wishes.length > 0 
    ? Math.round(wishes.reduce((sum, w) => sum + w.progress, 0) / wishes.length)
    : 0;

  return {
    total: wishes.length,
    completed,
    inProgress,
    totalSaved,
    averageProgress,
  };
}

// CURRENCY FORMATTING
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function parseCurrency(str: string): number {
  return parseFloat(str.replace(/[^\d,-]/g, '').replace(',', '.'));
}

// DATE FORMATTING
export function formatDate(date: Date, format: 'short' | 'long' | 'full' = 'short'): string {
  const options: Intl.DateTimeFormatOptions = {
    short: { day: '2-digit', month: '2-digit', year: '2-digit' },
    long: { day: '2-digit', month: 'long', year: 'numeric' },
    full: { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' },
  }[format];

  return new Intl.DateTimeFormat('pt-BR', options).format(date);
}

export function formatDateFriendly(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Hoje';
  if (days === 1) return 'Amanhã';
  if (days < 7) return `em ${days} dias`;
  if (days < 30) return `em ${Math.floor(days / 7)} semanas`;
  return formatDate(date, 'short');
}

export function formatMessageTime(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

// ANONYMOUS USERNAME GENERATOR
export function generateAnonUsername(): string {
  const adjectives = ['anonima', 'secreta', 'misteriosa', 'sombra', 'anjo', 'fada'];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const num = Math.floor(Math.random() * 1000);
  return `~${adj}_${num}`;
}

// STRING UTILITIES
export function truncateText(text: string, maxLength: number): string {
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// BRAZILIAN UTILITIES
export function isValidBrazilianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 11 && cleaned.startsWith('11');
}

export function formatBrazilianPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 11) return phone;
  return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
}

// ARRAY UTILITIES
export function removeDuplicates<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

export function groupBy<T, K extends string | number>(array: T[], key: (item: T) => K): Record<K, T[]> {
  return array.reduce((result, item) => {
    const k = key(item);
    if (!result[k]) result[k] = [];
    result[k].push(item);
    return result;
  }, {} as Record<K, T[]>);
}

export function calculateAverage(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
