import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import api from "../lib/api";
import Cards from "./Cards";

function Freebook() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFreeBooks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/book", { params: { category: "free" } });
      setBooks(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("Unable to load free books right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFreeBooks();
  }, [fetchFreeBooks]);

  const settings = {
    dots: true,
    arrows: false,
    infinite: books.length > 3,
    speed: 500,
    slidesToShow: Math.min(3, Math.max(1, books.length)),
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(2, Math.max(1, books.length)),
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-8 sm:py-10 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <h2 className="font-bold text-xl sm:text-2xl pb-1">
            Free Offered Courses &amp; Books
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base max-w-2xl">
            Start reading immediately with our curated collection of free titles
            across fiction, programming, science, and literature.
          </p>
        </div>
        <Link
          to="/courses"
          className="text-sm font-medium text-pink-500 hover:underline shrink-0"
        >
          View full catalog →
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 rounded-xl bg-base-200 dark:bg-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <div className="p-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-center space-y-3">
          <p className="text-red-600 dark:text-red-400">{error}</p>
          <button
            type="button"
            onClick={fetchFreeBooks}
            className="btn btn-sm btn-outline btn-error"
          >
            Retry
          </button>
        </div>
      ) : books.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-base-200 dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400">
            No free books are currently available.
          </p>
        </div>
      ) : (
        <div className="pb-8">
          <Slider {...settings}>
            {books.map((item) => (
              <Cards item={item} key={item.id || item._id} />
            ))}
          </Slider>
        </div>
      )}
    </section>
  );
}

export default Freebook;
