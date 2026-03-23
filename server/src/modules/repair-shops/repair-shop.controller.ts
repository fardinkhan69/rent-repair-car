import type { RequestHandler } from 'express';
import {
  createRepairShop,
  deactivateRepairShop,
  getRepairShopById,
  listRepairShops,
  updateRepairShop,
} from './repair-shop.service';
import {
  validateCreateRepairShop,
  validateRepairShopId,
  validateUpdateRepairShop,
} from './repair-shop.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const createRepairShopHandler: RequestHandler = async (req, res, next) => {
  const result = validateCreateRepairShop(req.body);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const shop = await createRepairShop(result.data);
    return sendSuccess(res, 201, 'Repair shop created', shop);
  } catch (error) {
    return next(error);
  }
};

export const listRepairShopsHandler: RequestHandler = async (_req, res, next) => {
  try {
    const shops = await listRepairShops();
    return sendSuccess(res, 200, 'Repair shops fetched', shops);
  } catch (error) {
    return next(error);
  }
};

export const getRepairShopByIdHandler: RequestHandler = async (req, res, next) => {
  const result = validateRepairShopId({ repairShopId: req.params.repairShopId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const shop = await getRepairShopById(result.data.repairShopId);
    if (!shop) return sendFailure(res, 404, 'Repair shop not found');
    return sendSuccess(res, 200, 'Repair shop fetched', shop);
  } catch (error) {
    return next(error);
  }
};

export const updateRepairShopHandler: RequestHandler = async (req, res, next) => {
  const params = validateRepairShopId({ repairShopId: req.params.repairShopId });
  const body = validateUpdateRepairShop(req.body);

  if (!params.success) return sendFailure(res, 400, 'Validation failed', params.errors);
  if (!body.success) return sendFailure(res, 400, 'Validation failed', body.errors);

  try {
    const shop = await updateRepairShop(params.data.repairShopId, body.data);
    if (!shop) return sendFailure(res, 404, 'Repair shop not found');
    return sendSuccess(res, 200, 'Repair shop updated', shop);
  } catch (error) {
    return next(error);
  }
};

export const deactivateRepairShopHandler: RequestHandler = async (req, res, next) => {
  const result = validateRepairShopId({ repairShopId: req.params.repairShopId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const updated = await deactivateRepairShop(result.data.repairShopId);
    if (!updated) return sendFailure(res, 404, 'Repair shop not found');
    return sendSuccess(res, 200, 'Repair shop deactivated', { repairShopId: result.data.repairShopId });
  } catch (error) {
    return next(error);
  }
};
