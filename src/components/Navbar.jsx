"use client";
import React, { useState } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const [isCustomersOpen, setIsCustomersOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="bg-[#181A1C] backdrop-blur-sm border-b border-gray-800 h-[5rem] relative">
            <div className="w-full px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex items-center justify-between h-full">

                    <div className="flex justify-start items-center">
                        <img src="/Logo.png" alt="Logo" className="h-10 sm:h-12 lg:h-14" />
                    </div>
                    
                    {/* <div className="hidden xl:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a
                                href="#"
                                className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors"
                            >
                                Home
                            </a>

                            <div className="relative">
                                <button
                                    className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium flex items-center space-x-1 transition-colors"
                                    onClick={() => setIsProductsOpen(!isProductsOpen)}
                                >
                                    <span>Products</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                    </svg>
                                </button>
                                {isProductsOpen && (
                                    <div className="absolute top-full left-0 mt-1 w-48 bg-gray-900 rounded-md shadow-lg border border-gray-700 z-50">
                                        <div className="py-1">
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Product 1
                                            </a>
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Product 2
                                            </a>
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Product 3
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="relative">
                                <button
                                    className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium flex items-center space-x-1 transition-colors"
                                    onClick={() => setIsCustomersOpen(!isCustomersOpen)}
                                >
                                    <span>Customers</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                    </svg>
                                </button>
                                {isCustomersOpen && (
                                    <div className="absolute top-full left-0 mt-1 w-48 bg-gray-900 rounded-md shadow-lg border border-gray-700 z-50">
                                        <div className="py-1">
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Case Studies
                                            </a>
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Testimonials
                                            </a>
                                            <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                                Success Stories
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div> */}

                    {/* <div className="hidden lg:flex xl:hidden items-center space-x-6">
                        <a
                            href="#"
                            className="text-white hover:text-blue-400 px-2 py-2 text-sm font-medium transition-colors"
                        >
                            Home
                        </a>

                        <div className="relative">
                            <button
                                className="text-white hover:text-blue-400 px-2 py-2 text-sm font-medium flex items-center space-x-1 transition-colors"
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                            >
                                <span>Products</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                            {isProductsOpen && (
                                <div className="absolute top-full left-0 mt-1 w-48 bg-gray-900 rounded-md shadow-lg border border-gray-700 z-50">
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Product 1
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Product 2
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Product 3
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="relative">
                            <button
                                className="text-white hover:text-blue-400 px-2 py-2 text-sm font-medium flex items-center space-x-1 transition-colors"
                                onClick={() => setIsCustomersOpen(!isCustomersOpen)}
                            >
                                <span>Customers</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                            {isCustomersOpen && (
                                <div className="absolute top-full left-0 mt-1 w-48 bg-gray-900 rounded-md shadow-lg border border-gray-700 z-50">
                                    <div className="py-1">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Case Studies
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Testimonials
                                        </a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white">
                                            Success Stories
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div> */}

                    <div className="flex items-center space-x-2 sm:space-x-4 lg:space-x-6">
                        {/* <div className="relative hidden md:block">
                            <input 
                                type="text"
                                placeholder="Search"
                                className="bg-black text-white placeholder-gray-400 px-3 xl:px-4 py-1 pr-8 xl:pr-10 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-32 xl:w-auto"
                            />
                            <img className='absolute right-2 xl:right-3 top-1/2 transform -translate-y-1/2 w-3 xl:w-4 h-3 xl:h-4 text-gray-400' src="/search.png" alt="Search"/>
                        </div> */}

                        {/* <button className="text-gray-400 hover:text-gray-600 p-1 xl:p-2 hidden md:block">
                            <img src="/Vector.png" alt="Icon" className="w-3 xl:w-4 h-4 xl:h-5"/>
                        </button>
                        <button className="text-gray-400 hover:text-gray-600 p-1 xl:p-2 hidden md:block">
                            <img src="/globe.png" alt="Globe" className="w-4 xl:w-5 h-4 xl:h-5"/>
                        </button> */}

                        {/* Auth Buttons - Always visible */}
                        <button className="text-white hover:text-blue-400 px-2 sm:px-3 xl:px-3 py-1 xl:py-2 text-xs sm:text-sm xl:text-sm font-medium transition-colors whitespace-nowrap">
                            Sign Up
                        </button>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-4 xl:px-6 py-1 xl:py-2 rounded-md text-xs sm:text-sm xl:text-sm font-medium transition-colors whitespace-nowrap">
                            Login
                        </button>

                        <div className="lg:hidden">
                            <button
                                onClick={toggleMenu}
                                className="text-gray-400 hover:text-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                                aria-expanded="false"
                                aria-label="Toggle navigation menu"
                            >
                                <svg 
                                    className={`w-6 h-6 transform transition-transform duration-200 ${isMenuOpen ? 'rotate-90' : ''}`} 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    {isMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="lg:hidden bg-gray-900 border-t border-gray-700 absolute top-full left-0 right-0 z-50 shadow-lg">
                    <div className="px-4 pt-2 pb-3 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
                        <a
                            href="#"
                            className="text-white hover:text-blue-400 hover:bg-gray-800 block px-3 py-2 text-base font-medium rounded-md transition-colors"
                        >
                            Home
                        </a>

                        <div>
                            <button
                                className="text-white hover:text-blue-400 hover:bg-gray-800 w-full text-left px-3 py-2 text-base font-medium flex items-center justify-between rounded-md transition-colors"
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                            >
                                <span>Products</span>
                                <svg className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                            {isProductsOpen && (
                                <div className="ml-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Product 1
                                    </a>
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Product 2
                                    </a>
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Product 3
                                    </a>
                                </div>
                            )}
                        </div>

                        <div>
                            <button
                                className="text-white hover:text-blue-400 hover:bg-gray-800 w-full text-left px-3 py-2 text-base font-medium flex items-center justify-between rounded-md transition-colors"
                                onClick={() => setIsCustomersOpen(!isCustomersOpen)}
                            >
                                <span>Customers</span>
                                <svg className={`w-4 h-4 transition-transform duration-200 ${isCustomersOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                            {isCustomersOpen && (
                                <div className="ml-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Case Studies
                                    </a>
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Testimonials
                                    </a>
                                    <a href="#" className="text-gray-300 hover:text-white hover:bg-gray-800 block px-3 py-2 text-sm rounded-md transition-colors">
                                        Success Stories
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="px-3 py-2">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    className="bg-black text-white placeholder-gray-400 px-4 py-2 pr-10 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                                />
                                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>

                        <div className="px-3 py-2 border-t border-gray-700">
                            <div className="flex items-center justify-center space-x-4 py-2">
                                <button className="text-gray-400 hover:text-white p-2 rounded-md transition-colors">
                                    <img src="/Vector.png" alt="Vector Icon" className="w-4 h-4" />
                                </button>
                                <button className="text-gray-400 hover:text-white p-2 rounded-md transition-colors">
                                    <img src="/globe.png" alt="Globe Icon" className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;