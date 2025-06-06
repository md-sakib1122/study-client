import React from 'react'

function ProfileTip({currentUser}) {
    return (
    <div className="absolute lg:-bottom-14   right-0 w-47 rounded-sm bg-[#4F5355] p-2 text-xs text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-opacity delay-300 duration-300 ">
      <h1 className="font-bold text-slate-200">Account Info</h1>
      <p className="text-slate-400 font-semibold">{currentUser?.displayName}</p>
      <p className="text-gray-400 font-semibold">{currentUser?.email}</p>
    </div>
  );
}

export default ProfileTip