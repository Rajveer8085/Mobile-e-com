'use client';

import { useState } from 'react';
import { AccountShell } from '@/components/account/AccountShell';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectCurrentUser, setUser } from '@/store/slices/authSlice';
import { useChangePasswordMutation, useUpdateProfileMutation } from '@/store/api/accountApi';

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const [updateProfile, { isLoading: savingName }] = useUpdateProfileMutation();
  const [changePassword, { isLoading: savingPw }] = useChangePasswordMutation();

  const [name, setName] = useState(user?.name ?? '');
  const [nameMsg, setNameMsg] = useState<string | null>(null);

  const [pw, setPw] = useState({ current: '', next: '' });
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    setNameMsg(null);
    try {
      const res = await updateProfile({ name }).unwrap();
      dispatch(setUser(res.user));
      setNameMsg('Profile updated ✓');
    } catch {
      setNameMsg('Could not update profile');
    }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    try {
      await changePassword({ currentPassword: pw.current, newPassword: pw.next }).unwrap();
      setPw({ current: '', next: '' });
      setPwMsg({ ok: true, text: 'Password changed ✓' });
    } catch (err) {
      setPwMsg({ ok: false, text: (err as { data?: { message?: string } })?.data?.message ?? 'Could not change password' });
    }
  }

  return (
    <AccountShell title="Profile">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Account details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-ink">Account details</h2>
          <form onSubmit={saveName} className="mt-4 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Full name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className={input} required />
            </label>
            <div>
              <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
              <div className="flex items-center gap-2">
                <input value={user?.email ?? ''} disabled className={`${input} bg-slate-50 text-ink-muted`} />
                {user?.emailVerified ? <Badge tone="success">Verified</Badge> : <Badge tone="warning">Unverified</Badge>}
              </div>
            </div>
            {nameMsg && <p className="text-sm text-brand-700">{nameMsg}</p>}
            <Button type="submit" disabled={savingName}>{savingName ? 'Saving…' : 'Save changes'}</Button>
          </form>
        </section>

        {/* Change password */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-ink">Change password</h2>
          <form onSubmit={savePassword} className="mt-4 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Current password</span>
              <input type="password" value={pw.current} onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))} className={input} required autoComplete="current-password" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">New password</span>
              <input type="password" value={pw.next} onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))} className={input} required minLength={8} autoComplete="new-password" />
            </label>
            {pwMsg && <p className={`text-sm ${pwMsg.ok ? 'text-emerald-600' : 'text-red-600'}`}>{pwMsg.text}</p>}
            <Button type="submit" variant="outline" disabled={savingPw}>{savingPw ? 'Updating…' : 'Update password'}</Button>
          </form>
        </section>
      </div>
    </AccountShell>
  );
}

const input = 'h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100';
