import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../lib/api";
import { useAuth } from "../context/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const closeModal = () => {
    const modal = document.getElementById("my_modal_3");
    if (modal && modal.open) {
      modal.close();
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const res = await api.post("/user/login", {
        email: data.email.trim(),
        password: data.password,
      });
      if (res.data?.user && res.data?.token) {
        login(res.data.user, res.data.token);
        toast.success("Logged in successfully");
        reset();
        closeModal();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoToSignup = () => {
    closeModal();
    navigate("/signup");
  };

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box bg-white dark:bg-slate-800 dark:text-white">
        <button
          type="button"
          aria-label="Close login modal"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={closeModal}
        >
          ✕
        </button>

        <h3 className="font-bold text-xl mb-1">Welcome back</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Sign in to access your library and courses.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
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
            <label className="block text-sm font-medium mb-1" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-pink-500 bg-white dark:bg-slate-900 dark:text-white"
              {...register("password", { required: "Password is required" })}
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
              {submitting ? "Signing in..." : "Login"}
            </button>
            <p className="text-sm">
              Not registered?{" "}
              <button
                type="button"
                onClick={handleGoToSignup}
                className="underline text-pink-500 hover:text-pink-600 cursor-pointer"
              >
                Signup
              </button>
            </p>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
}

export default Login;
