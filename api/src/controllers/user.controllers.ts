import type {
  Request,
  Response
} from "express";

import {
  User
} from "../models/user.model";

// Create a new user
export async function createUser(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const user =
      await User.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: user
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create user"
    });

  }
}

// Get all users
export async function getUsers(
  _request: Request,
  response: Response
): Promise<void> {

  const users =
    await User
      .find()
      .sort({
        createdAt: -1
      });

  response.json({
    success: true,
    count: users.length,
    data: users
  });
}

// Get a user by ID
export async function getUserById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const user =
      await User.findById(
        request.params.id
      );

    if (!user) {

      response.status(404).json({
        success: false,
        message: "User not found"
      });

      return;
    }

    response.json({
      success: true,
      data: user
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid user id"
    });

  }
}

// Update a user by ID
export async function updateUser(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const user =
      await User.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!user) {

      response.status(404).json({
        success: false,
        message: "User not found"
      });

      return;
    }

    response.json({
      success: true,
      data: user
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update user"
    });

  }
}

// Delete a user by ID
export async function deleteUser(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const user =
      await User.findByIdAndDelete(
        request.params.id
      );

    if (!user) {

      response.status(404).json({
        success: false,
        message: "User not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "User deleted"
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid user id"
    });

  }
}