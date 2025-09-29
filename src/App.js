import React, {useState} from "react";
import CounterApp from "./BoDemKyTu";
import TrafficLight from "./DenGiaoThong";
import TodoApp from "./DanhSachCongViec";
import Form from "./FormDangKy";
import GioHang from "./GioHang";

function App() {
  return (
    <div style={{padding: 20}}>
      <h2>Bài thực hành 01:</h2>; 
      <h3>Bài 1:</h3> 
      <CounterApp />
      <h3>Bài 2:</h3>
      <TrafficLight />
      <h3>Bài 3:</h3>
      <TodoApp />
      <h3>Bài 4:</h3>
      <GioHang />
      <h3>Bài 5:</h3>
      <Form />
    </div>  
  )
}

export default App;

