import { Component, inject } from '@angular/core';
import { ModalControllerService } from '../../services/modal-controller.service';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  private readonly _modalCOntrollerService = inject(ModalControllerService);

  openEditTaskModal() {
    const dialogRef = this._modalCOntrollerService.EditTask({
      name: '1',
      description: '2',
    });
    dialogRef.closed.subscribe((taskForm) => {
      console.log('Edit', taskForm);
    });
  }

  openTaskCommentModal() {
    this._modalCOntrollerService.TaskComment();
  }
}
