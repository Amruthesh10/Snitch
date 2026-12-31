
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hook/useAuth";
import { toast } from "react-toastify";
import { ArrowLeft, Mail } from "lucide-react";

const ForgotPassword = () => {

    const { handleForgotPassword } = useAuth();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = await handleForgotPassword({ email });

            toast.success(data.message);
            setEmail("");

        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0e0e0e] text-[#e5e2e1] font-sans selection:bg-[#FFD700] selection:text-[#131313] flex flex-col lg:flex-row">

            {/* Left Image Section */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-[#131313] items-center justify-center overflow-hidden border-r border-[#1c1b1b]">

                <img
                    src="/snitch_editorial.png"
                    alt="Snitch Fashion Editorial"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity hover:scale-105 transition-transform duration-[20s] ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent opacity-90"></div>

                <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e]/50 via-transparent to-[#0e0e0e] opacity-90"></div>

                <div className="relative z-10 p-16 flex flex-col h-full justify-between w-full max-w-2xl">

                    <h2 className="text-[#FFD700] text-xl font-bold tracking-widest uppercase">
                        Snitch.
                    </h2>

                    <div className="mt-auto">

                        <p className="text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.1] text-white mb-6">
                            Forgot <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e9c400] to-[#ffd700]">
                                password?
                            </span>
                        </p>

                        <p className="text-[#d0c6ab] max-w-md text-lg leading-relaxed">
                            No worries. It happens. Enter your registered
                            email address and we'll help you get back
                            into your vault.
                        </p>

                    </div>
                </div>
            </div>

            {/* Right Form Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 min-h-screen overflow-y-auto z-10 bg-[#0e0e0e]">

                <div className="w-full max-w-md bg-[#131313] lg:bg-transparent p-10 md:p-14 lg:p-6 rounded-2xl lg:rounded-none shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5)] lg:shadow-none">

                    {/* Heading */}
                    <div className="mb-12">

                        <h2 className="text-sm uppercase tracking-widest text-[#FFD700] font-medium mb-3">
                            Account Recovery
                        </h2>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
                            Reset your <br /> password.
                        </h1>

                        <p className="text-[#999077] mt-5 text-sm leading-relaxed">
                            Enter the email address associated with your
                            account. We'll send you a link to reset
                            your password.
                        </p>

                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                        {/* Email */}
                        <div className="flex flex-col">

                            <label className="text-sm text-[#d0c6ab] mb-2 font-medium">
                                Email Address
                            </label>

                            <div className="relative">

                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full bg-[#1c1b1b] lg:bg-[#0e0e0e] text-white border-b-2 border-[#4d4732] focus:border-[#FFD700] outline-none px-4 py-3 pr-12 transition-colors duration-300 focus:bg-[#201f1f] lg:focus:bg-[#131313]"
                                    placeholder="hello@example.com"
                                />

                                <Mail
                                    size={18}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999077]"
                                />

                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-4 w-full bg-gradient-to-r from-[#e9c400] to-[#ffd700] text-[#131313] font-bold tracking-wide py-4 px-8 rounded hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>

                        {/* Back to Login */}
                        <div className="text-center mt-4">

                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 text-sm text-[#999077] hover:text-[#FFD700] transition-colors border-b border-transparent hover:border-[#FFD700] py-0.5"
                            >
                                <ArrowLeft size={16} />
                                Back to Login
                            </Link>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
