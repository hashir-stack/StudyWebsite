import Template from "../components/common/Auth/Template";
import SignUpImg from "../assets/Images/signup.webp";

const Signup = () => {
  return (
    <Template
    title="Join the millions of people with Chain Tech for free"
      description1="Build skills for today, tomorrow, and beyond."
      description2="Join us future-proof your career."
      image={SignUpImg}
      formType="signup"
    />
  )
}

export default Signup;