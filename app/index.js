const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: "Hello from Yeswanth's CI/CD demo!" });
});

app.listen(port, () => {
  console.log(`Demo app listening on port ${port}`);
});