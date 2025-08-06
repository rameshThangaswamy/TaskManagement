import mongoose from 'mongoose';

const listSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
    tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }]
},{timestamp:true})

const List = mongoose.model("List", listSchema);
export default List;