import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../lib/api";
import { useAuth } from "../context/useAuth";
import Login from "./Login";

function Signup() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || "/course";
  const prefilledEmail = location.state?.email || "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: prefilledEmail,
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const res = await api.post("/user/signup", {
        fullname: data.fullname.trim(),
        email: data.email.trim(),
        password: data.password,
      });
      if (res.data?.user && res.data?.token) {
        login(res.data.user, res.data.token);
        toast.success("Account created successfully!");
        navigate(from, { replace: true });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-base-200 dark:bg-slate-900">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 dark:text-white rounded-xl shadow-lg p-6 sm:p-8 relative border border-base-200 dark:border-slate-700">
        <Link
          to="/"
          aria-label="Back to home"
          className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
        >
          ✕
        </Link>

        <h1 className="font-bold text-2xl mb-1">Create your account</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Join Bookish to explore courses and build your personal library.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="signup-name">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              placeholder="Enter your full name"
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
              {...register("fullname", {
                required: "Full name is required",
                minLength: {
                  value: 2,
                  message: "Full name must be at least 2 characters",
                },
              })}
            />
            {errors.fullname && (
              <p className="text-xs text-red-500 mt-1">{errors.fullname.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="signup-email">
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              placeholder="At least 6 characters"
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="bg-pink-500 text-white rounded-md px-5 py-2 font-medium hover:bg-pink-600 duration-200 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Creating..." : "Sign up"}
            </button>
            <p className="text-sm">
              Have an account?{" "}
              <button
                type="button"
                className="underline text-pink-500 hover:text-pink-600 cursor-pointer"
                onClick={() => document.getElementById("my_modal_3")?.showModal()}
              >
                Login
              </button>
            </p>
          </div>
        </form>
      </div>
      <Login />
    </div>
  );
}

export default Signup;
