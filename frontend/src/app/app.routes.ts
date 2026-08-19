import { Routes } from "@angular/router";

import { image } from "./pages/image/image";
import { user } from "./pages/user/user";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "user",
    pathMatch: "full"
  },

  {
    path: "user",
    component: user
  },

  {
    path: "image",
    component: image
  },

  {
    path: "**",
    redirectTo: "user"
  }
];