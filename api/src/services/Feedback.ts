import { type NextFunction, type Request, type Response } from 'express';
import { body, matchedData } from 'express-validator';
import { DateTime } from 'luxon';
import nodemailer from 'nodemailer';
import { mailerAccount, mailerPassword } from 'core/Config'; 
import { checkValidationResult } from 'core/ErrorHandler';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: mailerAccount,
    pass: mailerPassword,
  },
});

export const send = [
  body('message')
    .trim()
    .notEmpty(),
  checkValidationResult,
  (req: Request, res: Response, next: NextFunction) => {
    const { message } = matchedData<{ message: string }>(req);
    const time = DateTime.local().setZone('Europe/Madrid').setLocale('es');
    transporter
      .sendMail({
        to: mailerAccount,
        subject: `Feedback - ${time.toLocaleString(DateTime.DATETIME_SHORT_WITH_SECONDS)}`,
        text: message,
      })
      .then(() => res.status(200).end())
      .catch(next);
  },
];
