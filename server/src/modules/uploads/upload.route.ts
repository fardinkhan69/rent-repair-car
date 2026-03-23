import { Router } from 'express';
import { createUploadPresignHandler } from './upload.controller';

export const uploadRouter = Router();

uploadRouter.post('/presign', createUploadPresignHandler);

export default uploadRouter;
