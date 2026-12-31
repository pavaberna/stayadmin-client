import { Component, input } from '@angular/core';
import { MatCard } from '@angular/material/card';

@Component({
  imports: [MatCard],
  selector: 'app-stat-card',
  styleUrl: './stat-card.scss',
  templateUrl: './stat-card.html',
})
export class StatCard {
  public readonly label = input.required<string>();
  public readonly value = input.required<number>();
}
