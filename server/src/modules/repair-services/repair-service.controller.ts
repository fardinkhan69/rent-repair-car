import type { RequestHandler } from 'express';
import {
  createRepairService,
  deactivateRepairService,
  getRepairServiceById,
  listRepairServices,
  updateRepairService,
} from './repair-service.service';
import {
  validateCreateRepairService,
  validateRepairServiceId,
  validateUpdateRepairService,
} from './repair-service.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const createRepairServiceHandler: RequestHandler = async (req, res, next) => {
  const result = validateCreateRepairService(req.body);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const service = await createRepairService(result.data);
    return sendSuccess(res, 201, 'Repair service created', service);
  } catch (error) {
    return next(error);
  }
};

export const listRepairServicesHandler: RequestHandler = async (req, res, next) => {
  try {
    const repairShopId = String(req.query.repairShopId ?? '');
    const services = await listRepairServices(repairShopId);
    return sendSuccess(res, 200, 'Repair services fetched', services);
  } catch (error) {
    return next(error);
  }
};

export const getRepairServiceByIdHandler: RequestHandler = async (req, res, next) => {
  const result = validateRepairServiceId({ repairServiceId: req.params.repairServiceId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const service = await getRepairServiceById(result.data.repairServiceId);
    if (!service) return sendFailure(res, 404, 'Repair service not found');
    return sendSuccess(res, 200, 'Repair service fetched', service);
  } catch (error) {
    return next(error);
  }
};

export const updateRepairServiceHandler: RequestHandler = async (req, res, next) => {
  const params = validateRepairServiceId({ repairServiceId: req.params.repairServiceId });
  const body = validateUpdateRepairService(req.body);
  if (!params.success) return sendFailure(res, 400, 'Validation failed', params.errors);
  if (!body.success) return sendFailure(res, 400, 'Validation failed', body.errors);
  try {
    const service = await updateRepairService(params.data.repairServiceId, body.data);
    if (!service) return sendFailure(res, 404, 'Repair service not found');
    return sendSuccess(res, 200, 'Repair service updated', service);
  } catch (error) {
    return next(error);
  }
};

export const deactivateRepairServiceHandler: RequestHandler = async (req, res, next) => {
  const result = validateRepairServiceId({ repairServiceId: req.params.repairServiceId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const updated = await deactivateRepairService(result.data.repairServiceId);
    if (!updated) return sendFailure(res, 404, 'Repair service not found');
    return sendSuccess(res, 200, 'Repair service deactivated', { repairServiceId: result.data.repairServiceId });
  } catch (error) {
    return next(error);
  }
};
