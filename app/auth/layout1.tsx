"use client"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 to-green-500">
      
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-96 animate-fade-in">
        {children}
      </div>

    </div>
  )
}