import { Component } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from '@angular/router';

@Component({
  imports: [RouterLinkActive, RouterLinkWithHref],
  selector: 'country-top-menu',
  templateUrl: './top-menu.html',
})
export class TopMenu {}
