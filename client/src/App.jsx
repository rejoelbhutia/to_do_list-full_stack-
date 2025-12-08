import Home from "./pages/Home";
import Modal from "./pages/Modal";
import { useState } from "react";

export default function App() {

  const [seeModal, setSeeModal] = useState(true)

  return (
    <div className=" root-con h-screen w-screen flex justify-center items-center bg-[#F5F4F9]">

     {seeModal ? <Modal setIsOpen={setSeeModal}t/> : <Home /> }
    
 
    </div>
  )
}
