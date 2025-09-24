import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleMenu } from "../../store/slices/menuSlice";
import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  LineChartOutlined,
  FileTextOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

export default function Bai5() {
  const isOpen = useSelector((state: any) => state.menu.isOpen);
  const dispatch = useDispatch();

  const menuItems = [
    { key: 1, icon: <DashboardOutlined />, label: "Bảng điều khiển" },
    { key: 2, icon: <UserOutlined />, label: "Tài khoản" },
    { key: 3, icon: <DollarOutlined />, label: "Tài sản" },
    { key: 4, icon: <LineChartOutlined />, label: "Thống kê" },
    { key: 5, icon: <FileTextOutlined />, label: "Tài liệu" },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: isOpen ? "200px" : "60px",
          background: "#001f3f",
          color: "#fff",
          transition: "all 0.3s ease",
          paddingTop: "20px",
        }}
      >
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {menuItems.map((item) => (
            <li
              key={item.key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px 16px",
                cursor: "pointer",
              }}
            >
              {item.icon}
              {isOpen && <span>{item.label}</span>}
            </li>
          ))}
          <li
            onClick={() => dispatch(toggleMenu())}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 16px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            {isOpen ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
            {isOpen && <span>Thu gọn</span>}
          </li>
        </ul>
      </div>
    </div>
  );
}
