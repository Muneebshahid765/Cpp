const express=require('express');
const app=express();
const {connect}=require('./router/connect')
const router=require('./router/product.js')
const paymentrouter=require('./router/payment.js')
const cors=require('cors')
const path=require('path');
const authRouter = require('./router/user.js');
const cookieParser=require('cookie-parser')
require('dotenv').config();

const Port=5000;

connect('mongodb://127.0.0.1:27017/Ecommerce')
.then(() => {
   console.log('MongoDB is Connected') 
}).catch((err) => {
    console.log('mongodb is not connect',err)
});

app.use(cookieParser());
const corsOptions = {
  origin: 'http://localhost:5173',  // The origin of your frontend app
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'], // <--- THIS IS THE KEY
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/upload', express.static(path.join(__dirname, 'upload')));
// app.use(express.static('public'));
app.use('/auth',authRouter)
app.use('/user',router)
app.use('/payment',paymentrouter)

app.listen(Port,()=>{
     console.log(`Backend listening at http://localhost:${Port}`);
})