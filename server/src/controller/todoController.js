import taskModel from "../model/schema.js";

const addTask = async (req, res) => {
    const { task, userId}  = req.body;
    console.log(req.body);

    if (!task || !userId) {
        res.status(400).json({message : "Cannot be empty "})
    }

    try {

        const userTask = {
            task,
            userId
        }

        await taskModel.create(userTask);
        console.log(userTask);
        res.status(200).json({message : "Task added successfully", userTask});
        
    } catch (error) {
        res.status(400).json({message : error.message})
        console.error(error.message);
    }
    
}


const getTask = async (req, res) => {
    try {
        const tasks = await taskModel.find();
        if(!tasks) return res.json({message : "Empty"});


        res.status(200).json({message : "All Tasks ", tasks})
    } catch (error) {
        console.error(error.message);
    }
} 


const deleteTask = async (req, res) => {
    const id  = req.params.id;
    if (!id) return res.status(404).json({message : "task not found"})
    const task = await taskModel.findByIdAndDelete(id)
    console.log(task);
    res.status(200).json({message : "Task deleted successfully"})
    
}

const updateTask = async (req, res) => {
    const id = req.params.id;
    const  updatedData  = req.body;

    if (!updatedData) return res.status(400).json({message : "Task not found"})
    try {

        const updatedTask = await taskModel.findByIdAndUpdate(id, updatedData, {new : true});
        console.log(updatedTask);
        res.status(200).json({message : "Task updated successfully", updatedTask});
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
    

}

export { addTask, getTask, deleteTask, updateTask };