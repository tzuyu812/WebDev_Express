import express from 'express';
import path from 'node:path';

const app = express();
const port = 3000;

// import.meta.dirname = 這個 app.js 所在的資料夾（需要 Node 20.11 以上）
app.use(express.static(path.join(import.meta.dirname, 'public')));

// TODO 1：加入兩個解析 request body 的 middleware
//   - 傳統表單送來的是 application/x-www-form-urlencoded
//   - fetch 送來的是 application/json


// TODO 2：POST /contact（給表單 A 用）
//   - 從 req.body 取出 name、message，印在終端機
//   - 任一欄位是空的 → 回 400 與文字「姓名和留言都要填」
//   - 成功 → 用 res.redirect('/thanks.html') 轉到感謝頁


// TODO 3：POST /api/contact（給表單 B 用）
//   - 任一欄位是空的 → 回 400 與 { "error": "姓名和留言都要填" }
//   - 成功 → 回 201 與 { "ok": true, "received": { name, message } }


app.listen(port, () => {
  console.log(`Open http://localhost:${port}/contact.html`);
});
