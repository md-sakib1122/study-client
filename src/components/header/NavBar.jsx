import React, { useState, useRef, useEffect, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router';
import AuthContext from '../../features/auth/AuthContext';
import { toast } from 'react-toastify';
import ProfileModal from './profileModal';
import ProfileTip from './ProfileTip';
import { motion, useScroll, useMotionValueEvent, animate, easeInOut, AnimatePresence } from 'framer-motion'
function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const searchRef = useRef(null);
    const navigate = useNavigate();
    const { currentUser, setCurrentUser, logOut } = useContext(AuthContext);
    const [hidden, setHidden] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const { scrollY } = useScroll()
    // Close search bar when clicking outside
    async function hanleLogout() {
        try {
            await logOut();
            setSearchOpen(false);
            setMenuOpen(false);
            toast.success("Logout successful");
            setCurrentUser(null);
            navigate('/');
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

    useMotionValueEvent(scrollY, "change", (latest) => {
        const prv = scrollY.getPrevious();
        if (latest > prv) {
            setHidden(true);
        }
        else {
            setHidden(false);
        }
    })



    return (
        <motion.div className="bg-white dark:bg-gray-900 shadow-2xl  top-0 z-50"
            variants={{
                hidden: { opacity: 0, y: -20,   zIndex: '-30', position: 'absolute' },
                visible: { opacity: 1, y: 0, position: 'sticky', },

            }}
            transition={{
                duration: 0.35,
                ease: easeInOut
            }}
            animate={hidden ? "hidden" : "visible"}

        >
            <div className="max-w-11/12 mx-auto flex justify-between h-16 items-center relative">
                {/* Hamburger Icon (Left) */}
                {!searchOpen && (
                    <div className="lg:hidden flex justify-center">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            <svg
                                className="w-7 h-7 dark:text-gray-200 text-slate-700"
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
                <div className="hidden  lg:flex items-center gap-4 h-full dark:text-gray-200 text-slate-700 flex-1 ">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? 'bg-[var(--primary-color)] text-white  px-3 py-1 '
                                : 'px-3  py-1'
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
                <div className="hidden  mr-9 lg:flex  justify-center">
                    <form className="w-xs">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2  dark:text-gray-200 dark:border-gray-400 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-red-400 transition"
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
                    <div className="lg:hidden flex items-center gap-2">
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
                        {/* SignIn,logout, profile Button mobile */}
                        {
                            currentUser ? (<><button
                                onClick={hanleLogout}
                                className="bg-[var(--primary-color)]  text-white cursor-pointer px-3 py-1 "
                            >
                                Sign Out
                            </button>

                                <div onClick={() => setModalOpen(true)} className=' group relative h-9 ml-1 w-9 rounded-full '>
                                    <img className='group-hover:opacity-100 h-full rounded-full w-full object-cover' src={currentUser.photoURL} alt="" />
                                    {!modalOpen && <ProfileTip  currentUser={currentUser} />}
                                    <AnimatePresence>{modalOpen && <ProfileModal user={currentUser} setModalOpen={setModalOpen}></ProfileModal>}</AnimatePresence>
                                </div>
                            </>
                            ) : (<NavLink
                                to="/auth"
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
                        className="absolute left-0 top-0 w-full h-full flex items-center dark:bg-slate-900 dark:text-gray-200 bg-white z-50 px-4"
                    >
                        <form className="w-full ">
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
                <div className="hidden lg:flex items-center h-full">
                    {
                        currentUser ? (<><button
                            onClick={hanleLogout}
                            className="bg-[var(--primary-color)] text-white cursor-pointer px-3 py-1 "
                        >
                            Sign Out
                        </button>
                            <div onClick={() => setModalOpen(true)} className=' group h-9 ml-4 cursor-pointer w-9 rounded-full '>
                                <img className=' h-full w-full rounded-full object-cover' src={currentUser.photoURL} alt="" />
                                 {!modalOpen && <ProfileTip  currentUser={currentUser} />}
                                <AnimatePresence>{modalOpen && <ProfileModal user={currentUser} setModalOpen={setModalOpen} ></ProfileModal>}</AnimatePresence>
                            </div>
                        </>
                        ) : (<NavLink
                            to="/auth"
                            className="bg-[var(--primary-color)] text-white cursor-pointer px-3 py-1 "
                        >
                            Sign In
                        </NavLink>)
                    }
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {
                    !searchOpen && menuOpen && (

                        <motion.div className="lg:hidden dark:text-gray-200  dark:bg-gray-900 absolute w-full origin-top overflow-hidden bg-white shadow-lg px-4 py-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            exit={{ opacity: 0 }}
                        >
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive
                                        ? 'block bg-[var(--primary-color)] dark:text-gray-200 text-white px-3 py-2 '
                                        : 'block  px-3 py-2'
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/assignments"
                                className={({ isActive }) =>
                                    (isActive
                                        ? 'block bg-[var(--primary-color)] text-white py-2'
                                        : 'text-slate-700 dark:text-gray-200 ') +
                                    ' px-3 py-2 rounded'
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                Assignments
                            </NavLink>
                            <NavLink
                                to="/pending-assignments"
                                className={({ isActive }) =>
                                    (isActive
                                        ? ' block bg-[var(--primary-color)] text-white py-2 '
                                        : 'text-slate-700 ') +
                                    'block px-3 dark:text-gray-200 py-2 rounded'
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                Pending Assignments
                            </NavLink>
                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    (isActive
                                        ? ' block bg-[var(--primary-color)] text-white py-2'
                                        : 'block dark:text-gray-200') +
                                    'block px-3 py-2 rounded dark:text-gray-200 text-slate-700 '
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                About
                            </NavLink>
                        </motion.div>

                    )
                }
            </AnimatePresence>
        </motion.div >
    );
}

export default NavBar;
