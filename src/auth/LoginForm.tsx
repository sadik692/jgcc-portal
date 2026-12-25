import { useState, type FormEvent } from 'react';
import { useAuth } from './AuthContext';

export function LoginForm() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await signIn(email.trim(), password);
    setSubmitting(false);
    if (res.error) setError(res.error);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-sm mx-auto p-4">
      <h2 className="text-lg font-semibold">যশোর সরকারি সিটি কলেজ লগইন</h2>
      <input
        type="email"
        required
        placeholder="ইমেইল"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
      <input
        type="password"
        required
        placeholder="পাসওয়ার্ড"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-2 rounded bg-emerald-700 text-white"
      >
        {submitting ? 'লগইন হচ্ছে...' : 'লগইন'}
      </button>
    </form>
  );
}
