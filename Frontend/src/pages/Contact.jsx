import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../lib/api";

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const res = await api.post("/contact", {
        name: data.name.trim(),
        email: data.email.trim(),
        subject: data.subject.trim(),
        message: data.message.trim(),
      });
      toast.success(res.data?.message || "Message sent!");
      reset();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-screen-2xl container mx-auto md:px-20 px-4 pt-28 pb-16">
        <div className="max-w-xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Contact <span className="text-pink-500">Us</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-8">
            Have a question, book request, or feedback? Send us a message and we
            will get back to you.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl shadow-md border border-base-200 dark:border-slate-700"
          >
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your name"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 2, message: "At least 2 characters" },
                })}
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email",
                  },
                })}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="contact-subject">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="What is this about?"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
                {...register("subject", {
                  required: "Subject is required",
                  minLength: { value: 3, message: "At least 3 characters" },
                })}
              />
              {errors.subject && (
                <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Write your message here..."
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
                {...register("message", {
                  required: "Message is required",
                  minLength: { value: 10, message: "At least 10 characters" },
                })}
              />
              {errors.message && (
                <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-secondary w-full"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
