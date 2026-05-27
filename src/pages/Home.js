import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h1>Flora Basket </h1>
        <p>Fresh flowers for every occasion</p>

        <Link to="/products">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;