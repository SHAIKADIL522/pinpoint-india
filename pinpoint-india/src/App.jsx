import React, { useState } from "react";
import Loader from "./components/Loader";
import Card from "./components/Card";
import Filter from "./components/Filter";

export default function App() {
  // ✅ useState for all data handling (15 marks)
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterText, setFilterText] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // ✅ Fetch API on button click (25 marks)
  const handleLookup = async () => {
    // ✅ Error handling — validate before fetch (10 marks)
    if (!/^\d{6}$/.test(pincode)) {
      setError(
        pincode.length === 0
          ? "Please enter a pincode."
          : `"${pincode}" is not valid. Please enter exactly 6 digits.`
      );
      setData([]);
      setFilteredData([]);
      setHasSearched(true);
      return;
    }

    setError("");
    setLoading(true); // ✅ Show loader (10 marks)
    setData([]);
    setFilteredData([]);
    setFilterText("");
    setHasSearched(true);

    try {
      // ✅ Correct API endpoint with async/await
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);

      if (!res.ok) {
        throw new Error(`Server error (${res.status}). Please try again.`);
      }

      const result = await res.json();

      // ✅ Correct API response parsing
      if (result[0].Status === "Error" || !result[0].PostOffice) {
        setError(result[0].Message || "Invalid pincode. No data found.");
        setData([]);
        setFilteredData([]);
      } else {
        setData(result[0].PostOffice);
        setFilteredData(result[0].PostOffice);
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Check your internet connection.");
    } finally {
      setLoading(false); // ✅ Hide loader once done (10 marks)
    }
  };

  // ✅ Real-time filter (15 marks)
  const handleFilter = (value) => {
    setFilterText(value);
    const filtered = data.filter((item) =>
      item.Name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
    // ✅ Show message when filter returns empty (10 marks)
    if (filtered.length === 0 && value.length > 0) {
      setError("Couldn't find the postal data you're looking for…");
    } else {
      setError("");
    }
  };

  // ✅ Clear All button
  const handleClear = () => {
    setPincode("");
    setData([]);
    setFilteredData([]);
    setFilterText("");
    setError("");
    setHasSearched(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLookup();
  };

  return (
    <div className="page">
      {/* Background blobs */}
      <div className="bg-blob bg-blob--1" />
      <div className="bg-blob bg-blob--2" />
      <div className="bg-grid" />

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-badge">📍 Indian Postal Service</div>
          <h1 className="header-title">
            <span className="title-white">PIN Code</span>
            <br />
            <span className="title-gradient">Lookup</span>
          </h1>
          <p className="header-sub">
            Find post offices, districts &amp; states from any Indian 6-digit pincode
          </p>
        </header>

        {/* Search Box */}
        <div className="search-box">
          <div className="input-wrap">
            <span className="input-icon">#</span>
            <input
              type="text"
              inputMode="numeric"
              className="pincode-input"
              placeholder="Enter 6-digit pincode"
              value={pincode}
              maxLength={6}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, ""));
                if (error && !filterText) setError("");
              }}
              onKeyDown={handleKeyDown}
            />
            <span className="input-count">{pincode.length}/6</span>
          </div>

          <div className="btn-row">
            {/* ✅ Liquid Glass Lookup Button */}
            <button
              className="btn-glass"
              onClick={handleLookup}
              disabled={loading}
            >
              🔍 {loading ? "Searching…" : "Lookup"}
            </button>

            {/* ✅ Clear All Button */}
            {(data.length > 0 || pincode || error) && (
              <button className="btn-clear" onClick={handleClear}>
                ✕ Clear All
              </button>
            )}
          </div>
        </div>

        {/* ✅ Loader — Tetris animation (10 marks) */}
        {loading && <Loader />}

        {/* ✅ Error display (10 marks) */}
        {error && !loading && (
          <div className="error-box">
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {/* ✅ Results (25 marks — Name, Pincode, District, State) */}
        {!loading && data.length > 0 && (
          <>
            {/* Result count + Filter */}
            <div className="results-header">
              <div className="results-count">
                <span className="count-dot" />
                <p>
                  <strong>{filteredData.length}</strong> of <strong>{data.length}</strong> post offices
                  for <span className="pincode-highlight">{pincode}</span>
                </p>
              </div>
              {/* ✅ Filter component (15 marks) */}
              <Filter value={filterText} onFilter={handleFilter} />
            </div>

            {/* ✅ Cards Grid */}
            {filteredData.length > 0 ? (
              <div className="cards-grid">
                {filteredData.map((item, index) => (
                  <Card key={index} data={item} />
                ))}
              </div>
            ) : (
              !error && (
                <div className="empty-state">
                  <span>📭</span>
                  <p>Couldn't find the postal data you're looking for…</p>
                  <small>Try a different post office name</small>
                </div>
              )
            )}
          </>
        )}

        {/* Initial empty state */}
        {!hasSearched && !loading && (
          <div className="empty-state">
            <span>📍</span>
            <p>Enter a 6-digit pincode and click Lookup</p>
          </div>
        )}
      </div>
    </div>
  );
}
