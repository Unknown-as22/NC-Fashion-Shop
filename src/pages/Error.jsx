import { Link } from "react-router"

function Error() {
  return (
    <>
    <div className="grow flex flex-col justify-center items-center">
        <h1 className="font-bold text-4xl lg:text-5xl">404 Not Found</h1>
        <p className="">Oops! The page you are looking for doesn't exist</p>
        <Link to ="/">Go Back Home</Link>
    </div>
    </>
  )
}

export default Error