import { useState } from "react";
import React from "react";
import Menu from "./components/Menu";

import "./App.css";

function App() {
  return (
    <>
      <div className="App">
        <Menu title="Menu Bar" />
        <div>
          <h1>Hello World!</h1>
        </div>
      </div>
    </>
  );
}

export default App;
