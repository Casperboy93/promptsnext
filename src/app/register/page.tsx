/**
 * Register route: renders AuthForm in register mode.
 */
import AuthForm from "@/components/AuthForm"

export default function RegisterPage() {
  return <AuthForm initialMode="register" />
}
