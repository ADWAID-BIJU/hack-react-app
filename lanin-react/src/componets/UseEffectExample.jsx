import { useEffect, useState } from "react";


const UseEffectExample = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Rendered");
  });

  return (
    <div>
      <h1>Count : {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
};

export default UseEffectExample;
