import React, { useState, useEffect } from "react";
import {
  ModalOverlay,
  ModalBox,
  Title,
  Label,
  Input,
  Button,
  ErrorText,
  FooterText
} from "../../styles/Modal/SignUpModal.styled";

const RULES = {
  username: {
    required: true,
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_]+$/,
    messages: {
      required: "Username is required",
      minLength: "At least 3 characters",
      maxLength: "Max 20 characters",
      pattern: "Only letters, numbers and _",
    },
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    messages: {
      required: "Email is required",
      pattern: "Enter a valid email",
    },
  },
  password: {
    required: true,
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    messages: {
      required: "Password is required",
      minLength: "At least 8 characters",
      pattern: "Must contain uppercase, lowercase and a number",
    },
  },
};

function validateField(name, value) {
  const rule = RULES[name];
  if (!rule) return "";

  if (rule.required && !value.trim()) return rule.messages.required;
  if (rule.minLength && value.length < rule.minLength) return rule.messages.minLength;
  if (rule.maxLength && value.length > rule.maxLength) return rule.messages.maxLength;
  if (rule.pattern && !rule.pattern.test(value)) return rule.messages.pattern;

  return "";
}

const INITIAL_FORM  = { username: "", email: "", password: "" };
const INITIAL_ERRORS = { username: "", email: "", password: "" };
const INITIAL_TOUCHED = { username: false, email: false, password: false };

export default function SignUpModal({ onClose }) {
  const [form, setForm]       = useState(INITIAL_FORM);
  const [errors, setErrors]   = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const newErrors = {
      username: validateField("username", form.username),
      email:    validateField("email",    form.email),
      password: validateField("password", form.password),
    };
    setErrors(newErrors);
    setTouched({ username: true, email: true, password: true });

    const isValid = Object.values(newErrors).every(e => !e);
    if (isValid) {
      console.log("Submit:", form);
      onClose();
    }
  };

  const isFormValid = Object.keys(RULES).every(
    name => !validateField(name, form[name])
  );

  return (
    <ModalOverlay onClick={onClose}>
      <ModalBox
        as="form"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        noValidate
      >
        <Title>Sign up</Title>

        {["username", "email", "password"].map((field) => (
          <React.Fragment key={field}>
            <Label htmlFor={field}>
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </Label>
            <Input
              id={field}
              name={field}
              type={field === "password" ? "password" : field === "email" ? "email" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              onBlur={handleBlur}
              $error={!!(touched[field] && errors[field])}
              aria-describedby={errors[field] ? `${field}-error` : undefined}
              autoComplete={field === "password" ? "new-password" : field}
            />
            {touched[field] && errors[field] && (
              <ErrorText id={`${field}-error`} role="alert">
                {errors[field]}
              </ErrorText>
            )}
          </React.Fragment>
        ))}

        <Button type="submit" disabled={submitted && !isFormValid}>
          Sign up
        </Button>

        <FooterText>
          Already have an account? <span>Log In</span>
        </FooterText>
      </ModalBox>
    </ModalOverlay>
  );
}