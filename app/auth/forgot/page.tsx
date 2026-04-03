"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Forgot(){

const [email,setEmail]=useState("")
const router = useRouter()

const check = async () => {

const res = await fetch("http://localhost/eco-backend/auth/forgot.php",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body: JSON.stringify({email})
})

const data = await res.json()

if(data.success){
router.push(`/auth/reset?email=${email}`)
}else{
alert("Email not found")
}

}

return(
<div className="flex justify-center items-center h-screen">

<div className="bg-white p-6 shadow w-80">

<h2>Forgot Password</h2>

<input placeholder="Email" className="w-full mb-2 p-2 border"
onChange={(e)=>setEmail(e.target.value)} />

<button onClick={check}
className="w-full bg-green-700 text-white p-2">
Next
</button>

</div>
</div>
)
}