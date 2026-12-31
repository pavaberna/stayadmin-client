import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api-url';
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

  public createProperty(property: SaveProperty): Observable<Property> {
    return this.httpClient.post<Property>(`${apiUrl}/properties`, property);
  }
}
