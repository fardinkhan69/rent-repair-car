import type { CarAvailabilityInput } from "./car-availability.validation";

export interface CarAvailabilityRecord {
  id: string;
  carId: string;
  startDate: string;
  endDate: string;
  status: "AVAILABLE" | "BLOCKED";
}

export async function listCarAvailability(carId: string): Promise<CarAvailabilityRecord[]> {
  // TODO: query availability windows for the car.
  return [];
}

export async function addCarAvailability(
  carId: string,
  input: CarAvailabilityInput,
): Promise<CarAvailabilityRecord> {
  // TODO: persist a new availability window.
  return {
    id: crypto.randomUUID(),
    carId,
    startDate: input.startDate,
    endDate: input.endDate,
    status: input.status,
  };
}

export async function updateCarAvailability(
  availabilityId: string,
  input: CarAvailabilityInput,
): Promise<CarAvailabilityRecord> {
  // TODO: update the availability window.
  return {
    id: availabilityId,
    carId: "",
    startDate: input.startDate,
    endDate: input.endDate,
    status: input.status,
  };
}

export async function removeCarAvailability(availabilityId: string): Promise<{ id: string; deleted: boolean }> {
  // TODO: delete or soft-delete the availability record.
  return { id: availabilityId, deleted: true };
}
