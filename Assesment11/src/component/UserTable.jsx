import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserTable() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://localhost:3000/users");
                const data = await res.json();
                setUsers(data);
            } catch (err) {
                console.error("Error fetching users:", err);
            }
        };

        fetchUsers();
    }, [])

    const handleDelete = async (id) => {
        try {
            await fetch(`http://localhost:3000/users/${id}`, {
                method: "DELETE",
            });
            // update UI after delete
            setUsers(users.filter((user) => user.id !== id));
        } catch (err) {
            console.error("Error deleting user:", err);
        }
    };

    return (
        <div className="container mt-4">
            <button
                className="btn btn-outline-primary w-10 rounded-2 fw-semibold shadow-sm mt-3 mb-5"
                onClick={() => navigate("/")}
            >
                Back
            </button>

            {(
                <div className="card p-3 shadow-sm">
                    <h4 className="mb-3">User List</h4>
                    <ul className="list-group">
                        {users.map((user, index) => (
                            <li key={index} className="list-group-item">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <strong>{user.name}</strong> – {user.email}
                                    </div>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default UserTable;
