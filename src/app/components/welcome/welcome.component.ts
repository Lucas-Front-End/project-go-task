import { Component, inject } from '@angular/core';
import { ModalControllerService } from '../../services/modal-controller.service';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  private readonly _modalCOntrollerService = inject(ModalControllerService);
  private readonly _TaskService = inject(TaskService);

  openNewTaskModal() {
    const dialogRef = this._modalCOntrollerService.NewTask();

    dialogRef.closed.subscribe((taskForm) => {
      console.log('result', taskForm);
      if (taskForm) {
        this._TaskService.addTask(taskForm);
      }
    });
  }
}
