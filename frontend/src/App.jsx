import { Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Home from "./pages/Home"
import Preview from "./pages/Preview"
import CompleteProfile from "./pages/CompleteProfile"

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/home"
        element={<Home />}
      />

      <Route
        path="/preview"
        element={<Preview />}
      />

      <Route
        path="/complete-profile"
        element={<CompleteProfile />}
      />

    </Routes>
  )
}

export default App