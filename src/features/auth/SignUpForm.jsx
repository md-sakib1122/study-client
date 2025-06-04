import React from 'react'
import { IoLogoGoogleplus } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

function SignUpForm({hanldeClickSm}) {
    return (
        <div className=' p-7  flex flex-col justify-center h-full'>
            <h1 className=' text-center mb-4 text-3xl font-bold text-gray-800'>Create Account</h1>
            <div className=' flex justify-center gap-2 mb-4'>
                <button className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><IoLogoGoogleplus></IoLogoGoogleplus></button>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaFacebookF></FaFacebookF></div>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaGithub></FaGithub></div>
                <div className=' p-2 text-slate-800 border border-slate-300 w-fit rounded-md'><FaLinkedinIn></FaLinkedinIn></div>
            </div>
            <p className=' text-center mb-4'>Thank you for your Attension !</p>
            <div className=' flex flex-col gap-3 mb-4'>

                <input className=' bg-gray-200 p-2 outline-none rounded-md' placeholder='Name' type="text" />
                <input className=' bg-gray-200 p-2 outline-none rounded-md' placeholder='Email' type="text" />
                <input className=' bg-gray-200 p-2 outline-none rounded-md' placeholder='Password' type="text" />
            </div>
            <div className=' flex justify-center'>
                <button className=' py-2 px-9 bg-blue-500 text-white rounded-md cursor-pointer'> Sign UP</button>
            </div>

            <div className=' block lg:hidden'>
                <p>Already Have An Account? </p>
                <button onClick={hanldeClickSm}>SignUp</button>
            </div>
        </div>
    )
}

export default SignUpForm