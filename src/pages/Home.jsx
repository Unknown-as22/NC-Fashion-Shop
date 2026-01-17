import { Link } from "react-router"

function Home() {
  return (
    <>
    <div className="grow flex flex-col justify-center items-center px-8 lg:items-start lg:px-16">
      <h1 className="text-3xl font-bold text-center lg:text-5xl">Welcome To Our Fashion Shop</h1>
      <p className="text-lg text-center my-4 lg:text-xl">This is a simple landing page built with React, Typescript, and Tailwind CSS.</p>
      <Link to="/shop" className="bg-blue-400 text-white px-6 py-2 rounded-md">Get Started</Link>
    </div>
    </>
  )
}

export default Home