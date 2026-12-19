import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-6xl font-bold text-pink-500">404</h1>
        <p className="text-xl font-semibold mt-4">Page not found</p>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn btn-secondary mt-6">
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}

export default NotFound;
