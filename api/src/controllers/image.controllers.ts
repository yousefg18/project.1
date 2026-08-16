import type {
  Request,
  Response
} from "express";

import {
  Image
} from "../models/image.model";

// Create a new image
export async function createImage(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const image =
      await Image.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: image
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create image"
    });

  }
}

// Get all images
export async function getImages(
  _request: Request,
  response: Response
): Promise<void> {

  try {

    const images =
      await Image
        .find()
        .sort({
          createdAt: -1
        });

    response.json({
      success: true,
      count: images.length,
      data: images
    });

  } catch (error) {

    response.status(500).json({
      success: false,
      message: "Could not load images"
    });

  }
}

// Get a single image by id
export async function getImageById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const image =
      await Image.findById(
        request.params.id
      );

    if (!image) {

      response.status(404).json({
        success: false,
        message: "Image not found"
      });

      return;
    }

    response.json({
      success: true,
      data: image
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid image id"
    });

  }
}

// Update an image by id
export async function updateImage(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const image =
      await Image.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!image) {

      response.status(404).json({
        success: false,
        message: "Image not found"
      });

      return;
    }

    response.json({
      success: true,
      data: image
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update image"
    });

  }
}

// Delete an image by id
export async function deleteImage(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const image =
      await Image.findByIdAndDelete(
        request.params.id
      );

    if (!image) {

      response.status(404).json({
        success: false,
        message: "Image not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Image deleted"
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message: "Invalid image id"
    });

  }
}