'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            localStorage.setItem('jwt_token', token);
            // Redirect to home/test page after successful login
            router.push('/test');
        } else {
            console.error('No token found in URL parameters');
            router.push('/test');
        }
    }, [router, searchParams]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-4 text-gray-800">Authenticating...</h1>
                <p className="text-gray-600">Please wait while we establish your secured session.</p>
            </div>
        </div>
    );
}

export default function LoginSuccessPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center">Loading verification environment...</div>}>
            <LoginSuccessContent />
        </Suspense>
    );
}
