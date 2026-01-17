import t1 from "../assets/t1.png";
import t2 from "../assets/t2.png";
import t3 from "../assets/t3.png";
import ProductCard from "../components/ProductCard";

function Shop() {
  const products = [
    { id: 1, image: t1, name: "T-Shirt", price: 20 },
    { id: 2, image: t2, name: "Jean", price: 40 },
    { id: 3, image: t3, name: "Jacket", price: 60 },
  ];

  return (
    <>
      <section className="my-4 flex grow flex-col items-center gap-4 lg:flex-row lg:items-start lg:p-4">
        {products.map((product) => (
          <ProductCard {...product}/>
        ))}
      </section>
    </>
  );
}

export default Shop;





