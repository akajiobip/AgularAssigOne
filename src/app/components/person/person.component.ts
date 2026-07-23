import { Component, OnInit, signal } from '@angular/core';
import { Person } from '../../models/person';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person',
  imports: [],
  templateUrl: './person.component.html',
  styleUrl: './person.component.css',
})
export class PersonComponent implements OnInit {
  persons = signal<Person[]>([]);

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.personService.gerPersonList().subscribe({
      next: (data) => {
        this.persons.set(data);
      },
      error: (err) => {
        console.error('Failed to load person list', err);
      },
    });
  }
}
