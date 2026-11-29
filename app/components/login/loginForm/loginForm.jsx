'use client';

import { useFormState } from 'react-dom';
import { authenticate } from '@/app/lib/actions';
import classes from '../login.module.css';

function LoginForm() {
  const [error, formAction] = useFormState(authenticate, undefined);

  return (
    <form action={formAction} className={classes.form}>
      <h1>Login</h1>
      <input
        type="text"
        placeholder="username"
        name="username"
        aria-label="Username"
        autoComplete="username"
        required
      />
      <input
        type="password"
        placeholder="password"
        name="password"
        aria-label="Password"
        autoComplete="current-password"
        required
      />
      <button type="submit">Login</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
export default LoginForm;
