const express = require('express');
const dotenv = require('dotenv');
const app = express();

dotenv.config();

const port = process.env.PORT || 3000;
const connectToDb = require('./db/db');

connectToDb();

app.use(express.json());

// routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/api', taskRoutes);



app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});