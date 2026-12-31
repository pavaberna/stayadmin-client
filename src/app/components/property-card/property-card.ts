import { Component, input } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { categoryLabels } from '../../models/property-category.enum';
import { PropertyListItem } from '../../models/property.model';
import { PropertyImage } from '../property-image/property-image';

@Component({
  imports: [MatCard, MatCardContent, PropertyImage],
  selector: 'app-property-card',
  styleUrl: './property-card.scss',
  templateUrl: './property-card.html',
})
export class PropertyCard {
  public readonly property = input.required<PropertyListItem>();

  public readonly categoryLabels = categoryLabels;
}
