import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { debounceTime, Subscription } from 'rxjs';
import { ConfirmDialog, ConfirmDialogData } from '../../components/confirm-dialog/confirm-dialog';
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
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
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

  public deleteProperty(property: PropertyListItem): void {
    const data: ConfirmDialogData = {
      title: 'Szálláshely törlése',
      message: `Biztosan törlöd ezt a szálláshelyet: ${property.name}? A hozzá tartozó foglalások is törlődnek.`,
      confirmText: 'Törlés',
    };

    this.dialog
      .open(ConfirmDialog, { data })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }

        this.propertyService.deleteProperty(property.id).subscribe({
          next: () => {
            this.snackBar.open('Szálláshely törölve', undefined, { duration: 5000 });
            this.loadProperties();
          },
          error: (error: HttpErrorResponse) => {
            this.snackBar.open(getErrorMessage(error), 'Bezárás', { duration: 5000 });
          },
        });
      });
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
