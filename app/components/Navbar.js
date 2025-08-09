"use client";
import { useState } from "react";
import Link from "next/link";
import { HiOutlineMenu, HiX } from "react-icons/hi";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Products", href: "/products" },
        { name: "Skin Care Tips", href: "/tips" },
    ];

    return (
        <nav className="w-full fixed top-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
            <div className="max-w-[1230px] mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <h1
                            style={{ fontFamily: "wargika" }}
                            className="text-2xl sm:text-3xl text-white font-bold tracking-wide hover:text-gray-200 transition-colors duration-300"
                        >
                            Skin Care
                        </h1>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-x-6 lg:gap-x-10 text-white font-medium">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="relative group">
                                    <span className="transition-colors duration-300 group-hover:text-[#f5f5f5] text-sm lg:text-base">
                                        {link.name}
                                    </span>
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white text-2xl sm:text-3xl z-50 relative"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {menuOpen ? <HiX /> : <HiOutlineMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* Mobile Nav Menu */}
            <div
                className={`fixed to-0 right-0 h-[300px] w-full sm:w-80 bg-black/90 backdrop-blur-md z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
                    menuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="flex flex-col  h-full space-y-6 sm:space-y-8 text-white">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="relative group px-4 py-2"
                        >
                            <span className="transition-colors duration-300 group-hover:text-gray-300 text-xl sm:text-2xl font-medium">
                                {link.name}
                            </span>
                            <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}