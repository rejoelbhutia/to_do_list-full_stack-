import taskModel from "../model/schema.js";

const addTask = async (req, res) => {
    const { task}  = req.body;
    console.log(req.body);

    if (!task) {
        res.status(400).json({message : "Cannot be empty"})
    }

    try {

        const userTask = {
            task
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
    const { id } = req.params.id;
    const task = taskModel.findByIdAndDelete(id)
    console.log(task);
    
}

export { addTask, getTask };