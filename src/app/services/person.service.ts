import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private readonly dataUrl = 'data/persons.json';

  constructor(private http: HttpClient) {}

  gerPersonList(): Observable<Person[]> {
    return this.http.get<Person[]>(this.dataUrl);
  }
}
