"use client"

import { useEffect, useState } from "react"

export default function Profile() {
  const [name, setName] = useState("")
  const [dob, setDob] = useState("")
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [profile_pic, setProfilePic] = useState("")
  const [fileName, setFileName] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const id = localStorage.getItem("userId")
    if (!id) return

    fetch("http://localhost/eco-backend/auth/getProfile.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setName(data.user.name || "")
          setDob(data.user.dob || "")
          setAddress(data.user.address || "")
          setPhone(data.user.phone || "")
          setProfilePic(data.user.profile_pic || "")
        }
      })
      .catch(err => console.error("Fetch error:", err))
  }, [])

  const save = async () => {
    setLoading(true)
    try {
      const id = localStorage.getItem("userId")
      if (!id) {
        alert("User not logged in")
        return
      }

      const res = await fetch("http://localhost/eco-backend/auth/saveProfile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, dob, address, phone, profile_pic }),
      })

      const data = await res.json()

      if (data.success) {
        alert("Profile updated successfully!")
      } else {
        alert("Error: " + (data.error || "Unknown error"))
      }
    } catch (err) {
      console.error(err)
      alert("Network error: Could not save profile. Check if PHP file is accessible.")
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => setProfilePic(reader.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <div className="min-h-screen bg-[#A3B18A] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-[380px] p-6 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-[#344E41] mb-5">My Profile</h2>

        {/* PROFILE IMAGE */}
        <div className="flex flex-col items-center mb-4">
          <img
            src={profile_pic || "https://via.placeholder.com/100"}
            alt="Profile"
            className="w-24 h-24 rounded-full mb-3 object-cover border-2 border-[#A3B18A]"
          />
          <label className="bg-[#A3B18A] text-[#344E41] px-4 py-2 rounded-full cursor-pointer text-sm font-medium hover:bg-[#8da071] transition">
            Choose Profile Photo
            <input type="file" hidden onChange={handleFileChange} accept="image/*" />
          </label>
          {fileName && <p className="text-xs text-gray-500 mt-2">{fileName}</p>}
        </div>

        {/* INPUTS */}
        <div className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full p-3 rounded-full border outline-none focus:ring-2 focus:ring-green-400" />
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full p-3 rounded-full border outline-none focus:ring-2 focus:ring-green-400" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="w-full p-3 rounded-full border outline-none focus:ring-2 focus:ring-green-400" />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="w-full p-3 rounded-full border outline-none focus:ring-2 focus:ring-green-400" />
        </div>

        <button 
          onClick={save} 
          disabled={loading}
          className="w-full bg-[#344E41] text-white p-3 mt-5 rounded-full hover:bg-green-800 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>

        <p className="text-center mt-4">
          <a href="/auth/forgot" className="text-sm text-green-700 hover:underline">Forgot / Reset Password?</a>
        </p>
      </div>
    </div>
  )
}