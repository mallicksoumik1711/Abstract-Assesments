
import './App.css'
import { setEmployees } from './Redux/ShowEmployees/ShowEmployeesSlicer'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

function App() {

  const dispatch = useDispatch();
  const employees = useSelector((state) => state.employeeSliceName.list);

  useEffect(() => {
    const fetchEmployees = async () => {
      const data = await fetch("http://localhost:3000/employess");
      const result = await data.json();
      dispatch(setEmployees(result));
    }
    fetchEmployees();
  }, [dispatch])

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Employees</h2>

      <div className="row">
        {employees.map((emp) => (
          <div className="col-md-4 mb-3" key={emp.id}>
            <div className="card" style={{ width: "18rem" }}>
              <img
                src="https://images.unsplash.com/photo-1757317202556-a87236bdb48b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3NHx8fGVufDB8fHx8fA%3D%3D"
                className="card-img-top"
                alt={emp.name}
              />
              <div className="card-body">
                <h5 className="card-title">{emp.name}</h5>
                <p className="card-text">{emp.email}</p>
                {emp.role && <p className="card-text"><strong>{emp.role}</strong></p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
