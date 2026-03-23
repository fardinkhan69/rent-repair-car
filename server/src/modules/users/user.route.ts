import { Router } from "express";

import { requireAuth } from "../../middlewares/auth.middleware";
import { addMyRole, getDashboardStats, getMe, getMyRoles, updateMe } from "./user.controller";

const userRouter = Router();

userRouter.get("/me", requireAuth, getMe);
userRouter.patch("/me", requireAuth, updateMe);
userRouter.get("/me/roles", requireAuth, getMyRoles);
userRouter.post("/me/roles", requireAuth, addMyRole);
userRouter.get("/me/stats", requireAuth, getDashboardStats);

export default userRouter;

