import { Route, Routes } from "react-router-dom";
import NavBar from "./components/common/NavBar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ErrorPage from "./pages/ErrorPage";

const App = () => {
  return (
    <div className='w-screen min-h-screen bg-richblack-900 flex flex-col font-display'>
      <NavBar/>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="*" element={<ErrorPage/>}/>
      </Routes>
    </div>
  )
}

export default App;