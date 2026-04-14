import { Injectable } from '@angular/core';

export interface Tarea {
  nombre: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  tareas: Tarea[] = [
    { nombre: 'Estudiar Angular', completada: false },
    { nombre: 'Hacer tarea', completada: false },
    { nombre: 'Comprar comida', completada: false },
    { nombre: 'Lavar ropa', completada: false }
  ];

  getTareas() {
    return this.tareas;
  }

  agregarTarea(nombre: string) {
    this.tareas.push({ nombre, completada: false });
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }

  cambiarEstado(index: number) {
    this.tareas[index].completada = !this.tareas[index].completada;
  }
}