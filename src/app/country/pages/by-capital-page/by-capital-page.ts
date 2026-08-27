import { Component } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { List } from '../../components/list/list';

@Component({
  imports: [SearchInput, List],
  selector: 'app-by-capital-page',
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {
  onSearch(value: string) {
    console.log(value);
  }
}
