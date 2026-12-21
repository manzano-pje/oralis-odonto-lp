import { BookingScheduleConfig, BookingTimeRange } from '../data/clinicData';

export interface BookingDay {
  date: Date;
  dayName: string;
  dateStr: string;
  fullDate: string;
  timeSlots: string[];
}

const weekdayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

function getDateKey(date: Date): string {
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month - 1, day, 12);
}

function isBrazilianNationalHoliday(date: Date): boolean {
  const fixedHolidays = new Set([
    '01-01',
    '04-21',
    '05-01',
    '09-07',
    '10-12',
    '11-02',
    '11-15',
    '11-20',
    '12-25',
  ]);
  if (fixedHolidays.has(getDateKey(date))) return true;

  const goodFriday = getEasterSunday(date.getFullYear());
  goodFriday.setDate(goodFriday.getDate() - 2);
  return getDateKey(date) === getDateKey(goodFriday);
}

function getMinutes(value: string): number {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`;
}

function getTimeSlots(ranges: BookingTimeRange[], intervalMinutes: number): string[] {
  const slots: string[] = [];

  for (const range of ranges) {
    const start = getMinutes(range.start);
    const end = getMinutes(range.end);

    for (let time = start; time < end; time += intervalMinutes) {
      slots.push(formatTime(time));
    }
  }

  return slots;
}

function formatTimeRange(range: BookingTimeRange): string {
  const format = (time: string) => {
    const [hours, minutes] = time.split(':');
    return minutes === '00' ? `${hours}h` : `${hours}h${minutes}`;
  };
  return `${format(range.start)} às ${format(range.end)}`;
}

export function formatClinicHours(schedule: BookingScheduleConfig): string {
  const configuredDays = schedule.daysOfWeek
    .filter((day) => (schedule.timeRangesByDay[day] ?? []).length > 0)
    .sort((a, b) => a - b);
  const groupedHours = new Map<string, number[]>();

  for (const day of configuredDays) {
    const ranges = schedule.timeRangesByDay[day];
    const signature = ranges.map((range) => `${range.start}-${range.end}`).join(',');
    const group = groupedHours.get(signature) ?? [];
    group.push(day);
    groupedHours.set(signature, group);
  }

  const descriptions: string[] = [];
  for (const [signature, days] of groupedHours) {
    let start = days[0];
    let previous = start;

    for (let index = 1; index <= days.length; index += 1) {
      const current = days[index];
      if (current === previous + 1) {
        previous = current;
        continue;
      }

      const dayLabel =
        start === previous
          ? weekdayNames[start]
          : `${weekdayNames[start]} a ${weekdayNames[previous]}`;
      const times = signature
        .split(',')
        .map((range) => {
          const [rangeStart, rangeEnd] = range.split('-');
          return formatTimeRange({ start: rangeStart, end: rangeEnd });
        })
        .join(' e ');
      descriptions.push(`${dayLabel}: ${times}`);
      start = current;
      previous = current;
    }
  }

  return descriptions.length > 0 ? descriptions.join(' • ') : 'Horários sob consulta';
}

export function getAvailableBookingDays(
  schedule: BookingScheduleConfig,
  startingFrom: Date = new Date(),
  daysToReturn = 5
): BookingDay[] {
  const days: BookingDay[] = [];
  const current = new Date(startingFrom);
  current.setHours(12, 0, 0, 0);
  current.setDate(current.getDate() + 1);
  let daysChecked = 0;

  while (days.length < daysToReturn && daysChecked < 366) {
    const dayOfWeek = current.getDay();
    const dateKey = getDateKey(current);
    const ranges = schedule.timeRangesByDay[dayOfWeek] ?? [];
    const isAvailable =
      schedule.daysOfWeek.includes(dayOfWeek) &&
      ranges.length > 0 &&
      !schedule.annualClosures.includes(dateKey) &&
      !isBrazilianNationalHoliday(current);

    if (isAvailable) {
      const dayName = current.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
      const dateStr = current.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
      });
      const fullDate = current.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      });

      days.push({
        date: new Date(current),
        dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
        dateStr,
        fullDate,
        timeSlots: getTimeSlots(ranges, schedule.intervalMinutes),
      });
    }

    current.setDate(current.getDate() + 1);
    daysChecked += 1;
  }

  return days;
}
