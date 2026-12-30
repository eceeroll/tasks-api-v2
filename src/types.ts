export interface Task {
  id: number;
  title: string;
  done: boolean;
}

export interface NewTask {
  title: string;
}

export type ApiValidationError = {
  error: {
    message: string;
    details: {
      field: string;
      message: string;
    }[];
  };
};
