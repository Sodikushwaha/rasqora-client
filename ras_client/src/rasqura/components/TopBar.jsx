import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

const TopBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const searchQuery = searchParams.get("q") || "";
  const [customer, setCustomer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("customer") || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      setCustomer(JSON.parse(localStorage.getItem("customer") || "null"));
    } catch {
      setCustomer(null);
    }
  }, [location.pathname]);

  const updateSearch = (event) => {
    const nextParams = new URLSearchParams(searchParams);
    const value = event.target.value;

    if (value.trim()) {
      nextParams.set("q", value);
    } else {
      nextParams.delete("q");
    }

    setSearchParams(nextParams, { replace: true });
  };

  const submitSearch = (event) => {
    event.preventDefault();
  };

  return (
    <section className="topBarSection">
      <Link to="/" className="companyTitleLink">
        <h2>RasQora</h2>
      </Link>
      <form className="searchBar" role="search" onSubmit={submitSearch}>
        <input
          className="searchInput"
          type="search"
          placeholder="Search restaurants or dishes"
          aria-label="Search restaurants or dishes"
          value={searchQuery}
          onChange={updateSearch}
        />
        <button className="searchButton" type="submit">Search</button>
      </form>

      <div className="customerNavAuth">
        {customer ? (
          <>
            <span className="customerNavGreeting">
              Hi, {customer.fullName}
            </span>
            <button
              className="customerLogoutButton"
              type="button"
              onClick={() => {
                localStorage.removeItem("customerToken");
                localStorage.removeItem("customer");
                setCustomer(null);
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="customerSignupLink" to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </section>
  );
};
export default TopBar;
