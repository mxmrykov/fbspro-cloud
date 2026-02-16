import {Routes, Route} from "react-router-dom"
import Auth from "./ui/ts/screens/Auth.tsx"
import Signup from "./ui/ts/screens/Signup.tsx"

export default function Routing() {
  return <Routes>
    <Route path="/auth" element={<Auth />} />
    <Route path="/signup" element={<Signup/>} />
  </Routes>
}
