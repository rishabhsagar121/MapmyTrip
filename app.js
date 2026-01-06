const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

//MongoDb Configuration
const DB_URL = process.env.atlas_URL;
mongoose.connect(DB_URL);
const conn = mongoose.connection;

conn.once('open',()=>{
    console.log('Successfully connected to database');
})

conn.on('error',()=>{
    console.log('Failed to connect to database');
})

app.set("view engine","ejs");
