import React, { useState, useRef, useEffect, useContext } from 'react';
import { NavLink } from 'react-router';
import AuthContext from '../../features/auth/AuthContext';
import { toast } from 'react-toastify';
function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const searchRef = useRef(null);
    const { currentUser, setCurrentUser, logOut } = useContext(AuthContext);
    // Close search bar when clicking outside

    async function hanleLogout() {
        try {
            await logOut();
            setSearchOpen(false);
            setMenuOpen(false);
            toast.success("Logout successful");
            setCurrentUser(null); 
        }
        catch (error) {
            console.error("Logout failed:", error);
        }
    }

    useEffect(() => {
        if (!searchOpen) return;
        function handleClickOutside(event) {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setSearchOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [searchOpen]);

    return (
        <div className="bg-white shadow-2xl sticky top-0 z-50">
            <div className="max-w-11/12 mx-auto flex justify-between h-16 items-center relative">
                {/* Hamburger Icon (Left) */}
                {!searchOpen && (
                    <div className="md:hidden flex justify-center">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            <svg
                                className="w-7 h-7 text-slate-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={menuOpen
                                        ? 'M6 18L18 6M6 6l12 12'
                                        : 'M4 6h16M4 12h16M4 18h16'}
                                />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Desktop Menu (Center) */}
                <div className="hidden md:flex items-center gap-8 h-full text-slate-700 flex-1 ">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-[var(--primary-color)] text-white px-3 py-1 '
                                : 'px-3 py-1'
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/assignments"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-[var(--primary-color)] text-white px-3 py-1 '
                                : 'px-3 py-1'
                        }
                    >
                        Assignments
                    </NavLink>
                    <NavLink
                        to="/pending-assignments"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-[var(--primary-color)] text-white px-3 py-1 '
                                : 'px-3 py-1'
                        }
                    >
                        Pending Assignments
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-[var(--primary-color)] text-white px-3 py-1 '
                                : 'px-3 py-1'
                        }
                    >
                        About
                    </NavLink>
                </div>

                {/* Search Bar (Desktop Center/Right) */}
                <div className="hidden  md:flex flex-1 justify-center">
                    <form className="w-full  max-w-xs">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2  border border-gray-300  focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                            />
                            <span className="absolute left-3  top-1/2 -translate-y-1/2 text-gray-400">
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                                    />
                                </svg>
                            </span>
                        </div>
                    </form>
                </div>

                {/* Mobile Search Icon & Sign In */}
                {!searchOpen && (
                    <div className="md:hidden flex items-center gap-2">
                        {/* Search Icon */}
                        <button
                            className="p-2"
                            aria-label="Open Search"
                            onClick={() => setSearchOpen(true)}
                        >
                            <svg
                                className="w-6 h-6 text-slate-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                                />
                            </svg>
                        </button>
                        {/* Sign In Button */}
                        {
                            currentUser ? (<button
                                onClick={hanleLogout}
                                className="bg-[var(--primary-color)] text-white cursor-pointer px-3 py-1 "
                            >
                                Sign Out
                            </button>) : (<NavLink
                                to="/login"
                                className="bg-[var(--primary-color)] text-white cursor-pointer px-3 py-1 "
                            >
                                Sign In
                            </NavLink>)
                        }

                    </div>
                )}

                {/* Mobile Search Bar Overlay */}
                {searchOpen && (
                    <div
                        ref={searchRef}
                        className="absolute left-0 top-0 w-full h-full flex items-center bg-white z-50 px-4"
                    >
                        <form className="w-full">
                            <div className="relative">
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                                />
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                                        />
                                    </svg>
                                </span>
                            </div>
                        </form>
                    </div>
                )}

                {/* Register Button (Right, Desktop) */}
                <div className="hidden md:flex items-center h-full">
                    {
                        currentUser ? (<button
                            onClick={hanleLogout}
                            className="bg-[var(--primary-color)] text-white px-3 py-1 cursor-pointer "
                        >
                            Sign Out
                        </button>) : (<NavLink
                            to="/login"
                            className="bg-[var(--primary-color)] text-white cursor-pointer px-3 py-1 "
                        >
                            Sign In
                        </NavLink>)
                    }
                </div>
            </div>

            {/* Mobile Menu */}
            {
                !searchOpen && menuOpen && (
                    <div className="md:hidden bg-white shadow-lg px-4 py-2">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive
                                    ? 'bg-[var(--primary-color)] text-white px-3 py-1 '
                                    : 'px-3 py-1'
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/assignments"
                            className={({ isActive }) =>
                                (isActive
                                    ? 'bg-[var(--primary-color)] text-white '
                                    : 'text-slate-700 ') +
                                'block px-3 py-2 rounded'
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            Assignments
                        </NavLink>
                        <NavLink
                            to="/pending-assignments"
                            className={({ isActive }) =>
                                (isActive
                                    ? 'bg-[var(--primary-color)] text-white '
                                    : 'text-slate-700 ') +
                                'block px-3 py-2 rounded'
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            Pending Assignments
                        </NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                (isActive
                                    ? 'bg-[var(--primary-color)] text-white '
                                    : 'text-slate-700 ') +
                                'block px-3 py-2 rounded'
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            About
                        </NavLink>
                    </div>
                )
            }
        </div >
    );
}

export default NavBar;
