import { Link, SignInForm, UsersIcon } from '@lithium-design/ui'

/** Provider or email */
export default function SignInFormProvidersExample() {
  return <SignInForm description="Welcome back." providers={[{ id: 'sso', label: 'Continue with your company', icon: <UsersIcon /> }]} forgotHref="#forgot" footer={<>New here? <Link href="#join">Create an account</Link></>} />
}
