export interface CarAvailabilityInput {
  startDate: string;
  endDate: string;
  status: "AVAILABLE" | "BLOCKED";
  note?: string;
}

export function parseCarAvailabilityInput(input: unknown): CarAvailabilityInput {
  // TODO: replace with schema validation.
  return input as CarAvailabilityInput;
}
