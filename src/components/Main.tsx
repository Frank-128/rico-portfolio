'use client'
import React, { ReactNode } from 'react';
import Header from './Header';

const StarryBackground = ({ children }:{children:ReactNode}) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-slate-900/60"></div>
      
      {/* Radial gradient for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-800/10 via-transparent to-slate-900/40"></div>
      
      {/* Stars layer 1 - Large stars */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full animate-pulse opacity-80"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-blue-200 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-60 left-1/3 w-1.5 h-1.5 bg-purple-200 rounded-full animate-pulse opacity-70"></div>
        <div className="absolute top-32 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse opacity-50"></div>
        <div className="absolute bottom-40 left-16 w-2 h-2 bg-blue-100 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute bottom-60 right-20 w-1 h-1 bg-purple-100 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute top-1/2 left-10 w-1.5 h-1.5 bg-white rounded-full animate-pulse opacity-80"></div>
        <div className="absolute bottom-32 right-1/3 w-1 h-1 bg-blue-200 rounded-full animate-pulse opacity-70"></div>
      </div>
      
      {/* Stars layer 2 - Medium stars */}
      <div className="absolute inset-0">
        <div className="absolute top-16 right-16 w-1 h-1 bg-white rounded-full opacity-40"></div>
        <div className="absolute top-80 left-40 w-0.5 h-0.5 bg-blue-100 rounded-full opacity-50"></div>
        <div className="absolute top-24 left-2/3 w-1 h-1 bg-purple-100 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 left-1/4 w-0.5 h-0.5 bg-white rounded-full opacity-60"></div>
        <div className="absolute top-1/3 right-40 w-1 h-1 bg-blue-200 rounded-full opacity-35"></div>
        <div className="absolute bottom-1/3 left-20 w-0.5 h-0.5 bg-purple-200 rounded-full opacity-45"></div>
        <div className="absolute top-72 right-1/2 w-1 h-1 bg-white rounded-full opacity-30"></div>
        <div className="absolute bottom-16 right-12 w-0.5 h-0.5 bg-blue-100 rounded-full opacity-40"></div>
      </div>
      
      {/* Stars layer 3 - Small stars */}
      <div className="absolute inset-0">
        <div className="absolute top-12 left-32 w-0.5 h-0.5 bg-white rounded-full opacity-25"></div>
        <div className="absolute top-28 right-24 w-0.5 h-0.5 bg-blue-100 rounded-full opacity-20"></div>
        <div className="absolute top-52 left-16 w-0.5 h-0.5 bg-purple-100 rounded-full opacity-30"></div>
        <div className="absolute bottom-24 right-28 w-0.5 h-0.5 bg-white rounded-full opacity-15"></div>
        <div className="absolute top-36 left-1/2 w-0.5 h-0.5 bg-blue-200 rounded-full opacity-25"></div>
        <div className="absolute bottom-48 left-8 w-0.5 h-0.5 bg-purple-200 rounded-full opacity-20"></div>
        <div className="absolute top-64 right-8 w-0.5 h-0.5 bg-white rounded-full opacity-35"></div>
        <div className="absolute bottom-8 left-1/3 w-0.5 h-0.5 bg-blue-100 rounded-full opacity-25"></div>
        <div className="absolute top-44 right-1/3 w-0.5 h-0.5 bg-purple-100 rounded-full opacity-20"></div>
        <div className="absolute bottom-36 right-44 w-0.5 h-0.5 bg-white rounded-full opacity-15"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
};

// Demo content to show the background
const Main = ({children}:{children:ReactNode}) => {
  return (
    <StarryBackground>
        <Header/>
      <div className="flex flex-col items-center justify-center min-h-screen text-center ">
       {children}
      </div>
    </StarryBackground>
  );
};

export default Main;