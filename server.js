import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════════════════════╗
  ║                                                            ║
  ║   DIY 装机兼容性检测 服务已启动                             ║
  ║                                                            ║
  ║   本地访问: http://localhost:${PORT}                        ║
  ║   静态文件目录: ${path.join(__dirname, 'dist')}    ║
  ║                                                            ║
  ║   按 Ctrl+C 停止服务                                        ║
  ║                                                            ║
  ╚════════════════════════════════════════════════════════════╝
  `);
});
