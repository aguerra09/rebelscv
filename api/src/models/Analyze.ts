import { model, Schema, type HydratedDocument } from 'mongoose';

interface Analyze {
  cv: Buffer;
  jd: string;
  createdAt: Date;
  updatedAt: Date;
}

export type AnalyzeDocument = HydratedDocument<Analyze>;

const AnalyzeSchema = new Schema<Analyze>({
  cv: {
    type: Buffer,
    required: true,
  },
  jd: {
    type: String,
    required: true,
  },
  createdAt: { type: Date, index: -1 },
  updatedAt: Date,
}, { timestamps: true });

export const Analyze = model<Analyze>('Analyze', AnalyzeSchema);
