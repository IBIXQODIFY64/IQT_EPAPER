import { useState } from "react";
import "./App.css";
import Home from "./components/Home/home";

function App() {
  const [activeLanguage, setActiveLanguage] = useState("EN");

  return (
    <div className="App">
      <div className="header">
        <h2>IQT E-Paper</h2>

        <select
          value={activeLanguage}
          onChange={(e) => setActiveLanguage(e.target.value)}
        >
          <option value="EN">English</option>
          <option value="TE">Telugu</option>
          <option value="HI">Hindi</option>
        </select>
      </div>

      <Home />
    </div>
  );
}

export default App;
