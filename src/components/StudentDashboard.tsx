import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthContext';

interface AttendanceRow {
  id: number;
  att_date: string;
  status: 'present' | 'absent' | 'late';
}

interface ResultRow {
  id: number;
  exam_name: string;
  gpa: number | null;
}

interface FeeRow {
  id: number;
  title: string;
  amount: number;
  status: 'unpaid' | 'paid';
  trx_ref: string | null;
}

export function StudentDashboard() {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState<AttendanceRow[]>([]);
  const [results, setResults] = useState<ResultRow[]>([]);
  const [fees, setFees] = useState<FeeRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const currentUserId = user.id;

    async function loadData() {
      setLoading(true);
      const [attRes, resRes, feeRes] = await Promise.all([
        supabase
          .from('attendance')
          .select('id, att_date, status')
          .eq('student_id', currentUserId)
          .order('att_date', { ascending: false })
          .limit(30),
        supabase
          .from('results')
          .select('id, exam_name, gpa')
          .eq('student_id', currentUserId),
        supabase
          .from('fee_invoices')
          .select('id, title, amount, status, trx_ref')
          .eq('student_id', currentUserId),
      ]);

      setAttendance((attRes.data as AttendanceRow[] | null) ?? []);
      setResults((resRes.data as ResultRow[] | null) ?? []);
      setFees((feeRes.data as FeeRow[] | null) ?? []);
      setLoading(false);
    }

    loadData();
  }, [user]);

  if (loading) {
    return <div className="p-4 text-center text-sm text-slate-600">তথ্য লোড হচ্ছে...</div>;
  }

  return (
    <div className="space-y-4">
      <section className="bg-white rounded-lg p-4 shadow-sm border">
        <h3 className="font-semibold text-base mb-2">আমার উপস্থিতি</h3>
        {attendance.length === 0 ? (
          <p className="text-sm text-slate-500">এখনো কোনো উপস্থিতির তথ্য প্রকাশ করা হয়নি।</p>
        ) : (
          <ul className="divide-y text-sm">
            {attendance.map((row: AttendanceRow) => (
              <li key={row.id} className="py-1.5 flex justify-between">
                <span>{row.att_date}</span>
                <span
                  className={
                    row.status === 'present'
                      ? 'text-emerald-700 font-medium'
                      : row.status === 'absent'
                      ? 'text-red-600 font-medium'
                      : 'text-amber-600 font-medium'
                  }
                >
                  {row.status === 'present'
                    ? 'উপস্থিত'
                    : row.status === 'absent'
                    ? 'অনুপস্থিত'
                    : 'বিলম্ব'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white rounded-lg p-4 shadow-sm border">
        <h3 className="font-semibold text-base mb-2">আমার ফলাফল</h3>
        {results.length === 0 ? (
          <p className="text-sm text-slate-500">এখনো কোনো ফলাফল প্রকাশ করা হয়নি।</p>
        ) : (
          <ul className="divide-y text-sm">
            {results.map((row: ResultRow) => (
              <li key={row.id} className="py-1.5 flex justify-between">
                <span>{row.exam_name}</span>
                <span className="font-semibold">
                  GPA: {row.gpa !== null ? Number(row.gpa).toFixed(2) : '—'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white rounded-lg p-4 shadow-sm border">
        <h3 className="font-semibold text-base mb-2">ফি ইনভয়েস</h3>
        {fees.length === 0 ? (
          <p className="text-sm text-slate-500">কোনো বকেয়া বা পরিশোধিত ফি ইনভয়েস নেই।</p>
        ) : (
          <ul className="divide-y text-sm">
            {fees.map((row: FeeRow) => (
              <li key={row.id} className="py-2 flex items-center justify-between">
                <div>
                  <p className="font-medium">{row.title}</p>
                  <p className="text-xs text-slate-500">{row.amount} টাকা</p>
                </div>
                <span
                  className={
                    row.status === 'paid'
                      ? 'text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800'
                      : 'text-xs px-2 py-0.5 rounded bg-red-100 text-red-700'
                  }
                >
                  {row.status === 'paid' ? 'পরিশোধিত' : 'বকেয়া'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
