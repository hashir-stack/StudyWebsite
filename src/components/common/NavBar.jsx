import { NavLink } from 'react-router-dom';
import logo from "../../assets/Logo/Logo-Full-Light.png";


const NavBar = () => {

  return (
    <div className="relative flex h-14 items-center border-b-2 border-richblack-700 font-sans">
        <div className="w-11/12 max-w-[1260px] mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8">

        {/* logo */}
        <NavLink to={"/"}>
          <img
            src={logo}
            alt="logo"
            className="w-[100px] h-9 object-contain mix-blend-screen md:w-40 md:h-[42px]"
            loading="lazy"
          />
        </NavLink>

        {/* page */}


       <div className='space-x-5'>
         
            <NavLink to={"/login"}>
              <button className="border border-richblack-700 bg-richblack-800 py-2 px-3 text-xs md:text-sm text-richblack-100 rounded-md font-bold cursor-pointer">
                Log in
              </button>
            </NavLink>
          

          
            <NavLink to={"/signup"}>
              <button className="border border-richblack-700 bg-richblack-800 py-2 px-3 text-xs md:text-sm text-richblack-100 rounded-md font-bold cursor-pointer">
                Sign Up
              </button>
            </NavLink>
       </div>
        
        </div>
    </div>
  )
}

export default NavBar;