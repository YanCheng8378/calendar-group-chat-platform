import dayjs from 'dayjs/esm';
import { IAppUser } from 'app/entities/app-user/app-user.model';

export interface IPoll {
  id: number;
  pollId?: number | null;
  title?: string | null;
  description?: string | null;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  user?: Pick<IAppUser, 'id'> | null;
}

export type NewPoll = Omit<IPoll, 'id'> & { id: null };
