'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

import { redirect } from 'next/navigation';

export default function LoginPage() {
  // Automatically redirect to the admin dashboard instead of showing sign-in
  redirect('/admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });
    
    if (error) {
      setError(error.message || "Failed to sign in");
    } else {
      router.push('/admin');
    }
    setLoading(false);
  };

  const handleSignUp = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name: "Admin",
    });
    
    if (error) {
      setError(error.message || "Failed to sign up");
    } else {
      router.push('/admin');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black px-6">
      <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-heading font-bold mb-2">Welcome Back</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Sign in or create your admin dashboard account</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium rounded-xl border border-red-100 dark:border-red-900/50">
            {error}
          </div>
        )}

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-900 dark:text-white" htmlFor="email">
              Email Address
            </label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:text-white"
              placeholder="admin@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-900 dark:text-white" htmlFor="password">
              Password
            </label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:text-white"
              placeholder="••••••••"
            />
          </div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={handleSignIn}
              disabled={loading}
              className="w-full py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Sign In"}
            </button>
            <button 
              onClick={handleSignUp}
              disabled={loading}
              className="w-full py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-xl font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
