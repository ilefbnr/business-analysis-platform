import * as React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { User, Loader2 } from "lucide-react"

interface LogoutButtonProps {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
  showIcon?: boolean
  children?: React.ReactNode
}

export default function LogoutButton({
  variant = "outline",
  size = "sm",
  className = "",
  showIcon = true,
  children,
}: LogoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleLogout = async () => {
    setIsLoading(true)

    try {
      const token = localStorage.getItem("token")

      if (token) {
        try {
          await fetch("http://127.0.0.1:8000/logout", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          })
        } catch (error) {
          // Continue with logout even if API call fails
          console.warn("Logout API call failed:", error)
        }
      }

      // Clear token from localStorage
      localStorage.removeItem("token")

      // Clear any other auth-related data if needed
      localStorage.removeItem("user")
      localStorage.removeItem("userRole")

      // Redirect to login page
      window.location.href = "/login"
    } catch (error) {
      console.error("Logout error:", error)
      // Even if there's an error, clear local storage and redirect
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      localStorage.removeItem("userRole")
      window.location.href = "/login"
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button variant={variant} size={size} onClick={handleLogout} disabled={isLoading} className={className}>
      {isLoading ? (
        <>
          <Loader2 className={`${showIcon ? "mr-2" : ""} h-4 w-4 animate-spin`} />
          {children || "Signing out..."}
        </>
      ) : (
        <>
          {showIcon && <User className="mr-2 h-4 w-4" />}
          {children || "Logout"}
        </>
      )}
    </Button>
  )
}