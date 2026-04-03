"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useState } from "react"

export default function Reset(){

const params = useSearchParams()
const email = params.get("email")

const [password,setPassword]=useState("")
const router = useRouter()

const reset = async () => {

const res = await fetch("http://localhost/eco-backend/auth/reset.php",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body: JSON.stringify({email,password})
})

const data = await res.json()

if(data.success){
alert("Password updated")
router.push("/auth/login")
}else{
alert("Error")
}

}

return(
<div className="flex justify-center items-center h-screen">

<div className="bg-white p-6 shadow w-80">

<h2>Reset Password</h2>

<input type="password" placeholder="New Password"
className="w-full mb-2 p-2 border"
onChange={(e)=>setPassword(e.target.value)} />

<button onClick={reset}
className="w-full bg-green-700 text-white p-2">
Update
</button>

</div>
</div>
)
}