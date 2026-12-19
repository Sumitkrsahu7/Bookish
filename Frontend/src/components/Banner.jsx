import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Banner() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate("/courses");
      return;
    }
    navigate("/signup", { state: { email: email.trim() } });
  };

  return (
    <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center gap-6 md:gap-8 pt-20 sm:pt-24 pb-8 sm:pb-12">
      <div className="w-full order-2 md:order-1 md:w-1/2 mt-2 md:mt-8">
        <div className="space-y-5 sm:space-y-6">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            Discover your next great read and{" "}
            <span className="text-pink-500">learn something new every day</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300">
            Explore curated free e-books, literature classics, modern engineering
            guides, and visual stories—all in one clean digital library built for
            curious readers.
          </p>

          <form onSubmit={handleGetStarted} className="space-y-3 sm:space-y-4 max-w-md">
            <label className="input input-bordered flex items-center gap-2 dark:bg-slate-800 dark:border-slate-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="w-4 h-4 opacity-70 shrink-0"
              >
                <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="grow bg-transparent outline-none min-w-0 text-sm sm:text-base"
                placeholder="Enter your email to get started"
                aria-label="Email address"
              />
            </label>
            <button type="submit" className="btn btn-secondary w-full sm:w-auto px-6">
              {isAuthenticated ? "Browse Courses" : "Get Started"}
            </button>
          </form>
        </div>
      </div>

      <div className="order-1 md:order-2 w-full md:w-1/2 flex justify-center">
        <img
          src="/Banner2.png"
          className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] h-auto object-contain"
          alt="Stack of books and reading illustration"
        />
      </div>
    </section>
  );
}

export default Banner;
