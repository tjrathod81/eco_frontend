"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const login = async () => {
    if (!role) return alert("Please select a role")
    setLoading(true)

    try {
      const res = await fetch("http://localhost/eco-backend/auth/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role })
      })

      const data = await res.json()

      if (data.success) {
        localStorage.setItem("userId", data.id)
        localStorage.setItem("role", data.role)

        // 
        if (data.role === "admin") {
          router.push("/admin/dashbord")
        } else if (data.role === "member") {
          router.push("/member/dashbord")
        } else if (data.role === "user") {
          router.push("/user/dashboard")
        }
      } else {
        alert("Invalid login credentials for the selected role.")
      }
    } catch (err) {
      alert("Server error. Make sure your PHP backend is running.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center h-screen bg-green-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl text-center mb-3">Login</h2>

        <select className="w-full mb-2 p-2 border" onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="member">Member</option>
          <option value="user">User</option>
        </select>

        <input placeholder="Email" className="w-full mb-2 p-2 border" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full mb-2 p-2 border" onChange={(e) => setPassword(e.target.value)} />

        {/*  */}
        <button 
          onClick={login} 
          disabled={loading}
          className="w-full bg-green-700 text-white p-2 hover:bg-green-800 transition disabled:bg-gray-400">
          {loading ? "Logging in..." : "Login"}
        </button>

        <Link href="/auth/signup" className="block text-center mt-2 text-green-700 text-sm">
          No account? Create one
        </Link>
      </div>
    </div>
  )
}