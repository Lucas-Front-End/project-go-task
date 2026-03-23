import { inject, Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormModalComponent } from '../components/task-form-modal/task-form-modal.component';
import { TaskCommentsModalComponent } from '../components/task-comments-modal/task-comments-modal.component';
import { ITaskFormControls } from '../interfaces/task-form-data';
import { ITask } from '../interfaces/task.interface';

@Injectable({
  providedIn: 'root',
})
export class ModalControllerService {
  private readonly modalSize = { width: '617px', maxWidth: '95%' };
  private readonly _dialog = inject(Dialog);

  NewTask() {
    return this._dialog.open<ITaskFormControls>(TaskFormModalComponent, {
      ...this.modalSize,
      disableClose: true,
      data: {
        mode: 'create',
        formValues: {
          name: '',
          description: '',
        },
      },
    });
  }
  EditTask(formValues: ITaskFormControls) {
    return this._dialog.open<ITaskFormControls>(TaskFormModalComponent, {
      ...this.modalSize,
      disableClose: true,

      data: {
        mode: 'edit',
        formValues,
      },
    });
  }
  TaskComment(task: ITask) {
    return this._dialog.open(TaskCommentsModalComponent, {
      ...this.modalSize,
      disableClose: true,
      data: task,
    });
  }
}
