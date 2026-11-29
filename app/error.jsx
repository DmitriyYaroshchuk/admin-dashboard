'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import classes from './error.module.css';

function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={classes.container}>
      <h2>Something went wrong</h2>
      <p className={classes.text}>
        The action could not be completed. Please try again.
      </p>
      <div className={classes.actions}>
        <button className={classes.retry} onClick={() => reset()}>
          Try again
        </button>
        <Link href="/dashboard" className={classes.back}>
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default ErrorPage;
