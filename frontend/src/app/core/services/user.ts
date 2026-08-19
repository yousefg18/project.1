import {
  inject,
  Injectable
} from "@angular/core";

import {
  HttpClient
} from "@angular/common/http";

import {
  Observable
} from "rxjs";

import {
  API_BASE_URL
} from "../api.config";

import type {
  ApiResponse
} from "../../models/api.reponse";

import type {
  User,
  CreateUserInput,
  UpdateUserInput
} from "../../models/user";

@Injectable({
  providedIn: "root"
})
export class UserService {

  private readonly http =
    inject(HttpClient);

  private readonly url =
    `${API_BASE_URL}/users`;

  getUsers(): Observable<ApiResponse<User[]>> {
    return this.http.get<ApiResponse<User[]>>(
      this.url
    );
  }

  getUserById(
    id: string
  ): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(
      `${this.url}/${id}`
    );
  }

  createUser(
    user: CreateUserInput
  ): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(
      this.url,
      user
    );
  }

  updateUser(
    id: string,
    updates: UpdateUserInput
  ): Observable<ApiResponse<User>> {
    return this.http.patch<ApiResponse<User>>(
      `${this.url}/${id}`,
      updates
    );
  }

  deleteUser(
    id: string
  ): Observable<{
    success: boolean;
    message: string;
  }> {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(
      `${this.url}/${id}`
    );
  }
}