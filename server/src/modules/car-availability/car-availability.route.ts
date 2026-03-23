import { Router } from "express";
import { createAvailability, deleteAvailability, getAvailability, patchAvailability } from "./car-availability.controller";

const carAvailabilityRouter = Router();

carAvailabilityRouter.get("/:carId/availability", getAvailability);
carAvailabilityRouter.post("/:carId/availability", createAvailability);
carAvailabilityRouter.patch("/:carId/availability/:availabilityId", patchAvailability);
carAvailabilityRouter.delete("/:carId/availability/:availabilityId", deleteAvailability);

export default carAvailabilityRouter;
