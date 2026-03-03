import archiver from 'archiver';
import { unauthorized } from '@hapi/boom';
import { type NextFunction, type Request, type Response } from 'express';
import { query, matchedData } from 'express-validator';
import { dumpToken } from 'core/Config'; 
import { checkValidationResult } from 'core/ErrorHandler';
import { Analyze } from 'models';

export const dumpData = [
  query('token')
    .trim()
    .notEmpty(),
  checkValidationResult,
  (req: Request, res: Response, next: NextFunction) => {
    const { token } = matchedData<{ token: string }>(req);
    if (token !== dumpToken) {
      return next(unauthorized());
    }
    Analyze.find()
      .lean()
      .then((entries) => {
        const archive = archiver('zip');
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename=dump.zip');
        archive.pipe(res);
        entries.forEach((entry) => {
          const id = `${entry.createdAt.getTime()}_${entry._id}`;
          archive.append(Buffer.from(entry.cv.buffer), { name: `${id}_cv.pdf` });
          archive.append(entry.jd, { name: `${id}_jd.txt` });
        });
        archive.finalize();
      })
      .catch(next);
  },
];
