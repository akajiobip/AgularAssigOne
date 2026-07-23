import { Component } from '@angular/core';
import { PersonComponent } from './components/person/person.component';

@Component({
  selector: 'app-root',
  imports: [PersonComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Person App';
}
