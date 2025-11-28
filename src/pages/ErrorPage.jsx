import ErrorImg from "../assets/Images/ErrorPage.jpg";

const ErrorPage = () => {
  return (
    <div className='text-white flex flex-col justify-center items-center gap-10 px-5 py-3 '>
        <div>
            <img src={ErrorImg} alt="Error" className="w-[400px] rounded-full mt-10 animate-pulse shadow-2xl shadow-amber-500" />
        </div>

        <div>
            <p className='text-white text-3xl font-semibold p-2'>Opps!!!...Page Not Found</p>
        </div>
    </div>
  )
}

export default ErrorPage