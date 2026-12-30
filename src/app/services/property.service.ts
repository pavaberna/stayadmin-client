import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api-url';
import { PropertyListItem } from '../models/property.model';

@Service()
export class PropertyService {
  private readonly httpClient = inject(HttpClient);

  public getProperties(): Observable<PropertyListItem[]> {
    return this.httpClient.get<PropertyListItem[]>(`${apiUrl}/properties`);
  }
}
