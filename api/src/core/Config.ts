import 'dotenv/config';

export const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : ['http://localhost:8080'];
export const dumpToken = process.env.DUMP_TOKEN || 'testdumptoken';
export const mailerAccount = process.env.MAILER_ACCOUNT;
export const mailerPassword = process.env.MAILER_PASSWORD;
export const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1/augmentcv';
export const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8081;
export const server = process.env.SERVER || 'http://localhost:8082/';
