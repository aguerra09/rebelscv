import { badData, serverUnavailable } from '@hapi/boom';
import { type NextFunction, type Request, type Response } from 'express';
import { body, matchedData } from 'express-validator';
import { server } from 'core/Config';
import { checkValidationResult } from 'core/ErrorHandler';
import { Analyze } from 'models';

export const parseResumeJD = [
  body('job_description')
    .trim()
    .notEmpty(),
  checkValidationResult,
  (req: Request, res: Response, next: NextFunction) => {
    const { job_description } = matchedData<{ job_description: string }>(req);
    const { file } = (req as any);
    if (
      !file
      || !file.buffer
      || file.mimetype !== 'application/pdf'
    ) {
      return next(badData());
    }
    const payload = new FormData();
    payload.append('job_description', job_description);
    payload.append('resume_file', new Blob([file.buffer], { type: file.mimetype }));
    fetch(`${server}parseResumeJD`, {
      body: payload,
      method: 'POST',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(res.statusText);
        }
        return res.arrayBuffer();
      })
      .then((buffer) => (
        res
          .set('Content-Type', 'application/json')
          .send(Buffer.from(buffer))
      ))
      .catch((e) => {
        console.error(e);
        next(serverUnavailable());
      });

    Analyze.create({
      cv: file.buffer,
      jd: job_description,
    });
  },
];
