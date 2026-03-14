import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/common/Header/Header";
import Footer from "../../components/common/Footer/Footer";
import { apiService } from "../../services/api";
import "./Browse.css";

export default function Browse() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Available locations
  const availableLocations = ["Electronic City", "Koramangala", "Indiranagar", "MG Road"];

  // Fetch deals from backend
  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async (filterLocation = null) => {
    setLoading(true);
    setError("");
    try {
      const response = await apiService.getFoodDeals(filterLocation);
      if (response.status === 'success') {
        // Transform backend data to match frontend format
        const transformedDeals = response.data.foodDeals.map(deal => ({
          id: deal._id,
          image: deal.image,
          title: deal.title,
          restaurant: deal.restaurant,
          location: deal.location,
          address: deal.address,
          price: deal.price,
          originalPrice: deal.originalPrice
        }));
        setDeals(transformedDeals);
      } else {
        setError('Failed to load deals');
        setDeals([]);
      }
    } catch (err) {
      console.error('Error fetching deals:', err);
      setError('Error loading deals. Please try again.');
      setDeals([]);
    } finally {
      setLoading(false);
    }
  };

  // Update location on input
  const handleSearch = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Check if input matches any available location (case-insensitive)
    const matchedLocation = availableLocations.find(
      loc => loc.toLowerCase().includes(value.toLowerCase()) && value.trim() !== ""
    );
    
    setLocation(matchedLocation || "");
    
    // Fetch deals based on location
    if (matchedLocation) {
      fetchDeals(matchedLocation);
    } else if (value.trim() === "") {
      fetchDeals(); // Show all deals
    }
  };

  // Google API for current location
  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=YOUR_GOOGLE_API_KEY`
          );
          const data = await res.json();

          if (data.results && data.results.length > 0) {
            const address = data.results[0].formatted_address;
            // Check if address contains any of our available locations
            const matchedLocation = availableLocations.find(
              loc => address.toLowerCase().includes(loc.toLowerCase())
            );
            const finalLocation = matchedLocation || "Electronic City";
            setLocation(finalLocation);
            setInputValue(finalLocation);
            fetchDeals(finalLocation);
          }
        } catch (err) {
          console.error(err);
        }
      });
    }
  };

  const handleDealClick = (deal) => {
    // Store deal details in localStorage
    localStorage.setItem('selectedDeal', JSON.stringify(deal));
    navigate('/checkout');
  };

  return (
    <div className="browse-wrapper">
      <Header />

      {/* HERO SECTION */}
      <div className="browse-hero">
        {/* LEFT IMAGE */}
        <div className="browse-hero-left">
          <img src="/images/browse.jpg" alt="Browse Visual" />
        </div>

        {/* RIGHT GREEN SECTION */}
        <div className="browse-hero-right">
          <h1>
            GREAT PRICES, ZERO WASTE<br />
            SAVE GOOD FOOD NEAR YOU!
          </h1>

          <input
            type="text"
            placeholder="Enter location (Electronic City, Koramangala, Indiranagar, MG Road)"
            value={inputValue}
            onChange={handleSearch}
            className="browse-input"
          />

          <div className="browse-location" onClick={handleUseLocation}>
            📍 Use current location
          </div>
        </div>
      </div>

      {/* LOCATION TITLE */}
      <div className="browse-location-title">
        📍 {location || "All Locations - Enter a location to filter deals"}
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          fontSize: '18px',
          color: '#666'
        }}>
          Loading deals...
        </div>
      )}

      {/* ERROR STATE */}
      {error && !loading && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          fontSize: '18px',
          color: '#e74c3c'
        }}>
          {error}
        </div>
      )}

      {/* NO DEALS MESSAGE */}
      {!loading && !error && deals.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          fontSize: '18px',
          color: '#666'
        }}>
          No deals available{location ? ` in ${location}` : ''}. Try Electronic City, Koramangala, Indiranagar, or MG Road.
        </div>
      )}

      {/* IMAGE GRID */}
      {!loading && !error && deals.length > 0 && (
        <div className="browse-grid">
          {deals.map((deal) => (
            <div 
              className="image-box" 
              key={deal.id}
              onClick={() => handleDealClick(deal)}
            >
              <img src={deal.image} alt={deal.title} />
              <div className="deal-overlay">
                <h3>{deal.title}</h3>
                <div className="deal-pricing">
                  <span className="deal-current-price">₹{deal.price}</span>
                  <span className="deal-original-price">₹{deal.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}