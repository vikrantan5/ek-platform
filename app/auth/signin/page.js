'use client';

import { useState, useEffect } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Button, { Input, Label, Card, Alert } from '../../../components/ui';

export default function SignIn() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get('role') || 'client';
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: roleParam,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (roleParam) {
      setFormData(prev => ({ ...prev, role: roleParam }));
    }
  }, [roleParam]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        // Redirect based on role
        const redirectPaths = {
          admin: '/admin/dashboard',
          advocate: '/advocate/dashboard',
          client: '/client/dashboard',
        };
        router.push(redirectPaths[formData.role] || '/');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  const roleInfo = {
    client: { title: 'Client Login', color: 'blue' },
    advocate: { title: 'Advocate Login', color: 'purple' },
    admin: { title: 'Admin Login', color: 'green' },
  };

  const currentRole = roleInfo[formData.role] || roleInfo.client;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">E</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Ek Platform</h1>
          </Link>
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentRole.title}</h2>
            <p className="text-gray-600">Enter your credentials to access your account</p>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <Label>Login as</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'client' })}
                className={`py-2 px-3 rounded-lg border-2 font-medium transition-colors ${
                  formData.role === 'client'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 text-gray-700 hover:border-blue-600'
                }`}
              >
                Client
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'advocate' })}
                className={`py-2 px-3 rounded-lg border-2 font-medium transition-colors ${
                  formData.role === 'advocate'
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'border-gray-300 text-gray-700 hover:border-purple-600'
                }`}
              >
                Advocate
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'admin' })}
                className={`py-2 px-3 rounded-lg border-2 font-medium transition-colors ${
                  formData.role === 'admin'
                    ? 'bg-green-600 text-white border-green-600'
                    : 'border-gray-300 text-gray-700 hover:border-green-600'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          {error && (
            <Alert variant="error" className="mb-4">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                data-testid="email-input"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                data-testid="password-input"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
              data-testid="signin-button"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link href="/auth/signup" className="text-blue-600 hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>

          {/* Test Credentials Note */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 font-semibold mb-2">Test Credentials:</p>
            <p className="text-xs text-gray-600">Admin: admin@ekplatform.com / Admin@123</p>
            <p className="text-xs text-gray-600">Client: client@test.com / Client@123</p>
            <p className="text-xs text-gray-600">Advocate: advocate@test.com / Advocate@123</p>
          </div>
        </Card>

        <div className="mt-4 text-center">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
