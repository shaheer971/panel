'use client';

import { useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { AuthLayout } from '../../layouts/AuthLayout';
import { trans } from '../../lib/i18n';

export function ForgotPasswordPage() {
    const [sent, setSent] = useState(false);

    return (
        <AuthLayout title={trans('Reset your password')} description={trans('We’ll email you a link to choose a new one.')}>
            {sent ? (
                <div className="au-notice">{trans('If that address has an account, a link is on its way.')}</div>
            ) : (
                <form
                    className="flex flex-col gap-3"
                    onSubmit={(event) => {
                        event.preventDefault();
                        setSent(true);
                    }}
                >
                    <label htmlFor="email" className="sr-only">
                        {trans('Email address')}
                    </label>
                    <input id="email" type="email" className="au-field" placeholder={trans('you@company.com')} autoComplete="email" />
                    <button type="submit" className="au-btn au-btn-primary">
                        {trans('Email me a link')}
                    </button>
                </form>
            )}
            <p className="au-foot">
                <AppLink href="/login" className="au-link">
                    {trans('Back to sign in')}
                </AppLink>
            </p>
        </AuthLayout>
    );
}
