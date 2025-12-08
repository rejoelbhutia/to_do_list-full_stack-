import { useState, useEffect } from "react";
import { Trash2, Pencil } from "lucide-react";


export default function Home() {
  const [task, setTask] = useState("");
  const [allTasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");

  let getTask = (e) => setTask(e.target.value);



  const deleteTask = (key) => {
    setTasks((prev) => prev.filter((_, index) => index !== key));
  };

  const modifyTask = (id) => {
    setEditIndex(id);
    setEditTask(allTasks[id]);
  };

  const saveTask = (id) => {
    if (!editTask) return alert("Cannot be empty");

    let updatedTask = [...allTasks];
    updatedTask[id] = editTask;
    setTasks(updatedTask);

    setEditIndex(null);
    setEditTask("");
  };

  const cancelEdit = () => {
    setEditTask("");
    setEditIndex(null);
  };




    const addData = async () => {

        if (!task) return alert("Cannot be empty");
     
        try {
            await fetch("http://localhost:3000/api/add", {
                method : "POST",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({task})
                

            })
        } catch (error) {
            alert(error.message);
        }
    }

    useEffect(() => {
    const fetchTask = async () => {
        try {

            const response = await fetch("http://localhost:3000/api/get", {
                method : "GET",
                headers : {
                    "Content-Type" : "application/json",
                },
            })

            if (!response.ok) return console.error( response.message);
       

            const data = await response.json();
            console.log(data);
            console.log("tasks ", data.tasks);
            
            
            setTasks(data.tasks);
            
        } catch (error) {
            console.error(error);
            
        }
    }
    fetchTask();
    
}, [allTasks]);


  return (
    <div className="w-full min-h-screen bg-[#dcdcff] bg-opacity-70 backdrop-blur-sm flex justify-center items-center p-4">

      {/* POP-UP CARD */}
      <div className="w-full max-w-xl bg-white border border-[#8685EF] rounded-3xl shadow-2xl p-6 sm:p-8 animate-popUp flex flex-col items-center">

        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#8685EF] mb-8 tracking-wide text-center">
          Hello, user
        </h1>

        {/* Input Section */}
        <div className="w-full flex flex-col sm:flex-row items-center gap-3 mb-6">
          <input
            type="text"
            onChange={getTask}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            value={task}
            placeholder="Enter your task..."
            className="w-full sm:flex-1 h-[50px] sm:h-[58px] rounded-xl border border-[#8685EF] focus:border-[#6b69ff] focus:ring-2 focus:ring-[#8685ef40] outline-none text-lg sm:text-xl px-5 shadow-sm transition-all"
          />

          <button
            onClick={addData}
            className="w-full sm:w-auto px-5 py-2 sm:px-6 sm:py-3 rounded-xl bg-[#8685EF] text-white text-lg sm:text-xl shadow-md hover:bg-[#7877ff] active:scale-95 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="w-full h-[400px] sm:h-[450px] overflow-y-auto rounded-2xl border border-gray-200 p-4 shadow-inner bg-gray-50">
          <ul className="space-y-4">
            {allTasks.map((t, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white shadow-md rounded-xl px-5 sm:px-6 py-4 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                {editIndex === i ? (
                  // Edit Mode
                  <div className="flex flex-col sm:flex-row items-center w-full gap-3 sm:gap-4">
                    <input
                      type="text"
                      value={editTask}
                      onChange={(e) => setEditTask(e.target.value)}
                      className="w-full flex-1 h-[40px] rounded-lg border px-3 text-lg outline-none focus:ring-2 focus:ring-[#8685EF]"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => saveTask(i)}
                        className="text-blue-600 font-medium hover:underline"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-red-500 font-medium hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // Display Mode
                  <>
                    <li className="list-none font-medium text-xl sm:text-2xl tracking-wide break-words mb-3 sm:mb-0">
                      {t.task}
                    </li>

                    <div className="flex items-center gap-6 self-end sm:self-auto">
                      <button
                        onClick={() => modifyTask(i)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition"
                      >
                        <Pencil className="w-6 h-6 text-blue-500 hover:scale-110 transition" />
                      </button>

                      <button
                        onClick={() => deleteTask(i)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition"
                      >
                        <Trash2 className="w-6 h-6 text-red-500 hover:scale-110 transition" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
