'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'signin') {
        const { error } = await authClient.signIn.email({
          email,
          password,
          rememberMe
        });
        
        if (error) {
          setError(error.message || "Failed to sign in");
        } else {
          router.push('/admin');
        }
      } else {
        const { error } = await authClient.signUp.email({
          email,
          password,
          name,
        });
        
        if (error) {
          setError(error.message || "Failed to sign up");
        } else {
          router.push('/admin');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px] px-6 text-white font-sans relative overflow-hidden">
      <div className="w-full max-w-md z-10 flex flex-col items-start mt-[-10vh]">
        <div className="flex text-sm text-zinc-400 mb-0 border-b border-zinc-800/60 w-fit">
          <button
            onClick={() => {
              setActiveTab('signin');
              setError(null);
            }}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'signin' ? 'text-white border-b-2 border-white bg-white/5' : 'hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setActiveTab('signup');
              setError(null);
            }}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'signup' ? 'text-white border-b-2 border-white bg-white/5' : 'hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="w-full p-8 bg-[#0a0a0a] border border-zinc-800 shadow-2xl rounded-br-lg rounded-bl-lg rounded-tr-lg">
          <h1 className="text-2xl font-bold mb-2">
            {activeTab === 'signin' ? 'Sign In' : 'Sign Up'}
          </h1>
          <p className="text-sm text-zinc-400 mb-8">
            {activeTab === 'signin'
              ? 'Enter your email below to login to your account'
              : 'Enter your details below to create your account'}
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-900/20 text-red-400 text-sm font-medium border border-red-900/50 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            {activeTab === 'signup' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-white" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121212] border border-zinc-800 rounded-md focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all text-white text-sm"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-white" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#121212] border border-zinc-800 rounded-md focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all text-white text-sm"
                placeholder="m@example.com"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white" htmlFor="password">
                  Password
                </label>
                {activeTab === 'signin' && (
                  <Link href="#" className="text-xs text-zinc-400 hover:text-white transition-colors underline underline-offset-4">
                    Forgot your password?
                  </Link>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121212] border border-zinc-800 rounded-md focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 outline-none transition-all text-white text-sm pr-10"
                  placeholder="password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {activeTab === 'signin' && (
              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded-sm border-zinc-700 bg-zinc-800 checked:bg-white checked:border-white accent-white cursor-pointer"
                />
                <label htmlFor="remember" className="text-sm text-white cursor-pointer">
                  Remember me
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-white text-black rounded-md font-medium text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 mt-4"
            >
              {loading ? "Please wait..." : (activeTab === 'signin' ? "Login" : "Sign Up")}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-zinc-800/60">
            <p className="text-center text-xs text-zinc-500">
              By signing in, you agree to the <Link href="#" className="underline hover:text-zinc-300">Terms of Service</Link> and <Link href="#" className="underline hover:text-zinc-300">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
