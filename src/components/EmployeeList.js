
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../EmployeeForm.css";

function EmployeeList({ employees }) {
  const [search, setSearch] = useState("");

  const filteredEmployees = employees
    .map((employee, index) => ({
      ...employee,
      originalIndex: index
    }))
    .filter((employee) => {
      const searchText = search.toLowerCase().trim();

      return (
        (employee.name || "")
          .toLowerCase()
          .includes(searchText) ||
        (employee.department || "")
          .toLowerCase()
          .includes(searchText)
      );
    });

  return (
    <div className="employee-form employee-list">
      <h1>Employee List</h1>

      <p className="list-description">
        Search employees by name or department.
      </p>

      <input
        type="search"
        className="employee-search"
        placeholder="Search employees..."
        aria-label="Search employees"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p className="employee-count">
        Showing {filteredEmployees.length} of{" "}
        {employees.length} employees
      </p>

      {filteredEmployees.length === 0 ? (
        <p className="empty-message">
          {employees.length === 0
            ? "No employees have been added yet."
            : "No employees match your search."}
        </p>
      ) : (
        <ul className="employee-items">
          {filteredEmployees.map((employee) => (
            <li
              key={employee.originalIndex}
              className="employee-item"
            >
              <Link
                to={`/employees/${employee.originalIndex}`}
                className="employee-name"
              >
                {employee.name}
              </Link>

              <p className="employee-job">
                {employee.title}
              </p>

              <p className="employee-department">
                {employee.department}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeList;
