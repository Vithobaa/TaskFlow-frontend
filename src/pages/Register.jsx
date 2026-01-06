// Register.jsx - Mobile-First Responsive Design
import React, { useContext, useEffect, useState } from 'react';
import { Authcontext } from '../context/Authcontext';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { toast } from "sonner"; 

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Moon, Sun, User, Mail, Lock } from "lucide-react";

const Register = () => {
    const { register, user } = useContext(Authcontext);
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');

    useEffect(() => {
        if (user) {
            navigate("/tasks");
        }
    }, [user, navigate]);

    const handlesubmit = async (e) => {
        e.preventDefault();
        
        if(!name || !email || !password) {
            toast.warning("Validation Error", {
                description: "All fields are required to register.",
            });
            return;
        }

        try {
            await register(name, email, password);

            toast.success("Account Created", {
                description: "Redirecting to your Tasks ✌️...",
            });

            navigate("/tasks");

        } catch (error) {
            toast.error("Registration failed", {
                description: error.message,
            });
        }
    }

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 sm:px-6 transition-all duration-500 ${
            isDark 
                ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" 
                : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
        }`}>
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full blur-3xl opacity-20 ${
                    isDark ? "bg-purple-500" : "bg-purple-300"
                }`} />
                <div className={`absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-56 sm:w-96 h-56 sm:h-96 rounded-full blur-3xl opacity-20 ${
                    isDark ? "bg-blue-500" : "bg-blue-300"
                }`} />
            </div>

            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className={`fixed top-4 sm:top-8 right-4 sm:right-8 p-2.5 sm:p-3 rounded-xl transition-all duration-300 backdrop-blur-sm z-50 ${
                    isDark
                        ? "bg-slate-800/80 hover:bg-slate-700/80 text-yellow-400 border border-slate-700/50"
                        : "bg-white/80 hover:bg-white text-slate-700 shadow-lg border border-white/20"
                }`}
            >
                {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Back Button */}
            <button
                onClick={() => navigate("/")}
                className={`fixed top-4 sm:top-8 left-4 sm:left-8 p-2.5 sm:p-3 rounded-xl transition-all duration-300 backdrop-blur-sm z-50 ${
                    isDark
                        ? "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700/50"
                        : "bg-white/80 hover:bg-white text-slate-700 shadow-lg border border-white/20"
                }`}
            >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <Card className={`relative w-full max-w-md backdrop-blur-xl transition-all duration-500 border-0 overflow-hidden ${
                isDark
                    ? "bg-slate-900/40 shadow-2xl shadow-purple-500/10"
                    : "bg-white/70 shadow-2xl shadow-blue-500/10"
            }`}>
                <div className={`absolute inset-0 rounded-lg ${
                    isDark 
                        ? "bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10" 
                        : "bg-gradient-to-br from-purple-400/10 via-transparent to-blue-400/10"
                } pointer-events-none`} />

                <CardContent className="relative p-6 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
                    {/* Header */}
                    <div className="text-center space-y-2">
                        <h2 className={`text-2xl sm:text-3xl font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                            Create Account
                        </h2>
                        <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                            Start organizing your tasks today
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handlesubmit} className="space-y-4 sm:space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="name" className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                                Full Name
                            </Label>
                            <div className="relative">
                                <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 ${
                                    isDark ? "text-slate-500" : "text-slate-400"
                                }`} />
                                <Input
                                    id="name"
                                    type='text'
                                    placeholder='John Doe'
                                    value={name}
                                    onChange={(e) => setname(e.target.value)}
                                    className={`pl-10 sm:pl-11 h-11 sm:h-12 rounded-xl transition-all text-base ${
                                        isDark 
                                            ? "bg-slate-800/50 border-slate-700/50 text-slate-100 placeholder:text-slate-500 focus:border-purple-500/50 focus:ring-purple-500/20" 
                                            : "bg-white/50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-purple-500/20"
                                    }`}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                                Email Address
                            </Label>
                            <div className="relative">
                                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 ${
                                    isDark ? "text-slate-500" : "text-slate-400"
                                }`} />
                                <Input 
                                    id="email"
                                    type="email" 
                                    placeholder='name@example.com' 
                                    value={email}  
                                    onChange={(e)=>setemail(e.target.value)} 
                                    className={`pl-10 sm:pl-11 h-11 sm:h-12 rounded-xl transition-all text-base ${
                                        isDark 
                                            ? "bg-slate-800/50 border-slate-700/50 text-slate-100 placeholder:text-slate-500 focus:border-purple-500/50 focus:ring-purple-500/20" 
                                            : "bg-white/50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-purple-500/20"
                                    }`}
                                />
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="password" className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                                Password
                            </Label>
                            <div className="relative">
                                <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 ${
                                    isDark ? "text-slate-500" : "text-slate-400"
                                }`} />
                                <Input 
                                    id="password"
                                    type="password"  
                                    value={password}  
                                    placeholder='Create a secure password'
                                    onChange={(e)=>setpassword(e.target.value)} 
                                    className={`pl-10 sm:pl-11 h-11 sm:h-12 rounded-xl transition-all text-base ${
                                        isDark 
                                            ? "bg-slate-800/50 border-slate-700/50 text-slate-100 placeholder:text-slate-500 focus:border-purple-500/50 focus:ring-purple-500/20" 
                                            : "bg-white/50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-purple-500/20"
                                    }`}
                                />
                            </div>
                        </div>

                        <Button 
                            type='submit'
                            className={`w-full h-11 sm:h-12 rounded-xl text-base font-medium transition-all duration-300 ${
                                isDark
                                    ? "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-lg shadow-purple-500/30"
                                    : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30"
                            }`}
                        > 
                            Create Account
                        </Button>
                    </form>

                    {/* Footer */}
                    <div className={`text-center text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        Already have an account?{" "}
                        <button
                            onClick={() => navigate("/login")}
                            className={`font-semibold transition-colors ${
                                isDark
                                    ? "text-purple-400 hover:text-purple-300"
                                    : "text-purple-600 hover:text-purple-700"
                            }`}
                        >
                            Sign in
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default Register;