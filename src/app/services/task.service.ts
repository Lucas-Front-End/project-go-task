import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { ITask } from '../interfaces/task.interface';
import { ITaskFormControls } from '../interfaces/task-form-data';
import { TaskStatusEnum } from '../enums/task-status.enum';
import { generateId } from '../utils/generate-unique-id';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Backlog
  private todoTask$ = new BehaviorSubject<ITask[]>([]);
  readonly todoTasks = this.todoTask$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)));

  // Doing
  private doingTask$ = new BehaviorSubject<ITask[]>([]);
  readonly doingTasks = this.doingTask$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)));

  // done
  private doneTask$ = new BehaviorSubject<ITask[]>([]);
  readonly doneTasks = this.doneTask$
    .asObservable()
    .pipe(map((tasks) => structuredClone(tasks)));

  addTask(TaskInfos: ITaskFormControls) {
    const newTask: ITask = {
      ...TaskInfos,
      status: TaskStatusEnum.TODO,
      id: generateId(),
      comments: [],
    };

    const currentList = this.todoTask$.value;

    this.todoTask$.next([...currentList, newTask]);
  }
}
