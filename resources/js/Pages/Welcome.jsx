import { Head, Link } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import { useState } from 'react';

export default function Welcome({ auth }) {
    const [invitationCode, setInvitationCode] = useState('');

    return (
        <>
            <Head title="BillSplit - Split Bills Fairly" />
            <Navbar auth={auth} />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-billsplit-50 to-billsplit-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Side - Content */}
                        <div className="space-y-6">
                            <h1 className="text-5xl md:text-6xl font-bold text-billsplit-600 leading-tight">
                                Split Bills Fairly.<br />
                                <span className="text-billsplit-400">No Drama.</span>
                            </h1>
                            <p className="text-xl text-gray-700 leading-relaxed">
                                Create shared bills, invite friends, and track expenses easily. No more awkward conversations about who owes what.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 pt-6">
                                <Link
                                    href={route('register')}
                                    className="bg-billsplit-600 text-white px-8 py-3 rounded-lg hover:bg-billsplit-400 transition font-bold text-center"
                                >
                                    Get Started
                                </Link>
                                <button className="border-2 border-billsplit-600 text-billsplit-600 px-8 py-3 rounded-lg hover:bg-billsplit-50 transition font-bold">
                                    Enter Invitation Code
                                </button>
                            </div>
                        </div>

                        {/* Right Side - Illustration */}
                        <div className="hidden md:flex justify-center items-center">
                            <div className="relative w-full h-96">
                                {/* Illustration Placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-br from-billsplit-200 to-billsplit-400 rounded-3xl shadow-2xl flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <svg className="w-32 h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                        </svg>
                                        <p className="text-lg font-semibold">Friends Splitting Expenses</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-billsplit-600 mb-16">
                        How It Works
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="bg-billsplit-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                            <div className="flex justify-center mb-6">
                                <div className="bg-billsplit-600 text-white w-16 h-16 rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-billsplit-600 text-center mb-3">
                                Step 1: Create a Bill
                            </h3>
                            <p className="text-gray-700 text-center">
                                Start by creating a new bill or expense group. Give it a name, set the amount, and you're ready to go.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-billsplit-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                            <div className="flex justify-center mb-6">
                                <div className="bg-billsplit-400 text-white w-16 h-16 rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10h.01M11 10h.01M7 10h.01M6 20a6 6 0 1112 0m-12 0a6 6 0 1112 0" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-billsplit-600 text-center mb-3">
                                Step 2: Invite Friends
                            </h3>
                            <p className="text-gray-700 text-center">
                                Share the invitation code or link with your friends. They can join with or without creating an account.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-billsplit-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                            <div className="flex justify-center mb-6">
                                <div className="bg-billsplit-600 text-white w-16 h-16 rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h12a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-billsplit-600 text-center mb-3">
                                Step 3: Split Automatically
                            </h3>
                            <p className="text-gray-700 text-center">
                                We calculate who owes what. Equal split, custom amounts, or percentage-based splits - it's all automatic.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-billsplit-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left - Features */}
                        <div className="space-y-6">
                            <h2 className="text-4xl font-bold text-billsplit-600">
                                Powerful Features for Easy Splits
                            </h2>

                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <span className="text-billsplit-600 text-2xl flex-shrink-0">✔</span>
                                    <span className="text-lg text-gray-700">Equal & custom split options</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-billsplit-600 text-2xl flex-shrink-0">✔</span>
                                    <span className="text-lg text-gray-700">Guest access without registration</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-billsplit-600 text-2xl flex-shrink-0">✔</span>
                                    <span className="text-lg text-gray-700">Secure login with two-factor authentication</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-billsplit-600 text-2xl flex-shrink-0">✔</span>
                                    <span className="text-lg text-gray-700">Archive completed bills</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-billsplit-600 text-2xl flex-shrink-0">✔</span>
                                    <span className="text-lg text-gray-700">Upgrade to Premium for unlimited features</span>
                                </li>
                            </ul>
                        </div>

                        {/* Right - Screenshot Mockup */}
                        <div className="hidden md:flex justify-center items-center">
                            <div className="relative w-full h-96">
                                <div className="absolute inset-0 bg-gradient-to-br from-billsplit-300 to-billsplit-600 rounded-3xl shadow-2xl flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <svg className="w-32 h-32 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                        </svg>
                                        <p className="text-lg font-semibold">Dashboard Screenshot</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-billsplit-600 mb-16">
                        Simple, Transparent Pricing
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Standard Plan */}
                        <div className="bg-white border-2 border-billsplit-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                            <h3 className="text-2xl font-bold text-billsplit-600 mb-4">Standard</h3>
                            <p className="text-4xl font-bold text-billsplit-600 mb-6">
                                Free
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-3 text-gray-700">
                                    <span className="text-billsplit-600">✓</span>
                                    Max 5 bills per month
                                </li>
                                <li className="flex items-center gap-3 text-gray-700">
                                    <span className="text-billsplit-600">✓</span>
                                    Max 3 people per bill
                                </li>
                                <li className="flex items-center gap-3 text-gray-700">
                                    <span className="text-billsplit-600">✓</span>
                                    Basic features
                                </li>
                            </ul>
                            <button className="w-full bg-billsplit-200 text-billsplit-600 px-6 py-3 rounded-lg hover:bg-billsplit-100 transition font-bold">
                                Start Free
                            </button>
                        </div>

                        {/* Premium Plan */}
                        <div className="bg-gradient-to-br from-billsplit-600 to-billsplit-400 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition border-2 border-billsplit-600 relative">
                            <div className="absolute top-0 right-0 bg-billsplit-200 text-billsplit-600 px-4 py-1 rounded-bl-lg rounded-tr-2xl font-bold text-sm">
                                POPULAR
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">Premium</h3>
                            <p className="text-4xl font-bold text-white mb-6">
                                $9.99<span className="text-lg">/month</span>
                            </p>
                            <ul className="space-y-3 mb-8 text-white">
                                <li className="flex items-center gap-3">
                                    <span>✓</span>
                                    Unlimited bills
                                </li>
                                <li className="flex items-center gap-3">
                                    <span>✓</span>
                                    Unlimited people per bill
                                </li>
                                <li className="flex items-center gap-3">
                                    <span>✓</span>
                                    Priority support
                                </li>
                                <li className="flex items-center gap-3">
                                    <span>✓</span>
                                    Advanced analytics
                                </li>
                            </ul>
                            <button className="w-full bg-white text-billsplit-600 px-6 py-3 rounded-lg hover:bg-billsplit-50 transition font-bold">
                                Upgrade Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guest Access Section */}
            <section className="py-20 bg-billsplit-100">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-billsplit-600 mb-12">
                        Join Without Registration
                    </h2>

                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <p className="text-center text-gray-700 mb-6">
                            Have an invitation code? Access the bill right away without creating an account.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Enter Invitation Code"
                                value={invitationCode}
                                onChange={(e) => setInvitationCode(e.target.value)}
                                className="flex-1 px-6 py-3 border-2 border-billsplit-200 rounded-lg focus:outline-none focus:border-billsplit-600 transition"
                            />
                            <button className="bg-billsplit-600 text-white px-8 py-3 rounded-lg hover:bg-billsplit-400 transition font-bold whitespace-nowrap">
                                Access Bill
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-billsplit-600 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 className="text-lg font-bold mb-4">BillSplit</h3>
                            <p className="text-billsplit-100">
                                Making it easy to split expenses fairly with friends.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-billsplit-100">
                                <li><a href="#" className="hover:text-white transition">About</a></li>
                                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Legal</h4>
                            <ul className="space-y-2 text-billsplit-100">
                                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Connect</h4>
                            <ul className="space-y-2 text-billsplit-100">
                                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-billsplit-400 pt-8 text-center text-billsplit-100">
                        <p>© 2026 BillSplit. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
