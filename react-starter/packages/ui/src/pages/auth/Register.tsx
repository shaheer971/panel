'use client';

import { AppLink } from '../../components/AppLink';
import { AuthLayout } from '../../layouts/AuthLayout';
import { trans } from '../../lib/i18n';
import { useNavigate } from '../../lib/navigation';

export function RegisterPage() {
    const navigate = useNavigate();

    return (
        <AuthLayout title={trans('Create your account')} description={trans('Free to start. No card needed.')}>
            <form
                className="flex flex-col gap-3"
                onSubmit={(event) => {
                    event.preventDefault();
                    navigate('/');
                }}
            >
                <label htmlFor="name" className="sr-only">
                    {trans('Name')}
                </label>
                <input id="name" className="au-field" placeholder={trans('Your name')} autoComplete="name" />
                <label htmlFor="email" className="sr-only">
                    {trans('Email address')}
                </label>
                <input id="email" type="email" className="au-field" placeholder={trans('you@company.com')} autoComplete="email" />
                <label htmlFor="password" className="sr-only">
                    {trans('Password')}
                </label>
                <input id="password" type="password" className="au-field" placeholder={trans('Password')} autoComplete="new-password" />
                <button type="submit" className="au-btn au-btn-primary">
                    {trans('Create account')}
                </button>
            </form>
            <p className="au-foot">
                {trans('Already have an account?')}{' '}
                <AppLink href="/login" className="au-link">
                    {trans('Sign in')}
                </AppLink>
            </p>
        </AuthLayout>
    );
}
