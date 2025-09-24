// src/components/NumbersList.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { generateNumbers } from "../../store/slices/randomSlice";

export default function Bai2() {
  const numbers = useSelector((state: any) => state.random.numbers);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>List Number: [{numbers.join(", ")}]</h1>
      <button onClick={() => dispatch(generateNumbers())}>Random Number</button>
    </div>
  );
}
