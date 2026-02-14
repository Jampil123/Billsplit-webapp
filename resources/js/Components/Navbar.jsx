import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Navbar({ auth }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full bg-white shadow-md z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <span className="text-2xl font-bold bg-gradient-to-r from-billsplit-600 to-billsplit-200 bg-clip-text text-transparent">
                            BillSplit
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {auth.user ? (
                            <>
                                <Link
                                    href={route('dashboard')}
                                    className="text-gray-700 hover:text-billsplit-600 transition font-medium"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href={route('profile.edit')}
                                    className="text-gray-700 hover:text-billsplit-600 transition font-medium"
                                >
                                    Profile
                                </Link>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="bg-billsplit-600 text-white px-6 py-2 rounded-lg hover:bg-billsplit-400 transition font-medium"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <button className="text-gray-700 hover:text-billsplit-600 transition font-medium">
                                    Enter Invitation Code
                                </button>
                                <Link
                                    href={route('login')}
                                    className="text-gray-700 hover:text-billsplit-600 transition font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-billsplit-600 text-white px-6 py-2 rounded-lg hover:bg-billsplit-400 transition font-medium"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-billsplit-600"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden pb-4 space-y-2">
                        {auth.user ? (
                            <>
                                <Link
                                    href={route('dashboard')}
                                    className="block text-gray-700 hover:text-billsplit-600 transition font-medium py-2"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href={route('profile.edit')}
                                    className="block text-gray-700 hover:text-billsplit-600 transition font-medium py-2"
                                >
                                    Profile
                                </Link>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="block w-full text-left bg-billsplit-600 text-white px-6 py-2 rounded-lg hover:bg-billsplit-400 transition font-medium"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <button className="block text-gray-700 hover:text-billsplit-600 transition font-medium py-2">
                                    Enter Invitation Code
                                </button>
                                <Link
                                    href={route('login')}
                                    className="block text-gray-700 hover:text-billsplit-600 transition font-medium py-2"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="block w-full text-left bg-billsplit-600 text-white px-6 py-2 rounded-lg hover:bg-billsplit-400 transition font-medium"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
