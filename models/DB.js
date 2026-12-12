const dotenv=require('dotenv');
const mongoose=require('mongoose')
dotenv.config();

exports.DB_CONNECT= mongoose.connect(process.env.MONGODB_CONNECT)
.then(()=>console.log('db is connected'))
.catch((error)=>console.error(error));
