import { useState } from "react";
import { auth } from "../../firebaseconfig";
import { createUserWithEmailAndPassword } from "firebase/auth";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSigup = async () => {
    try {
      const signup = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      if (!signup) return;
      setMsg("signup successfully");
    } catch (error: any) {
      setMsg(error.message);
    }
  };

  return (
    <div>
      <form action={handleSigup}>
        <h3>Sign_up</h3>
        <label>Email</label>
        <input
          type="email"
          title="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <label>Password</label>
        <input
          type="password"
          title="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <p>{msg}</p>
    </div>
  );
};

export default Signup;
