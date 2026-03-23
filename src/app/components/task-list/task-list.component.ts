import { Component, inject } from '@angular/core';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [TaskCardComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskListComponent {
  private readonly _TaskService = inject(TaskService);

  ngOnInit() {
    this._TaskService.todoTasks.subscribe((todoList) => {
      console.log('todoList', todoList);

      todoList[0].name = 'Nome Alterado';
    });
  }
}
