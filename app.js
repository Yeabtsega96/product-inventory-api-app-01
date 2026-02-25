const express = require('express');
const dotenv = require('dotenv');

const connectDB = require('./db/connection');
dotenv.config();
const dbURL = process.env.DB_URL;
const port = process.env.PORT || 3000;
// error handler middleware
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/not-found');
const asyncHandler = require('./middleware/async-handler');

const ProductRouter = require('./routes/productRoutes')



const app = express();
// middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true}));

// routes
// app.use('/', (req, res) => {
  //   res.json({ message: 'Product inventory API'});
  // })
  
  app.use('/api/products', ProductRouter)
  
  app.use(errorHandler);
  app.use(notFound);

const startServer = async() => {
    try {
      await connectDB(dbURL);
      console.log('connected successfully');
      app.listen(port, () => console.log(`Server is listening on port ${port}...`));
    } catch(error) {
      console.log('Connection Failed!');
    }
}

startServer();