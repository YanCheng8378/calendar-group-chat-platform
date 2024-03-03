import dayjs from 'dayjs/esm';

import { MessageStatus } from 'app/entities/enumerations/message-status.model';

import { IMessage, NewMessage } from './message.model';

export const sampleWithRequiredData: IMessage = {
  id: 29027,
  content: 'turn-key SQL Oklahoma',
};

export const sampleWithPartialData: IMessage = {
  id: 14556,
  content: 'Global Louisiana',
  timestamp: dayjs('2024-03-03T02:57'),
  status: MessageStatus['SENT'],
};

export const sampleWithFullData: IMessage = {
  id: 42830,
  messageId: 35426,
  content: 'Front-line',
  timestamp: dayjs('2024-03-03T07:55'),
  status: MessageStatus['READ'],
};

export const sampleWithNewData: NewMessage = {
  content: 'invoice aggregate Germany',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
