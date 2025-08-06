import User from '../models/user.model.js'
import Board from '../models/board.model.js'
import List from '../models/list.model.js'

export const getTasksByListId = async(req, res) => {
}

export const addList = async(req, res) => {
    try {
        const userId = req.user._id;
        console.log("first",req.body)
        const { name, board } = req.body;
        if(!name){
            return res.status(400).json({message:"List name is required"});
        }
        if(!board){
            return res.status(400).json({message:"Board is required"});
        }
        const newList = new List({
            name,
            board
        })
        await Board.findByIdAndUpdate({_id:board}, {$push:{lists: newList._id}})
        if(newList){
            await newList.save();
            res.status(200).json({
                status:true,
                code:200,
                message:"List Added Successfully!"})
        }else{
            res.status(400).json({error:"Invalid User Data"})
        }
    } catch (error) {
        console.log(`Error in List controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}