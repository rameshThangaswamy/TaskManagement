import User from '../models/user.model.js'
import Task from '../models/task.model.js'
import List from '../models/list.model.js'

export const addTasks = async(req, res) => {
    try {
        const { title, description, deadline, list ,assignedTo } = req.body;
        if(!title){
            return res.status(400).json({message:"Task title is required"});
        }
        if(!description){
            return res.status(400).json({message:"Task description is required"});
        }
        if(!deadline){
            return res.status(400).json({message:"Task deadline is required"});
        }
        const newTask = new Task({
            title,
            description,
            deadline,
            assignedTo,
            list
        })
        await List.findByIdAndUpdate({_id:list}, {$push:{tasks: newTask._id}})
        if(newTask){
            await newTask.save();
            res.status(200).json({
                status:true,
                code:200,
                message:"Task Added Successfully!"})
        }else{
            res.status(400).json({error:"Invalid User Data"})
        }
    } catch (error) {
        console.log(`Error in task controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const updateTaskById = async(req, res) => {
    try {
        const { taskId } = req.params; // Get the task ID from the URL parameters
        const { title, description, status, assignedTo, list, deadline } = req.body;
    
        const updatedTask = await Task.findByIdAndUpdate(
            taskId,
            {
                title,
                description,
                deadline,
                status,
                assignedTo,
            },
            {
                new: true,
                runValidators: true,
            }
        );
        console.log(updatedTask)
        if (!updatedTask) {
            return res.status(404).json({message: 'Task not found' });
        }
        res.status(200).json({
            status:true,
            code:200,
            data:updatedTask,
            message:"Task updated successfully!"
        });
    } catch (error) {
        console.log(`Error in task controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const deleteTaskById = async(req, res) => {
    try {
        const { taskId } = req.params;
        const task = await Task.findOne({_id: taskId})
        if(!task){
            return res.status(404).json({message: 'Task not found' });
        }
       const deleteTask = await Task.deleteOne({_id:taskId});
       await List.findByIdAndUpdate({_id:task.list}, {$pull:{tasks: taskId}})
       if(deleteTask){
            res.status(200).json({
                status:true,
                code:200,
                message:"Task deleted successfully!"
            });
       }
    } catch (error) {
        console.log(`Error in task controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}
export const moveTaskById = async(req, res) => {
    try {
        const { taskId } = req.params;
        const { list } = req.body;
        const task = await Task.findOne({_id: taskId});
        const oldListData = task.list;
        const newListData = await List.findOne({_id: list});
        console.log("OLD LIST DATA : ",oldListData,newListData);
        const updateTask = await Task.findByIdAndUpdate({_id:taskId}, {$set:{list: newListData._id}})
        const removeTaskFromList = await List.findByIdAndUpdate({_id:oldListData}, {$pull:{tasks: taskId}})
        const addTaskToList = await List.findByIdAndUpdate({_id:newListData._id}, {$push:{tasks: taskId}})
        if(updateTask && removeTaskFromList && addTaskToList){
            res.status(200).json({
                status:true,
                code:200,
                message:"Task moved successfully!"
            });
        }
    } catch (error) {
        console.log(`Error in task controller : ${error}`)
        res.status(500).json({"error":"Internal Server Error"});
    }
}