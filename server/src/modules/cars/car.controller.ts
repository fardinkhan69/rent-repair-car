import type { Request, Response } from "express";

import { asyncHandler } from "../../lib/utils";
import { sendSuccess, sendError } from "../../lib/response";
import {
  attachCarImages,
  createCarListing,
  deactivateCarListing,
  getCarById,
  getFilterOptions,
  listCars,
  updateCarListing,
} from "./car.service";
import type { CarFilters } from "./car.repository";
import { parseCreateCarInput, parseUpdateCarInput } from "./car.validation";

/**
 * Parse query string params into a typed CarFilters object.
 */
function parseCarFilters(query: Request["query"]): CarFilters {
  const filters: CarFilters = {};

  if (typeof query.brand === "string" && query.brand) filters.brand = query.brand;
  if (typeof query.transmission === "string" && query.transmission) filters.transmission = query.transmission;
  if (typeof query.fuelType === "string" && query.fuelType) filters.fuelType = query.fuelType;
  if (typeof query.search === "string" && query.search) filters.search = query.search;
  if (typeof query.sortBy === "string" && query.sortBy) {
    filters.sortBy = query.sortBy as CarFilters["sortBy"];
  }

  if (typeof query.minPrice === "string" && query.minPrice) {
    const val = Number(query.minPrice);
    if (!Number.isNaN(val) && val >= 0) filters.minPrice = val;
  }

  if (typeof query.maxPrice === "string" && query.maxPrice) {
    const val = Number(query.maxPrice);
    if (!Number.isNaN(val) && val > 0) filters.maxPrice = val;
  }

  if (typeof query.seats === "string" && query.seats) {
    const val = Number(query.seats);
    if (!Number.isNaN(val) && val > 0) filters.seats = val;
  }

  if (typeof query.page === "string" && query.page) {
    const val = Number(query.page);
    if (!Number.isNaN(val) && val > 0) filters.page = val;
  }

  if (typeof query.limit === "string" && query.limit) {
    const val = Number(query.limit);
    if (!Number.isNaN(val) && val > 0) filters.limit = val;
  }

  return filters;
}

export const listPublicCars = asyncHandler(async (req: Request, res: Response) => {
  const filters = parseCarFilters(req.query);
  const result = await listCars(filters);
  return sendSuccess(res, result);
});

export const getCarFilters = asyncHandler(async (_req: Request, res: Response) => {
  const options = await getFilterOptions();
  return sendSuccess(res, options);
});

export const getCar = asyncHandler(async (req: Request, res: Response) => {
  const car = await getCarById(String(req.params.carId));

  if (!car) {
    return sendError(res, "Car not found", 404);
  }

  return sendSuccess(res, car);
});

export const createCar = asyncHandler(async (req: Request, res: Response) => {
  const ownerUserId = req.authUser!.id;
  const input = parseCreateCarInput(req.body);
  const car = await createCarListing(ownerUserId, input);
  return sendSuccess(res, car, "Car listing created.", 201);
});

export const updateCar = asyncHandler(async (req: Request, res: Response) => {
  const input = parseUpdateCarInput(req.body);
  const car = await updateCarListing(String(req.params.carId), input);
  return sendSuccess(res, car, "Car listing updated.");
});

export const deleteCar = asyncHandler(async (req: Request, res: Response) => {
  const car = await deactivateCarListing(String(req.params.carId));
  return sendSuccess(res, car, "Car listing deactivated.");
});

export const uploadCarImages = asyncHandler(async (req: Request, res: Response) => {
  const fileUrls = Array.isArray(req.body?.fileUrls) ? (req.body.fileUrls as string[]) : [];
  const result = await attachCarImages(String(req.params.carId), fileUrls);
  return sendSuccess(res, result, "Images attached.", 201);
});
