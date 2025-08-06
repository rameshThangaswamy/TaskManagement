import mongoose from 'mongoose';

const workSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    boards: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Board' }]
},{timestamp:true})

const Workspace = mongoose.model("Workspace", workSchema);
export default Workspace;