import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../lib/api";
import { useAuth } from "../context/useAuth";

const FALLBACK_IMAGE = "/Banner2.png";

function Cards({ item, isOwned = false, onAcquired }) {
  const { isAuthenticated } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [owned, setOwned] = useState(isOwned);
  const [paymentPending, setPaymentPending] = useState(false);
  const [imgSrc, setImgSrc] = useState(item.image || FALLBACK_IMAGE);

  const bookId = item.id || item._id;
  const isFree = Boolean(item.is_free) || Number(item.price) === 0;

  const handleAcquire = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to add books to your library");
      const modal = document.getElementById("my_modal_3");
      if (modal) modal.showModal();
      return;
    }

    if (owned) {
      toast.success("Already in your library");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/orders", { bookId });
      if (res.data?.paymentRequired) {
        setPaymentPending(true);
        toast(
          res.data?.message ||
            "Order saved as pending. Payment gateway integration is required for paid books.",
          { icon: "💳" }
        );
      } else {
        setOwned(true);
        toast.success(res.data?.message || "Added to your library!");
        if (onAcquired) onAcquired(bookId);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not process request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-2 sm:p-3 h-full">
      <div className="card w-full h-full bg-base-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 dark:bg-slate-800 dark:text-white border border-base-200 dark:border-slate-700 flex flex-col overflow-hidden">
        <Link
          to={`/books/${bookId}`}
          className="block h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-900/60 p-3"
        >
          <img
            src={imgSrc}
            alt={item.name}
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            className="h-full w-full object-contain mx-auto transition-transform duration-200 hover:scale-105"
            loading="lazy"
          />
        </Link>
        <div className="card-body p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <Link
                to={`/books/${bookId}`}
                className="card-title text-sm sm:text-base font-semibold leading-snug line-clamp-2 hover:text-pink-500 transition-colors"
              >
                {item.name}
              </Link>
              <span className="badge badge-secondary badge-sm shrink-0 capitalize">
                {item.category}
              </span>
            </div>
            {item.author && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                by {item.author}
              </p>
            )}
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
              {item.title}
            </p>
          </div>

          <div className="card-actions items-center justify-between pt-3 mt-2 border-t border-base-200 dark:border-slate-700">
            <span className="font-semibold text-sm sm:text-base text-pink-600 dark:text-pink-400">
              {isFree ? "Free" : `$${Number(item.price).toFixed(2)}`}
            </span>
            <div className="flex items-center gap-2">
              <Link
                to={`/books/${bookId}`}
                className="text-xs font-medium text-slate-500 dark:text-slate-300 hover:text-pink-500 underline"
              >
                Preview
              </Link>
              <button
                type="button"
                disabled={submitting}
                onClick={handleAcquire}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-200 cursor-pointer ${
                  owned
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40"
                    : paymentPending
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40"
                    : "border-pink-500 text-pink-600 dark:text-pink-400 hover:bg-pink-500 hover:text-white"
                } disabled:opacity-60`}
              >
                {submitting
                  ? "Processing..."
                  : owned
                  ? "In Library"
                  : paymentPending
                  ? "Pending"
                  : isFree
                  ? "Get Free"
                  : "Buy Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
