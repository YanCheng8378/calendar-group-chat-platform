import dayjs from 'dayjs/esm';

import { IVote, NewVote } from './vote.model';

export const sampleWithRequiredData: IVote = {
  id: 770,
};

export const sampleWithPartialData: IVote = {
  id: 72140,
  votedAt: dayjs('2024-03-03T14:34'),
};

export const sampleWithFullData: IVote = {
  id: 53795,
  voteId: 35772,
  votedAt: dayjs('2024-03-03T15:24'),
};

export const sampleWithNewData: NewVote = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
