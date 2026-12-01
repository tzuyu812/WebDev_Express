import express from 'express'; 
 
const app = express(); 
const port = 3000; 
 
app.get('/', (req, res) => { 
  res.send('Hello Express!'); 
}); 

app.get('/', (req, res) => { 
  res.json({ "course": "網頁程式設計", "week": 11 }) 
}); 
 
app.listen(port, () => { 
  console.log(`Server running at http://localhost:${port}`); 
}); 