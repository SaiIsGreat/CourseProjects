import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ElementsHome } from './elements/elements-home/elements-home';
import { CollectionsModule } from './collections/collections-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ElementsHome, CollectionsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('comps');
}
