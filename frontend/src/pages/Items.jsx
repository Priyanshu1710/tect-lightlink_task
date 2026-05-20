import React, { useEffect, useState } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
import { FixedSizeList as List } from "react-window";

function Items() {
  const { items, fetchItems } = useData();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const ITEMS_PER_PAGE = 50;

  useEffect(() => {
    const controller = new AbortController();

    // Debounce search
    const delayDebounceFn = setTimeout(() => {
      fetchItems(controller.signal, search);
    }, 300);

    return () => {
      clearTimeout(delayDebounceFn);
      controller.abort();
    };
  }, [fetchItems, search]);

  // Client-side pagination since backend doesn't support offset/page
  const totalPages = Math.max(
    1,
    Math.ceil((items?.length || 0) / ITEMS_PER_PAGE),
  );

  // Ensure current page is valid
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems =
    items?.slice(startIndex, startIndex + ITEMS_PER_PAGE) || [];

  return (
    <div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {!paginatedItems.length ? (
        <p className="loading">No items found or Loading...</p>
      ) : (
        <List
          height={600}
          itemCount={paginatedItems.length}
          itemSize={65}
          width="100%"
          className="item-list"
          innerElementType="ul"
        >
          {({ index, style }) => {
            const item = paginatedItems[index];
            return (
              <li
                style={{
                  ...style,
                  listStyle: "none",
                  paddingBottom: "12px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "8px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
                    height: "100%",
                    overflow: "hidden",
                  }}
                >
                  <Link
                    to={"/items/" + item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      height: "100%",
                      padding: "0 20px",
                      textDecoration: "none",
                      color: "#333",
                      fontWeight: "500",
                    }}
                  >
                    {item.name}
                  </Link>
                </div>
              </li>
            );
          }}
        </List>
      )}

      <div className="pagination">
        <button
          disabled={currentPage <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Items;
