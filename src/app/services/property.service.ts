import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api-url';
import { Overview } from '../models/overview.model';
import { EPropertyCategory } from '../models/property-category.enum';
import { Property, PropertyListItem, SaveProperty } from '../models/property.model';

@Service()
export class PropertyService {
  private readonly httpClient = inject(HttpClient);

  public getProperties(
    name = '',
    category: EPropertyCategory | '' = '',
  ): Observable<PropertyListItem[]> {
    return this.httpClient.get<PropertyListItem[]>(`${apiUrl}/properties`, {
      params: { name, category },
    });
  }

  public getProperty(id: string): Observable<Property> {
    return this.httpClient.get<Property>(`${apiUrl}/properties/${id}`);
  }

  public createProperty(property: SaveProperty): Observable<Property> {
    return this.httpClient.post<Property>(`${apiUrl}/properties`, property);
  }

  public updateProperty(id: string, property: SaveProperty): Observable<Property> {
    return this.httpClient.put<Property>(`${apiUrl}/properties/${id}`, property);
  }

  public deleteProperty(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${apiUrl}/properties/${id}`);
  }

  public getOverview(id: string): Observable<Overview> {
    return this.httpClient.get<Overview>(`${apiUrl}/properties/${id}/overview`);
  }
}
