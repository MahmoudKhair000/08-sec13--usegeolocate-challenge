import { useState } from "react";

function useGeolocation() {
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState({});
  const [error, setError] = useState(null);

  // const { lat, lng } = position;

  function getPosition() {
    if (!navigator.geolocation)
      return setError("Your browser does not support geolocation");

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setIsLoading(false);
      },
      (error) => {
        setError(error.message);
        setIsLoading(false);
      }
    );
  }
  return { isLoading, position, getPosition, error };
}

export default function App() {
  const [countClicks, setCountClicks] = useState(0);

  // const { isLoading, position, getPosition, error } = useGeolocation();
  // const { lat, lng } = position;
  const {
    isLoading,
    position: { lat, lng },
    getPosition,
    error,
  } = useGeolocation();

  function handleClick() {
    setCountClicks((count) => count + 1);
    getPosition();
  }
  return (
    <div style={{ width: "80%", margin: "100px auto", fontSize: "36px" }}>
      <button
        onClick={handleClick}
        disabled={isLoading}
        style={{ fontSize: "36px", borderRadius: "10px", padding: "10px 15px" }}
      >
        Get my position
      </button>

      {isLoading && <p>Loading position...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && lat && lng && (
        <>
          <p>
            Your GPS position: {lat}, {lng}
          </p>
          <p>
            <a
              target="_blank"
              rel="noreferrer"
              href={`https://www.openstreetmap.org/#map=16/${lat}/${lng}`}
            >
              <button
                style={{
                  fontSize: "36px",
                  borderRadius: "10px",
                  padding: "10px 15px",
                }}
              >
                View Location ({lat}, {lng}) on Map
              </button>
            </a>
          </p>
        </>
      )}

      <p>You requested position {countClicks} times</p>
    </div>
  );
}
