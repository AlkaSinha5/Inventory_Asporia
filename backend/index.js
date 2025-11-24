require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const errorHandler = require('./middleware/errorHandler');


const app = express();
connectDB();


app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.get('/', (req, res) => {
    res.send('API is running...');
  });
  
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);



app.use(errorHandler);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));