import { IVoteOption, NewVoteOption } from './vote-option.model';

export const sampleWithRequiredData: IVoteOption = {
  id: 75501,
  optionText: 'Account',
};

export const sampleWithPartialData: IVoteOption = {
  id: 46388,
  optionId: 89749,
  optionText: 'firewall Table',
};

export const sampleWithFullData: IVoteOption = {
  id: 86291,
  optionId: 3421,
  optionText: 'Cotton Avon',
};

export const sampleWithNewData: NewVoteOption = {
  optionText: 'Ball',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
