import { Component, computed, input } from '@angular/core';
import { EBookingStatus } from '../../models/booking-status.enum';
import { Booking } from '../../models/booking.model';
import { StatCard } from '../stat-card/stat-card';

@Component({
  imports: [StatCard],
  selector: 'app-booking-summary',
  styleUrl: './booking-summary.scss',
  templateUrl: './booking-summary.html',
})
export class BookingSummary {
  public readonly bookings = input.required<Booking[]>();

  public readonly pending = computed(() => this.countByStatus(EBookingStatus.Pending));
  public readonly confirmed = computed(() => this.countByStatus(EBookingStatus.Confirmed));
  public readonly cancelled = computed(() => this.countByStatus(EBookingStatus.Cancelled));

  private countByStatus(status: EBookingStatus): number {
    return this.bookings().filter((booking) => booking.status === status).length;
  }
}
