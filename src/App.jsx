import React, { useState } from "react";

const App = () => {
  const [task, settask] = useState("");

  const [arr, setarr] = useState([]);

  const [editIndex, seteditIndex] = useState(null)

  const submitForm = (e) => {
    e.preventDefault();

    setarr((prevarr) => [...prevarr, task]);

    settask("");
  };

  const deleteTask = (indexToDelete) => {
    setarr((prevarr) => prevarr.filter((_, index) => index !== indexToDelete));
  };

  return (
    <>
      <div className="main min-h-screen w-full pb-3  bg-[#041C4D]">
        <h1 className="text-[#24D29B] text-5xl font-bold font text-center p-10">
          Create Today's Tasks Here
        </h1>

        <div className="flex flex-col justify-center items-center mt-10">
          <form
            action=""
            className="flex justify-center items-center w-full"
            onSubmit={submitForm}
          >
            <textarea
              placeholder="Enter Your Task"
              className="w-1/3 bg-white px-4 py-3 outline-none h-12 rounded-tl-3xl rounded-bl-3xl resize-none"
              value={task}
              onChange={(e) => {
                settask(e.target.value);
              }}
              onKeyDown={(e)=>{
                if (e.key==="Enter") {
                  setarr((prevarr) => [...prevarr, task]);
                  settask("")
                  e.preventDefault()

                }
              }}
            ></textarea>

            <button className="h-12  bg-blue-900 text-white text-lg font font-semibold px-3 py-1 hover:bg-blue-800 transition-all 0.2 ease-in cursor-pointer rounded-br-3xl rounded-tr-3xl">
              Create Task
            </button>
          </form>
        </div>

        <div className="w-full flex flex-col justify-center items-center mt-10 gap-6">
          {arr.map((e, index) => {
            return (
              <div className="bg-white text-black px-5 py-5 flex justify-between items-center  h-15 w-[40%] rounded-full ">
                <h1 className="font-semibold outline-none" contentEditable = {editIndex===index}>{e}</h1>
                
                <div>
                  <button
                  className="bg-black text-white px-3 text-sm py-1 cursor-pointer rounded-full hover:bg-gray-900 transition-bg ease-in 0.3s active:scale-110 font-semibold"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
                 <button
                 
                  className="bg-black text-white px-3 text-sm py-1 cursor-pointer rounded-full hover:bg-gray-900 transition-bg ease-in 0.3s active:scale-110 font-semibold ml-1"
                  onClick={()=>{
                     seteditIndex(index)
                  }}
                >
                  Edit
                </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
