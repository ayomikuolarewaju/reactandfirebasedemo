import { useState } from "react";
import { auth } from "../../firebaseconfig";
import { signInWithEmailAndPassword } from "firebase/auth";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignin = async () => {
    try {
      const signin = await signInWithEmailAndPassword(auth, email, password);
      if (!signin) return;
      setMsg("signup successfully");
    } catch (error: any) {
      setMsg(error.message);
    }
  };

  return (
    <div>
      <form action={handleSignin}>
        <h3>Sign_In</h3>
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

export default Signin;
