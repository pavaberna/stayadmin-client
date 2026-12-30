import { EPropertyCategory } from './property-category.enum';

export interface PropertyListItem {
  id: string;
  imageUrl: string;
  name: string;
  location: string;
  category: EPropertyCategory;
}
