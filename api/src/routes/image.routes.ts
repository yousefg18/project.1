import {
  Router
} from "express";

import {
  createImage,
  deleteImage,
  getImageById,
  getImages,
  updateImage
} from "../controllers/image.controllers";

const router = Router();

router.post(
  "/",
  createImage
);

router.get(
  "/",
  getImages
);

router.get(
  "/:id",
  getImageById
);

router.patch(
  "/:id",
  updateImage
);

router.delete(
  "/:id",
  deleteImage
);

export default router;