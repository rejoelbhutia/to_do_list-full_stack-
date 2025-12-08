import mongoose from "mongoose";

const taskSchema = mongoose.Schema({
    task : {
        type : String,
        required : true,
        trim : true
    },
      userId: {                     
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",           
        required: true
    },
});

const taskModel = mongoose.model("task", taskSchema); // mongoose will automatically convert it to lowercase and plural. Task will beccome tasks.

export default taskModel;