import express from 'express';
import { addTask, getTask, deleteTask, updateTask} from '../controller/todoController.js'
import { signUp } from '../controller/userController.js';

const route = express.Router();

route.post("/add", addTask);
route.post("/signup", signUp)
route.get("/get", getTask);
route.delete("/delete/:id", deleteTask)
route.put("/update/:id", updateTask)

export default route;