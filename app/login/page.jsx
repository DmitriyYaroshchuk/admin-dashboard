import classes from '@/app/components/login/login.module.css';
import LoginForm from '@/app/components/login/loginForm/loginForm';

function LoginPage() {
  return (
    <div className={classes.container}>
      <LoginForm />
    </div>
  );
}
export default LoginPage;
