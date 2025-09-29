import React, {useState} from "react";

function CounterApp() {
    const [text, setText] = useState("");
    const kyTu = (i) => {
        setText(i.target.value);
    }
    const soKyTu = text.length;
    const gioiHan = soKyTu > 100;

    return (
    <div style = {{padding: 20}}>
        <h2>Bộ đếm ký tự</h2>
        <input 
            value={text} 
            onChange={kyTu} 
            placeholder="Nhập văn bản...">
        </input>
        <p style = {{color: gioiHan ? "red" : "black"}}>
            Số ký tự: {soKyTu} {gioiHan && "Vượt quá 100 ký tự."}
        </p>
    </div>
    )
};

export default CounterApp;