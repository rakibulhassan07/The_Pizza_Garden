import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthProvider';
import { FcGoogle } from 'react-icons/fc';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import Swal from 'sweetalert2';
import useAxiosPublic from '../../Hooks/useAxiosPublic';

const auth = getAuth();
const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const GoogleProvider= new GoogleAuthProvider();
    const from = location.state?.from?.pathname || '/admin/dashboard';
    const axiosPublic = useAxiosPublic();
    
    const handleGoogleSignIn = () => {
        signInWithPopup(auth, GoogleProvider)
            .then(async (result) => {
                const userEmail = result.user?.email;
                
                try {
                    // Check if user exists and is admin
                    const response = await axiosPublic.get(`/users/admin/${userEmail}`);
                    
                    if (response.data?.admin) {
                        // User is admin, update their info in database
                        const userInfo = {
                            name: result.user?.displayName,
                            email: result.user?.email,
                            photo: result.user?.photoURL,
                            role: 'admin'
                        };
                        
                        await axiosPublic.post('/users', userInfo);
                        
                        // Allow login
                        Swal.fire({
                            title: "Welcome Admin!",
                            text: "Login Successful",
                            icon: "success",
                            confirmButtonText: "OK",
                            timer: 2000
                        });
                        
                        setTimeout(() => {
                            navigate(from, { replace: true });
                        }, 2000);
                    } else {
                        // User is not admin, sign them out and deny access
                        await auth.signOut();
                        
                        Swal.fire({
                            title: "Access Denied!",
                            text: "Only administrators can log in to this system. Customers can browse and order without logging in.",
                            icon: "error",
                            confirmButtonText: "OK"
                        });
                    }
                } catch (error) {
                    // User doesn't exist in database
                    await auth.signOut();
                    
                    Swal.fire({
                        title: "Access Denied!",
                        text: "You are not registered as an administrator.",
                        icon: "error",
                        confirmButtonText: "OK"
                    });
                }
            })
            .catch((error) => {
                // Handle sign-in errors
                console.error('Google Sign-In error:', error);
                if (error.code === 'auth/email-already-in-use') {
                    Swal.fire({
                        title: "Email Already Exists!",
                        text: "This email is already registered. Please use a different email or try logging in.",
                        icon: "warning",
                        confirmButtonText: "OK"
                    });
                } else if (error.code === 'auth/popup-closed-by-user') {
                    Swal.fire({
                        title: "Cancelled!",
                        text: "Sign in was cancelled. Please try again.",
                        icon: "info",
                        confirmButtonText: "OK"
                    });
                } else if (error.code === 'auth/popup-blocked') {
                    Swal.fire({
                        title: "Popup Blocked!",
                        text: "Please allow popups and try again.",
                        icon: "warning",
                        confirmButtonText: "OK"
                    });
                } else {
                    Swal.fire({
                        title: "Error!",
                        text: "Google sign in failed. Please try again.",
                        icon: "error",
                        confirmButtonText: "OK"
                    });
                }
            });
    };

    return (
        <>
            <ToastContainer />
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="mt-14 bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex">
                    {/* Left side - Welcome */}
                    <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-red-100">
                        <div className="text-center">
                            <div className="mx-auto h-32 w-32 bg-orange-600 rounded-full flex items-center justify-center mb-6">
                                <span className="text-6xl">🔐</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Administrator Access</h3>
                            <p className="text-gray-600 text-lg">Only for authorized administrators</p>
                            <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded text-left">
                                <p className="text-sm text-yellow-700">
                                    ⚠️ This login is restricted to administrators only. Customers can browse and order without logging in.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right side - Login */}
                    <div className="w-full lg:w-1/2 p-8 lg:p-12">
                        <div className="max-w-md mx-auto">
                            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                                Admin Sign In
                            </h2>
                            
                            <div className="mb-8 space-y-4">
                                <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
                                    <p className="text-center text-red-700 font-medium">
                                        🔒 Admin Access Only
                                    </p>
                                </div>
                                <p className="text-center text-gray-600 mb-6">
                                    Sign in with your authorized Google account
                                </p>
                                
                                {/* Google Sign In */}
                                <button
                                    onClick={handleGoogleSignIn}
                                    className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                                >
                                    <FcGoogle className="h-6 w-6 mr-3" />
                                    Sign in as Admin
                                </button>
                            </div>

                            {/* Divider */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <p className="text-center text-sm text-gray-500 mb-4">
                                    Secure authentication powered by Firebase
                                </p>
                            </div>

                            {/* Features */}
                            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                                <div className="p-3 bg-orange-50 rounded-lg">
                                    <div className="h-8 w-8 bg-orange-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                                        <svg className="h-4 w-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <p className="text-xs text-gray-600 font-medium">Secure Login</p>
                                </div>
                                <div className="p-3 bg-green-50 rounded-lg">
                                    <div className="h-8 w-8 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                                        <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <p className="text-xs text-gray-600 font-medium">Fast Access</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
