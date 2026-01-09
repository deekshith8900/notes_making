import React from 'react';

export default function AuthLayout({ children, title, subtitle }) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-black">
            {/* Abstract Background Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/30 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[100px] animate-pulse delay-75" />
            <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] bg-pink-500/20 rounded-full blur-[80px]" />

            {/* Glass Card */}
            <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">{title}</h1>
                    <p className="text-white/60 text-sm">{subtitle}</p>
                </div>
                {children}
            </div>
        </div>
    );
}
