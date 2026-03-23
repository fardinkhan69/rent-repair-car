import type { RequestHandler } from 'express';
import { createRepairStatus, listRepairStatusHistory } from './repair-status.service';
import { validateCreateRepairStatus } from './repair-status.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const listRepairStatusHistoryHandler: RequestHandler = async (req, res, next) => {
  try {
    const repairBookingId = String(req.query.repairBookingId ?? req.params.repairBookingId ?? '');
    const history = await listRepairStatusHistory(repairBookingId);
    return sendSuccess(res, 200, 'Repair status history fetched', history);
  } catch (error) {
    return next(error);
  }
};

export const createRepairStatusHandler: RequestHandler = async (req, res, next) => {
  const result = validateCreateRepairStatus(req.body);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const changedByUserId = 'TODO';
    const status = await createRepairStatus(result.data, changedByUserId);
    return sendSuccess(res, 201, 'Repair status created', status);
  } catch (error) {
    return next(error);
  }
};
