import React, { useContext, useState } from 'react'
import { IoLogoGoogleplus } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { toast } from 'react-toastify';
import AuthContext from './AuthContext';
import { useNavigate } from 'react-router';
function SignUpForm({ hanldeClickSm }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        photo: '',
        password: ''
    });
    const { updateProfiles, signUp ,loginWithGoogle} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validatePassword = (password) => {
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasLength = password.length >= 6;
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        if (!hasUpper) {
            toast.error("Password must have at least one uppercase letter.");
            return false;
        }
        if (!hasLower) {
            toast.error("Password must have at least one lowercase letter.");
            return false;
        }
        if (!hasLength) {
            toast.error("Password must be at least 6 characters long.");
            return false;
        }
        if (!hasSpecial) {
            toast.error("Password must contain at least one special character.");
            return false;
        }
        if (!hasNumber) {
            toast.error("Password must contain at least one number.");
            return false;
        }
        return true;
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Name validation
        if (!form.name.trim()) {
            toast.error("Name is required.");
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!form.email.trim()) {
            toast.error("Email is required.");
            return;
        }
        if (!emailRegex.test(form.email)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        // Photo URL validation (optional, only if provided)
        if (form.photo.trim()) {
            try {
                new URL(form.photo);
            } catch {
                toast.error("Please enter a valid photo URL.");
                return;
            }
        }

        if (!validatePassword(form.password)) return;

        try {
            const userCredential = await signUp(form.email, form.password);
            await updateProfiles(form.name, form.photo);
            toast.success('Account created successfully!');
            navigate('/');

            setForm({ name: '', email: '', photo: '', password: '' });
        } catch (error) {
            const errorMessage = error.message;
            toast.error(errorMessage);
            console.log(error)
        }
    };

    return (
        <div className='p-7 flex flex-col justify-center h-full bg-white dark:bg-gray-900 transition-colors duration-300'>
            <h1 className='text-center mb-4 text-3xl font-bold text-gray-800 dark:text-gray-100'>Create Account</h1>
            <div className='flex justify-center gap-2 mb-4'>
                <button
                    onClick={handleGoogleSignIn}
                    className='p-2  cursor-pointer text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 w-fit rounded-md bg-white dark:bg-gray-800 hover:bg-slate-100 dark:hover:bg-gray-700 transition'
                    aria-label="Sign in with Google"
                >
                    <  IoLogoGoogleplus />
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
            <form className='flex flex-col gap-3 mb-4' onSubmit={handleSubmit}>
                <input
                    className='bg-gray-200 dark:bg-gray-800 dark:text-gray-100 p-2 outline-none rounded-md placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Name'
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    className='bg-gray-200 dark:bg-gray-800 dark:text-gray-100 p-2 outline-none rounded-md placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Email'
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    className='bg-gray-200 dark:bg-gray-800 dark:text-gray-100 p-2 outline-none rounded-md placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Photo Url'
                    type="text"
                    name="photo"
                    value={form.photo}
                    onChange={handleChange}
                />
                <input
                    className='bg-gray-200 dark:bg-gray-800 dark:text-gray-100 p-2 outline-none rounded-md placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Password'
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <div className='flex justify-center'>
                    <button type="submit" className='py-2 px-9 bg-blue-500 dark:bg-blue-600 text-white rounded-md cursor-pointer hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors'>Sign UP</button>
                </div>
            </form>
            <div className='block md:hidden'>
                <p className='text-gray-700 dark:text-gray-300'>Already Have An Account? </p>
                <button onClick={hanldeClickSm} className='text-blue-500 dark:text-blue-400 underline'>SignUp</button>
            </div>
        </div>
    );
}

export default SignUpForm