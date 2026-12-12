const express=require('express');
const dotenv=require('dotenv');
const authRoute=require('./routes/authRoute')
const DB=require('./models/DB');
const todoRoute=require('./routes/todoRoute')
const session = require('express-session');
const { default: MongoStore } = require('connect-mongo');
const taskTrackRoute=require('./routes/taskTrackRoute')
const accountRoute=require('./routes/accountRoute');
const securityRoute=require('./routes/securityRoute');
dotenv.config();

DB.DB_CONNECT
const app=express();
app.use(express.json());
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    store:MongoStore.create({
        mongoUrl:process.env.MONGODB_CONNECT,
    }),
    cookie:{  
        secure:false,
        maxAge:60*60*1000,
        httpOnly:true,
    }
}))
app.use(express.urlencoded({extended:true}));

app.use('/api/auth',authRoute);
app.use('/api/todo',todoRoute);
app.use('/api/track-task',taskTrackRoute);
app.use('/api/accounts',accountRoute);
app.use('/api/security',securityRoute);






app.listen(process.env.PORT,()=>{
console.log('====================================');
console.log(`http://localhost:${process.env.PORT}`);
console.log('====================================');
})