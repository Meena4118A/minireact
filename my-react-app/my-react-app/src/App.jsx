import { useState } from "react";
function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
    console.log(form);  }
  return (
    <div>
      <h1>Registration Form</h1>
      <form onSubmit={handleSubmit}>
 
        <div>
          <label>Name:</label>
          <br />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
 
        <br />
 
        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
 
        <br />
 
        <div>
          <label>Phone:</label>
          <br />
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
 
        <br />
 
        <div>
          <label>Password:</label>
          <br />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
 
        <br />
 
        <button type="submit">
          Submit
        </button>
 
      </form>
 
      <hr />
 
      <h2>Entered Details</h2>
 
      <p><strong>Name:</strong> {form.name}</p>
      <p><strong>Email:</strong> {form.email}</p>
      <p><strong>Phone:</strong> {form.phone}</p>
      <p><strong>Password:</strong> {form.password}</p>
 
    </div>
  );
}
 
export default App;