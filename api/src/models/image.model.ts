import {
  model,
  Schema
} from "mongoose";

export type ImageCategory =
  | "Nature"
  | "Portrait"
  | "Abstract";

export interface ImageDocument {
  title: string;
  description: string;
  price: number;
  category: ImageCategory;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const imageSchema =
  new Schema<ImageDocument>(
    {
      title: {
        type: String,
        required: true,
        trim: true
      },

      description: {
        type: String,
        required: true,
        trim: true
      },

      price: {
        type: Number,
        required: true,
        min: 0
      },

      category: {
        type: String,
        enum: [
          "Nature",
          "Portrait",
          "Abstract"
        ],
        required: true
      },

      available: {
        type: Boolean,
        default: true
      }
    },

    {
      timestamps: true
    }
  );

export const Image =
  model<ImageDocument>(
    "Image",
    imageSchema
  );