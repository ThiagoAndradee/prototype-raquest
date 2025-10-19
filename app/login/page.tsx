"use client"
import { useState } from "react"
import type React from "react"
import { useRouter } from "next/navigation"
import { Logo } from "../../components/atoms/Logo"

export default function LoginPage() {
  const [email, setEmail] = useState("test@raquest.com")
  const [password, setPassword] = useState("SecurePass2024!")
  const [tenant, setTenant] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSSOLoading, setIsSSOLoading] = useState(false)
  const router = useRouter()

  const tenantOptions = ["RAQUEST Intermediary Bank", "RAQUEST Foreign Bank", "RAQUEST Reporting Bank"]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Arjun Reddy",
        email: email || "arjun.reddy@raquest.com",
        role: "Operational User",
        tenant: tenant || tenantOptions[0],
      }),
    )
    setIsLoading(false)
    router.push("/")
  }

  const handleSSOLogin = async () => {
    setIsSSOLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Arjun Reddy",
        email: "arjun.reddy@raquest.com",
        role: "Operational User",
        tenant: tenant || tenantOptions[0],
      }),
    )
    setIsSSOLoading(false)
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-[#F9FCFF] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* CARD CONTAINER */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* LEFT : FORM AREA */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 lg:px-14 py-12 space-y-8">
          {/* Logo */}
          <div className="-ml-3">
            <Logo variant="color" className="h-10 w-auto" />
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-6 pl-8">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="peer w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                  placeholder="test@raquest.com"
                  required
                />
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="peer w-full px-4 py-3 pl-12 pr-12 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                  placeholder="••••••••••••••"
                  required
                />
                {/* Lock icon */}
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                {/* Reveal / hide */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm7 0c-1.274-4.057-5.064-7-9.542-7-4.477 0-8.268 2.943-9.542 7 1.274 4.057 5.065 7 9.542 7 4.477 0 8.268-2.943 9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Tenant */}
            <div>
              <label htmlFor="tenant" className="block text-sm font-medium text-gray-700 mb-2">
                Tenant
              </label>
              <div className="relative">
                <select
                  id="tenant"
                  value={tenant}
                  onChange={(e) => setTenant(e.target.value)}
                  className="peer w-full px-4 py-3 pl-12 pr-10 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition appearance-none"
                  required
                >
                  <option value="">Select your tenant</option>
                  {tenantOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {/* Building icon */}
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                {/* Dropdown arrow */}
                <svg
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => alert("Forgot password functionality would be implemented here")}
                className="text-sm text-blue-600 hover:text-blue-500 font-medium"
              >
                Forgot password?
              </button>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative mt-8 pl-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* SSO Button */}
          <button
            onClick={handleSSOLogin}
            disabled={isSSOLoading || !tenant}
            className="mt-5 w-full inline-flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition pl-12"
          >
            {isSSOLoading ? (
              <div className="w-5 h-5 border-2 border-gray-400/30 border-t-gray-400 rounded-full animate-spin" />
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-500 mr-2">
                  <path
                    d="M8 16.5C8.27614 16.5 8.5 16.2761 8.5 16C8.5 15.7239 8.27614 15.5 8 15.5C7.72386 15.5 7.5 15.7239 7.5 16C7.5 16.2761 7.72386 16.5 8 16.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 2H22V7H19V10H16V12L13.7 14.3C14.0883 15.58 14.0377 16.9531 13.5563 18.2011C13.0749 19.449 12.1902 20.5004 11.0429 21.188C9.89562 21.8757 8.55142 22.1603 7.22386 21.9965C5.89631 21.8328 4.66153 21.2301 3.7157 20.2843C2.76986 19.3385 2.1672 18.1037 2.00346 16.7761C1.83972 15.4486 2.12429 14.1044 2.81195 12.9571C3.49962 11.8097 4.55095 10.9251 5.79893 10.4437C7.04691 9.96231 8.41997 9.91172 9.69999 10.3L18 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Login with SSO
              </>
            )}
          </button>

          {/* Footer */}
          <div className="pt-8 text-center text-xs text-gray-500">
            <div className="flex justify-between items-center max-w-sm mx-auto lg:mx-0">
              <span>Copyright © 2025 Halvotec GmbH</span>
              <button className="hover:text-gray-700 right-0">Privacy Policy</button>
            </div>
          </div>
        </div>

        {/* RIGHT : HERO IMAGE */}
        <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
          <img
            src="/images/login-hero.png"
            alt="Master the complexity of German tax reporting"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
