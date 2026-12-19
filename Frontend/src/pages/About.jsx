import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              About <span className="text-pink-500">Bookish</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Bookish is an online bookstore and digital learning hub designed to
              make quality reading and structured learning accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-base-200/60 dark:bg-slate-800 border border-base-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold mb-2">Free Knowledge First</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                We curate a growing collection of free foundational books and
                guides so anyone can start learning without barriers.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-base-200/60 dark:bg-slate-800 border border-base-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold mb-2">Personal Library</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Create an account to save free titles, purchase premium
                editions, and keep your reading collection organized in one place.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link to="/course" className="btn btn-secondary">
              Explore the Catalog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default About;
