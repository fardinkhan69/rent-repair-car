export interface CreateRentalBookingInput {
  carId: string;
  startDate: string;
  endDate: string;
  pickupNote?: string;
}

export function parseCreateRentalBookingInput(input: unknown): CreateRentalBookingInput {
  // TODO: replace with schema validation.
  return input as CreateRentalBookingInput;
}
