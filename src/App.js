import { useState, useEffect } from "react";

function App() {
  
  const [notifications] = useState([
    {
      ID: "1",
      Type: "Placement",
      Message: "Company hiring",
      Timestamp: "2026-04-22 17:51:18"
    },
    {
      ID: "2",
      Type: "Result",
      Message: "Mid sem results",
      Timestamp: "2026-04-22 17:51:30"
    },
    {
      ID: "3",
      Type: "Event",
      Message: "Tech fest",
      Timestamp: "2026-04-22 17:50:06"
    },
    {
      ID: "4",
      Type: "Placement",
      Message: "Google hiring",
      Timestamp: "2026-04-22 17:52:18"
    },
    {
      ID: "5",
      Type: "Event",
      Message: "Workshop",
      Timestamp: "2026-04-22 17:40:00"
    }
  ]);

  // States
  const [showTop, setShowTop] = useState(false);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewed, setViewed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const limit = 3;

  // Simulate API Loading
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // setError("Failed to load data"); // optional test
    }, 1000);
  }, []);

  // Priority Logic
  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1
  };

  const getTopNotifications = () => {
    return [...notifications]
      .sort((a, b) => {
        if (priorityMap[b.Type] !== priorityMap[a.Type]) {
          return priorityMap[b.Type] - priorityMap[a.Type];
        }
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      })
      .slice(0, 10);
  };

  // Filter Logic
  const filteredData =
    filter === "All"
      ? showTop
        ? getTopNotifications()
        : notifications
      : (showTop ? getTopNotifications() : notifications).filter(
          (n) => n.Type === filter
        );

  // Pagination
  const start = (page - 1) * limit;
  const paginatedData = filteredData.slice(start, start + limit);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ textAlign: "center" }}>Notification System</h2>

      {/* Loading & Error */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Toggle */}
      <button onClick={() => setShowTop(!showTop)}>
        {showTop ? "Show All" : "Show Priority"}
      </button>

      {/* Filter */}
      <div style={{ marginTop: "10px" }}>
        <label>Filter: </label>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Placement</option>
          <option>Result</option>
          <option>Event</option>
        </select>
      </div>

      {/* Notifications */}
      {paginatedData.map((n) => (
        <div
          key={n.ID}
          onClick={() => setViewed([...viewed, n.ID])}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
            backgroundColor: viewed.includes(n.ID)
              ? "#eee"
              : "#d4fcd4",
            cursor: "pointer"
          }}
        >
          <p><b>Type:</b> {n.Type}</p>
          <p><b>Message:</b> {n.Message}</p>
          <p><b>Time:</b> {n.Timestamp}</p>
        </div>
      ))}

      {/* Pagination */}
      <div>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <span style={{ margin: "10px" }}>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={start + limit >= filteredData.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;