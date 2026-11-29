import { useState, useEffect } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { API_URL } from "../api";
import TopBar from "./TopBar";
import Footer from "./Footer";

const ProductMenu = () => {
  const { firmId } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [restaurantName, setRestaurantName] = useState("");
  const [firmImage, setFirmImage] = useState(location.state?.firmImage || "");
  const [offer, setOffer] = useState("");
  const [error, setError] = useState("");
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    [product.productName, product.description, ...(product.category || [])]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery)
  );

  const getImageUrl = (image) => {
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;

    const filename = image
      .replace(/^https?:\/\/[^/]+\/?/i, "")
      .replace(/^\/+/, "")
      .replace(/^uploads\//i, "")
      .split("/")
      .pop();

    return filename ? `${API_URL}/uploads/${filename}` : "";
  };

  useEffect(() => {
    const fetchProducts = async () => {
      if (!firmId) return;

      try {
        const response = await fetch(
          `${API_URL}/products/get-products/${encodeURIComponent(firmId)}`,
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch products (${response.status})`);
        }
        const data = await response.json();

        // console.log("Product API Response:", data);
        // console.log("Location State:", location.state);
        // console.log("Firm Image:", data.firmImage);

        setRestaurantName(data.restaurantName || "");
        setFirmImage(location.state?.firmImage || data.firmImage || "");
        setOffer(data.offer || "");
        setProducts(Array.isArray(data.products) ? data.products : []);
        setError("");
      } catch (fetchError) {
        console.error("Error fetching products:", fetchError);
        setError("Unable to load the restaurant menu.");
      }
    };

    fetchProducts();
  }, [firmId, location.state?.firmImage]);

  return (
    <>
    <TopBar />
    <main className="menuPage">
      <div className="menuContainer">
        <h1 className="restaurantHeaderTitle" style={{marginTop: "45px"}}>{restaurantName || 'Restaurant menu'}</h1>
        <header className="restaurantHeader">
          {firmImage && (
              <img
                  className="restaurantHeroImage"
                  src={getImageUrl(firmImage)}
                  alt={restaurantName || 'Restaurant'}
              />
          )}
          {/* <h1>{restaurantName || 'Restaurant menu'}</h1> */}
          {offer && <div className="restaurantOffer">{offer}</div>}
        </header>

        {error && <p className="menuMessage menuError">{error}</p>}
        {!error && products.length === 0 && (
          <p className="menuMessage">No products found.</p>
        )}
        {!error && products.length > 0 && filteredProducts.length === 0 && (
          <p className="menuMessage">
            No dishes match &quot;{searchQuery}&quot;.
          </p>
        )}

        <section className="menuSection">
          <h2>Recommended</h2>
          {filteredProducts.map((item) => (
            <article className="menuItem" key={item._id}>
              <div className="menuItemDetails">
                {item.bestSeller && (
                  <p className="bestsellerLabel">Bestseller</p>
                )}
                <h3>{item.productName}</h3>
                {item.price != null && (
                  <p className="menuPrice">₹{item.price}</p>
                )}
                {item.description && (
                  <p className="menuDescription">{item.description}</p>
                )}
              </div>

              <div className="menuItemImage">
                {item.image ? (
                  <img src={getImageUrl(item.image)} alt={item.productName} />
                ) : (
                  <div
                    className="menuImagePlaceholder"
                    aria-label="Image unavailable"
                  />
                )}
                <button type="button" className="addButton">
                  ADD
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
    <Footer />
    </>
  );
};

export default ProductMenu;
