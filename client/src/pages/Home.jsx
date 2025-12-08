import { useState, useEffect } from "react";
import { Trash2, Pencil } from "lucide-react";

export default function Home() {
  const [task, setTask] = useState("");
  const [allTasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");

  let userId = localStorage.getItem("userId");

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/get");

      if (!response.ok) throw new Error("Failed to fetch tasks");

      const data = await response.json();
      setTasks(data.tasks);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);


  const getTask = (e) => {
    setTask(e.target.value);
  };


  const addData = async () => {
    if (!task) return alert("Cannot be empty");

    try {
      await fetch("http://localhost:3000/api/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ task, userId })
      });

      setTask("");
      fetchTasks(); 

    } catch (error) {
      alert(error.message);
    }
  };

 
  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:3000/api/delete/${id}`, {
        method: "DELETE"
      });

      fetchTasks();   

    } catch (error) {
      alert(error.message);
    }
  };


  const startEdit = (index, value) => {
    setEditIndex(index);
    setEditTask(value);
  };

 
  const modifyTask = async (id) => {
    if (!editTask) return alert("Cannot be empty");

    try {
      await fetch(`http://localhost:3000/api/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ task: editTask })
      });

      setEditIndex(null);
      setEditTask("");
      fetchTasks();

    } catch (error) {
      alert(error.message);
    }
  };

 
  const cancelEdit = () => {
    setEditTask("");
    setEditIndex(null);
  };

  let username = localStorage.getItem("username");


  return (
    <div className="w-full min-h-screen bg-[#dcdcff] bg-opacity-70 flex justify-center items-center p-4">

      <div className="w-full max-w-xl bg-white border border-[#8685EF] rounded-3xl shadow-2xl p-6 flex flex-col items-center">

        <h1 className="text-3xl font-semibold text-[#8685EF] mb-8 text-center">
          {`Hello, ${username}`} 
        </h1>

   
        <div className="w-full flex gap-3 mb-6">
          <input
            type="text"
            onChange={getTask}
            value={task}
            placeholder="Enter your task..."
            className="w-full h-[50px] rounded-xl border px-5 text-lg"
          />

          <button
            onClick={addData}
            className="px-6 py-2 rounded-xl bg-[#8685EF] text-white text-lg"
          >
            Add
          </button>
        </div>

   
        <div className="w-full h-[400px] overflow-y-auto rounded-xl border p-4 bg-gray-50">
          <ul className="space-y-4">
            {allTasks.map((t, i) => (
              <div
                key={t._id}
                className="flex justify-between items-center bg-white shadow-md rounded-xl px-5 py-4"
              >
                {editIndex === i ? (
                  <div className="flex w-full gap-3">
                    <input
                      type="text"
                      value={editTask}
                      onChange={(e) => setEditTask(e.target.value)}
                      className="flex-1 border px-3 rounded-lg"
                    />

                    <button
                      onClick={() => modifyTask(t._id)}
                      className="text-blue-600 font-medium"
                    >
                      Save
                    </button>

                    <button
                      onClick={cancelEdit}
                      className="text-red-500 font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <li className="list-none font-medium text-xl">
                      {t.task}
                    </li>

                    <div className="flex gap-4">
                      <button
                        onClick={() => startEdit(i, t.task)}
                      >
                        <Pencil className="w-6 h-6 text-blue-500" />
                      </button>

                      <button
                        onClick={() => deleteTask(t._id)}
                      >
                        <Trash2 className="w-6 h-6 text-red-500" />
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
