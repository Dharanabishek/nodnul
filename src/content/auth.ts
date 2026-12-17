/**
 * Centralized copy for authentication pages (/signup, /login, /forgot-password, /reset-password).
 */
export const authContent = {
  signup: {
    metadata: {
      title: "Sign up",
      description: "Create a Nodnul account to manage your service requests.",
    },
    heading: "Create your account",
    subheading:
      "Sign up to submit and track website, mobile app, or automation requests.",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Enter your name",
    companyLabel: "Company (optional)",
    companyPlaceholder: "Acme Inc.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Create a password",
    passwordHint: "Use at least 8 characters.",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Confirm your password",
    mismatchError: "Passwords do not match.",
    minLengthError: "Password must be at least 8 characters.",
    submitLabel: "Create account",
    submittingLabel: "Creating account...",
    oauthDivider: "or sign up with",
    googleButtonLabel: "Continue with Google",
    successMessage:
      "Check your email to verify your address before accessing your dashboard.",
    alreadyHaveAccount: "Already have an account?",
    loginLinkLabel: "Sign in",
  },
  login: {
    metadata: {
      title: "Log in",
      description: "Log in to your Nodnul account.",
    },
    heading: "Sign in to your account",
    subheading: "Welcome back to Nodnul.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    rememberMeLabel: "Remember me",
    submitLabel: "Sign in",
    submittingLabel: "Signing in...",
    oauthDivider: "or continue with",
    googleButtonLabel: "Continue with Google",
    forgotPasswordLabel: "Forgot password?",
    noAccountText: "New here?",
    signupLinkLabel: "Create an account",
    verifyNotice:
      "Please verify your email address using the link we sent you before opening the dashboard.",
    callbackError:
      "That verification or reset link could not be confirmed. Please try again.",
    unverifiedError:
      "Your email address is not verified yet. Check your inbox for the verification link.",
  },
  forgotPassword: {
    metadata: {
      title: "Forgot password",
      description: "Request a password reset link for your Nodnul account.",
    },
    heading: "Reset your password",
    subheading:
      "Enter your email address and we will send you a link to set a new password.",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    submitLabel: "Send reset link",
    submittingLabel: "Sending link...",
    successMessage:
      "If an account exists for that email, a password reset link is on its way.",
    backToLoginLabel: "Back to log in",
  },
  resetPassword: {
    metadata: {
      title: "Set new password",
      description: "Choose a new password for your Nodnul account.",
    },
    heading: "Set a new password",
    subheading: "Choose a new password (at least 8 characters) for your account.",
    passwordLabel: "New password",
    confirmPasswordLabel: "Confirm new password",
    submitLabel: "Update password",
    submittingLabel: "Updating password...",
    mismatchError: "Passwords do not match.",
    minLengthError: "Password must be at least 8 characters.",
    successMessage: "Your password has been updated. You can now continue to your dashboard.",
    dashboardLinkLabel: "Go to dashboard",
  },
} as const;
