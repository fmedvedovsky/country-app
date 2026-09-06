import type { Country } from '../interfaces/country.interface';
import type { RESTCountry } from '../interfaces/rest-countries.interfaces';

export class CountryMapper {
  static mapRestCountryToCountry(restCountry: RESTCountry): Country {
    const countryCapitals: string[] = [];
    restCountry.capitals.forEach((capital) => {
      countryCapitals.push(capital.name);
    });

    const country: Country = {
      alfa2: restCountry.codes.alpha_2,
      name: restCountry.names.translations['spa'].common ?? 'No Spanish Name',
      flag: restCountry.flag.emoji,
      flagSvg: restCountry.flag.url_svg,
      capital: countryCapitals.join(', '),
      population: restCountry.population,
    };

    return country;
  }

  static mapRestCountryArrayToCountryArray(restCountries: RESTCountry[]): Country[] {
    return restCountries.map(this.mapRestCountryToCountry);
  }
}
