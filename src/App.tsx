import { useState } from "react";
import React from "react";
import Menu from "./components/Menu";

import "./App.css";

const users = [
  { id: 1, name: "John", age: 30 },
  { id: 2, name: "Jane", age: 25 },
  { id: 3, name: "Bob", age: 35 },
];

// const myElement = <h1>React is {5 + 5} times better with JSX</h1>;

// const myElement = (
//   <ul>
//     <li>Apples</li>
//     <li>Bananas</li>
//     <li>Cherries</li>
//   </ul>
// )

const myElement = <input type="text" />;

function App() {
  const hello = () => {
    return "Hello World!";
  };

  return (
    <>
      <div className="App">
        {/* <Menu title="Menu Bar" /> */}
        <div>
          <h1>Hello World!</h1>
          <p>{hello()}</p>
        </div>
      </div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} is {user.age} years old
          </li>
        ))}
      </ul>

      <span>{myElement}</span>

   
    </>
  );
}

export default App;
