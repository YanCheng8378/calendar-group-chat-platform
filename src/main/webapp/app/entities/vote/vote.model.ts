import dayjs from 'dayjs/esm';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { IVoteOption } from 'app/entities/vote-option/vote-option.model';

export interface IVote {
  id: number;
  voteId?: number | null;
  votedAt?: dayjs.Dayjs | null;
  user?: Pick<IAppUser, 'id'> | null;
  voteOption?: Pick<IVoteOption, 'id'> | null;
}

export type NewVote = Omit<IVote, 'id'> & { id: null };
