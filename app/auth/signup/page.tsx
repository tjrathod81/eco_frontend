"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"


export default function Signup(){

const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const router = useRouter()

const signup = async () => {

const res = await fetch("http://localhost/eco-backend/auth/signup.php",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body: JSON.stringify({name,email,password})
})

const data = await res.json()

if(data.success){
alert("Signup success")
router.push("/user/dashboard")
}else{
alert("Error")
}

}

return(
<div className="flex justify-center items-center h-screen bg-green-100">

<div className="bg-white p-6 rounded shadow w-80">

<h2 className="text-xl text-center mb-3">Signup (User)</h2>

<input placeholder="Name" className="w-full mb-2 p-2 border"
onChange={(e)=>setName(e.target.value)} />

<input placeholder="Email" className="w-full mb-2 p-2 border"
onChange={(e)=>setEmail(e.target.value)} />

<input type="password" placeholder="Password"
className="w-full mb-2 p-2 border"
onChange={(e)=>setPassword(e.target.value)} />

<button onClick={signup}
className="w-full bg-green-700 text-white p-2">
Signup
</button>

<Link href="/auth/login" className="block text-center mt-2 text-green-700">
already have account? login
</Link>

</div>
</div>
)
}