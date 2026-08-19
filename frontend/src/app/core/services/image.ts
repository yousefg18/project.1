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
  Image,
  CreateImageInput,
  UpdateImageInput
} from "../../models/image";

@Injectable({
  providedIn: "root"
})
export class ImageService {

  private readonly http =
    inject(HttpClient);

  private readonly url =
    `${API_BASE_URL}/images`;

  getImages(): Observable<ApiResponse<Image[]>> {
    return this.http.get<ApiResponse<Image[]>>(this.url);
  }

  getImageById(
    id: string
  ): Observable<ApiResponse<Image>> {
    return this.http.get<ApiResponse<Image>>(
      `${this.url}/${id}`
    );
  }

  createImage(
    image: CreateImageInput
  ): Observable<ApiResponse<Image>> {
    return this.http.post<ApiResponse<Image>>(
      this.url,
      image
    );
  }

  deleteImage(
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

  updateImage(
    id: string,
    updates: UpdateImageInput
  ): Observable<ApiResponse<Image>> {
    return this.http.patch<ApiResponse<Image>>(
      `${this.url}/${id}`,
      updates
    );
  }
}