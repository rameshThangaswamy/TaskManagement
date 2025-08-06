import mongoose from 'mongoose';

const taskSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Achieved'],
        default: 'Pending'
    },
    deadline: {
        type: Date,
    },
    list: { type: mongoose.Schema.Types.ObjectId, ref: 'List', required: true },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
},{timestamp:true})

const Task = mongoose.model("Task", taskSchema);
export default Task;