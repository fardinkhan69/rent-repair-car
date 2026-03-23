import type { Request, Response } from "express";

import { asyncHandler } from "../../lib/utils";
import { sendSuccess } from "../../lib/response";
import {
  addCurrentUserRole,
  getCurrentUserProfile,
  listCurrentUserRoles,
  updateCurrentUserProfile,
} from "./user.service";
import { getUserDashboardStats } from "./user-dashboard.service";
import { parseAddUserRoleInput, parseUpdateMeInput } from "./user.validation";

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const profile = await getCurrentUserProfile(req.authUser!.id);
  return sendSuccess(res, profile);
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const input = parseUpdateMeInput(req.body);
  const profile = await updateCurrentUserProfile(req.authUser!.id, input);
  return sendSuccess(res, profile, "Profile updated.");
});

export const getMyRoles = asyncHandler(async (req: Request, res: Response) => {
  const roles = await listCurrentUserRoles(req.authUser!.id);
  return sendSuccess(res, roles);
});

export const addMyRole = asyncHandler(async (req: Request, res: Response) => {
  const input = parseAddUserRoleInput(req.body);
  const role = await addCurrentUserRole(req.authUser!.id, input);
  return sendSuccess(res, role, "Role added.", 201);
});

export const getDashboardStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await getUserDashboardStats(req.authUser!.id);
  return sendSuccess(res, stats);
});

