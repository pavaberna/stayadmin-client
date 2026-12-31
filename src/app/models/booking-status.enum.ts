export enum EBookingStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Cancelled = 'Cancelled',
}

export const statusLabels: Record<EBookingStatus, string> = {
  [EBookingStatus.Pending]: 'Függőben',
  [EBookingStatus.Confirmed]: 'Visszaigazolt',
  [EBookingStatus.Cancelled]: 'Lemondva',
};
