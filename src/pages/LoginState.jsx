import { useContext, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import Input from "../components/Input";
import useInput from "../hooks/useInput";
import { hasMinLength, IsEmail, IsNotEmpty } from "../utils/validations";

export default function Login() {
  const { theme } = useContext(ThemeContext);
  const cardColor = theme === "dark" ? "text-bg-dark" : "text-bg-light";
  const btnColor = theme === "dark" ? "light" : "dark";

  const {
    value: emailValue,
    handleInputBlur: handleEmailBlur,
    handleInputChange: handleEmailChanger,
    hasError: emailHasError,
  } = useInput("", (value) => IsEmail(value) && IsNotEmpty(value));

  const {
    value: passwordValue,
    handleInputBlur: handlePasswordBlur,
    handleInputChange: handlePasswordChanger,
    hasError: passwordHasError,
  } = useInput("", (value) => hasMinLength(value, 5));

  function handleFormSubmit(e) {
    e.preventDefault();
    if (emailHasError || passwordHasError) {
      return;
    }
    console.log(emailValue, passwordValue);
  }

  return (
    <div className="container py-3">
      <div className="row">
        <div className="col-7 mx-auto">
          <div className={`card border ${cardColor}`}>
            <div className="card-header">
              <h1 className="h4 mb-0">Login</h1>
            </div>
            <div className="card-body">
              {emailValue} - {passwordValue}
              <form onSubmit={handleFormSubmit}>
                <Input
                  labelText="Email"
                  id="email"
                  error={emailHasError && "Please enter a valid email address."}
                  name="email"
                  value={emailValue}
                  onChange={handleEmailChanger}
                  onBlur={handleEmailBlur}
                  type="email"
                />

                <Input
                  labelText="Password"
                  id="password"
                  error={
                    passwordHasError &&
                    "Password must be at least 5 characters long."
                  }
                  name="password"
                  value={passwordValue}
                  onChange={handlePasswordChanger}
                  onBlur={handlePasswordBlur}
                  type="password"
                />

                <button className={`btn btn-outline-${btnColor}`}>
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
