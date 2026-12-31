import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-property-image',
  styleUrl: './property-image.scss',
  templateUrl: './property-image.html',
})
export class PropertyImage {
  public readonly url = input.required<string>();
  public readonly alt = input('');

  public readonly failedUrl = signal('');
}
