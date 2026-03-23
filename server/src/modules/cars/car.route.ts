import { Router } from "express";

import { requireAuth } from "../../middlewares/auth.middleware";
import {
  createCar,
  deleteCar,
  getCar,
  getCarFilters,
  listPublicCars,
  updateCar,
  uploadCarImages,
} from "./car.controller";

const carRouter = Router();

carRouter.get("/", listPublicCars);
carRouter.get("/filters", getCarFilters);
carRouter.get("/:carId", getCar);
carRouter.post("/", requireAuth, createCar);
carRouter.patch("/:carId", requireAuth, updateCar);
carRouter.delete("/:carId", requireAuth, deleteCar);
carRouter.post("/:carId/images", requireAuth, uploadCarImages);

export default carRouter;
