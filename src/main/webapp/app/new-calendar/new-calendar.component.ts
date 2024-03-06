import { Component } from '@angular/core';

interface Event {
  date: Date;
  title: string;
  description: string;
}

@Component({
  selector: 'app-new-calendar',
  templateUrl: './new-calendar.component.html',
  styleUrls: ['./new-calendar.component.scss'],
})
export class NewCalendarComponent {
  currentDate: Date = new Date();
  currentMonth: number = this.currentDate.getMonth();
  currentYear: number = this.currentDate.getFullYear();
  monthName: string = this.getMonthName(this.currentMonth);
  events: Event[] = [
    { date: new Date(this.currentYear, this.currentMonth, 5), title: 'Meeting with client', description: 'Discuss project details' },
    { date: new Date(this.currentYear, this.currentMonth, 10), title: 'Project deadline', description: 'Submit final report' },
    { date: new Date(this.currentYear, this.currentMonth, 15), title: 'Team meeting', description: 'Review progress' },
    { date: new Date(this.currentYear, this.currentMonth, 20), title: 'Training session', description: 'New software training' },
    { date: new Date(this.currentYear, this.currentMonth, 25), title: 'Company outing', description: 'Team-building activities' },
  ];
  days: { number: number; date: Date; title: string; description: string; hasEvent: boolean }[] = [];
  eventDetailsVisible: boolean = false;
  eventDate: string = 'empty';
  eventDescription: string = 'empty';

  constructor() {
    this.displayCalendar(this.currentMonth, this.currentYear);
  }

  displayCalendar(month: number, year: number): void {
    const firstDayOfMonth = new Date(year, month, 1);
    const startingDayOfWeek = firstDayOfMonth.getDay(); // 获取第一天是星期几

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // 计算第一个日期格子之前的空白格子数量
    let leadingEmptyCells = startingDayOfWeek === 0 ? 6 : startingDayOfWeek;

    this.days = Array.from({ length: leadingEmptyCells }, (_, i) => {
      const date = new Date(year, month, 1 - leadingEmptyCells + i);
      const event = this.events.find(
        event =>
          event.date.getDate() === date.getDate() &&
          event.date.getMonth() === date.getMonth() &&
          event.date.getFullYear() === date.getFullYear()
      );
      return {
        number: date.getDate(),
        date,
        title: event ? event.title : '',
        description: event ? event.description : '',
        hasEvent: !!event,
      };
    });

    this.days = this.days.concat(
      Array.from({ length: daysInMonth }, (_, i) => {
        const date = new Date(year, month, i + 1);
        const event = this.events.find(
          event =>
            event.date.getDate() === date.getDate() &&
            event.date.getMonth() === date.getMonth() &&
            event.date.getFullYear() === date.getFullYear()
        );
        return {
          number: i + 1,
          date,
          title: event ? event.title : '',
          description: event ? event.description : '',
          hasEvent: !!event,
        };
      })
    );

    this.monthName = this.getMonthName(month);
  }

  getMonthName(monthIndex: number): string {
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    return months[monthIndex];
  }

  previousMonth(): void {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.clearEventDetails();
    this.displayCalendar(this.currentMonth, this.currentYear);
  }

  nextMonth(): void {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.clearEventDetails();
    this.displayCalendar(this.currentMonth, this.currentYear);
  }

  clearEventDetails(): void {
    this.eventDate = 'empty';
    this.eventDescription = 'empty';
    this.eventDetailsVisible = false;
  }

  showEventDetails(date: Date, description: string): void {
    this.eventDate = date.toDateString();
    this.eventDescription = description;
    this.eventDetailsVisible = true;
  }
}
