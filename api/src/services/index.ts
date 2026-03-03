
import { type Application } from 'express';
import multer from 'multer';
import nocache from 'nocache';
import * as Dump from 'services/Dump';
import * as Feedback from 'services/Feedback';
import * as Proxy from 'services/Proxy';

const preventCache = nocache();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10485760 } });

export default (app: Application) => {
  app.get(
    '/dump',
    preventCache,
    Dump.dumpData,
  );

  app.post(
    '/feedback',
    preventCache,
    Feedback.send,
  );

  app.post(
    '/parseResumeJD',
    preventCache,
    upload.single('resume_file'),
    Proxy.parseResumeJD,
  );
};
