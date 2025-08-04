import React, { useEffect, useRef } from "react";

function TimerControllers({ togglerTimer, resetTimer, isRunning }) {
  const refBtn = useRef(null);
  useEffect(() => {
    refBtn.current.focus();
  });

  return (
    <div>
      <button
        ref={refBtn}
        onClick={togglerTimer}
        className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded mt-2 text-white cursor-pointer"
      >
        {isRunning ? "Pause" : "Start"}
      </button>
      <button
        onClick={resetTimer}
        className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded mt-2 text-white cursor-pointer"
      >
        Reset
      </button>
    </div>
  );
}

export default TimerControllers;
