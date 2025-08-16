import React, { useState } from "react";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  function handleClick() {
    setDarkMode(!darkMode);
  }
  return (
    <div
      className={
        darkMode
          ? "px-6 py-2 bg-gray-900 min-h-screen flex flex-col justify-center items-center text-white transition-all duration-300"
          : "px-6 py-2 bg-white min-h-screen flex flex-col justify-center items-center  text-black transition-all duration-300"
      }
    >
      <h1 className="text-3xl font-bold mb-5">
        Hello, this is the Light Mode And the Dark Mode Toggle.
      </h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus
        doloremque facere blanditiis nostrum dignissimos perspiciatis.
      </p>
      <div
        className={
          darkMode
            ? "bg-gray-800 mt-8 p-6 rounded-lg"
            : "bg-gray-300 mt-8 p-6 rounded-lg"
        }
      >
        <h2 className="text-2xl font-semibold mb-2">About Me</h2>
        <p>
          Hi, I am Engr Hammad Ashraf👋.I am a passionate Software Engineer and
          React js Developer.
        </p>
        <p>
          I love Coding, Creating Projects and growing my knowledge everyday.
        </p>
      </div>
      <button
        onClick={handleClick}
        className={
          darkMode
            ? "px-6 py-2 mt-3 cursor-pointer border-2 rounded-2xl hover:bg-white hover:text-black "
            : "px-6 py-2 mt-3 cursor-pointer border-2 rounded-2xl hover:bg-gray-300 hover:text-black"
        }
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
};

export default App;
