import express from 'express';

const router = express.Router();

// 用陣列模擬資料庫（伺服器重啟後資料會還原）
let books = [
  { id: 1, title: '網頁程式設計入門', author: '王小明', year: 2024 },
  { id: 2, title: 'Node.js 實戰', author: '李大華', year: 2025 },
  { id: 3, title: 'JavaScript 新手村', author: '王小明', year: 2023 }
];
let nextId = 4;

// 已寫好的工具函式：檢查 body，有問題回傳錯誤訊息，沒問題回傳 null
function validate(body) {
  const { title, author, year } = body ?? {};
  if (typeof title !== 'string' || title.trim() === '') return 'title 必填';
  if (typeof author !== 'string' || author.trim() === '') return 'author 必填';
  if (year !== undefined && !Number.isInteger(year)) return 'year 必須是整數';
  return null;
}

// 已寫好的工具函式：依 id 找書在陣列中的位置，找不到回 -1
// 注意 req.params.id 是字串，要轉成數字才能和 b.id 比較
const findIndex = (id) => books.findIndex((b) => b.id === Number(id));

// 範例（已完成）：GET /api/books → 列出全部
router.get('/', (req, res) => {
  res.json(books);
});

// TODO 1：讓上面的 GET / 支援 ?author=王小明 篩選


// TODO 2：GET /:id → 找到回 200 與該書；找不到回 404 與 { error }


// TODO 3：POST / → 新增
//   - 先用 validate(req.body) 檢查，有錯回 400 與 { error }
//   - 新書的 id 用 nextId++，year 沒給就存 null
//   - 回 201 與新書；加分：用 res.location() 設定 Location header


// TODO 4：PUT /:id → 整筆取代
//   - 找不到回 404；body 不合法回 400；成功回 200 與更新後的書


// TODO 5：DELETE /:id → 刪除
//   - 找不到回 404；成功回 204（沒有 body，用 res.status(204).end()）


// TODO 6：用 ESM 語法把 router 匯出（提示：不是 module.exports）

