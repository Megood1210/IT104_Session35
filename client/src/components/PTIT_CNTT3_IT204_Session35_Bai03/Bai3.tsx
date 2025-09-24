import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../store/slices/colorSlice";

export default function Bai3() {
  const mode = useSelector((state: any) => state.color.mode);
  const dispatch = useDispatch();

  const isLight = mode === "light";

  return (
    <div
      style={{
        backgroundColor: isLight ? "#fff" : "#222",
        color: isLight ? "#000" : "#fff",
        textAlign: "center",
        height: "85vh",
        padding: "40px",
      }}
    >
      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          background: "transparent",
          color: isLight ? "#000" : "#fff",
          border: `1px solid ${isLight ? "#000" : "#fff"}`,
          padding: "10px 20px",
          borderRadius: "5px",
          marginTop: "220px"
        }}
      >
        {isLight ? "Light" : "Dark"}
      </button>
    </div>
  );
}
