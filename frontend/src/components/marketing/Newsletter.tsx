'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="py-12">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(255,255,255,0.22),transparent_60%)]" aria-hidden />
          <div className="relative mx-auto max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Get 10% off your first order</h2>
            <p className="mt-2 text-white/85">Join the list for new drops, restocks and members-only deals.</p>
            {done ? (
              <p className="mt-6 rounded-full bg-white/20 px-4 py-3 font-medium">Thanks! Check your inbox for your code. 🎉</p>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); if (email.trim()) setDone(true); }}
                className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="h-12 flex-1 rounded-full border-0 px-5 text-ink outline-none ring-2 ring-transparent focus:ring-white"
                />
                <Button type="submit" variant="secondary" size="lg" className="bg-white !text-brand-700 hover:bg-white/90">
                  Subscribe
                </Button>
              </form>
            )}
            <p className="relative mt-3 text-xs text-white/70">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
