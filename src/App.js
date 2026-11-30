
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetails from "./components/EmployeeDetails";
import "./App.css";

function Home() {
  return (
    <div>
      <h1>Welcome to My React Application!</h1>
      <p>This is my INT304 Employee Management System.</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About This Project</h1>
      <p>This website was created using React and VS Code.</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>Contact Page</h1>
      <p>This is an example of React Router navigation.</p>
    </div>
  );
}

function App() {
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const handleEmployeeAdded = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );
      setEmployees(Array.isArray(saved) ? saved : []);
    } catch {
      setEmployees([]);
    }
  };

  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link> |{" "}
          <Link to="/employee">Employee Form</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/employee"
            element={
              <>
                <EmployeeForm
                  onEmployeeAdded={handleEmployeeAdded}
                />
                <EmployeeList employees={employees} />
              </>
            }
          />

          <Route
            path="/employees"
            element={<EmployeeList employees={employees} />}
          />

          <Route
            path="/employees/:id"
            element={<EmployeeDetails employees={employees} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
