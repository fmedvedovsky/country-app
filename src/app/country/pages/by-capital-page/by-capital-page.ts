import { Component, inject, signal } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { List } from '../../components/list/list';
import { CountryService } from '../../services/country-service';
import type { Country } from '../../interfaces/country.interface';

@Component({
  imports: [SearchInput, List],
  selector: 'app-by-capital-page',
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {
  countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<Country[]>([]);

  onSearch(query: string) {
    if (this.isLoading()) {
      return;
    }

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCapital(query).subscribe({
      next: (countries) => {
        this.isLoading.set(false);
        this.countries.set(countries);

        // Esta validación hay que hacerla porque la API al realizar una consulta por una capital inexistente
        // devuelve un arreglo vacío en lugar de un error.
        if (countries.length === 0) {
          this.isError.set(`No se encontraron resultados para la capital: ${query}`);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        this.countries.set([]);
        this.isError.set(err);
      },
    });
  }
}
