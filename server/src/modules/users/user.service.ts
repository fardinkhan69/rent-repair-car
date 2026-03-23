import { AppError } from "../../lib/errors";
import { userRepository } from "./user.repository";
import type { AddUserRoleInput, UpdateMeInput } from "./user.validation";

export type { UserProfile, UserRoleRecord } from "./user.repository";

export async function getCurrentUserProfile(userId: string) {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw new AppError(404, "NOT_FOUND", "Authenticated user was not found.");
  }
  return user;
}

export async function updateCurrentUserProfile(userId: string, input: UpdateMeInput) {
  const user = await userRepository.update(userId, input);
  if (!user) {
    throw new AppError(404, "NOT_FOUND", "Authenticated user was not found.");
  }
  return user;
}

export async function listCurrentUserRoles(userId: string) {
  return userRepository.listRoles(userId);
}

export async function addCurrentUserRole(userId: string, input: AddUserRoleInput) {
  return userRepository.addRole(userId, input.role);
}

