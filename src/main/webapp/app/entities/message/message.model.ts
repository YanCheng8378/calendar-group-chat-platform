import dayjs from 'dayjs/esm';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { MessageStatus } from 'app/entities/enumerations/message-status.model';

export interface IMessage {
  id: number;
  messageId?: number | null;
  content?: string | null;
  timestamp?: dayjs.Dayjs | null;
  status?: MessageStatus | null;
  user?: Pick<IAppUser, 'id'> | null;
}

export type NewMessage = Omit<IMessage, 'id'> & { id: null };
