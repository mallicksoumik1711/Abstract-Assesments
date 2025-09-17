
import { Component } from "react"
import React from "react"

class FormSection extends Component {
    render() {
        return (
            <div>
                <div className="bg-dark p-5 text-light d-flex justify-content-between align-items-center" style={{ height: "80vh" }}>
                    <div>
                        <img src="https://images.unsplash.com/photo-1755289445750-71c381bfc8e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMXx8fGVufDB8fHx8fA%3D%3D" alt="placeholder" />
                    </div>
                    <div>
                        <form className="p-4 bg-secondary rounded">
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name:</label>
                                <input type="text" id="name" name="name" className="form-control" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email:</label>
                                <input type="email" id="email" name="email" className="form-control" />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password:</label>
                                <input type="password" id="password" name="password" className="form-control" />
                            </div>

                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        )
    }
}

export { FormSection };