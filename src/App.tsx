import { useState, useEffect } from "react";
import { auth, db } from "../firebaseconfig";
import { onAuthStateChanged, signOut } from "firebase/auth";
import "./App.css";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import Signin from "./components/signin";
import Signup from "./components/signup";
import type { User } from "firebase/auth";
import { query, where } from "firebase/firestore";

function App() {
  interface Input {
    id: string;
    input: string;
  }

  const [input, setInput] = useState("");
  const [item, setItem] = useState<Input[]>([]);
  const [user, setUser] = useState<User>();

  const handleInput = async () => {
    if (!user) return;

    await addDoc(collection(db, "todoDemo"), { input, userId: user.uid });
    setInput("");
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!id) return;
    await deleteDoc(doc(db, "todoDemo", id));
    fetchData();
  };

  const handleUpdate = async (id: string) => {
    const editValue = prompt("Enter new value");
    if (!editValue) return;
    if (!id) return;
    await updateDoc(doc(db, "todoDemo", id), { input: editValue });
    fetchData();
  };

  const fetchData = async () => {
    if (!user) return;

    const q = query(
      collection(db, "todoDemo"),
      where("userId", "==", user.uid)
    );
    const snapDoc = await getDocs(q);

    setItem(
      snapDoc.docs.map((doc) => ({
        id: doc.id,
        input: doc.data().input,
      }))
    );
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <>
      {user ? (
        <div>
          <div>
            <p>Welcome {user.email}</p>
            <button onClick={handleLogout}>Log out</button>
          </div>
          <div>
            {item.map((i) => (
              <ul key={i.id} className="pb-2 capitalize">
                <li>
                  {i.input}{" "}
                  <button
                    className="bg-red-400 text-white ml-4 p-3 rounded-md hover:bg-red-700 cursor-pointer"
                    onClick={() => handleDelete(i.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-400 text-white ml-4 p-3 rounded-md hover:bg-green-700 cursor-pointer"
                    onClick={() => handleUpdate(i.id)}
                  >
                    Edit
                  </button>
                </li>
              </ul>
            ))}
          </div>
          <div className="lg:w-150 lg:h-100 bg-green-600 lg:flex justify-center items-center text-3xl gap-2 p-3">
            <form action={handleInput}>
              <label className="capitalize"> Todo:</label>
              <input
                type="text"
                name="todo"
                title="todo"
                className="h-15 border rounded-3xl p-2 mb-3"
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                className="h-15 m-3 text-center w-30 flex text-md font-bold justify-center items-center bg-amber-400 text-white ml-4 p-3 rounded-md hover:bg-amber-600 cursor-pointer"
                type="submit"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center w-250 h-125">
          <Signup />
          <hr />
          <Signin />
        </div>
      )}
    </>
  );
}

export default App;
