'use client';

import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { AuthLayout } from '../../layouts/AuthLayout';
import { trans } from '../../lib/i18n';
import { useNavigate } from '../../lib/navigation';
import { cx } from '../../lib/utils';
import { appName } from '../../nav';

export function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordOpen, setPasswordOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Wire this to your API. It signs in after a short wait so the flow can be tried.
    function submit(event: React.FormEvent): void {
        event.preventDefault();
        setError(null);
        if (!passwordOpen) {
            setPasswordOpen(true);
            return;
        }
        if (password.length < 4) {
            setError(trans('That password is too short.'));
            return;
        }
        setProcessing(true);
        setTimeout(() => navigate('/'), 600);
    }

    return (
        <AuthLayout title={trans('Sign in to :app', { app: appName })}>
            <form noValidate onSubmit={submit}>
                <label htmlFor="email" className="sr-only">
                    {trans('Email address')}
                </label>
                <input
                    id="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    className="au-field"
                    placeholder={trans('you@company.com')}
                    autoComplete="email"
                    required
                />

                <div
                    className={cx(
                        'grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none',
                        passwordOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                    inert={!passwordOpen}
                >
                    <div className="-m-1 min-h-0 overflow-hidden p-1">
                        <div className="pt-3">
                            <label htmlFor="password" className="sr-only">
                                {trans('Password')}
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    type={showPassword ? 'text' : 'password'}
                                    className="au-field pr-11"
                                    placeholder={trans('Password')}
                                    autoComplete="current-password"
                                    aria-invalid={!!error}
                                />
                                <button
                                    type="button"
                                    className="au-icon-btn"
                                    aria-label={showPassword ? trans('Hide password') : trans('Show password')}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                </button>
                            </div>
                            <div className="mt-1.5 flex items-baseline gap-3">
                                <p className="flex-1 text-[12px]/5 text-(--au-danger)">{error}</p>
                                <AppLink href="/forgot-password" className="au-quiet ml-auto shrink-0">
                                    {trans('Forgot your password?')}
                                </AppLink>
                            </div>
                        </div>
                    </div>
                </div>

                <button type="submit" className="au-btn au-btn-primary mt-3" disabled={processing}>
                    {processing && <LoaderCircle className="size-4 animate-spin" />}
                    {passwordOpen ? trans('Sign in') : trans('Continue with email')}
                </button>
            </form>
            <p className="au-foot">
                {trans('New here?')}{' '}
                <AppLink href="/register" className="au-link">
                    {trans('Create an account')}
                </AppLink>
            </p>
        </AuthLayout>
    );
}
