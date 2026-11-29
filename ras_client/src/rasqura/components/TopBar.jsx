import React from "react";
import { Link, useSearchParams } from "react-router-dom";

const TopBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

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
        <h2>RasQura</h2>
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

      <div className="userAuth">
        Login/SignUp
      </div>
    </section>
  );
};
export default TopBar;
