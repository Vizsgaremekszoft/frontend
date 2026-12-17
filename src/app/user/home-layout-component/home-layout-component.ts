import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home-layout-component',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './home-layout-component.html',
  styleUrl: './home-layout-component.css',
})
export class HomeLayoutComponent {

}
