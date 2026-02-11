/**
 * Login route: renders AuthForm in login mode.
 */
import AuthForm from "@/components/AuthForm"

export default function LoginPage() {
  return <AuthForm initialMode="login" />
}
