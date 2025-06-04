import React, { useState } from 'react';
import { NavLink } from 'react-router';

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="bg-white shadow-2xl sticky top-0 z-50">
            <div className="  max-w-11/12 mx-auto flex justify-between h-16 items-center ">
                {/* Hamburger Icon (Left) */}
                <div className="md:hidden flex  justify-center ">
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

                {/* Desktop Menu (Center) */}
                <div className="hidden md:flex items-center gap-8 h-full text-slate-700 flex-1 ">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-red-500 text-white px-3 py-1 rounded'
                                : 'px-3 py-1'
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/assignments"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-red-500 text-white px-3 py-1 rounded'
                                : 'px-3 py-1'
                        }
                    >
                        Assignments
                    </NavLink>
                    <NavLink
                        to="/pending-assignments"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-red-500 text-white px-3 py-1 rounded'
                                : 'px-3 py-1'
                        }
                    >
                        Pending Assignments
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-red-500 text-white px-3 py-1 rounded'
                                : 'px-3 py-1'
                        }
                    >
                        About
                    </NavLink>
                </div>

                {/* Register Button (Right) */}
                <div className="flex items-center h-full">
                    <NavLink
                        to="/register"
                        className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                        Register Now
                    </NavLink>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-lg px-4 py-2">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            (isActive
                                ? 'bg-red-500 text-white '
                                : 'text-slate-700 ') +
                            'block px-3 py-2 rounded'
                        }
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/assignments"
                        className={({ isActive }) =>
                            (isActive
                                ? 'bg-red-500 text-white '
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
                                ? 'bg-red-500 text-white '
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
                                ? 'bg-red-500 text-white '
                                : 'text-slate-700 ') +
                            'block px-3 py-2 rounded'
                        }
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </NavLink>
                </div>
            )}
        </div>
    );
}

export default NavBar;
