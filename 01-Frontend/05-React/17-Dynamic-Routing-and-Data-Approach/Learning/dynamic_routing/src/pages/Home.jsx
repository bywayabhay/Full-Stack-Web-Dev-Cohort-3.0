import { Link } from "react-router";

const Home = () => {
  return (
    <section>
      <h1 className="mb-4 text-3xl font-black">Home</h1>
      <Link to="/products" className="font-bold underline underline-offset-4">
        Browse products
      </Link>
    </section>
  );
};

export default Home;
