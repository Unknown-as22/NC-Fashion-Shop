import { Link } from "react-router"

function ProductCard({id,image,name,price}) {
  return (
    <>
    <div className="flex h-70 w-[90%] flex-col items-center bg-white shadow-xl">
            <div className="h-50 w-36">
              <img
                src={image}
                alt="Tshirt1"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-2 flex w-[90%] items-center justify-between">
              <div>
                <p>{name}</p>
                <p>${price}</p>
              </div>
              <div>
                <Link to="/cart">
                <button className="cursor-pointer rounded-md bg-blue-400 px-4 py-2 text-white hover:bg-blue-500">
                  Add to Cart
                </button>
                </Link>
              </div>
            </div>
          </div>
          </>
  )
}

export default ProductCard