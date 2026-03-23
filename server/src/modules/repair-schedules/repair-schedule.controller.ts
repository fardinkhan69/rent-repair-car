import type { RequestHandler } from 'express';
import {
  createRepairSchedule,
  deleteRepairSchedule,
  listRepairSchedules,
  updateRepairSchedule,
} from './repair-schedule.service';
import {
  validateCreateRepairSchedule,
  validateRepairScheduleId,
  validateUpdateRepairSchedule,
} from './repair-schedule.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const createRepairScheduleHandler: RequestHandler = async (req, res, next) => {
  const result = validateCreateRepairSchedule(req.body);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const schedule = await createRepairSchedule(result.data);
    return sendSuccess(res, 201, 'Repair schedule created', schedule);
  } catch (error) {
    return next(error);
  }
};

export const listRepairSchedulesHandler: RequestHandler = async (req, res, next) => {
  try {
    const repairShopId = String(req.query.repairShopId ?? '');
    const schedules = await listRepairSchedules(repairShopId);
    return sendSuccess(res, 200, 'Repair schedules fetched', schedules);
  } catch (error) {
    return next(error);
  }
};

export const updateRepairScheduleHandler: RequestHandler = async (req, res, next) => {
  const params = validateRepairScheduleId({ repairScheduleId: req.params.repairScheduleId });
  const body = validateUpdateRepairSchedule(req.body);
  if (!params.success) return sendFailure(res, 400, 'Validation failed', params.errors);
  if (!body.success) return sendFailure(res, 400, 'Validation failed', body.errors);
  try {
    const schedule = await updateRepairSchedule(params.data.repairScheduleId, body.data);
    if (!schedule) return sendFailure(res, 404, 'Repair schedule not found');
    return sendSuccess(res, 200, 'Repair schedule updated', schedule);
  } catch (error) {
    return next(error);
  }
};

export const deleteRepairScheduleHandler: RequestHandler = async (req, res, next) => {
  const result = validateRepairScheduleId({ repairScheduleId: req.params.repairScheduleId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const deleted = await deleteRepairSchedule(result.data.repairScheduleId);
    if (!deleted) return sendFailure(res, 404, 'Repair schedule not found');
    return sendSuccess(res, 200, 'Repair schedule deleted', { repairScheduleId: result.data.repairScheduleId });
  } catch (error) {
    return next(error);
  }
};
