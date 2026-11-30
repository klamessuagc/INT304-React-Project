
import React from "react";
import { Link } from "react-router-dom";
import "../EmployeeForm.css";

function EmployeeList({ employees }) {
  return (
    <div className="employee-form">
      <h1>Employee List</h1>

      {employees.length === 0 ? (
        <p>No employees have been added yet.</p>
      ) : (
        <ul>
          {employees.map((employee, index) => (
            <li key={index}>
              <Link to={`/employees/${index}`}>
                {employee.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeList;
