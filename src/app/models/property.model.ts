import { EPropertyCategory } from './property-category.enum';

export interface RoomPrices {
  Standard: number;
  Superior: number;
  Family: number;
}

export interface PropertyListItem {
  id: string;
  imageUrl: string;
  name: string;
  location: string;
  category: EPropertyCategory;
}

export interface Property extends PropertyListItem {
  description: string;
  address: string;
  roomPrices: RoomPrices;
}

export type SaveProperty = Omit<Property, 'id'>;
