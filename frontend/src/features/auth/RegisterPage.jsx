import AuthCard from "./components/AuthCard";
import AuthFooterLink from "./components/AuthFooterLink";
import AccountTypeSelector from "./components/AccountTypeSelector";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import useForm from "../../hooks/useForm";
import { validateRegisterForm } from "../../utils/validators";
import { ROUTES } from "../../constants/routes";
import {
  ACCOUNT_TYPES,
  DEFAULT_ACCOUNT_TYPE,
} from "../../constants/accountTypes";

const INITIAL_VALUES = {
  accountType: DEFAULT_ACCOUNT_TYPE,
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

function RegisterPage() {
  const { values, errors, handleChange, handleSubmit } = useForm(
    INITIAL_VALUES,
    validateRegisterForm
  );

  const selectedType = ACCOUNT_TYPES.find(
    (type) => type.value === values.accountType
  );

  const onValid = (formValues) => {
    // TODO: connect to the backend register API
    console.log("Register data:", formValues);
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join as an individual or an organization."
      footer={
        <AuthFooterLink
          text="Already have an account?"
          to={ROUTES.login}
          linkLabel="Log in"
        />
      }
    >
      <form onSubmit={handleSubmit(onValid)} noValidate className="space-y-4">
        <AccountTypeSelector
          options={ACCOUNT_TYPES}
          value={values.accountType}
          onChange={handleChange}
        />
        <Input
          label={selectedType.nameLabel}
          name="name"
          placeholder={selectedType.namePlaceholder}
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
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
          label="Phone"
          name="phone"
          type="tel"
          placeholder="03XX XXXXXXX"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          label="Confirm password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}

export default RegisterPage;