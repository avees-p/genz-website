import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn } = useAuth()
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // This is a stub. Replace with real auth (Auth0, Cognito, Firebase, custom API etc.)
    const ok = await signIn(email, password)
    if (ok) nav('/')
  }

  return (
    <section className="max-w-md">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form onSubmit={submit}>
        <label className="block mb-3">
          <span className="text-sm">Email</span>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 block w-full rounded border p-2" required />
        </label>
        <label className="block mb-3">
          <span className="text-sm">Password</span>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mt-1 block w-full rounded border p-2" required />
        </label>
        <button className="px-4 py-2 rounded bg-teal-500 text-white">Sign in</button>
      </form>
    </section>
  )
}

export default Login