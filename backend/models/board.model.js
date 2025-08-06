import mongoose from 'mongoose';

const boardSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    lists: [{ type: mongoose.Schema.Types.ObjectId, ref: 'List' }]
},{timestamp:true})

const Board = mongoose.model("Board", boardSchema);
export default Board;