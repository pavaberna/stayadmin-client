import { Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { categoryLabels } from '../../models/property-category.enum';
import { PropertyListItem } from '../../models/property.model';
import { PropertyImage } from '../property-image/property-image';

@Component({
  imports: [MatButton, MatCard, MatCardActions, MatCardContent, PropertyImage, RouterLink],
  selector: 'app-property-card',
  styleUrl: './property-card.scss',
  templateUrl: './property-card.html',
})
export class PropertyCard {
  public readonly property = input.required<PropertyListItem>();
  public readonly remove = output<void>();

  public readonly categoryLabels = categoryLabels;
}
