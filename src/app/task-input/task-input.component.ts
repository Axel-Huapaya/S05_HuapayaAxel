import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-input',
  standalone: false,
  templateUrl: './task-input.component.html',
  styleUrl: './task-input.component.css'
})
export class TaskInputComponent {

  nuevaTarea: string = '';

  @Output() tareaAgregada = new EventEmitter<string>();

  agregar() {
    // REQUISITO 4: Validar que no esté vacío (elimina espacios en blanco con trim)
    if (this.nuevaTarea.trim().length > 0) {
      this.tareaAgregada.emit(this.nuevaTarea.trim());
      this.nuevaTarea = ''; // Limpiamos el input
    } else {
      alert("⚠️ No puedes agregar una tarea vacía");
    }
  }
}