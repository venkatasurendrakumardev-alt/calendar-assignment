import React from "react";
import Calendar from "./Calendar";
import "./App.css"; 

function App() {
  return (
    <div className="app-root">
      <div className="calendar-grid">
        <Calendar date="2022-10-03" />
        <Calendar date="2025-11-14" />
        <Calendar date="1999-07-20" />
        <Calendar date="2023-02-28" />
        <Calendar date="2020-03-23" />
      </div>
    </div>
  );
}

export default App;
