import React, { useCallback, useMemo } from "react";
import { useState } from "react";
import ChildComponent from "./component/ChildComponent";

function calculateSum() {
  let sum = 0;
  for (let i = 1; i < 1000000; i++) {
    sum += i;
  }
  return sum;
}

function App() {
  const [count, setCount] = useState(0);
  const value = useMemo(() => {
    return calculateSum();
  }, []);

  // function printHello() {
  //   console.log("Hii hello Dear");
  // }

  const memoizedPrintHello = useCallback(() => {
    console.log("Hii Hello Bro");
  } , [])

  let obj = {
    count: 19,
    printHello : memoizedPrintHello
  };
  return (
    <div>
      <p>Count : {count} </p>
      <button onClick={() => setCount((p) => p + 1)}>click</button>
      <p>total Sum : {value} </p>
      <ChildComponent {...obj} />
    </div>
  );
}

export default App;
