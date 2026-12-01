import express from 'express';

const app = express();
const port = 3000;

// TODO 1：logger middleware
//   每個請求結束時，在終端機印出：
//   GET /hello 200 - 3ms
//   提示：在 middleware 裡記下開始時間，
//         再用 res.on('finish', () => { ... }) 等回應送出後再印。
function logger(req, res, next) {
  // 在這裡寫程式

}

// TODO 2：requireToken middleware
//   檢查 request header 的 x-token 是否等於 'ntou-web'
//   不對 → 回 401 與 { "error": "未授權" }，而且不要呼叫 next()
//   對   → 呼叫 next()
//   提示：用 req.get('x-token') 讀取 header
function requireToken(req, res, next) {
  // 在這裡寫程式

}

// TODO 3：把 logger 套用到所有路由，把 requireToken 只套用到 /admin 開頭的路由


app.get('/', (req, res) => {
  res.send('首頁：任何人都能看');
});

app.get('/admin/stats', (req, res) => {
  res.json({ users: 128, visitsToday: 512 });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
