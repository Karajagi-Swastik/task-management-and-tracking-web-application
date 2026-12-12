const TaskTracking = require("../models/TaskTracking");
const Todos = require("../models/Todos");
const amqp = require('amqplib');
//create task ctrller


const taskMsgProduces = async (info, action, user) => {
    try {
        const connection = await amqp.connect(process.env.AMQP_CONNECT);
        const channel = await connection.createChannel();

        const exchange = "TaskExchange";
        const route = "Task";
        const queue = 'TaskService';

        await channel.assertExchange(exchange, "direct", { durable: true });
        await channel.assertQueue(queue, { durable: true });
        await channel.bindQueue(queue, exchange, route);
        const message = { info, action, user }
        await channel.publish(exchange, route, Buffer.from(JSON.stringify(message)));

        console.log("rabbitmiq server is start.....");

        setTimeout(() => {
            connection.close();
        }, 1500);
    } catch (error) {
        console.error(error);
    }
}

const todosCreation = async (req, res) => {
    console.log("route visited....");
    const { title, description, deadline, priority, status } = req.body;
    if (!title || !description || !deadline || !priority || !status) {
        return res.status(400).json({
            msg: "plz enter all field data..."
        });
    }
    if (isNaN(!deadline || Date.parse(deadline) || (new Date(deadline) <= new Date()))) {
        return res.status(400).json({
            msg: "plz enter deadline in Date"
        })
    }
    try {
        const email = req.session.userEmail;
        const todos = await Todos.create({ title, description, deadline, userEmail: email, priority, status });
        const action = 'task-created';
        await TaskTracking.create({ NewData: { title, description, priority, status, deadline }, action, user: email });
        taskMsgProduces(todos, action, email);
        return res.status(201).json({
            msg: 'todo is inserted...',
            todo: todos
        });

    } catch (error) {
        return res.status(400).json({
            error: error.message,
        })
    }
}


const getAllTodos = async (req, res) => {
    const userEmail = req.session.userEmail;
    const todos = await Todos.find({ userEmail });
    if (todos.length === 0) {
        return res.status(401).json({
            msg: "todos is not present..."
        })
    }
    return res.status(200).json({
        todos: todos
    });
}

const deleteTodos = async (req, res) => {
    const todoID = req.params.id;
    const isPresent = await Todos.findOne({ _id: todoID, userEmail: req.session.userEmail });
    if (!isPresent) {
        return res.status(501).json({
            msg: "record not present or wrong record fetching..."
        });
    }
    const deleteTodo = await Todos.findOneAndDelete({ _id: todoID, userEmail: req.session.userEmail });
    const action = 'task-deleted';
    await TaskTracking.create({
        action,
        oldData: deleteTodo,
        user: req.session.userEmail,
        status: isPresent.status
    });
    taskMsgProduces(deleteTodo, action, req.session.userEmail);
    return res.status(201).json({
        msg: "record is deleted successfully...",
        record: deleteTodo
    })
}

const editTodos = async (req, res) => {
    const { nTitle, nDesc, nDeadline, nPriority, nStatus } = req.body;
    const todoID = req.params.id;
    const isPresent = await Todos.findOne({ _id: todoID, userEmail: req.session.userEmail });
    if (!isPresent) {
        return res.status(501).json({
            msg: "record not present or wrong record fetching..."
        });
    }
    const upTodo = await Todos.findByIdAndUpdate(todoID,
        {
            title: nTitle,
            description: nDesc,
            deadline: nDeadline,
            priority: nPriority,
            status: nStatus,
        },
        {
            returnDocument: 'after',
            runValidators: true
        });
    const action = 'task-edited';
    await TaskTracking.create({
        action,
        oldData: isPresent,
        user: req.session.userEmail,
        NewData: upTodo,
    })
    taskMsgProduces(upTodo, action, req.session.userEmail)
    res.status(201).json({
        msg: "todo record is updated...",
        oldTodo: isPresent,
        newTodo: await Todos.findById(todoID)
    });
}

const changeStatus = async (req, res) => {
    const todoID = req.params.id;
    const { status } = req.body;
    const isPresent = await Todos.findOne({ _id: todoID, userEmail: req.session.userEmail });
    if (!isPresent) {
        return res.status(501).json({
            msg: 'todo task is not present or ur tring to fetch wrong data ...'
        });
    }
    const changeStatus = await Todos.findByIdAndUpdate(todoID, { status }, { returnDocument: 'after', runValidators: true });
    const action = 'task-status-changed';
    await TaskTracking.create({
        NewData: changeStatus,
        action,
        status,
        oldData: isPresent,
        user: req.session.userEmail
    },
    );
    taskMsgProduces(changeStatus, action, req.session.userEmail)
    res.status(201).json({
        msg: "status is changed....",
        oldTodo: isPresent,
        newTodo: await Todos.findById(todoID)
    })
}

module.exports = { todosCreation, getAllTodos, deleteTodos, editTodos, changeStatus };