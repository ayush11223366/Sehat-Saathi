import { createServer } from 'node:http';
import path from 'node:path';
import { loadServerEnv, projectRoot } from './config.js';
import { createApp } from './app.js';

const env = loadServerEnv();
const port = Number(env.PORT || 3000);
const app = createApp({
  distDirectory: path.join(projectRoot, 'dist'),
  apiKey: env.GEMINI_API_KEY,
  apiUrl: env.GEMINI_API_URL,
});
createServer(app).listen(port, () => {
  console.log(`Patient portal: http://localhost:${port}/`);
  console.log(`Provider portal: http://localhost:${port}/doctor/`);
});
