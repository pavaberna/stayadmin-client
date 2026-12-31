import { Booking } from './booking.model';

export interface UpcomingCheckIn {
  imageUrl: string;
  guestName: string;
  propertyName: string;
  date: string;
}

export interface Overview {
  today: {
    booked: number;
    checkIns: number;
    checkOuts: number;
  };
  recentBookings: Omit<Booking, 'status'>[];
  upcomingCheckIns: UpcomingCheckIn[];
}
