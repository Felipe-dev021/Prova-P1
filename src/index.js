const express = require('express');
const dotenv = require('dotenv');
const { initMySQL } = require('./config/mysql.db');
const connectMongoDB = require('./config/mongo.db');
const userRoutes = require('./routes/user.routes');
const productRoutes = require('./routes/product.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


app.use('/users', userRoutes);
app.use('/products', productRoutes);


app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

const startServer = async () => {
  try {
    
    await initMySQL();
    await connectMongoDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
