import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function loginUser() {

    signInWithEmailAndPassword(auth, email, password)

      .then((userCredential) => {

        alert("Login Successful ✅");

        console.log(userCredential.user);

      })

      .catch((error) => {

        alert(error.message);

      });

  }

  return (

    <div className="home">

      <div className="post-box">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button onClick={loginUser}>
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;