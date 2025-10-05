import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Home } from '../components/Home'
import { Contact } from '../components/Contact'
import { About } from '../components/About'
import { Services } from '../components/Services'
import Login  from '../components/Login'


const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/services" element={<Services />} />
    <Route path="/login" element={<Login />} />
    {/* fallback */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default AppRoutes    