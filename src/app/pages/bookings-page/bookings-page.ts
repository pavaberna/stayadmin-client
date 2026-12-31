import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { EBookingStatus, statusLabels } from '../../models/booking-status.enum';
import { Booking } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';
import { getErrorMessage } from '../../utils/error-message';

@Component({
  imports: [DatePipe, MatCard, MatFormField, MatLabel, MatOption, MatSelect],
  selector: 'app-bookings-page',
  styleUrl: './bookings-page.scss',
  templateUrl: './bookings-page.html',
})
export class BookingsPage implements OnInit {
  private readonly bookingService = inject(BookingService);

  public readonly bookings = signal<Booking[]>([]);
  public readonly loading = signal(true);
  public readonly errorMessage = signal('');
  public readonly selectedStatus = signal<EBookingStatus | ''>('');

  public readonly filteredBookings = computed(() => {
    const status = this.selectedStatus();
    return this.bookings().filter((booking) => !status || booking.status === status);
  });

  public readonly statuses = Object.values(EBookingStatus);
  public readonly statusLabels = statusLabels;

  public ngOnInit(): void {
    this.loadBookings();
  }

  private loadBookings(): void {
    this.bookingService.getBookings().subscribe({
      next: (bookings) => {
        this.bookings.set(bookings);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage.set(getErrorMessage(error));
        this.loading.set(false);
      },
    });
  }
}
