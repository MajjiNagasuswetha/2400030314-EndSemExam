import React, { useState } from "react";
import "./App.css";

function MarksTable() {
  const originalData = [
    { name: "Swetha", subject: "Math", marks: 92 },
    { name: "Rahul", subject: "Science", marks: 76 },
    { name: "Priya", subject: "English", marks: 88 }
  ];

  const [rows, setRows] = useState(originalData);

  const sortBy = (key) => {
    setRows([...rows].sort((a, b) => (a[key] > b[key] ? 1 : -1)));
  };

  const filter = () => {
    let sub = document.getElementById("sub").value;
    let min = Number(document.getElementById("min").value || 0);

    setRows(
      originalData.filter(
        (r) => (sub === "All" || r.subject === sub) && r.marks >= min
      )
    );
  };

  return (
    <div>
      <h2>Student Marks Table</h2>

      <select id="sub">
        <option>All</option>
        <option>Math</option>
        <option>Science</option>
        <option>English</option>
      </select>

      <input id="min" type="number" placeholder="Min Marks" />

      <button onClick={filter}>Filter</button>

      <table border="1">
        <thead>
          <tr>
            <th onClick={() => sortBy("name")}>Name</th>
            <th onClick={() => sortBy("subject")}>Subject</th>
            <th onClick={() => sortBy("marks")}>Marks</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.subject}</td>
              <td>{r.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MarksTable;
