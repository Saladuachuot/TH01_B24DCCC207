
import React, { useState, useEffect } from "react";

function TrafficLight() {
  const [currentLight, setCurrentLight] = useState(0);

  const changeLight = () => {
    setCurrentLight((prev) => (prev + 1) % 3);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLight((prev) => (prev + 1) % 3);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{
          width: "60px", height: "60px", borderRadius: "50%",
          backgroundColor: currentLight === 0 ? "red" : "gray"
        }} />
        <div style={{
          width: "60px", height: "60px", borderRadius: "50%",
          backgroundColor: currentLight === 2 ? "yellow" : "gray"
        }} />
        <div style={{
          width: "60px", height: "60px", borderRadius: "50%",
          backgroundColor: currentLight === 1 ? "green" : "gray"
        }} />
      </div>

      <button onClick={changeLight} style={{ marginTop: "15px" }}>
        Chuyển đèn
      </button>
    </div>
  );
}


export default TrafficLight