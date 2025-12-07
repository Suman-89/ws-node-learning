require('dotenv').config();

// Declare module first
// Then app
// Then your functionality
// Then Define PORT
const express = require("express");
const ejs = require('ejs');
const connectDB = require('./app/config/db');



const app = express();

//call db
connectDB();

app.use(express.json());
// ejs setup 
app.set('view engine', 'ejs');
app.set('views', 'views')

const homeRoute = require("./app/routes/homeRoute");
app.use(homeRoute);

const studentApiRoute = require('./app/routes/studentApi')
app.use('/api', studentApiRoute);

const PORT = process.env.PORT || 4000;
// const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
