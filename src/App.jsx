import { testFirestore } from "./testFirestore";

function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>AawazIndia Firestore Test</h1>

      <button onClick={testFirestore}>
        Firestore Test
      </button>
    </div>
  );
}

export default App;