"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/components/login"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div
      className="max-w-sm flex flex-col items-center"
      data-testid="register-page"
    >
      <h1 className="text-3xl font-bold font-outfit uppercase mb-2 text-[#2AB1AF]">
        Join Suprameds
      </h1>
      <p className="text-center text-base-regular text-ui-fg-subtle mb-4 font-inter">
        Create your member profile to access exclusive offers and manage your orders.
      </p>
      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex flex-col w-full gap-y-4">
          <Input
            label="First name"
            name="first_name"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
            className="h-12 border-ui-border-base focus:border-[#2AB1AF] rounded-lg"
          />
          <Input
            label="Last name"
            name="last_name"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
            className="h-12 border-ui-border-base focus:border-[#2AB1AF] rounded-lg"
          />
          <Input
            label="Email"
            name="email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
            className="h-12 border-ui-border-base focus:border-[#2AB1AF] rounded-lg"
          />
          <Input
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
            className="h-12 border-ui-border-base focus:border-[#2AB1AF] rounded-lg"
          />
          <Input
            label="Password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
            className="h-12 border-ui-border-base focus:border-[#2AB1AF] rounded-lg"
          />
        </div>
        <ErrorMessage error={message} data-testid="register-error" />
        <span className="text-center text-ui-fg-base text-small-regular mt-6 font-inter text-xs text-opacity-70">
          By creating an account, you agree to Suprameds&apos;{" "}
          <LocalizedClientLink
            href="/content/privacy-policy"
            className="underline text-[#2AB1AF]"
          >
            Privacy Policy
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink
            href="/content/terms-of-use"
            className="underline text-[#2AB1AF]"
          >
            Terms of Use
          </LocalizedClientLink>
          .
        </span>
        <SubmitButton className="w-full mt-6 h-12 bg-[#D9531E] hover:bg-[#c04819] text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg" data-testid="register-button">
          Join
        </SubmitButton>
      </form>
      <span className="text-center text-ui-fg-base text-small-regular mt-8">
        Already a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline text-[#2AB1AF] hover:text-[#1D8CD7] font-semibold transition-colors"
        >
          Sign in
        </button>
        .
      </span>
    </div>
  )
}

export default Register
