import {
  model,
  Schema
} from "mongoose";

export type UserRole =
  | "Customer"
  | "Admin";

export interface UserDocument {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema =
  new Schema<UserDocument>(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },

      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
      },

      password: {
        type: String,
        required: true,
        trim: true
      },

      role: {
        type: String,
        enum: [
          "Customer",
          "Admin"
        ],
        default: "Customer"
      }
    },

    {
      timestamps: true
    }
  );

export const User =
  model<UserDocument>(
    "User",
    userSchema
  );