import { useState, useEffect, useRef } from "react";

function App() {
  const [workDuration, setWorkDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);

  const [minutes, setMinutes] = useState(workDuration);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const [sessionType, setSessionType] = useState("work");
  const [workSessions, setWorkSessions] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/beep.mp3");
  }, []);

  useEffect(() => {
    let timer = null;

    if (isRunning) {
      timer = setInterval(() => {
        if (seconds > 0) {
          setSeconds((prev) => prev - 1);
        } else if (minutes > 0) {
          setMinutes((prev) => prev - 1);
          setSeconds(59);
        } else {
          // eslint-disable-next-line react-hooks/immutability
          handleSessionEnd();
        }
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, minutes, seconds]);

  function handleSessionEnd() {
    setIsRunning(false);
    audioRef.current.play();

    if (sessionType === "work") {
      const newCount = workSessions + 1;
      setWorkSessions(newCount);

      if (newCount % 4 === 0) {
        switchSession("longBreak");
      } else {
        switchSession("shortBreak");
      }
    } else {
      switchSession("work");
    }
  }

  function switchSession(type) {
    setSessionType(type);
    setSeconds(0);

    if (type === "work") setMinutes(workDuration);
    if (type === "shortBreak") setMinutes(shortBreakDuration);
    if (type === "longBreak") setMinutes(longBreakDuration);
  }

  function resetTimer() {
    setIsRunning(false);
    setSessionType("work");
    setWorkSessions(0);
    setMinutes(workDuration);
    setSeconds(0);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Pomodoro Timer</h1>

      <h3>
        Session:{" "}
        {sessionType === "work"
          ? "Work"
          : sessionType === "shortBreak"
          ? "Short Break"
          : "Long Break"}
      </h3>

      <h2 style={{ fontSize: "4rem", margin: "20px 0" }}>
        {minutes}:{seconds.toString().padStart(2, "0")}
      </h2>

      <p>Completed Work Sessions: {workSessions}</p>

      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>

      <button onClick={resetTimer} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default App;
