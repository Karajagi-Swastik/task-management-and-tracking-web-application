const mongoose = require('mongoose');

const TodosSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true,
    },
    description: {
        type: String,
        require: true,
    },
    deadline: {
        type: Date,
        require: true,
    },
    status:{
        type:String,
        enum:['pending','in-progress','completed'],
        default:'pending',
    },
    priority:{
        type:String,
        enum:['high','mid','low'],
        default:'mid',
    },
    userEmail: {
        type: String,
        require: true,
    },
    createdAt: {
        type: Date,
        default: Date.now(),
    },
    expires: {
        type: Date,
        require: true,
        default:() => new Date(Date.now() + 60 * 60 * 24 * 30 * 1000),
    }
});

module.exports = mongoose.model('Todos', TodosSchema);