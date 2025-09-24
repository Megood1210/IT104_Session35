import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleView } from "../../store/slices/viewSlice";

export default function Bai4() {
  const mode = useSelector((state: any) => state.view.mode);
  const dispatch = useDispatch();

  const data = [
    { id: 1, name: "1" },
    { id: 2, name: "2" },
    { id: 3, name: "3" },
    { id: 4, name: "4" },
  ];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <button
        onClick={() => dispatch(toggleView())}
        style={{
          padding: "10px 18px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          fontWeight: "500",
        }}
      >
        {mode === "list" ? "List Mode" : "Grid Mode"}
      </button>

      {mode === "list" ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {data.map((item) => (
              <li
                key={item.id}
                style={{
                  width: "200px",
                  margin: "10px 0",
                  background: "#e74c3c",
                  padding: "16px",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: "500",
                }}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
         <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, auto)", 
                justifyContent: "center",               
                columnGap: "10px",                    
            }}
            >
            {data.map((item) => (
                <div
                key={item.id}
                style={{
                    width: "150px",
                    background: "#e74c3c",
                    padding: "20px 0",
                    textAlign: "center",
                    borderRadius: "8px",
                    fontSize: "18px",
                    fontWeight: "500",
                }}
                >
                {item.name}
                </div>
            ))}
            </div>
        </div>
      )}
    </div>
  );
}
