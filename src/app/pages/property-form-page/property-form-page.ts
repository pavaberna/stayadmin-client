import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatError, MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { PropertyImage } from '../../components/property-image/property-image';
import { categoryLabels, EPropertyCategory } from '../../models/property-category.enum';
import { SaveProperty } from '../../models/property.model';
import { PropertyService } from '../../services/property.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [
    MatButton,
    MatCard,
    MatCardContent,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    MatSuffix,
    PropertyImage,
    ReactiveFormsModule,
    RouterLink,
  ],
  selector: 'app-property-form-page',
  styleUrl: './property-form-page.scss',
  templateUrl: './property-form-page.html',
})
export class PropertyFormPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly propertyService = inject(PropertyService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  public readonly saving = signal(false);

  public readonly categories = Object.values(EPropertyCategory);
  public readonly categoryLabels = categoryLabels;
  public readonly rooms = [
    { type: 'Standard', label: 'Standard szoba (2 férőhely)' },
    { type: 'Superior', label: 'Superior szoba (3 férőhely)' },
    { type: 'Family', label: 'Családi szoba (4 férőhely)' },
  ];

  private readonly textValidators = [Validators.required, Validators.pattern(/\S/)];
  private readonly priceValidators = [Validators.required, Validators.min(0)];

  public readonly propertyForm = this.formBuilder.group({
    name: this.formBuilder.nonNullable.control('', this.textValidators),
    location: this.formBuilder.nonNullable.control('', this.textValidators),
    address: this.formBuilder.nonNullable.control('', this.textValidators),
    category: this.formBuilder.control<EPropertyCategory | null>(null, [Validators.required]),
    description: this.formBuilder.nonNullable.control(''),
    imageUrl: this.formBuilder.nonNullable.control(''),
    roomPrices: this.formBuilder.group({
      Standard: this.formBuilder.control<number | null>(null, this.priceValidators),
      Superior: this.formBuilder.control<number | null>(null, this.priceValidators),
      Family: this.formBuilder.control<number | null>(null, this.priceValidators),
    }),
  });

  public blockInvalidKeys(event: KeyboardEvent): void {
    if (['-', '+', 'e', 'E'].includes(event.key)) {
      event.preventDefault();
    }
  }

  public save(): void {
    if (this.propertyForm.invalid || this.saving()) {
      return;
    }

    const property = this.propertyForm.getRawValue() as SaveProperty;
    property.imageUrl = property.imageUrl.trim();

    this.saving.set(true);
    this.propertyService.createProperty(property).subscribe({
      next: () => {
        this.snackBar.open('Szálláshely létrehozva', undefined, { duration: 5000 });
        this.router.navigateByUrl('/properties');
      },
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        this.snackBar.open(getErrorMessage(error), 'Bezárás', { duration: 5000 });
      },
    });
  }
}
