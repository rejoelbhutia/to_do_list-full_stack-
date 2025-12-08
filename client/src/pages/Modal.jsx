import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({setIsOpen}) {
    const [name, setName] = useState("");

 
        const signUp = async () => {
            try {
            const response = await fetch("http://localhost:3000/api/signup", {
                method : "POST",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({username : name})
            })
            localStorage.removeItem("username");

            if (response.ok) {
                localStorage.setItem("username", name);
                setIsOpen(false)
            }

            const data = await response.json();
            console.log("Data", data);
            
            localStorage.setItem("userId", data.user._id);
        } catch (error){
            console.log(error);
        }
        }
   


    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center p-4">

            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 relative animate-fadeIn">
                
              
                <button className="absolute top-4 right-4 text-gray-500 hover:text-black transition" onClick={() => setIsOpen(false)}>
                    <X size={22} />
                </button>

              
                <h3 className="text-2xl font-semibold text-center mb-6">
                    Enter Your Name
                </h3>

               
                <div className="flex flex-col gap-4">
                    <input
                        type="text"
                        className="border border-neutral-300 rounded-lg w-full h-11 px-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                        placeholder="Type your name..."
                        onChange={(e) => setName(e.target.value)}
                    />

                    <button className="bg-red-500 hover:bg-red-600 h-11 rounded-lg text-white text-lg shadow transition" onClick={() => signUp()}>
                        Enter
                    </button>
                </div>
            </div>
        </div>
    );
}
