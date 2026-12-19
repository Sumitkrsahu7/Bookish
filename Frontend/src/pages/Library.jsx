import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../lib/api";

function Library() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const loadLibrary = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/orders/my");
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("Failed to load your library.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLibrary();
  }, [loadLibrary]);

  const handleRemove = async (orderId, bookName) => {
    setRemovingId(orderId);
    try {
      await api.delete(`/orders/${orderId}`);
      setOrders((prev) => prev.filter((o) => (o.id || o._id) !== orderId));
      toast.success(`Removed "${bookName || "book"}" from your library`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not remove item");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              My <span className="text-pink-500">Library</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Books and courses you have added or purchased.
            </p>
          </div>
          <Link to="/course" className="btn btn-secondary btn-sm">
            Browse More Books
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-xl bg-base-200 dark:bg-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="p-6 rounded-xl border border-red-200 dark:border-red-900/50 text-center space-y-3">
            <p className="text-red-500">{error}</p>
            <button
              type="button"
              onClick={loadLibrary}
              className="btn btn-sm btn-outline btn-error"
            >
              Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center rounded-xl border border-base-200 dark:border-slate-700 space-y-4">
            <h2 className="text-xl font-semibold">Your library is empty</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Explore our catalog of free and paid titles and click &ldquo;Get Free&rdquo;
              or &ldquo;Buy Now&rdquo; to add them here.
            </p>
            <Link to="/course" className="btn btn-secondary">
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => {
              const entryId = order.id || order._id;
              const book = order.book;
              if (!book) return null;
              return (
                <div
                  key={entryId}
                  className="card bg-base-100 dark:bg-slate-800 shadow-md border border-base-200 dark:border-slate-700 overflow-hidden"
                >
                  <figure className="h-44 w-full bg-base-200 dark:bg-slate-700">
                    <img
                      src={book.image || "/Banner2.png"}
                      alt={book.name}
                      className="h-full w-full object-cover"
                    />
                  </figure>
                  <div className="card-body p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="card-title text-base font-semibold">
                        {book.name}
                      </h3>
                      <span className="badge badge-secondary badge-sm capitalize">
                        {book.category}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {book.title}
                    </p>
                    <div className="card-actions justify-between items-center pt-3 mt-2 border-t border-base-200 dark:border-slate-700">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {order.acquired_via === "free" || Number(book.price) === 0
                          ? "Free"
                          : `Purchased ($${Number(book.price).toFixed(2)})`}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/books/${book.id || book._id}`}
                          className="btn btn-xs btn-outline btn-secondary"
                        >
                          Read Preview
                        </Link>
                        <button
                          type="button"
                          disabled={removingId === entryId}
                          onClick={() => handleRemove(entryId, book.name)}
                          className="btn btn-xs btn-outline btn-error"
                        >
                          {removingId === entryId ? "Removing..." : "Remove"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Library;
