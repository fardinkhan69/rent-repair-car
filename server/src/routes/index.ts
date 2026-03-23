import { Router } from "express";

import { env, hasAuthSecret, hasDatabaseUrl } from "../config/env";
import { adminRouter } from "../modules/admin/admin.route";
import { carAvailabilityRouter } from "../modules/car-availability";
import { carRouter } from "../modules/cars";
import { notificationRouter } from "../modules/notifications/notification.route";
import { rentalBookingRouter } from "../modules/rental-bookings";
import { repairBookingRouter } from "../modules/repair-bookings/repair-booking.route";
import { repairScheduleRouter } from "../modules/repair-schedules/repair-schedule.route";
import { repairServiceRouter } from "../modules/repair-services/repair-service.route";
import { repairShopRouter } from "../modules/repair-shops/repair-shop.route";
import { repairStatusRouter } from "../modules/repair-status/repair-status.route";
import { uploadRouter } from "../modules/uploads/upload.route";
import { rideOfferRouter } from "../modules/ride-offers/ride-offer.route";
import { userRouter } from "../modules/users";
import { sendSuccess } from "../lib/response";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  return sendSuccess(res, {
    status: "ok",
    service: "CarRentRepair API",
    environment: env.nodeEnv,
  });
});

apiRouter.get("/ready", (_req, res) => {
  return sendSuccess(res, {
    databaseConfigured: hasDatabaseUrl(),
    authConfigured: hasAuthSecret(),
  });
});

apiRouter.use("/users", userRouter);
apiRouter.use("/cars", carRouter);
apiRouter.use("/cars", carAvailabilityRouter);
apiRouter.use("/rental-bookings", rentalBookingRouter);
apiRouter.use("/repair-shops", repairShopRouter);
apiRouter.use("/repair-shops/:repairShopId/services", repairServiceRouter);
apiRouter.use("/repair-shops/:repairShopId/schedules", repairScheduleRouter);
apiRouter.use("/repair-bookings", repairBookingRouter);
apiRouter.use("/repair-bookings/:repairBookingId/status-history", repairStatusRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/uploads", uploadRouter);
apiRouter.use("/ride-offers", rideOfferRouter);
apiRouter.use("/admin", adminRouter);
