import express from 'express';

const app = express();
const port = 3000;

// TODO 1：GET /hello/:name
//   回傳文字 "Hello, <name>!"
//   例：/hello/Amy → Hello, Amy!


// TODO 2：GET /calc?a=3&b=5&op=add
//   回傳 JSON：{ "a": 3, "b": 5, "op": "add", "result": 8 }
//   op 可以是 add、sub、mul、div
//   以下情況回傳狀態碼 400 與 { "error": "說明文字" }：
//     - a 或 b 沒給、或不是數字
//     - op 不是上面四種之一
//     - 除以 0


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
