import React, { useState } from 'react'
import { IoLogoGoogleplus } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import AuthContext from './AuthContext';

function LoginForm({ hanldeClickSm }) {
    const [form, setForm] = useState({ email: '', password: '' });
    const location = useLocation();
    const { login, loginWithGoogle } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(form.email, form.password)
            .then((userCredential) => {
                toast.success('Login Successfully');
                if (location.state) {
                    navigate(location.state.from.pathname)
                }
                else {
                    navigate('/')
                }
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    function handleGoogleSignIn() {
        loginWithGoogle()
            .then(() => {
                toast.success('Login Success!');
                if (location.state) {
                    navigate(location.state.from.pathname)
                }
                else {
                    navigate('/')
                }
            })
            .catch((err) => {
                console.log(err)
                toast.error(err.message);

            })
    }

    return (
        <div className='p-7 flex flex-col justify-center h-full bg-white dark:bg-gray-900 transition-colors duration-300'>
            <h1 className='text-center mb-4 text-3xl font-bold text-gray-800 dark:text-gray-100'>Sign In</h1>
            <div className='flex justify-center gap-2 mb-4'>
                <button
                    onClick={handleGoogleSignIn}
                    className='p-2  cursor-pointer text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 w-fit rounded-md bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 transition'
                    aria-label="Sign in with Google"
                >
                    <  IoLogoGoogleplus  />
                </button>
                <section className=' flex gap-2 relative'>
                 <div className=' absolute border w-full top-1/2 border-blue-500 rotate-12'></div>
                 <div className=' absolute border w-full top-1/2 border-blue-500 -rotate-12'></div>
                <div className='p-2 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 w-fit rounded-md bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 transition'>
                    <FaFacebookF />
                </div>
                <div className='p-2 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 w-fit rounded-md bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 transition'>
                    <FaGithub />
                </div>
                <div className='p-2 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 w-fit rounded-md bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 transition'>
                    <FaLinkedinIn />
                </div>
                </section>
            </div>
            <p className='text-center mb-4 text-gray-700 dark:text-gray-300'>Thank you for your Attension !</p>
            <form onSubmit={handleSubmit} className='flex flex-col gap-3 mb-4'>
                <input
                    className='bg-gray-200 dark:bg-gray-800 p-2 outline-none rounded-md text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Email'
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    className='bg-gray-200 dark:bg-gray-800 p-2 outline-none rounded-md text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Password'
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <p className='text-center mb-4 text-blue-500 dark:text-blue-400 cursor-pointer hover:underline'>Forget your Password?</p>
                <div className='flex justify-center'>
                    <button
                        type="submit"
                        className='py-2 px-9 bg-blue-500 dark:bg-blue-600 text-white rounded-md cursor-pointer hover:bg-blue-600 dark:hover:bg-blue-700 transition'
                    >
                        Sign IN
                    </button>
                </div>
            </form>
            <div className='block md:hidden'>
                <p className='text-gray-700 dark:text-gray-300'>Don't Have Account? </p>
                <button
                    onClick={hanldeClickSm}
                    className='text-blue-500 dark:text-blue-400 hover:underline'
                >
                    SignUp
                </button>
            </div>
        </div>
    )
}

export default LoginForm