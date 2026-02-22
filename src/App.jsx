import { useState } from "react";
import "./App.css";

function App() {
  // application du state

  const [count, setCount] = useState(6);

  return (
    <div>
      <h1>Je suis en react</h1>
      <div className="flex item-center gap-5">
        <button onClick={() => setCount(count + 1)}>
          incrementer de 1 la valeur
        </button>
        <h2 className=" text-red-500 font-bold">
          la valeur du compteur est : {count}
        </h2>
        <button onClick={() => setCount(count - 1)}>
          decrementer de 1 la valeur
        </button>
      </div>
    </div>
  );
}

export default App;
