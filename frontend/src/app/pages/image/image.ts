import {
  Component,
  inject,
  OnInit,
  signal
} from "@angular/core";

import { FormsModule } from "@angular/forms";

import { ImageService } from "../../core/services/image";

import type {
  Image,
  CreateImageInput
} from "../../models/image";

@Component({
  selector: "app-image",
  imports: [
    FormsModule
  ],
  templateUrl: "./image.html",
  styleUrl: "./image.css"
})
export class image implements OnInit {

  private readonly imageService = inject(ImageService);

  images = signal<Image[]>([]);

  loading = signal(false);

  message = signal("");

  editingImageId = signal<string | null>(null);

  form: CreateImageInput = {
    title: "",
    description: "",
    price: 0,
    category: "Nature",
    available: true
  };

  ngOnInit(): void {
    this.loadImages();
  }

  loadImages(): void {

    this.loading.set(true);
    this.message.set("");

    this.imageService
      .getImages()
      .subscribe({

        next: (response) => {

          this.images.set(response.data);

          this.loading.set(false);
        },

        error: () => {

          this.message.set("Could not load images");

          this.loading.set(false);
        }
      });
  }

  resetForm(): void {

    this.form = {
      title: "",
      description: "",
      price: 0,
      category: "Nature",
      available: true
    };
  }

  saveImage(): void {

    this.message.set("");

    const editingId = this.editingImageId();

    if (editingId) {

      this.imageService
        .updateImage(editingId, this.form)
        .subscribe({

          next: () => {

            this.message.set(
              "Image updated successfully"
            );

            this.cancelEdit();

            this.loadImages();
          },

          error: () => {

            this.message.set(
              "Could not update image"
            );
          }
        });

      return;
    }

    this.imageService
      .createImage(this.form)
      .subscribe({

        next: () => {

          this.message.set(
            "Image created successfully"
          );

          this.resetForm();

          this.loadImages();
        },

        error: () => {

          this.message.set(
            "Could not create image"
          );
        }
      });
  }

  deleteImage(id: string): void {

    const confirmed =
      window.confirm(
        "Delete this image?"
      );

    if (!confirmed) {
      return;
    }

    this.imageService
      .deleteImage(id)
      .subscribe({

        next: () => {

          this.message.set(
            "Image deleted"
          );

          this.loadImages();
        },

        error: () => {

          this.message.set(
            "Could not delete image"
          );
        }
      });
  }

  startEdit(image: Image): void {

    this.editingImageId.set(image._id);

    this.form = {
      title: image.title,
      description: image.description,
      price: image.price,
      category: image.category,
      available: image.available
    };
  }

  cancelEdit(): void {

    this.editingImageId.set(null);

    this.resetForm();
  }
}