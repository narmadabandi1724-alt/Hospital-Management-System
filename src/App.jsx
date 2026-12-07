import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home.jsx"
import Doctors from "./Doctors.jsx"
import Patients from "./Patients.jsx"
import Login from "./Login.jsx"
import Navbar from "./Navbar.jsx"
import NotFound from "./NotFound.jsx"
import SinglePatient from "./SinglePatient.jsx"
import SingleDoctor from "./SingleDoctor.jsx"
import ProtectedRoute from "./ProtectedRoute.jsx"
import './App.css'


function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/doctors" element={<ProtectedRoute><Doctors /></ProtectedRoute>} />
                <Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
                <Route path="/login" element={<Login/>} />
                <Route path="*" element={<NotFound />} />
                <Route path="/patients/:id" element={<ProtectedRoute><SinglePatient/></ProtectedRoute>}/>
                <Route path="/doctors/:id" element={<ProtectedRoute><SingleDoctor/></ProtectedRoute>}/>
            </Routes>
        </BrowserRouter>
    )
}
export default App
