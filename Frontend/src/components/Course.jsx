import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Cards from "./Cards";
import api from "../lib/api";
import { useAuth } from "../context/useAuth";

function Course() {
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [ownedIds, setOwnedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    const paramCat = searchParams.get("category");
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const fetchCatalog = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [booksRes, ordersRes] = await Promise.all([
        api.get("/book"),
        isAuthenticated ? api.get("/orders/my").catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
      ]);
      setBooks(Array.isArray(booksRes.data) ? booksRes.data : []);
      const ids = new Set(
        (Array.isArray(ordersRes.data) ? ordersRes.data : [])
          .map((o) => o.book?.id || o.book?._id)
          .filter(Boolean)
      );
      setOwnedIds(ids);
    } catch {
      setError("Failed to load the book catalog. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  const categories = useMemo(() => {
    const set = new Set(["All", "Free"]);
    books.forEach((b) => {
      if (b.category) {
        set.add(b.category);
      }
    });
    return Array.from(set);
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = books.filter((b) => {
      const catMatch =
        category === "All" ||
        (category.toLowerCase() === "free"
          ? Boolean(b.is_free) || Number(b.price) === 0
          : b.category && b.category.toLowerCase() === category.toLowerCase());
      const searchMatch =
        !q ||
        b.name?.toLowerCase().includes(q) ||
        b.title?.toLowerCase().includes(q) ||
        b.author?.toLowerCase().includes(q) ||
        b.category?.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (sort === "price_asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sort === "price_desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sort === "name_asc") {
      return [...list].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }
    return list;
  }, [books, search, category, sort]);

  const handleSearchChange = (value) => {
    setSearch(value);
    if (value.trim()) {
      setSearchParams({ search: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold">
          Explore our <span className="text-pink-500">Book &amp; Course Catalog</span>
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Browse free and premium titles across technology, literature, design, and
          storytelling. Add any title to your personal library with one click.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-base-200 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
          >
            ← Back to Home
          </Link>
          {isAuthenticated && (
            <Link
              to="/library"
              className="px-4 py-2 rounded-md bg-pink-500 text-white hover:bg-pink-600 transition-colors text-sm font-medium"
            >
              My Library ({ownedIds.size})
            </Link>
          )}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="mt-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-base-200/60 dark:bg-slate-800/70 p-4 rounded-xl">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                category === cat
                  ? "bg-pink-500 text-white"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-pink-50 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Filter by title, author, topic..."
            aria-label="Filter catalog"
            className="input input-bordered input-sm h-10 w-full sm:w-64 dark:bg-slate-900 dark:border-slate-600"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort books"
            className="select select-bordered select-sm h-10 dark:bg-slate-900 dark:border-slate-600"
          >
            <option value="default">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="h-80 rounded-xl bg-base-200 dark:bg-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <div className="mt-10 p-8 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-center space-y-3">
          <p className="text-red-600 dark:text-red-400">{error}</p>
          <button
            type="button"
            onClick={fetchCatalog}
            className="btn btn-sm btn-outline btn-error"
          >
            Retry
          </button>
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="mt-10 p-10 text-center rounded-xl border border-base-200 dark:border-slate-700 space-y-3">
          <p className="text-lg font-medium">No matching books found</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search query or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              handleSearchChange("");
              setCategory("All");
            }}
            className="btn btn-sm btn-secondary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredBooks.map((item) => (
            <Cards
              key={item.id || item._id}
              item={item}
              isOwned={ownedIds.has(item.id || item._id)}
              onAcquired={(bookId) =>
                setOwnedIds((prev) => new Set([...prev, bookId]))
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Course;
