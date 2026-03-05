const express = require('express');
const app = express();
const port = 3000;


app.use(express.static('public'));



app.get('/:name', (req, res) => {
  res.send(`Hello, ${req.params.name}!`);
});
   


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

