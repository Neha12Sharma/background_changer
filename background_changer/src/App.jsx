import React, { useState } from "react";

const BackgroundChanger = () => {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div
      style={{ height: "100vh", backgroundColor: bgColor }}
      className="flex flex-col items-center justify-center"
    >
      <h1 className="text-3xl font-bold mb-6">Background Color Changer</h1>

      <div className="flex gap-4">
        <button
          onClick={() => setBgColor("blue")}
          className="px-4 py-2 rounded text-white"
          style={{ backgroundColor: "blue" }}
        >
           Blue
        </button>
        <button
          onClick={() => setBgColor("green")}
          className="px-4 py-2 rounded text-white"
          style={{ backgroundColor: "green" }}
        >
           Green
        </button>
        <button
          onClick={() => setBgColor("red")}
          className="px-4 py-2 rounded text-white"
          style={{ backgroundColor: "red" }}
        >
          Red
        </button>
        <button
          onClick={() => setBgColor("black")}
          className="px-4 py-2 rounded text-white bg-black"
        >
          Black
        </button>
        <button
          onClick={() => setBgColor("white")}
          className="px-4 py-2 rounded text-black bg-gray-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default BackgroundChanger;
