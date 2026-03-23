import type { RequestHandler } from 'express';
import { createUploadPresign } from './upload.service';
import { validateCreateUploadRequest } from './upload.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const createUploadPresignHandler: RequestHandler = async (req, res, next) => {
  const result = validateCreateUploadRequest(req.body);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);
  try {
    const upload = await createUploadPresign();
    return sendSuccess(res, 201, 'Upload presign created', upload);
  } catch (error) {
    return next(error);
  }
};
