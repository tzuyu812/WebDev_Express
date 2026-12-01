import express from 'express';
// TODO 7：匯入 ./routes/books.js 的 router（記得副檔名 .js 不能省略）


const app = express();
const port = 3000;

app.use(express.json());

// TODO 8：把 /api/books 開頭的請求交給 books router


// 用來測試 error handler 的路由（不用修改）
app.get('/api/boom', () => {
  throw new Error('故意丟出的錯誤');
});

app.get('/api/async-boom', async () => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  throw new Error('非同步的錯誤');
});

// TODO 9：404 handler
//   前面路由都沒對到時，回 404 與 { "error": "找不到 GET /xxx" }
//   想一想：這段要放在其他路由的前面還是後面？


// TODO 10：error handler（一定要有 4 個參數：err, req, res, next）
//   - 用 console.error 印出錯誤
//   - 狀態碼用 err.status，沒有的話用 500
//   - 4xx 回傳 err.message；5xx 只回傳「伺服器內部錯誤」


app.listen(port, () => {
  console.log(`API running at http://localhost:${port}/api/books`);
});
