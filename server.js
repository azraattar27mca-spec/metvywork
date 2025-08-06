const express = require('express');

const cors = require('cors');
const bodyParser = require('body-parser');
const noteRoutes = require('./routes/notes');

const app = express();
const port = 3000; 
app.use(cors());
app.use(bodyParser.json());

app.use('/notes', noteRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
