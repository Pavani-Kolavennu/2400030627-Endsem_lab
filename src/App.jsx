import React, { useState, useEffect } from "react";

const App = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState("");
  const [phone,setPhone]=useState('');
  const [loggedin, setLoggedin] = useState(false);
  const [mode,setMode] = useState("login");
  function Handle(event) {
   
  
    if (username.trim() === "" || password.trim() === "") 
      {
      alert("Enter valid username and password");
    } 
    else 
      {
      setLoggedin(true);
    }
  }

  const Login =()=>{
  let content;
  if (loggedin === false) {
    content = (

        <form onSubmit={Handle}>
          <input
            type="text"
            placeholder="Enter name"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button>Login</button>
        </form>
    );
  } 
  else {
    content = (
      <>
        <h2>Student Details</h2>

        <p><b>Name:</b> {username}</p>
        <p><b>Password:</b> {password}</p>

        <button
          onClick={() => {
            setUsername('');
            setPassword('');
            setLoggedin(false);
          }}> Logout </button>
      </>
    );
  }
  return content;
  }
  let content;
  const Register=()=>{
    if (loggedin === false) {
    content = (

        <form onSubmit={Handle}>
          <input
            type="text"
            placeholder="Enter name"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />
           <input
            type="number"
            placeholder="Enter Phone"
            onChange={(e) => setPhone(e.target.value)}
          />
          <button>Register</button>
        </form>
    );
  } 
  else {
    content = (
      <>
        <h2>Student Details</h2>

        <p><b>Name:</b> {username}</p>
        <p><b>Password:</b> {password}</p>
        <p><b>Email:</b> {email}</p>
         <p><b>Phone:</b> {phone}</p>
        <button
          onClick={() => {
            setUsername('');
            setPassword('');
            setEmail('');
            setPhone('');
            setLoggedin(false);
          }}> Register </button>
      </>
    );
  }
  return content;
  }
  return (
    <>
      <h2>Login?</h2>
      <button onClick={() => setMode('login')}>Login</button>
      <h2>Register?</h2>
      <button onClick={() => setMode('register')}>Register</button>
      <h3>{mode === 'login' ? Login() : Register()}</h3>
    </>
  );
}

export default App;
