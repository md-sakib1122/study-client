import React from 'react'

function LoginButtonContainer({hanldeClick}) {
    return (
        <div className='text-white text-center p-5'>
            <h1 className=' text-4xl font-bold mb-3'>Welcome Back!</h1>
            <p className='text-lg mb-3'>Register with your Personal details to use all of site feature</p>
            <button onClick={hanldeClick} className=' py-2 px-9 rounded-md text-white cursor-pointer border-2 border-white '>Sign IN</button>
        </div>
    )
}

export default LoginButtonContainer