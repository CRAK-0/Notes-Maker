import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const deleteNote = (idx) => {
    const copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    const copytask = [...task];

    copytask.push({ title, detail });
    console.log(copytask);

    setTask(copytask);

    setTitle("");
    setDetail("");
  };

  return (
    <div className="h-screen w-full bg-black flex ">
      <div className="h-full w-1/2 flex flex-col justify-centerborder-r-2 text-white">
        <div className="text-5xl font-bold">Add Notes</div>

        <form onSubmit={submitHandler} className="h-full w-full p-4">
          <input
            type="text"
            className="h-1/4 w-full border-2 mb-2 text-3xl font-bold p-4 outline-none"
            placeholder="Enter title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />

          <textarea
            className="h-1/2 w-full border-2 mt-2 text-2xl font-medium p-4 outline-none"
            placeholder="Text Area"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
            }}
          ></textarea>

          <button className="bg-white active:scale-90 text-black w-full h-13 rounded">
            Add Notes
          </button>
        </form>
      </div>

      <div className="w-1/2 flex flex-col text-white ">
        <div className="text-5xl font-bold">Recent Notes</div>
        <div className="flex flex-wrap gap-5 h-full p-6 overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7qMZEJSG6vy2aOHZ7uuSF75vX7cOAgTl3sQ&s')] bg-cover key={idx} flex justify-between flex-col h-55 w-40 rounded-xl m-2 p-5 text-black">
                <div className="pt-4">
                  <h3 className="font-bold text-2xl leading-tight">
                    {elem.title}
                  </h3>
                  <h5 className="text-gray-700 font-semibold leading-tight">
                    {elem.detail}
                  </h5>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="rounded bg-red-500 font-bold text-2xl active:scale-90 text-white"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
