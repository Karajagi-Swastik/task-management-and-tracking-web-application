const express=require('express');
const route=express.Router()
const {auth}=require('../middleware/auth');
const {todosCreation,getAllTodos,deleteTodos,editTodos, changeStatus}=require("../controller/todoController")

route.post('/create-todo',auth,todosCreation);
route.get('/get-all-todos',auth,getAllTodos);
route.delete('/delete-todo/:id',auth,deleteTodos);
route.put('/edit-todo/:id',auth,editTodos);
route.patch('/change-status/:id',auth,changeStatus);

module.exports=route;