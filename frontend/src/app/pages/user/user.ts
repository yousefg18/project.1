import {
  Component,
  inject,
  OnInit,
  signal
} from "@angular/core";

import { FormsModule } from "@angular/forms";

import { UserService } from "../../core/services/user";

import type {
  User,
  CreateUserInput
} from "../../models/user";

@Component({
  selector: "app-user",
  imports: [FormsModule],
  templateUrl: "./user.html",
  styleUrl: "./user.css"
})
export class user implements OnInit {

  private readonly userService =
    inject(UserService);

  users = signal<User[]>([]);

  loading = signal(false);

  message = signal("");

  editingUserId =
    signal<string | null>(null);

  form: CreateUserInput = {
    name: "",
    email: "",
    password: "",
    role: "Customer"
  };

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {

    this.loading.set(true);
    this.message.set("");

    this.userService
      .getUsers()
      .subscribe({

        next: (response) => {

          this.users.set(response.data);

          this.loading.set(false);
        },

        error: (error) => {

          console.log(
            "GET USERS ERROR:",
            error
          );

          this.message.set(
            error.error?.message ||
            "Could not load users"
          );

          this.loading.set(false);
        }
      });
  }

  resetForm(): void {

    this.form = {
      name: "",
      email: "",
      password: "",
      role: "Customer"
    };
  }

  saveUser(): void {

    this.message.set("");

    const editingId =
      this.editingUserId();

    if (editingId) {

      this.userService
        .updateUser(
          editingId,
          this.form
        )
        .subscribe({

          next: () => {

            this.message.set(
              "User updated successfully"
            );

            this.cancelEdit();

            this.loadUsers();
          },

          error: (error) => {

            console.log(
              "UPDATE USER ERROR:",
              error
            );

            this.message.set(
              error.error?.message ||
              "Could not update user"
            );
          }
        });

      return;
    }

    this.userService
      .createUser(this.form)
      .subscribe({

        next: () => {

          this.message.set(
            "User created successfully"
          );

          this.resetForm();

          this.loadUsers();
        },

        error: (error) => {

          console.log(
            "CREATE USER ERROR:",
            error
          );

          this.message.set(
            error.error?.message ||
            "Could not create user"
          );
        }
      });
  }

  deleteUser(id: string): void {

    if (!window.confirm(
      "Delete this user?"
    )) {
      return;
    }

    this.userService
      .deleteUser(id)
      .subscribe({

        next: () => {

          this.message.set(
            "User deleted successfully"
          );

          this.loadUsers();
        },

        error: (error) => {

          console.log(
            "DELETE USER ERROR:",
            error
          );

          this.message.set(
            error.error?.message ||
            "Could not delete user"
          );
        }
      });
  }

  startEdit(user: User): void {

    this.editingUserId.set(
      user._id
    );

    this.form = {
      name: user.name,
      email: user.email,
      password: "",
      role: user.role
    };
  }

  cancelEdit(): void {

    this.editingUserId.set(null);

    this.resetForm();
  }
}