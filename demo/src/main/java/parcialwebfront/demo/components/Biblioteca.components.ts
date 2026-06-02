import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BibliotecaService } from './biblioteca.service';
import { Biblioteca } from './biblioteca.model';

@Component({
  selector: 'app-biblioteca',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './biblioteca.component.html',
  styleUrls: ['./biblioteca.component.css']
})
export class BibliotecaComponent implements OnInit {
  bibliotecas: Biblioteca[] = [];
  nuevaBiblioteca: Biblioteca = {
    nombre: '',
    direccion: '',
    telefono: '',
    responsable: ''
  };

  constructor(private bibliotecaService: BibliotecaService) {}

  ngOnInit(): void {
    this.cargarBibliotecas();
  }

  cargarBibliotecas(): void {
    this.bibliotecaService.listarBibliotecas().subscribe({
      next: (data) => this.bibliotecas = data,
      error: (err) => console.error('Error al cargar bibliotecas', err)
    });
  }

  guardarBiblioteca(): void {
    if (this.nuevaBiblioteca.nombre && this.nuevaBiblioteca.direccion) {
      this.bibliotecaService.crearBiblioteca(this.nuevaBiblioteca).subscribe({
        next: (res) => {
          this.bibliotecas.push(res);
          this.nuevaBiblioteca = { nombre: '', direccion: '', telefono: '', responsable: '' }; // Reset form
        },
        error: (err) => console.error('Error al guardar la biblioteca', err)
      });
    }
  }
}