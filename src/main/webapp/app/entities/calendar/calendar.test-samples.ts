import { CalendarType } from 'app/entities/enumerations/calendar-type.model';

import { ICalendar, NewCalendar } from './calendar.model';

export const sampleWithRequiredData: ICalendar = {
  id: 70069,
};

export const sampleWithPartialData: ICalendar = {
  id: 51921,
  calendarType: CalendarType['GroupCalendar'],
};

export const sampleWithFullData: ICalendar = {
  id: 70714,
  calendarType: CalendarType['PersonalCalendar'],
};

export const sampleWithNewData: NewCalendar = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
