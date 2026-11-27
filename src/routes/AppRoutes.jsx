import { Navigate, Route, Routes } from 'react-router-dom'
import StarterPage from '../pages/StarterPage'
import Login from '../pages/Login'
import Home from '../pages/Home'
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<StarterPage />} />
      <Route path="/home" element={<Home     />} />
      {/* <Route path="/contact" element={<Contact />} /> */}
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/login" element={<Login/>} />

    </Routes>
  )
}

export default AppRoutes