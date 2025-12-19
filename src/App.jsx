import { useState } from "react";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/componentB";

function App() {
  const [status, setStatus] = useState(false);

  const toggleStatus = () => {
    setStatus(!status);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={toggleStatus}>
        Toggle Status
      </button>

      <div style={{ marginTop: "20px" }}>
        {status ? <ComponentA /> : <ComponentB />}
      </div>
    </div>
  );
}

export default App;
