import React, { useState, useEffect } from 'react';
import { signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { Check } from 'lucide-react';
import { auth, db } from '../firebase';

const appId = import.meta.env.VITE_APP_ID || 'default-app-id';

export default function TeacherForm() {
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState('');
  const [iqama, setIqama] = useState('');
  const [decision, setDecision] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

    const unsubscribe = onAuthStateChanged(auth, () => {
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !iqama.trim() || !decision) return;

    setIsSubmitting(true);

    try {
      const renewalsRef = collection(db, 'artifacts', appId, 'public', 'data', 'renewals_simple');
      await addDoc(renewalsRef, {
        teacher_name: name.trim(),
        iqama_number: iqama.trim(),
        teacher_decision: decision,
        teacher_notes: notes.trim(),
        submitted_at: Date.now(),
      });
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting form', error);
      alert('حدث خطأ أثناء إرسال الاستمارة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-royal text-gold-pale font-sans text-lg"
        dir="rtl"
      >
        جاري تهيئة الاستمارة...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-royal py-8 sm:py-12 px-4 font-sans text-royal-deep" dir="rtl">
      <div className="max-w-3xl mx-auto">
        {isSuccess ? (
          <div className="bg-parchment p-8 sm:p-10 rounded-xl border-2 border-gold text-center mt-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
            <div className="w-20 h-20 bg-royal text-gold rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 stroke-[2.5]" aria-hidden />
            </div>
            <h2 className="text-2xl font-bold text-royal mb-4">تم إرسال الاستمارة بنجاح</h2>
            <p className="text-royal-panel mb-8 text-lg">شكراً لك، تم استلام رغبتك.</p>
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setName('');
                setIqama('');
                setDecision('');
                setNotes('');
              }}
              className="text-gold-dark font-semibold hover:text-gold border-b-2 border-transparent hover:border-gold pb-0.5 transition-colors"
            >
              إرسال استمارة جديدة
            </button>
          </div>
        ) : (
          <div className="bg-parchment p-6 sm:p-12 rounded-xl border-2 border-gold shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
            <header className="flex flex-row items-center gap-5 sm:gap-8 justify-center mb-10 border-b-2 border-gold pb-8">
              <img
                src="/school_logo.jpeg"
                alt="شعار المدرسة"
                className="h-20 w-20 sm:h-28 sm:w-28 object-contain shrink-0 rounded-md border-2 border-gold bg-white p-1.5"
              />
              <div className="text-right flex-1 min-w-0 space-y-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-royal leading-tight">
                  استمارة تجديد العقود
                </h1>
                <p className="text-lg sm:text-xl text-gold-dark font-semibold">
                  للعام الدراسي 1448هـ
                </p>
              </div>
            </header>

            <div className="mb-10 text-royal-panel leading-loose text-lg text-justify space-y-4">
              <p className="font-bold text-royal">أخي وزميلي معلم النخبة – وفقه الله –</p>
              <p>السلام عليكم ورحمة الله وبركاته، وبعد:</p>
              <p>
                حرصًا من إدارة المدارس على التخطيط المبكر للعام الدراسي القادم – بمشيئة الله – والسعي إلى بداية جادة
                ومنظمة دون نقص أو زيادة في الكادر التعليمي، وبما يحقق تطلعات المدرسة المستقبلية في التميز والنجاح عليه
                فإننا نأمل منكم التكرم بإبداء رغبتكم في الاستمرار بالعمل في المدارس خلال العام الدراسي القادم من عدمه.
              </p>
              <p>
                مع العلم بأنه سيكون هناك اجتماع خاص للهيئة الإدارية بهذا الشأن للنظر في استمرار بعض المعلمين من عدمه بما
                يتوافق مع طموح المدارس وتطلعاتها في الفترة القادمة
              </p>
              <p className="font-bold text-royal">والله يحفظكم ويرعاكم</p>
            </div>

            <hr className="my-8 border-gold" />

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-bold text-royal mb-3">اسم المعلم:</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gold/40 bg-white text-royal-deep outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 text-lg"
                  />
                </div>

                <div>
                  <label className="block text-lg font-bold text-royal mb-3">رقم الإقامة:</label>
                  <input
                    type="text"
                    required
                    value={iqama}
                    onChange={(e) => setIqama(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gold/40 bg-white text-royal-deep outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 text-lg"
                  />
                </div>
              </div>

              <div className="pt-2">
                <div className="flex flex-col sm:flex-row gap-6">
                  <label className="flex items-center cursor-pointer group gap-3">
                    <input
                      type="radio"
                      name="decision"
                      value="أرغب في الاستمرار"
                      checked={decision === 'أرغب في الاستمرار'}
                      onChange={(e) => setDecision(e.target.value)}
                      className="w-6 h-6 shrink-0 border-2 border-gold text-royal"
                      style={{ accentColor: '#c9a227' }}
                      required
                    />
                    <span className="font-bold text-xl text-royal group-hover:text-gold-dark transition-colors">
                      أرغب في الاستمرار
                    </span>
                  </label>

                  <label className="flex items-center cursor-pointer group gap-3">
                    <input
                      type="radio"
                      name="decision"
                      value="لا أرغب في الاستمرار"
                      checked={decision === 'لا أرغب في الاستمرار'}
                      onChange={(e) => setDecision(e.target.value)}
                      className="w-6 h-6 shrink-0 border-2 border-gold text-royal"
                      style={{ accentColor: '#c9a227' }}
                      required
                    />
                    <span className="font-bold text-xl text-royal group-hover:text-gold-dark transition-colors">
                      لا أرغب في الاستمرار
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-lg font-bold text-royal mb-3">ملاحظات للمعلم :</label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gold/40 bg-white text-royal-deep outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 text-lg resize-y min-h-[120px]"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !name || !iqama || !decision}
                  className="w-full bg-royal hover:bg-royal-panel text-white font-bold text-xl py-4 rounded-lg border-2 border-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'جاري الإرسال...' : 'إرسال الاستمارة'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
