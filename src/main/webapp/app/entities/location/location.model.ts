export interface ILocation {
  id: number;
  name?: string | null;
  map?: number | null;
  lat?: number | null;
  lon?: number | null;
}

export type NewLocation = Omit<ILocation, 'id'> & { id: null };
