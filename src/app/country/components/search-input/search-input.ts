import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'country-search-input',
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder = input.required<string>();
  value = output<string>();
}
