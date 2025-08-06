import User from '../models/user.model.js'
import Workspace from '../models/workspace.model.js'
import Board from '../models/board.model.js'

export const getWorkspaces = async(req, res) => {
    try {
         const userId = req.user._id;
         const workspaces = await Workspace.find({owner:userId});
         console.log("first",workspaces)
         if(workspaces){
            res.status(200).json({
                status:true,
                code:200,
                data:workspaces,
                message:"workspace data fetched successfully!"
            })
         }else{
             res.status(500).json({"error":"Internal Server Error"});
         }
    } catch (error) {
        console.log(`Error in workspace controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const addWorkSpace = async(req, res) => {
    try {
        console.log("REQUEST : ",req);
        const userId = req.user._id;
        const { name } = req.body;
        if(!name){
            return res.status(400).json({message:"Workspace name is required"});
        }
        const newWorkspace = new Workspace({
            name,
            owner : userId
        })
         if(newWorkspace){
            await newWorkspace.save();
            res.status(200).json({
                status:true,
                code:200,
                message:"Workspace Added Successfully!"})
        }else{
            res.status(400).json({error:"Invalid User Data"})
        }
    } catch (error) {
        console.log(`Error in workspace controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const getBoardsByWorkspaceId = async(req, res) => {
    try {
         const workspaceId = req.params.workspaceId
         const boards = await Board.find({workspace:workspaceId});
         if(boards){
            res.status(200).json({
                status:true,
                code:200,
                data:boards,
                message:"board data fetched successfully!"
            })
         }else{
             res.status(500).json({"error":"Internal Server Error"});
         }
    } catch (error) {
        console.log(`Error in workspace controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const addBoardsByWorkSpaceId = async(req, res) => {
    try {
        const workspaceId = req.params.workspaceId
        const { name } = req.body;
        if(!name){
            return res.status(400).json({message:"Board name is required"});
        }
        const newBoard = new Board({
            name,
            workspace :workspaceId
        })
        await Workspace.findByIdAndUpdate({_id:workspaceId}, {$push:{boards: newBoard._id}})
         if(newBoard){
            await newBoard.save();
            res.status(200).json({
                status:true,
                code:200,
                message:"Board Added Successfully!"})
        }else{
            res.status(400).json({error:"Invalid User Data"})
        }
    } catch (error) {
        console.log(`Error in workspace controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}