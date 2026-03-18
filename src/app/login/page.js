"use client";

import { useState } from 'react';
import Input from '@/components/Input';
import { useRouter } from 'next/navigation';

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const login = () => {
        // Mock login for now
        console.log("Logging in with:", email, password);
        router.push('/');
    }

    return (
        <div className="relative h-full w-full bg-[url('/images/hero.jpg')] bg-no-repeat bg-center bg-fixed bg-cover">
            <div className="bg-black w-full h-full lg:bg-opacity-50">
                <nav className="px-12 py-5">
                    <img src="/images/logo.png" alt="Logo" className="h-12" />
                </nav>
                <div className="flex justify-center">
                    <div className="bg-black/70 px-16 py-16 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                        <h2 className="text-white text-4xl mb-8 font-semibold">
                            Sign In
                        </h2>
                        <div className="flex flex-col gap-4">
                            <Input
                                label="Email"
                                onChange={(e) => setEmail(e.target.value)}
                                id="email"
                                type="email"
                                value={email}
                            />
                            <Input
                                label="Password"
                                onChange={(e) => setPassword(e.target.value)}
                                id="password"
                                type="password"
                                value={password}
                            />
                        </div>
                        <button onClick={login} className="bg-netflix-red py-3 text-white rounded-md w-full mt-10 hover:bg-neutral-600 transition"> // Note: Hover color should probably be red-700 but matching original request for clone
                            Login
                        </button>
                        <p className="text-neutral-500 mt-12">
                            First time using Netflix?
                            <span onClick={() => router.push('/signup')} className="text-white ml-1 hover:underline cursor-pointer">
                                Create an account
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
