import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full fixed top-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
            <div className="max-w-[1230px] mx-auto px-6">
                <div className="flex justify-between items-center h-20">
                    {/* Logo / Brand */}
                    <Link href="/" className="flex items-center">
                        <h1
                            style={{ fontFamily: "wargika" }}
                            className="text-3xl text-white font-bold tracking-wide hover:text-gray-200 transition-colors duration-300"
                        >
                            Skin Care
                        </h1>
                    </Link>

                    {/* Navigation Links */}
                    <ul className="flex items-center gap-x-10 text-white font-medium">
                        {[
                            { name: "Home", href: "/" },
                            { name: "About", href: "/about" },
                            { name: "Products", href: "/products" },
                            { name: "Skin Care Tips", href: "/tips" },
                        ].map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="relative group"
                                >
                                    <span className="transition-colors duration-300 group-hover:text-[#f5f5f5]">
                                        {link.name}
                                    </span>
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
