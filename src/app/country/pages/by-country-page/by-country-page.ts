import { Component } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { List } from '../../components/list/list';

@Component({
  imports: [SearchInput, List],
  selector: 'app-by-country-page',
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {}
