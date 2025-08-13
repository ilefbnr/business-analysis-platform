"use client"

import type React from "react"
import { useState } from "react"
import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Label } from "../components/ui/label"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import TypewriterChatbot from "../components/ui/typewriter-chatbot"
import { UserPlus, TrendingUp, Loader2, Users, BarChart3, Check, Brain, Target, Lightbulb } from "lucide-react"
import axios from "axios"

interface RegisterResponse {
  email: string
}

const Register: React.FC = () => {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [role, setRole] = useState<string>("investor")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")
  const [showSuccess, setShowSuccess] = useState<boolean>(false)
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false)

  const register = async () => {
    if (!acceptTerms) {
      setError("Please accept the terms of service and privacy policy.")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const res = await axios.post<RegisterResponse>(
        "http://127.0.0.1:8000/register",
        {
          email: email,
          password: password,
          role: role,
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      )
      setShowSuccess(true)
      // Reset form
      setEmail("")
      setPassword("")
      setRole("investor")
      setAcceptTerms(false)
    } catch (err: any) {
      if (err.response?.data?.detail) {
        setError(err.response.data.detail)
      } else {
        setError("An unexpected error occurred. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (showSuccess) {
    window.location.href = "/login"
    return null
  }

  return (
    <>
      <Helmet>
        <title>Create Account — PORTALYZE</title>
        <meta
          name="description"
          content="Join PORTALYZE's professional fintech strategy platform. Connect with experts and access advanced analytics."
        />
        <link rel="canonical" href="/register" />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              PORTALYZE
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-purple-600">
                Sign in
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-40 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <main className="relative min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center justify-center min-h-[700px]">
            {/* Left Side - Form Section */}
            <div className="p-4 lg:p-6 flex flex-col justify-center bg-white overflow-y-auto">

              <div className="max-w-sm mx-auto w-full">
                <Card className="shadow-lg bg-white border-gray-200">
                  <CardHeader className="space-y-3">
                    <CardTitle className="flex items-center gap-3 text-2xl text-gray-900">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      Join PORTALYZE
                    </CardTitle>
                    <CardDescription className="text-base text-gray-600">
                      Start your professional fintech strategy journey
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {error && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                        {error}
                      </div>
                    )}

                    <form
                      className="space-y-6"
                      onSubmit={(e) => {
                        e.preventDefault()
                        register()
                      }}
                    >
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-base text-gray-700">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-12 text-base border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="password" className="text-base text-gray-700">
                          Password
                        </Label>
                        <Input
                          id="password"
                          type="password"
                          required
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 text-base border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                        />
                        <p className="text-sm text-gray-500">Minimum 8 characters with letters and numbers</p>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-base text-gray-700">Account Type</Label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setRole("investor")}
                            className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                              role === "investor"
                                ? "border-purple-500 bg-purple-50 shadow-md"
                                : "border-gray-200 hover:border-purple-300"
                            }`}
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <Users
                                className={`h-5 w-5 ${role === "investor" ? "text-purple-600" : "text-gray-500"}`}
                              />
                              <span
                                className={`font-semibold ${role === "investor" ? "text-purple-600" : "text-gray-900"}`}
                              >
                                Investor
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">Transform your fintech idea into a strategy</p>
                          </button>

                          <button
                            type="button"
                            onClick={() => setRole("strategist")}
                            className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                              role === "strategist"
                                ? "border-purple-500 bg-purple-50 shadow-md"
                                : "border-gray-200 hover:border-purple-300"
                            }`}
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <BarChart3
                                className={`h-5 w-5 ${role === "strategist" ? "text-purple-600" : "text-gray-500"}`}
                              />
                              <span
                                className={`font-semibold ${role === "strategist" ? "text-purple-600" : "text-gray-900"}`}
                              >
                                Idea Holder
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">Help entrepreneurs build winning strategies</p>
                          </button>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => setAcceptTerms(!acceptTerms)}
                          className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                            acceptTerms ? "bg-purple-500 border-purple-400" : "border-gray-300 hover:border-purple-400"
                          }`}
                        >
                          {acceptTerms && <Check className="h-3 w-3 text-white" />}
                        </button>
                        <div className="text-sm text-gray-600 leading-relaxed">
                          I agree to the{" "}
                          <a href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                            Privacy Policy
                          </a>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Creating Account...
                          </>
                        ) : (
                          "Create Account"
                        )}
                      </Button>
                    </form>

                    <div className="text-center pt-4">
                      <p className="text-gray-600">
                        Already have an account?{" "}
                        <Link
                          to="/login"
                          className="font-semibold text-purple-600 hover:text-purple-700 transition-colors"
                        >
                          Sign in
                        </Link>
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Badge */}
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-gray-600">Enterprise-grade security</span>
                  </div>
                </div>
              </div>
            </div>

          
          </div>
        </div>
      </main>
    </>
  )
}

export default Register
