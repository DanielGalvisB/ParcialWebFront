import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Biblioteca } from './biblioteca.model';

@Injectable({
  providedIn: 'root'
})
export class BibliotecaService {
  private apiUrl = 'http://localhost:8080/api/bibliotecas';

  constructor(private http: HttpClient) { }

  listarBibliotecas(): Observable<Biblioteca[]> {
    return this.http.get<Biblioteca[]>(this.apiUrl);
  }

  crearBiblioteca(biblioteca: Biblioteca): Observable<Biblioteca> {
    return this.http.post<Biblioteca>(this.apiUrl, biblioteca);
  }
}