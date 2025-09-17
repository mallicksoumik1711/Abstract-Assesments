import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserSignUp() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    const handleChange = (e) => {
        if (e.target.name === "name") {
            setName(e.target.value);
        }
        if (e.target.name === "email") {
            setEmail(e.target.value);
        }
        if (e.target.name === "password") {
            setPassword(e.target.value);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            alert("Fields missing")
            return
        }
        const userData = {
            name,
            email, 
            password
        }
        try{
            await fetch("http://localhost:3000/users",{
                method: "post",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });
            alert("User added");
            setName("");
            setEmail("");
            setPassword("");
        }
        catch(e){
            console.log(e);
        }
        navigate('/users')
    }
    return (
        <div>
            <div className="container d-flex justify-content-center align-items-center vh-100 ">
                <div className="col-12 col-md-6 col-lg-4">
                    <h1 className="text-center mb-4 fw-bold text-primary">User Sign Up</h1>
                    <form className="bg-white p-4 shadow-lg rounded-3" onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Name</label>
                            <input
                                type="text"
                                className="form-control border-0 shadow-sm rounded-2"
                                placeholder="Enter your name"
                                value={name}
                                name="name"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Email</label>
                            <input
                                type="email"
                                className="form-control border-0 shadow-sm rounded-2"
                                placeholder="Enter your email"
                                value={email}
                                name="email"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control border-0 shadow-sm rounded-2"
                                placeholder="Enter your password"
                                value={password}
                                name="password"
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 rounded-2 fw-semibold shadow-sm mt-2"
                        >
                            Sign Up
                        </button>
                    </form>

                    <button
                        className="btn btn-outline-primary w-100 rounded-2 fw-semibold shadow-sm mt-3"
                        onClick={() => navigate("/users")}
                    >
                        Show Users
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UserSignUp;