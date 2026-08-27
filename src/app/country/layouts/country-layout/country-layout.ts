import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenu } from '../../components/top-menu/top-menu';

@Component({
  imports: [RouterOutlet, TopMenu],
  selector: 'app-country-layout',
  templateUrl: './country-layout.html',
})
export class CountryLayout {}
