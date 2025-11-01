export default function ProtectedPage() {
  return (
    <div className="flex flex-col items-center gap-y-4">
      <h1 className="text-2xl font-bold">Protected Page</h1>
      <p>You’re logged in — access granted.</p>
    </div>
  )
}