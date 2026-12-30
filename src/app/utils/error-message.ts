import { HttpErrorResponse } from '@angular/common/http';

export function getErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Nem sikerült elérni a szervert!';
  }
  return error.error?.message ?? 'Váratlan hiba történt!';
}
