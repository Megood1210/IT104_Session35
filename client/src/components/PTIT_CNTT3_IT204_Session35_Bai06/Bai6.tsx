import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setLanguage } from "../../store/slices/languageSlice";
export default function Bai6() {
  const lang = useSelector((state: any) => state.language.current);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <label htmlFor="language" style={{ marginRight: "-25px", fontSize: "16px" }}>
      </label>
      <select
        id="language"
        value={lang}
        onChange={(e) => dispatch(setLanguage(e.target.value))}
        style={{
          padding: "5px 12px",
          paddingRight: "24px",
          border: "1px solid #ccc",
          appearance: "none", 
          backgroundColor: "#fff",
        }}
      >
        <option value="en">English</option>
        <option value="vi">Tiếng Việt</option>
      </select>
      <p style={{ marginTop: "16px", fontSize: "18px", fontWeight: "500", fontFamily: "sans-serif" }}>
        {lang === "en" ? "Rikkei Academy" : "Học viện Rikkei"}
      </p>
    </div>
  );
}
