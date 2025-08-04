import { useEffect, useRef, useState } from "react";
import TimerDisplay from "./timer/TimerDisplay";
import TimerControllers from "./timer/TimerControllers";

function App() {
  const timerRef = useRef(null);
  const [time, setTime] = useState(() => {
    return Number(localStorage.getItem("time")) || 0;
  });
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    localStorage.setItem("time", JSON.stringify(time));
  }, [time]);
  const togglerTimer = () => {
    if (isRunning) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    } else {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    setTime(0);
    setIsRunning(false);
    timerRef.current = null;
    localStorage.removeItem("time");
  };
  return (
    <div className="max-w-md mx-auto mt-10 p-10 bg-gray-100 rounded-lg shadow-lg shadow-gray-200 ">
      <TimerDisplay time={time} />
      <TimerControllers
        isRunning={isRunning}
        resetTimer={resetTimer}
        togglerTimer={togglerTimer}
      />
    </div>
  );
}

export default App;
