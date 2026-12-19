import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Cards from "../components/Cards";
import api from "../lib/api";
import { useAuth } from "../context/useAuth";

const FALLBACK_IMAGE = "/Banner2.png";

function BookDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [book, setBook] = useState(null);
  const [related, setRelated] = useState([]);
  const [isOwned, setIsOwned] = useState(false);
  const [paymentPending, setPaymentPending] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fontSize, setFontSize] = useState("base"); // sm | base | lg
  const [readerTheme, setReaderTheme] = useState("paper"); // paper | sepia | night

  const loadBook = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/book/${id}`);
      const fetchedBook = res.data;
      setBook(fetchedBook);

      const [relRes, libRes] = await Promise.all([
        api.get("/book", { params: { category: fetchedBook.category } }),
        isAuthenticated
          ? api.get("/orders/my").catch(() => ({ data: [] }))
          : Promise.resolve({ data: [] }),
      ]);

      const relList = (Array.isArray(relRes.data) ? relRes.data : [])
        .filter((b) => String(b.id || b._id) !== String(fetchedBook.id || fetchedBook._id))
        .slice(0, 4);
      setRelated(relList);

      const owned = (Array.isArray(libRes.data) ? libRes.data : []).some(
        (entry) => String(entry.book?.id || entry.book?._id) === String(fetchedBook.id || fetchedBook._id)
      );
      setIsOwned(owned);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not load book details.");
    } finally {
      setLoading(false);
    }
  }, [id, isAuthenticated]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    loadBook();
  }, [loadBook]);

  const handleAcquire = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to add books to your library");
      document.getElementById("my_modal_3")?.showModal();
      return;
    }
    if (isOwned || !book) return;

    setSubmitting(true);
    try {
      const res = await api.post("/orders", { bookId: book.id || book._id });
      if (res.data?.paymentRequired) {
        setPaymentPending(true);
        toast(
          res.data?.message ||
            "Order saved as pending. Payment gateway integration is required for paid books.",
          { icon: "💳" }
        );
      } else {
        setIsOwned(true);
        toast.success(res.data?.message || "Added to your library!");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not process request");
    } finally {
      setSubmitting(false);
    }
  };

  const readerThemeClass =
    readerTheme === "sepia"
      ? "bg-[#f4ecd8] text-[#433422] border-[#e2d4b7]"
      : readerTheme === "night"
      ? "bg-slate-950 text-slate-200 border-slate-800"
      : "bg-stone-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border-base-200 dark:border-slate-700";

  const fontSizeClass =
    fontSize === "sm"
      ? "text-sm leading-relaxed"
      : fontSize === "lg"
      ? "text-lg leading-loose"
      : "text-base leading-relaxed";

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-screen-2xl container mx-auto md:px-20 px-4 pt-24 sm:pt-28 pb-16">
        <div className="mb-6">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-pink-500 transition-colors"
          >
            ← Back to Catalog
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="h-96 rounded-xl bg-base-200 dark:bg-slate-800 animate-pulse" />
            <div className="md:col-span-2 space-y-4">
              <div className="h-10 w-2/3 rounded bg-base-200 dark:bg-slate-800 animate-pulse" />
              <div className="h-6 w-1/3 rounded bg-base-200 dark:bg-slate-800 animate-pulse" />
              <div className="h-40 rounded bg-base-200 dark:bg-slate-800 animate-pulse" />
            </div>
          </div>
        ) : error || !book ? (
          <div className="p-10 text-center rounded-xl border border-red-200 dark:border-red-900/50 space-y-4">
            <p className="text-red-500 font-medium">{error || "Book not found."}</p>
            <Link to="/courses" className="btn btn-secondary btn-sm">
              Return to Catalog
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Hero / Overview Section */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-base-200 dark:border-slate-700 p-4 flex items-center justify-center shadow-sm">
                  <img
                    src={book.image || FALLBACK_IMAGE}
                    alt={book.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="max-h-96 w-auto object-contain rounded-md shadow"
                  />
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-secondary">{book.category}</span>
                  {book.published_year && (
                    <span className="badge badge-outline">
                      Published {book.published_year}
                    </span>
                  )}
                  {book.pages && (
                    <span className="badge badge-outline">{book.pages} pages</span>
                  )}
                  {book.isbn && (
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      ISBN: {book.isbn}
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold">{book.name}</h1>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-1">
                    by <span className="font-medium text-slate-900 dark:text-white">{book.author}</span>
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {book.description || book.title}
                </p>

                {book.sequel && (
                  <div className="p-4 rounded-xl bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-900/50 max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                      Next in Series / Companion Read
                    </p>
                    <p className="text-sm sm:text-base font-medium mt-0.5">
                      {book.sequel}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                    {book.is_free || Number(book.price) === 0
                      ? "Free"
                      : `$${Number(book.price).toFixed(2)}`}
                  </span>

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleAcquire}
                    className={`btn ${
                      isOwned
                        ? "btn-success btn-outline"
                        : paymentPending
                        ? "btn-warning btn-outline"
                        : "btn-secondary"
                    }`}
                  >
                    {submitting
                      ? "Processing..."
                      : isOwned
                      ? "In Your Library"
                      : paymentPending
                      ? "Payment Pending"
                      : book.is_free || Number(book.price) === 0
                      ? "Get Free & Add to Library"
                      : "Buy Now"}
                  </button>

                  <a
                    href="#book-preview"
                    className="btn btn-outline btn-sm sm:btn-md"
                  >
                    Read Prologue Preview ↓
                  </a>
                </div>
              </div>
            </section>

            {/* Reader Preview Section (40+ lines) */}
            <section id="book-preview" className="scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    Prologue &amp; Chapter 1 Preview
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Sample reading excerpt to explore the book&apos;s tone and themes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="join">
                    <button
                      type="button"
                      onClick={() => setFontSize("sm")}
                      className={`btn btn-xs join-item ${fontSize === "sm" ? "btn-active" : ""}`}
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontSize("base")}
                      className={`btn btn-xs join-item ${fontSize === "base" ? "btn-active" : ""}`}
                    >
                      A
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontSize("lg")}
                      className={`btn btn-xs join-item ${fontSize === "lg" ? "btn-active" : ""}`}
                    >
                      A+
                    </button>
                  </div>

                  <div className="join">
                    <button
                      type="button"
                      onClick={() => setReaderTheme("paper")}
                      className={`btn btn-xs join-item ${readerTheme === "paper" ? "btn-active" : ""}`}
                    >
                      Paper
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderTheme("sepia")}
                      className={`btn btn-xs join-item ${readerTheme === "sepia" ? "btn-active" : ""}`}
                    >
                      Sepia
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderTheme("night")}
                      className={`btn btn-xs join-item ${readerTheme === "night" ? "btn-active" : ""}`}
                    >
                      Night
                    </button>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-5 sm:p-8 shadow-inner transition-colors ${readerThemeClass}`}
              >
                <pre
                  className={`whitespace-pre-wrap font-serif ${fontSizeClass}`}
                >
                  {book.prologue ||
                    `${book.description || book.title}\n\nPreview excerpt is currently unavailable for this edition.`}
                </pre>
              </div>
            </section>

            {/* Related Books */}
            {related.length > 0 && (
              <section className="pt-4">
                <h2 className="text-xl sm:text-2xl font-bold mb-4">
                  More in {book.category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {related.map((item) => (
                    <Cards key={item.id || item._id} item={item} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default BookDetail;
