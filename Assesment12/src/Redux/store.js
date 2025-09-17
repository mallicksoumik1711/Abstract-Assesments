import { configureStore } from '@reduxjs/toolkit'
import employeeReducer from "./ShowEmployees/ShowEmployeesSlicer";

const store = configureStore({
    reducer: {
        employeeSliceName: employeeReducer
    }
})

export default store;