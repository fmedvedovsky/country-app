import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import type { RESTCountryResponse } from '../interfaces/rest-countries.interfaces';
import { map, Observable, catchError, throwError } from 'rxjs';
import { CountryMapper } from '../mappers/country.mapper';
import type { Country } from '../interfaces/country.interface';

const API_URL = 'https://api.restcountries.com/countries/v5';
// const API_KEY = 'rc_live_a7e2ea8d4d2b4f659e557e5a3c26fdd1';
const API_KEY = 'rc_live_a7e2ea8d4d2b4f659e557e5a3c26f';

@Service()
export class CountryService {
  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http
      .get<RESTCountryResponse>(`${API_URL}/capitals?q=${query}`, {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
        },
      })
      .pipe(
        map((restCountryResponse) =>
          CountryMapper.mapRestCountryArrayToCountryArray(restCountryResponse.data.objects),
        ),
        catchError((error) => {
          console.log('Error fetching ', error);
          return throwError(() => new Error(`No se pudo obtener países con ese query "${query}"`));
        }),
      );
  }
}
