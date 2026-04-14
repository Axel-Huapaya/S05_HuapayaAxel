import { Component, OnInit } from '@angular/core';
import { TaskService, Tarea } from './task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: false
})
export class AppComponent implements OnInit {
  tareas: Tarea[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tareas = this.taskService.getTareas();
  }

  // Lógica de conteo automático
  get tareasCompletadas(): number {
    return this.tareas.filter(t => t.completada).length;
  }

  agregarTarea(nombre: string) {
    this.taskService.agregarTarea(nombre);
  }

  eliminarTarea(index: number) {
    this.taskService.eliminarTarea(index);
  }

  completarTarea(index: number) {
    this.taskService.cambiarEstado(index);
  }
}