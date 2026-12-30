import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { PropertyCard } from '../../components/property-card/property-card';
import { PropertyListItem } from '../../models/property.model';
import { PropertyService } from '../../services/property.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [PropertyCard],
  selector: 'app-properties-page',
  styleUrl: './properties-page.scss',
  templateUrl: './properties-page.html',
})
export class PropertiesPage implements OnInit {
  private readonly propertyService = inject(PropertyService);

  public readonly properties = signal<PropertyListItem[]>([]);
  public readonly loading = signal(true);
  public readonly errorMessage = signal('');

  public ngOnInit(): void {
    this.loadProperties();
  }

  private loadProperties(): void {
    this.propertyService.getProperties().subscribe({
      next: (properties) => {
        this.properties.set(properties);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(getErrorMessage(error));
        this.loading.set(false);
      },
    });
  }
}
