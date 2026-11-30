
import React from "react";
import { useParams, Link } from "react-router-dom";
import "../EmployeeForm.css";

function EmployeeDetails({ employees }) {
  const { id } = useParams();
  const employee = employees[Number(id)];

  if (!employee) {
    return (
      <div className="employee-form">
        <h1>Employee Not Found</h1>
        <Link to="/employees">Back to Employee List</Link>
      </div>
    );
  }

  return (
    <div className="employee-form">
      <h1>Employee Details</h1>

      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Job Title:</strong> {employee.title}</p>
      <p><strong>Department:</strong> {employee.department}</p>

      <Link to="/employees">Back to Employee List</Link>
    </div>
  );
}

export default EmployeeDetails;
