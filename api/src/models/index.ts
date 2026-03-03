import { Schema } from 'mongoose';

Schema.Types.String.checkRequired(v => typeof v === 'string');

export { Analyze, type AnalyzeDocument } from 'models/Analyze';
