import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { BookingSummary } from '../../components/booking-summary/booking-summary';
import { ConfirmDialog, ConfirmDialogData } from '../../components/confirm-dialog/confirm-dialog';
import { EBookingStatus, statusLabels } from '../../models/booking-status.enum';
import { Booking } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [
    BookingSummary,
    DatePipe,
    MatButton,
    MatCard,
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
  ],
  selector: 'app-bookings-page',
  styleUrl: './bookings-page.scss',
  templateUrl: './bookings-page.html',
})
export class BookingsPage implements OnInit {
  private readonly bookingService = inject(BookingService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  public readonly bookings = signal<Booking[]>([]);
  public readonly loading = signal(true);
  public readonly errorMessage = signal('');
  public readonly selectedStatus = signal<EBookingStatus | ''>('');

  public readonly filteredBookings = computed(() => {
    const status = this.selectedStatus();
    return this.bookings().filter((booking) => !status || booking.status === status);
  });

  public readonly EBookingStatus = EBookingStatus;
  public readonly statuses = Object.values(EBookingStatus);
  public readonly statusLabels = statusLabels;

  public ngOnInit(): void {
    this.loadBookings();
  }

  public confirmBooking(booking: Booking): void {
    this.askAndRun(
      {
        title: 'Foglalás visszaigazolása',
        message: `Visszaigazolod ezt a foglalást: ${booking.guestName}, ${booking.propertyName}?`,
        confirmText: 'Visszaigazolás',
      },
      this.bookingService.confirmBooking(booking.id),
      'Foglalás visszaigazolva',
    );
  }

  public cancelBooking(booking: Booking): void {
    this.askAndRun(
      {
        title: 'Foglalás lemondása',
        message: `Biztosan lemondod ezt a foglalást: ${booking.guestName}, ${booking.propertyName}? Ez nem vonható vissza.`,
        confirmText: 'Lemondás',
      },
      this.bookingService.cancelBooking(booking.id),
      'Foglalás lemondva',
    );
  }

  private askAndRun(
    data: ConfirmDialogData,
    request: Observable<void>,
    successMessage: string,
  ): void {
    this.dialog
      .open(ConfirmDialog, { data })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }

        request.subscribe({
          next: () => {
            this.snackBar.open(successMessage, undefined, { duration: 5000 });
            this.loadBookings();
          },
          error: (error: HttpErrorResponse) => {
            this.snackBar.open(getErrorMessage(error), 'Bezárás', { duration: 5000 });
          },
        });
      });
  }

  private loadBookings(): void {
    this.bookingService.getBookings().subscribe({
      next: (bookings) => {
        this.bookings.set(bookings);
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
