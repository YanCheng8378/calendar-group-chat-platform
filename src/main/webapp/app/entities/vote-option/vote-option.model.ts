import { IPoll } from 'app/entities/poll/poll.model';

export interface IVoteOption {
  id: number;
  optionId?: number | null;
  optionText?: string | null;
  poll?: Pick<IPoll, 'id'> | null;
}

export type NewVoteOption = Omit<IVoteOption, 'id'> & { id: null };
