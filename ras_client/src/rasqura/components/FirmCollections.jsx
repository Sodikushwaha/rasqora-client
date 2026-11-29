import { useState, useEffect } from "react";
import { API_URL } from "../api";
import { Link, useSearchParams } from "react-router-dom";

const FirmCollections = () => {
  const [searchParams] = useSearchParams();
  const [firmData, setFirmData] = useState([]);
  const [failedImages, setFailedImages] = useState(() => new Set());
  const [selectedRegion, setSelectedRegion] = useState("all");
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();
  const regions = [
    { label: "All", value: "all" },
    { label: "South Indian", value: "south-india" },
    { label: "North Indian", value: "north-india" },
    { label: "Chinese", value: "chinese" },
    { label: "Bakery", value: "bakery" },
  ];

  const normalizeRegion = (region) =>
    String(region).trim().toLowerCase().replace(/[\s_]+/g, "-");

  const filteredFirms = firmData.filter((firm) => {
    const firmRegions = Array.isArray(firm.region) ? firm.region : [firm.region];
    const matchesRegion =
      selectedRegion === "all" ||
      firmRegions.some(
        (region) => region && normalizeRegion(region) === selectedRegion
      );
    const searchableText = [
      firm.firmName,
      firm.area,
      ...(Array.isArray(firm.region) ? firm.region : [firm.region]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return matchesRegion && searchableText.includes(searchQuery);
  });

  useEffect(() => {
    const fetchFirms = async () => {
      try {
        const response = await fetch(`${API_URL}/firms/get-firms`);

        if (!response.ok) {
          throw new Error(`Failed to fetch firms (${response.status})`);
        }

        const data = await response.json();
        setFirmData(Array.isArray(data.firms) ? data.firms : []);
      } catch (error) {
        console.error("Firm data not fetched:", error);
      }
    };

    fetchFirms();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;

    const filename = image
      .replace(/^https?:\/\/[^/]+\/?/i, "")
      .split("/")
      .pop();

    return filename ? `${API_URL}/uploads/${filename}` : "";
  };

  return (
    <div className="firmCollections">
      <h2>Restaurants with online food delivery in Deoria City</h2>
      <div className="filterButton">
        {regions.map((region) => (
          <button
            key={region.value}
            type="button"
            className={selectedRegion === region.value ? "active" : ""}
            aria-pressed={selectedRegion === region.value}
            onClick={() => setSelectedRegion(region.value)}
          >
            {region.label}
          </button>
        ))}
      </div>

      <section className="firmSection">
        {filteredFirms.length > 0 ? (
          filteredFirms.map((firm) => (
            <Link className="link"
              key={firm._id}
              to={`/products/${encodeURIComponent(firm._id)}`}
              state={{ firmImage: getImageUrl(firm.image) }}
            >
              <div className="firmCard">
              <div className="firmImageWrap">
                {firm.image && !failedImages.has(firm.image) ? (
                  <img
                    src={getImageUrl(firm.image)}
                    alt={firm.firmName}
                    className="firmImage"
                    loading="lazy"
                    onError={() => {
                      setFailedImages((previous) => {
                        const next = new Set(previous);
                        next.add(firm.image);
                        return next;
                      });
                    }}
                  />
                ) : (
                  <div
                    className="firmImagePlaceholder"
                    role="img"
                    aria-label={`Image unavailable for ${firm.firmName}`}
                  >
                    Image unavailable
                  </div>
                )}
                {firm.offer && (
                  <div className="firmOffer">
                    <p>{firm.offer}</p>
                  </div>
                )}
              </div>
              <div className="firmDetails">
                <ul> 
                  <li className="firmName">
                    <strong>{firm.firmName}</strong>
                  </li>
                  <li className="firmAddress"> {Array.isArray(firm.region)
                    ? firm.region.join(", ")
                    : firm.region}</li>
                    <li>{firm.area}</li>
                </ul>
              </div>
            </div>
            </Link>
          ))
        ) : (
          <p>
            {searchQuery
              ? `No restaurants match "${searchQuery}".`
              : selectedRegion === "all"
                ? "No restaurants found."
                : `No restaurants found for ${regions.find((region) => region.value === selectedRegion)?.label}.`}
          </p>
        )}
      </section>
    </div>
  );
};

export default FirmCollections;
