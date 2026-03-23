export interface ITaskFormModalData {
  mode: 'create' | 'edit';
  formValues: ITaskFormControls;
}

export interface ITaskFormControls {
  name: string;
  description: string;
}
