import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { Subscription } from 'rxjs';
import { PropertyImage } from '../../components/property-image/property-image';
import { StatCard } from '../../components/stat-card/stat-card';
import { Overview } from '../../models/overview.model';
import { PropertyListItem } from '../../models/property.model';
import { PropertyService } from '../../services/property.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [
    DatePipe,
    MatCard,
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
    PropertyImage,
    StatCard,
  ],
  selector: 'app-overview-page',
  styleUrl: './overview-page.scss',
  templateUrl: './overview-page.html',
})
export class OverviewPage implements OnInit {
  private readonly propertyService = inject(PropertyService);
  private request?: Subscription;

  public readonly properties = signal<PropertyListItem[]>([]);
  public readonly selectedId = signal('');
  public readonly overview = signal<Overview | null>(null);
  public readonly loading = signal(true);
  public readonly errorMessage = signal('');

  public ngOnInit(): void {
    this.propertyService.getProperties().subscribe({
      next: (properties) => {
        this.properties.set(properties);
        if (properties.length > 0) {
          this.selectProperty(properties[0].id);
        } else {
          this.loading.set(false);
        }
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  public selectProperty(id: string): void {
    this.selectedId.set(id);
    this.overview.set(null);
    this.errorMessage.set('');
    this.loading.set(true);

    this.request?.unsubscribe();
    this.request = this.propertyService.getOverview(id).subscribe({
      next: (overview) => {
        this.overview.set(overview);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  private showError(error: HttpErrorResponse): void {
    this.errorMessage.set(getErrorMessage(error));
    this.loading.set(false);
  }
}
