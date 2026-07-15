import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function signupUser() {

    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {

        alert("Account Created Successfully ✅");

        console.log(userCredential.user);

      })
      .catch((error) => {

        alert(error.message);

      });

  }

  return (

    <div className="home">

      <div className="post-box">

        <h2>Create Account</h2>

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

        <button onClick={signupUser}>
          Create Account
        </button>

      </div>

    </div>

  );

}

export default Signup;