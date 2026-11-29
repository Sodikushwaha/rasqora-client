import { useEffect, useState, useRef } from 'react'
import { API_URL } from '../api'
import { MagnifyingGlass } from 'react-loader-spinner'

const Chains = () => {
    const [firms, setFirms] = useState([])
    const [failedImages, setFailedImages] = useState(() => new Set())
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const scrollRef = useRef(null)


const getImageUrl = (image) => {
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;

    // Filename ya purana URL, dono handle honge
    const filename = image
        .replace(/^https?:\/\/[^/]+\/?/i, "")
        .split("/")
        .pop();

    if (!filename) return "";

    return `${API_URL}/uploads/${filename}`;
};


    // Fetch all firms
    useEffect(() => {
        const fetchFirms = async () => {
            try {
                // Correct API endpoint
                const response = await fetch(
                    `${API_URL}/firms/get-firms`
                )

                if (!response.ok) {
                    throw new Error(
                        `Request failed with status ${response.status}`
                    )
                }

                const data = await response.json()

                // Backend returns { firms: [...] }
                if (!Array.isArray(data.firms)) {
                    throw new Error('Unexpected firms response')
                }

                console.log('Firms received:', data.firms)

                setFirms(data.firms)
            } catch (fetchError) {
                console.error(
                    'Failed to load restaurant chains:',
                    fetchError
                )

                setError(
                    'Unable to load restaurant chains. Please try again later.'
                )
            } finally {
                setIsLoading(false)
            }
        }

        fetchFirms()
    }, [])

    // Scroll restaurant cards
    const scroll = (direction) => {
        if (scrollRef.current) {
            const card =
                scrollRef.current.querySelector('.chainCard')

            const gap = 18

            const scrollAmount = card
                ? (card.getBoundingClientRect().width + gap) * 3
                : 600

            scrollRef.current.scrollBy({
                left:
                    direction === 'left'
                        ? -scrollAmount
                        : scrollAmount,
                behavior: 'smooth',
            })
        }
    }

    return (
        <section className="chainsSection">
            <div className="chainsHeader">
                <div>
                    <h2>Popular Restaurant Chains</h2>
                    <p>Explore restaurants on RasQora</p>
                </div>

                <div className="chainArrows">
                    <button
                        type="button"
                        onClick={() => scroll('left')}
                        aria-label="Scroll left"
                    >
                        &#8592;
                    </button>

                    <button
                        type="button"
                        onClick={() => scroll('right')}
                        aria-label="Scroll right"
                    >
                        &#8594;
                    </button>
                </div>
            </div>

            {(isLoading || firms.length === 0) && (
                <div className="chainsLoading" role="status" aria-live="polite">
                    <MagnifyingGlass
                        visible={true}
                        height="80"
                        width="80"
                        ariaLabel="loading restaurant chains"
                        wrapperStyle={{}}
                        wrapperClass="chainsMagnifyingGlass"
                        glassColor="#f8d8dc"
                        color="#e23744"
                    />
                    <p>Loading restaurant chains...</p>
                </div>
            )}

            {!isLoading && error && (
                <p role="alert">{error}</p>
            )}

            {!isLoading && !error && firms.length > 0 && (
                <div className="chainsList" ref={scrollRef}>
                    {firms.map((firm, index) => (
                        <article
                            className="chainCard"
                            key={firm._id || index}
                        >
                            {firm.image && !failedImages.has(firm.image) ? (
                                <img
                                    src={getImageUrl(firm.image)}
                                    alt={
                                        firm.firmName || 'Restaurant'
                                    }
                                    loading="lazy"
                                    onError={() => {
                                        setFailedImages((previous) => {
                                            const next = new Set(previous)
                                            next.add(firm.image)
                                            return next
                                        })
                                    }}
                                />
                            ) : (
                                <div className="chainImagePlaceholder" role="img" aria-label={`Image unavailable for ${firm.firmName || 'restaurant'}`}>
                                    Image unavailable
                                </div>
                            )}

                            <div className="chainCardContent">
                                <h3>{firm.firmName}</h3>

                                {firm.area && (
                                    <p>{firm.area}</p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    )
}

export default Chains
