const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");

const productRoutes = require('./src/routes/product.route');
const blogRoutes = require('./src/routes/blog.route');


const app = express();
app.use(cors());
app.use(express.json());

// app.use('/api/v1/', productRoutes);
app.use('/api/v1/products', productRoutes);

app.use('/api/v1/blogs', blogRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Product API');
});

//not found page

app.use((req, res) => {
  res.status(404).send("Page Not Found");
})



const port = 3000;

//commit



const start = async() => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://Termz2:Termz6194@cluster0.ziwtgfi.mongodb.net/jan-learn");
    console.log("Connected to MongoDB");

    app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  };

};

start();



//username xfigures6_db_user


//password DLuKUbKjlJiaGbev

// mongodb+srv://<db_username>:<db_password>@cluster0.ziwtgfi.mongodb.net/?appName=Cluster0

// mongodb+srv://xfigures6_db_user:DLuKUbKjlJiaGbev@cluster0.ziwtgfi.mongodb.net/jan-learn

//Termz2

//Termz6194