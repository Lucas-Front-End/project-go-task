import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { IComments, ITask } from '../../interfaces/task.interface';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { generateId } from '../../utils/generate-unique-id';

@Component({
  selector: 'app-task-comments-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './task-comments-modal.component.html',
  styleUrl: './task-comments-modal.component.css',
})
export class TaskCommentsModalComponent {
  taskCommentChanged = false;
  commentControl = new FormControl('', [Validators.required]);

  @ViewChild('commentInput') commentInputRed!: ElementRef<HTMLInputElement>;

  readonly _task: ITask = inject(DIALOG_DATA);
  readonly _dialogRef: DialogRef<boolean> = inject(DialogRef);

  onAddComment() {
    const newComment: IComments = {
      id: generateId(),
      description: this.commentControl.value ? this.commentControl.value : '',
    };

    this._task.comments.unshift(newComment);

    this.commentControl.reset();

    this.taskCommentChanged = true;

    this.commentInputRed.nativeElement.focus();
  }

  onRemoveModal(commentId: string) {
    this._task.comments = this._task.comments.filter(
      (comment) => comment.id !== commentId,
    );

    this.taskCommentChanged = true;
  }

  onCloseModal() {
    this._dialogRef.close(this.taskCommentChanged);
  }
}
