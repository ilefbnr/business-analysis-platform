"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import TypewriterChatbot from "@/components/ui/typewriter-chatbot"
import { LogIn, TrendingUp, Loader2, Brain, Target, Lightbulb } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  interface LoginResponse {
    access_token: string
  }

  const login = async () => {
    setIsLoading(true)
    setError("")

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("Invalid email or password. Please try again.")
        }
        throw new Error("An error occurred. Please try again later.")
      }

      const data: LoginResponse = await res.json()
      localStorage.setItem("token", data.access_token)

      const meRes = await fetch("http://127.0.0.1:8000/me", {
        headers: { Authorization: `Bearer ${data.access_token}` },
      })

      if (!meRes.ok) {
        throw new Error("Failed to get user information.")
      }

      const userData = await meRes.json()

      if (userData.role === "investor") {
        window.location.href = "/platform"
      } else if (userData.role === "strategist") {
        window.location.href = "/SubmitPage"
      } else {
        setError("Unknown role, please contact support.")
      }
    } catch (err: any) {
      console.error(err)
      setError(err.message || "An error occurred. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login()
  }

  const navigateToHome = () => {
    window.location.href = "/"
  }

  const navigateToRegister = () => {
    window.location.href = "/register"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={navigateToHome} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              PORTALYZE
            </span>
          </button>
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              onClick={navigateToRegister}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Get Started
            </Button>
          </div>
        </nav>
      </header>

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

<main className="relative flex items-center justify-center h-screen px-4 py-4 overflow-hidden -mt-8">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 h-full">
            {/* Left Side - Form Section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center bg-white">
              <div className="max-w-md mx-auto w-full">
                <Card className="shadow-lg bg-white border-gray-200">
                  <CardHeader className="space-y-3">
                    <CardTitle className="flex items-center gap-3 text-2xl text-gray-900">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
                        <LogIn className="h-5 w-5 text-white" />
                      </div>
                      Welcome Back
                    </CardTitle>
                    <CardDescription className="text-base text-gray-600">
                      Sign in to access your professional dashboard
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {error && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                        {error}
                      </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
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
                      </div>

                      <Button
                        type="submit"
                        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Signing In...
                          </>
                        ) : (
                          "Sign In"
                        )}
                      </Button>
                    </form>

                    <div className="text-center pt-4">
                      <p className="text-gray-600">
                        New to PORTALYZE?{" "}
                        <button
                          onClick={navigateToRegister}
                          className="font-semibold text-purple-600 hover:text-purple-700 transition-colors underline"
                        >
                          Create an account
                        </button>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
<div className="relative overflow-hidden flex items-center justify-center p-8 lg:p-12">
  {/* Background Gradient Layer */}
  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800 opacity-80 blur-lg"></div>

  {/* Background Decorative Elements */}
  <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
  <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
  <div className="absolute top-1/2 right-10 w-24 h-24 bg-purple-300/20 rounded-full blur-2xl"></div>

  {/* Foreground Content */}
  <div className="relative z-10 flex flex-col justify-center items-center h-full py-8 space-y-12">
    {/* Header Section */}
    <div className="relative z-10 w-full max-w-md text-center">
      <div className="flex justify-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Target className="h-6 w-6 text-white" />
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Lightbulb className="h-6 w-6 text-white" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Strategic Fintech Advisor</h3>
      <p className="text-purple-100 text-sm">AI-powered business strategy</p>
    </div>

    {/* Typewriter Chatbot */}
    <div className="w-96 h-20">
      <TypewriterChatbot />
    </div>

    {/* Stats Section */}
    
  =
  </div>
</div>

          </div>
        </div>
      </main>
    </div>
  )
}
