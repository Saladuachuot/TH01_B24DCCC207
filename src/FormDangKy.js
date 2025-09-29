    import React, {useState} from "react";

function Form() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submit, setSubmit] = useState(null);

    const submitData = (i) => {
        i.preventDefault();

        if (!name || !email || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        };
        setSubmit({ name, email, password });
    };

    return (
        <div style={{padding: 20}}>
            <h2>Form đăng ký</h2>
            <form onSubmit = {submitData}>
                <input
                    value={name}
                    onChange={(a) => setName(a.target.value)}
                    placeholder="Tên">
                </input>
                <br />
                <input
                    value={email}
                    onChange={(b) => setEmail(b.target.value)}
                    placeholder="Email">
                </input>
                <br />
                <input
                    value={password}
                    onChange={(c) => setPassword(c.target.value)}
                    placeholder="Mật khẩu">
                </input>
                <br />
                <button type="submit">Đăng ký</button>
            </form>

            {submit && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Thông tin đã nhập:</h3>
                    <p><b>Tên:</b> {submit.name}</p>
                    <p><b>Email:</b> {submit.email}</p>
                    <p><b>Mật khẩu:</b> {submit.password}</p>
                </div>
            )}
        </div>
    )
};

export default Form