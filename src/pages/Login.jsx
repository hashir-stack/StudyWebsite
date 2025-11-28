import Template from "../components/common/Auth/Template";
import LoginImg from "../assets/Images/login.webp"

const Login = () => {
  return (
    <Template
      title="Welcome Back"
      description1="Build skills for today, tomorrow, and beyond."
      description2="Join us future-proof your career."
      image={LoginImg}
      formType="login"
    />
  )
}

export default Login;