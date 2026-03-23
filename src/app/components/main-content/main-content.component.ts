import { Component } from '@angular/core';
import { WelcomeComponent } from "../welcome/welcome.component";
import { TaskListComponent } from "../task-list/task-list.component";

@Component({
  selector: 'app-main-content',
  imports: [WelcomeComponent, TaskListComponent],
  templateUrl: './main-content.component.html',
  styleUrl: './main-content.component.css'
})
export class MainContentComponent {

}
