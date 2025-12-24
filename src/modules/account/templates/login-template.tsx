"use client"

import { useState } from "react"

import Register from "@modules/account/components/register"
import Login, { LOGIN_VIEW } from "@modules/account/components/login"

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState("sign-in")

  return (
    <div className="w-full flex min-h-[calc(100vh-64px)]">
      {/* Brand Panel - Hidden on mobile */}
      <div className="hidden large:flex w-1/2 bg-[linear-gradient(135deg,#2AB1AF_0%,#1D8CD7_100%)] flex-col justify-center items-center text-white p-12 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-white/10 blur-3xl" />
        
        <div className="relative z-10 max-w-md text-center">
            <h1 className="text-4xl font-bold mb-4 tracking-tight">Suprameds</h1>
            <p className="text-xl opacity-90 font-light leading-relaxed">
                Your trusted partner for authentic medicines and wellness products.
            </p>
        </div>
      </div>

      {/* Form Panel */}
      <div className="w-full large:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm animate-in fade-in slide-in-from-right-4 duration-500">
            {currentView === "sign-in" ? (
                <Login setCurrentView={setCurrentView} />
            ) : (
                <Register setCurrentView={setCurrentView} />
            )}
        </div>
      </div>
    </div>
  )
}

export default LoginTemplate
