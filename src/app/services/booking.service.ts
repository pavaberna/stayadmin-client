import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api-url';
import { Booking } from '../models/booking.model';

@Service()
export class BookingService {
  private readonly httpClient = inject(HttpClient);

  public getBookings(): Observable<Booking[]> {
    return this.httpClient.get<Booking[]>(`${apiUrl}/bookings`);
  }

  public confirmBooking(id: string): Observable<void> {
    return this.httpClient.post<void>(`${apiUrl}/bookings/${id}/confirm`, null);
  }

  public cancelBooking(id: string): Observable<void> {
    return this.httpClient.post<void>(`${apiUrl}/bookings/${id}/cancel`, null);
  }
}
