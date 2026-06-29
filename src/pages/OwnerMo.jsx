import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { auth, db } from '../firebase';

const appId = import.meta.env.VITE_APP_ID || 'default-app-id';

function formatDate(ts) {
  if (!ts) return '—';
  const d = typeof ts === 'number' ? new Date(ts) : ts?.toDate?.() ?? new Date(ts);
  return d.toLocaleString('ar-SA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function OwnerMo() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = import.meta.env.VITE_INITIAL_AUTH_TOKEN;
        if (token) {
          await signInWithCustomToken(auth, token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth Error:', err);
      }
    };
    initAuth();

    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const ref = collection(db, 'artifacts', appId, 'public', 'data', 'renewals_simple');
        const q = query(ref, orderBy('submitted_at', 'desc'));
        const snap = await getDocs(q);
        const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setRows(list);
        setError(null);
      } catch (e) {
        console.error(e);
        setError('تعذر تحميل البيانات. تحقق من صلاحيات Firestore أو الفهرس.');
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-royal text-gold-pale font-sans text-lg"
        dir="rtl"
      >
        جاري التحميل...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-royal py-8 sm:py-12 px-4 font-sans text-parchment" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b-2 border-gold pb-8">
          <div className="flex flex-row items-center gap-5 sm:gap-8">
            <img
              src="/school_logo.jpeg"
              alt="شعار المدرسة"
              className="h-20 w-20 sm:h-24 sm:w-24 object-contain shrink-0 rounded-md border-2 border-gold bg-parchment p-1.5"
            />
            <div className="text-right space-y-1">
              <p className="text-gold-pale text-sm font-medium tracking-wide">لوحة المالك</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-parchment">متابعة طلبات التجديد</h1>
              <p className="text-gold text-lg">للعام الدراسي 1448هـ</p>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex justify-center items-center px-5 py-3 rounded-lg border-2 border-gold text-gold-pale hover:bg-royal-panel transition-colors text-center font-semibold"
          >
            الانتقال لاستمارة المعلمين
          </Link>
        </header>

        {error && (
          <div className="bg-royal-panel border-2 border-gold text-gold-pale px-4 py-3 rounded-lg text-center">{error}</div>
        )}

        <div className="bg-parchment rounded-xl border-2 border-gold overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-right text-royal">
              <thead>
                <tr className="bg-royal text-parchment border-b-2 border-gold">
                  <th className="p-4 font-bold border-l border-gold/40">اسم المعلم</th>
                  <th className="p-4 font-bold border-l border-gold/40">رقم الإقامة</th>
                  <th className="p-4 font-bold border-l border-gold/40">القرار</th>
                  <th className="p-4 font-bold border-l border-gold/40">ملاحظات</th>
                  <th className="p-4 font-bold">تاريخ الإرسال</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-royal-panel">
                      لا توجد استمارات مسجّلة بعد.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.id} className="border-b border-gold/30 hover:bg-white/80">
                      <td className="p-4 align-top font-medium">{r.teacher_name ?? '—'}</td>
                      <td className="p-4 align-top">{r.iqama_number ?? '—'}</td>
                      <td className="p-4 align-top text-gold-dark font-semibold">{r.teacher_decision ?? '—'}</td>
                      <td className="p-4 align-top text-sm text-royal-panel whitespace-pre-wrap max-w-[240px]">
                        {r.teacher_notes || '—'}
                      </td>
                      <td className="p-4 align-top text-sm whitespace-nowrap">{formatDate(r.submitted_at)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
