export type Grade = 1 | 2 | 3 | 4;

export interface EmployeeData {
  name: string;
  email: string;
  age: number;
  salary: number;
  durationWorked: number;
  grade: Grade;
  welcomeEmail?: boolean;
  pfAccountSetup?: boolean;
  itEquipment?: boolean;
}

export interface EmployeeApiResponse {
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  data: Array<{
    id: number;
    name: string;
    email: string;
    age: number;
    salary: number;
    durationWorked: number;
    grade: number;
  }>;
}
