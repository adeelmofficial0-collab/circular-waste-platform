import { Link } from "react-router-dom";
import AuthCard from "./components/AuthCard";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import useForm from "../../hooks/useForm";
import { validateLoginForm } from "../../utils/validators";
import { ROUTES } from "../../constants/routes";

const INITIAL_VALUES = { email: "", password: "" };

function LoginPage() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    INITIAL_VALUES,
    validateLoginForm
  );

  const onValid = (formValues) => {
    // TODO: connect to the backend login API
    console.log("Login data:", formValues);
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to classify waste and manage your listings."
      footer={
        <>
          Don't have an account?{" "}
          <Link
            to={ROUTES.register}
            className="font-semibold text-brand-700 hover:underline"
          >
            Register
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" className="w-full">
          Log in
        </Button>
      </form>
    </AuthCard>
  );
}

export default LoginPage;