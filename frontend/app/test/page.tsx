'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function TestPage() {
    const [products, setProducts] = useState<any>(null);
    const [settings, setSettings] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const [tokenExists, setTokenExists] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('jwt_token');
        setTokenExists(!!token);

        const fetchData = async () => {
            try {
                // Ensure the backend endpoint structure is functioning correctly
                const prodData = await api.get('/products');
                setProducts(prodData);
                
                const setData = await api.get('/settings');
                setSettings(setData);
                
            } catch (err: any) {
                setError(err.message || 'An error occurred fetching data');
            }
        };

        fetchData();
    }, []);

    const loginWithGoogle = () => {
        // Redirecting directly to the backend backend OAuth2 initiation path
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    };

    const logout = () => {
        localStorage.removeItem('jwt_token');
        setTokenExists(false);
        window.location.reload();
    };

    return (
        <div className="p-8 min-h-screen bg-gray-50 text-gray-800 font-sans">
            <h1 className="text-4xl font-bold mb-8">Backend Auth & Integration Test</h1>
            
            <div className="mb-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-semibold mb-4 text-gray-700">Auth Status</h2>
                {tokenExists ? (
                    <div>
                        <p className="text-green-600 mb-6 font-medium text-lg flex items-center">
                            <span className="mr-2">✅</span> Logged In (JWT Token Present)
                        </p>
                        <button 
                            onClick={logout} 
                            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-sm font-medium"
                        >
                            Logout Session
                        </button>
                    </div>
                ) : (
                    <div>
                        <p className="text-red-500 mb-6 font-medium text-lg flex items-center">
                            <span className="mr-2">❌</span> Not Logged In
                        </p>
                        <button 
                            onClick={loginWithGoogle} 
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
                        >
                            Login with Google
                        </button>
                    </div>
                )}
            </div>

            {error && (
                <div className="p-4 mb-8 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg">
                    <p className="font-bold mb-1">API Connection Error</p>
                    <p className="text-sm">{error}</p>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center">
                        <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded mr-2 font-mono">GET</span> 
                        /api/products
                    </h2>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-auto max-h-96 text-sm font-mono shadow-inner">
                        {products ? JSON.stringify(products, null, 2) : 'Loading Data...'}
                    </pre>
                </div>

                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center">
                        <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded mr-2 font-mono">GET</span> 
                        /api/settings
                    </h2>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-auto max-h-96 text-sm font-mono shadow-inner">
                        {settings ? JSON.stringify(settings, null, 2) : 'Loading Data...'}
                    </pre>
                </div>
            </div>
        </div>
    );
}
