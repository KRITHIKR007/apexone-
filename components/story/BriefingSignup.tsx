'use client';

import { useState, type FormEvent } from 'react';

/** Newsletter signup for the ApexOne Studios Briefing (delivered via the same Web3Forms inbox as Contact). */
export default function BriefingSignup({ compact = false }: { compact?: boolean }) {
    const [state, setState] = useState<'idle' | 'sending' | 'done' | 'retry'>('idle');

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        data.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'ff0a4001-5e4f-4bf6-b126-b307852d233d');
        data.append('subject', 'ApexOne Briefing Subscription');
        setState('sending');
        try {
            const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
            setState(res.ok ? 'done' : 'retry');
            if (res.ok) form.reset();
        } catch {
            setState('retry');
        }
    };

    if (state === 'done') {
        return (
            <p role="status" className="text-sm text-growth font-medium">
                Welcome aboard — your first briefing is on its way.
            </p>
        );
    }

    return (
        <form onSubmit={onSubmit} className={`flex ${compact ? 'flex-col' : 'flex-col sm:flex-row'} gap-2 p-1.5 rounded-2xl bg-ink/[0.04] border border-ink/10`}>
            <label className="sr-only" htmlFor={compact ? 'briefing-email-compact' : 'briefing-email'}>Work email</label>
            <input
                id={compact ? 'briefing-email-compact' : 'briefing-email'}
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Enter your work email"
                className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-transparent text-ink placeholder:text-ink/40 focus:outline-none text-sm"
            />
            <button type="submit" disabled={state === 'sending'} className="btn-apex !py-3 !text-sm disabled:opacity-60">
                {state === 'sending' ? 'Subscribing…' : compact ? 'Subscribe Now' : 'Get Access'}
            </button>
            {state === 'retry' && <p className="text-xs text-aurora px-2 pb-1">Let&apos;s try that once more.</p>}
        </form>
    );
}
