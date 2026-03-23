export type UploadPresignRecord = {
  uploadUrl: string;
  fileUrl: string;
  expiresInSeconds: number;
};

export const createUploadPresign = async (): Promise<UploadPresignRecord> => {
  // TODO: issue a signed upload URL from the selected storage provider.
  return {
    uploadUrl: 'TODO',
    fileUrl: 'TODO',
    expiresInSeconds: 900,
  };
};
