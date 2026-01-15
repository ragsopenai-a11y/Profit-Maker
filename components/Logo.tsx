import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative w-10 h-10">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C72.0914 90 90 72.0914 90 50L75 50C75 63.8071 63.8071 75 50 75C36.1929 75 25 63.8071 25 50C25 36.1929 36.1929 25 50 25C63.8071 25 75 36.1929 75 50H90C90 27.9086 72.0914 10 50 10Z" fill="#84cc16"/>
        <circle cx="50" cy="50" r="12" fill="#a855f7" className="animate-pulse" />
      </svg>
    </div>
    <div className="flex flex-col -space-y-1">
      <span className="text-xl font-black tracking-tight text-white uppercase">Profit<span className="text-lime-500">Maker</span></span>
      <span className="text-[9px] font-bold tracking-[0.2em] text-gray-500 uppercase">Consultants</span>
    </div>
  </div>
);

export default Logo;