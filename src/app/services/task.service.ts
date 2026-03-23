import { Injectable } from '@angular/core';
import { BehaviorSubject, map, tap } from 'rxjs';
import { IComments, ITask, TaskStatus } from '../interfaces/task.interface';
import { ITaskFormControls } from '../interfaces/task-form-data';
import { TaskStatusEnum } from '../enums/task-status.enum';
import { generateId } from '../utils/generate-unique-id';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Backlog
  private todoTask$ = new BehaviorSubject<ITask[]>(
    this.loadTaskLocalStorage(TaskStatusEnum.TODO),
  );
  readonly todoTasks = this.todoTask$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTaskLocalStorage(TaskStatusEnum.TODO, tasks)),
  );

  // Doing
  private doingTask$ = new BehaviorSubject<ITask[]>(
    this.loadTaskLocalStorage(TaskStatusEnum.DOING),
  );
  readonly doingTasks = this.doingTask$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTaskLocalStorage(TaskStatusEnum.DOING, tasks)),
  );

  // done
  private doneTask$ = new BehaviorSubject<ITask[]>(
    this.loadTaskLocalStorage(TaskStatusEnum.DONE),
  );
  readonly doneTasks = this.doneTask$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTaskLocalStorage(TaskStatusEnum.DONE, tasks)),
  );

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

  updateTaskStatus(
    taskId: string,
    taskCurrentStatus: TaskStatus,
    taskNextStatus: TaskStatus,
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const nextTaskList = this.getTaskListByStatus(taskNextStatus);
    const currentTask = currentTaskList.value.find(
      (task) => task.id === taskId,
    );

    if (currentTask) {
      // Status atualizado
      currentTask.status = taskNextStatus;

      // Removendo a tarefa da lista atual
      const currentTaskListWithoutTask = currentTaskList.value.filter(
        (task) => task.id !== taskId,
      );
      currentTaskList.next([...currentTaskListWithoutTask]);

      // Adicionando a tarefa na nova lista
      nextTaskList.next([...nextTaskList.value, { ...currentTask }]);
    }
  }

  UpdateTaskNameAndDescription(
    taskid: string,
    taskCurrentStatus: TaskStatus,
    newTaskName: string,
    newTaskDescription: string,
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const currentTaskIndex = currentTaskList.value.findIndex(
      (task) => task.id === taskid,
    );

    if (currentTaskIndex > -1) {
      const updateTaskList = [...currentTaskList.value];

      updateTaskList[currentTaskIndex] = {
        ...updateTaskList[currentTaskIndex],
        name: newTaskName,
        description: newTaskDescription,
      };

      currentTaskList.next(updateTaskList);
    }
  }

  UpdateTaskComments(
    taskid: string,
    taskCurrentStatus: TaskStatus,
    newTaskComments: IComments[],
  ) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const currentTaskIndex = currentTaskList.value.findIndex(
      (task) => task.id === taskid,
    );

    if (currentTaskIndex > -1) {
      const updateComments = [...currentTaskList.value];

      updateComments[currentTaskIndex] = {
        ...updateComments[currentTaskIndex],
        comments: [...newTaskComments],
      };

      currentTaskList.next(updateComments);
    }
  }

  deleteTask(taskId: string, taskCurrentStatus: TaskStatus) {
    const currentTaskList = this.getTaskListByStatus(taskCurrentStatus);
    const newTaskList = currentTaskList.value.filter(
      (task) => task.id !== taskId,
    );

    currentTaskList.next(newTaskList);
  }

  private saveTaskLocalStorage(key: string, tasks: ITask[]) {
    try {
      localStorage.setItem(key, JSON.stringify(tasks));
    } catch (error) {
      console.error('Erro ao salvar tarefas no LocalStorage!', error);
    }
  }

  private loadTaskLocalStorage(key: string) {
    try {
      const tasks = localStorage.getItem(key);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Erro tentar recuperar as tarefas do LocalStorage!', error);
    }
  }

  private getTaskListByStatus(taskStatus: TaskStatus) {
    const taskList = {
      [TaskStatusEnum.TODO]: this.todoTask$,
      [TaskStatusEnum.DOING]: this.doingTask$,
      [TaskStatusEnum.DONE]: this.doneTask$,
    };

    return taskList[taskStatus];
  }
}
