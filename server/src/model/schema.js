import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
    task : {
        type : String,
        required : true,
        trim : true
    }
});

const taskModel = mongoose.model("task", taskSchema); // mongoose will automatically convert it to lowercase and plural. Task will beccome tasks.

export default taskModel;