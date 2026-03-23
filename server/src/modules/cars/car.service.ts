import { carRepository, type CarRecord, type CarFilters, type PaginatedCars } from "./car.repository";
import type { CreateCarInput, UpdateCarInput } from "./car.validation";
import { AppError } from "../../lib/errors";

export type { CarRecord, CarFilters, PaginatedCars };

export async function listCars(filters: CarFilters = {}): Promise<PaginatedCars> {
  return carRepository.findAll(filters);
}

export async function getCarById(carId: string): Promise<CarRecord | null> {
  return carRepository.findById(carId);
}

export async function getFilterOptions(): Promise<{ brands: string[] }> {
  const brands = await carRepository.getDistinctBrands();
  return { brands };
}

export async function createCarListing(
  ownerUserId: string,
  input: CreateCarInput,
): Promise<CarRecord> {
  return carRepository.create(ownerUserId, input);
}

export async function updateCarListing(
  carId: string,
  input: UpdateCarInput,
): Promise<CarRecord> {
  const car = await carRepository.update(carId, input);
  if (!car) {
    throw new AppError(404, "NOT_FOUND", "Car listing not found.");
  }
  return car;
}

export async function deactivateCarListing(carId: string): Promise<CarRecord> {
  const car = await carRepository.deactivate(carId);
  if (!car) {
    throw new AppError(404, "NOT_FOUND", "Car listing not found.");
  }
  return car;
}

export async function attachCarImages(
  carId: string,
  fileUrls: string[],
): Promise<{ carId: string; imageUrls: string[] }> {
  return carRepository.addImages(carId, fileUrls);
}
