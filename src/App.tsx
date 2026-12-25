import { StudentDashboard } from './components/StudentDashboard';
import { useAuth } from './auth/AuthContext';
import { LoginForm } from './auth/LoginForm';
import { RoleGuard } from './auth/RoleGuard';

export default function App() {
  const { session, profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        লোড হচ্ছে...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <LoginForm />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-emerald-800 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-base">যশোর সরকারি সিটি কলেজ (EIIN: 116108)</h1>
          <p className="text-xs opacity-90">
            {profile?.full_name} — {profile?.role === 'superadmin' ? 'সুপার অ্যাডমিন' : profile?.role === 'teacher' ? 'শিক্ষক' : 'শিক্ষার্থী'}
          </p>
        </div>
        <button
          onClick={() => signOut()}
          className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded"
        >
          লগআউট
        </button>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-4">
        <RoleGuard allowedRoles={['student']}>
  <StudentDashboard />
</RoleGuard>


        <RoleGuard allowedRoles={['teacher', 'superadmin']}>
          <section className="bg-white rounded-lg p-4 shadow-sm border">
            <h2 className="font-semibold text-lg mb-1">শিক্ষক ও অ্যাডমিন প্যানেল</h2>
            <p className="text-sm text-slate-600">
              এখান থেকে উপস্থিতি নেওয়া, ফলাফল আপলোড ও শিক্ষার্থীদের তথ্য পরিচালনা করা যাবে।
            </p>
          </section>
        </RoleGuard>

        <RoleGuard allowedRoles={['superadmin']}>
          <section className="bg-white rounded-lg p-4 shadow-sm border border-amber-200">
            <h2 className="font-semibold text-lg mb-1">সুপার অ্যাডমিন কন্ট্রোল</h2>
            <p className="text-sm text-slate-600">
              কলেজের সকল শিক্ষক, শিক্ষার্থী, রোল এবং ফি ব্যবস্থাপনার পূর্ণ নিয়ন্ত্রণ এখানে থাকবে।
            </p>
          </section>
        </RoleGuard>
      </main>
    </div>
  );
}
