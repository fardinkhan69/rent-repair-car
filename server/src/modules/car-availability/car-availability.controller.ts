import type { Request, Response } from "express";
import {
  addCarAvailability,
  listCarAvailability,
  removeCarAvailability,
  updateCarAvailability,
} from "./car-availability.service";
import { parseCarAvailabilityInput } from "./car-availability.validation";

export async function getAvailability(req: Request, res: Response) {
  const items = await listCarAvailability(String(req.params.carId));
  return res.json({ success: true, data: items });
}

export async function createAvailability(req: AuthedRequest, res: Response) {
  if (!req.authUser?.id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const input = parseCarAvailabilityInput(req.body);
  const item = await addCarAvailability(String(req.params.carId), input);
  return res.status(201).json({ success: true, data: item });
}

export async function patchAvailability(req: AuthedRequest, res: Response) {
  if (!req.authUser?.id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const input = parseCarAvailabilityInput(req.body);
  const item = await updateCarAvailability(String(req.params.availabilityId), input);
  return res.json({ success: true, data: item });
}

export async function deleteAvailability(req: AuthedRequest, res: Response) {
  if (!req.authUser?.id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const result = await removeCarAvailability(String(req.params.availabilityId));
  return res.json({ success: true, data: result });
}

type AuthedRequest = Request;
