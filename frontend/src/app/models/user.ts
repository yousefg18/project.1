export type UserRole =
  | "Customer"
  | "Admin";

export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type UpdateUserInput =
  Partial<CreateUserInput>;