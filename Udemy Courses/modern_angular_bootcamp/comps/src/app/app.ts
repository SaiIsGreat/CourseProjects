import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ElementsHome } from './elements/elements-home/elements-home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ElementsHome],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('comps');
}
