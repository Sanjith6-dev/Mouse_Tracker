import { useState, useEffect } from "react";

function App() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [isTracking, setIsTracking] = useState(true);

  useEffect(() => {
    if (!isTracking) return; // Skip attaching listener if tracking is off

    const handleMouseMove = (event) => {
      setMouseX(event.clientX);
      setMouseY(event.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    console.log("Mouse tracking started ✅");

    // Cleanup function — removes listener when component unmounts
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      console.log("Mouse tracking stopped 🧹");
    };
  }, [isTracking]); // Re-run only when tracking toggles

  return (
    <div style={styles.container}>
      <h1>🎯 Mouse Position Tracker</h1>
      <button
        style={styles.button}
        onClick={() => setIsTracking((prev) => !prev)}
      >
        {isTracking ? "Stop Tracking" : "Start Tracking"}
      </button>

      {isTracking ? (
        <div style={styles.coordsBox}>
          <p>X: <strong>{mouseX}</strong></p>
          <p>Y: <strong>{mouseY}</strong></p>
        </div>
      ) : (
        <p style={{ marginTop: "20px" }}>Tracking is paused 💤</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "sans-serif",
    marginTop: "100px",
  },
  button: {
    padding: "10px 20px",
    margin: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
  coordsBox: {
    display: "inline-block",
    marginTop: "30px",
    padding: "20px",
    border: "2px solid #333",
    borderRadius: "12px",
    background: "#f5f5f5",
    minWidth: "150px",
  },
};

export default App;
