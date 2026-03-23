import { TaskStatusEnum } from '../enums/task-status.enum';

export type TaskStatus =
  | TaskStatusEnum.TODO
  | TaskStatusEnum.DOING
  | TaskStatusEnum.DONE;

export interface IComments {
  id: string;
  description: string;
}

export interface ITask {
  id: string;
  name: string;
  description: string;
  comments: IComments[];
  status: TaskStatus;
}
