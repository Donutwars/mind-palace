const rooms = [
  "Thoughts",
  "Experiments",
  "Dream Archive",
  "Physics",
  "Ideas",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-6xl font-bold mb-10">
        Mind Palace
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rooms.map((room) => (
          <div
            key={room}
            className="border border-zinc-700 p-6 rounded-2xl hover:bg-zinc-900 transition"
          >
            <h2 className="text-2xl">{room}</h2>
          </div>
        ))}
      </div>
    </main>
  )
}