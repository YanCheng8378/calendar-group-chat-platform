import { Component, OnInit } from '@angular/core';

interface Timeslot {
  marked: boolean;
  clickable: boolean;
}

@Component({
  selector: 'app-group-calendar',
  templateUrl: './group-calendar.component.html',
  styleUrls: ['./group-calendar.component.scss'],
})
export class GroupCalendarComponent implements OnInit {
  weeks: Timeslot[][][] = [];
  currentWeekIndex: number = 0;
  days: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  ngOnInit() {
    this.initializeCalendar();
  }

  initializeCalendar() {
    const startDate = new Date(2024, 2, 3); // March 3, 2024
    for (let week = 0; week < 3; week++) {
      this.weeks[week] = [];
      for (let day = 0; day < 7; day++) {
        this.weeks[week][day] = [];
        for (let hour = 0; hour < 24; hour++) {
          const date = new Date(startDate);
          date.setDate(date.getDate() + week * 7 + day);
          date.setHours(hour, 0, 0, 0);
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;
          const clickable = !isWeekend && date.getHours() >= 6 && !(date.getDate() === 13 && date.getMonth() === 2);
          this.weeks[week][day][hour] = { marked: false, clickable: clickable };
        }
      }
    }
  }

  toggleMark(week: number, day: number, hour: number) {
    const slot = this.weeks[week][day][hour];
    if (slot.clickable) {
      slot.marked = !slot.marked;
    }
  }

  changeWeek(offset: number) {
    const newIndex = this.currentWeekIndex + offset;
    if (newIndex >= 0 && newIndex < this.weeks.length) {
      this.currentWeekIndex = newIndex;
    }
  }

  clearMarks() {
    this.weeks[this.currentWeekIndex].forEach(day =>
      day.forEach(slot => {
        if (slot.clickable) {
          slot.marked = false;
        }
      })
    );
    alert('submit successfully!');
  }

  // Helper functions for the template
  getFormattedTime(hour: number): string {
    return `${hour.toString().padStart(2, '0')}:00`;
  }
}
