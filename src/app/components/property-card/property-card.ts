import { Component, input } from '@angular/core';
import { MatCard, MatCardContent, MatCardImage } from '@angular/material/card';
import { categoryLabels } from '../../models/property-category.enum';
import { PropertyListItem } from '../../models/property.model';

@Component({
  imports: [MatCard, MatCardContent, MatCardImage],
  selector: 'app-property-card',
  styleUrl: './property-card.scss',
  templateUrl: './property-card.html',
})
export class PropertyCard {
  public readonly property = input.required<PropertyListItem>();

  public readonly categoryLabels = categoryLabels;
}
