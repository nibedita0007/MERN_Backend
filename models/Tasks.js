const mongoose = require('mongoose')

const TaskSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
}, {timestamps: true})
const TasksModel = mongoose.model('Tasks', TaskSchema)
module.exports = TasksModel