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
                // Signed in 
                const user = userCredential.user;
                toast.success('Login Successfully');
                if (location.state) {
                    navigate(location.state.from.pathname)
                }
                else {
                    navigate('/')
                }
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error(errorMessage);
            });
    };


    function handleGoogleSignIn() {
        loginWithGoogle()
            .then((result) => {
                toast.success('Login Success!');
                if (location.state) {
                    navigate(location.state.from.pathname)
                }
                else {
                    navigate('/')
                }

            })
            .catch((err) => {
                toast.error(err.message);
            })
    }


    return (
        <div className=' p-7  flex flex-col justify-center h-full'>
            <h1 className=' text-center mb-4 text-3xl font-bold text-gray-800'>Sign In</h1>
            <div className=' flex justify-center gap-2 mb-4'>
                <button onClick={handleGoogleSignIn} className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><IoLogoGoogleplus /></button>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaFacebookF /></div>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaGithub /></div>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaLinkedinIn /></div>
            </div>
            <p className=' text-center mb-4'>Thank you for your Attension !</p>
            <form onSubmit={handleSubmit} className=' flex flex-col gap-3 mb-4'>
                <input
                    className=' bg-gray-200 p-2 outline-none rounded-md'
                    placeholder='Email'
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    className=' bg-gray-200 p-2 outline-none rounded-md'
                    placeholder='Password'
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <p className=' text-center mb-4'>Forget your Password?</p>
                <div className=' flex justify-center'>
                    <button type="submit" className=' py-2 px-9 bg-blue-500 text-white rounded-md cursor-pointer'> Sign IN</button>
                </div>
            </form>
            <div className=' block md:hidden'>
                <p>Don't Have Account? </p>
                <button onClick={hanldeClickSm}>SignUp</button>
            </div>
        </div>
    )
}

export default LoginForm