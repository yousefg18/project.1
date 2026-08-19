export type ImageCategory =
  | "Nature"
  | "Portrait"
  | "Abstract";

export interface Image {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: ImageCategory;
  available: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateImageInput {
  title: string;
  description: string;
  price: number;
  category: ImageCategory;
  available: boolean;
}

export type UpdateImageInput =
  Partial<CreateImageInput>;