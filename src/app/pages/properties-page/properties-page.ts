import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { debounceTime, Subscription } from 'rxjs';
import { PropertyCard } from '../../components/property-card/property-card';
import { categoryLabels, EPropertyCategory } from '../../models/property-category.enum';
import { PropertyListItem } from '../../models/property.model';
import { PropertyService } from '../../services/property.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    PropertyCard,
    ReactiveFormsModule,
    RouterLink,
  ],
  selector: 'app-properties-page',
  styleUrl: './properties-page.scss',
  templateUrl: './properties-page.html',
})
export class PropertiesPage implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly propertyService = inject(PropertyService);
  private request?: Subscription;

  public readonly properties = signal<PropertyListItem[]>([]);
  public readonly loading = signal(true);
  public readonly errorMessage = signal('');

  public readonly categories = Object.values(EPropertyCategory);
  public readonly categoryLabels = categoryLabels;

  public readonly filterForm = this.formBuilder.nonNullable.group({
    name: '',
    category: this.formBuilder.nonNullable.control<EPropertyCategory | ''>(''),
  });

  constructor() {
    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed())
      .subscribe(() => this.loadProperties());
  }

  public ngOnInit(): void {
    this.loadProperties();
  }

  private loadProperties(): void {
    const { name, category } = this.filterForm.getRawValue();

    this.request?.unsubscribe();
    this.request = this.propertyService.getProperties(name.trim(), category).subscribe({
      next: (properties) => {
        this.properties.set(properties);
        this.errorMessage.set('');
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(getErrorMessage(error));
        this.loading.set(false);
      },
    });
  }
}
