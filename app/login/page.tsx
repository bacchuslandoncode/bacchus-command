import LoginForm from './LoginForm'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="text-sm font-mono font-bold tracking-widest text-zinc-50 uppercase">
            Bacchus<span className="text-zinc-500">{' //'}</span> CMD
          </span>
          <p className="mt-2 text-xs text-zinc-500">Sign in to your account</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
