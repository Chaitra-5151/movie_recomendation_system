import { config } from 'dotenv';
config();

import '@/ai/flows/generate-initial-recommendations.ts';
import '@/ai/flows/summarize-movie-reviews.ts';