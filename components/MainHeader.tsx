// components/MainHeader.tsx
"use client"
import Link from "next/link"
import { useEffect, useState } from "react"

const MainHeader = () => {
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    const savedRole = localStorage.getItem("role")
    setRole(savedRole)
  }, [])

  const logout = () => {
    localStorage.clear()
    window.location.href = "/auth/login"
  }

  const navItems = () => {
    if (role === "admin") {
      return [
        { name: "Home", href: "/admin/dashbord" },
        { name: "Awareness", href: "/awareness" },
        { name: "Education", href: "/education" },
      ]
    } else if (role === "member") {
      return [
        { name: "Home", href: "/member/dashbord" },
        { name: "Education", href: "/education" },
        { name: "Awareness", href: "/awareness" },
      ]
    } else if (role === "user") {
      return [
        { name: "Home", href: "/user/dashboard" },
        { name: "Education", href: "/education" },
        { name: "Awareness", href: "/awareness" },
        { name: "Report Incident", href: "/report" },
      ]
    } else {
      return []
    }
  }

  return (
    <header className="flex justify-between items-center p-5 bg-white shadow-md sticky top-0 z-50">
      <div className="text-2xl font-bold text-green-700">
        EcoSafe <span className="text-amber-600">Bharat</span>
      </div>

      <nav className="hidden md:flex gap-8 font-medium text-gray-600">
        {navItems().map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-green-600">
            {item.name}
          </Link>
        ))}

        {role ? (
          <button onClick={logout} className="hover:text-green-600">
            Logout
          </button>
        ) : (
          <Link href="/auth/login" className="hover:text-green-600">
            Login
          </Link>
        )}
      </nav>

      <Link
        href="/user/profile"
        className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition"
      >
        Profile
      </Link>
    </header>
  )
}

export default MainHeader