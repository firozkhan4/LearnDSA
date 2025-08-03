import { Link, Outlet, useLocation } from "react-router"

const dsaTopics = [
  { name: 'Arrays', link: '/arrays' },
  { name: 'Linked Lists', link: '/linked-lists' },
  { name: 'Stacks', link: '/stacks' },
  { name: 'Queues', link: '/queues' },
  { name: 'Hash Tables', link: '/hash-tables' },
  { name: "Sorting", link: "/sorting" },
  { name: 'Searching', link: '/searching' },
  { name: 'Trees', link: '/trees' },
  { name: 'Graphs', link: '/graphs' },
  { name: 'Dynamic Programming', link: '/dynamic-programming' },
  { name: 'Backtracking', link: '/backtracking' },
  { name: 'Divide and Conquer', link: '/divide-and-conquer' },
  { name: 'Bit Manipulation', link: '/bit-manipulation' },
  { name: 'Greedy', link: '/greedy' },
  { name: 'Tries', link: '/tries' },
  { name: 'Segment Trees', link: '/segment-trees' },
]

function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 flex justify-between items-center px-6 py-3 bg-white border-b shadow-sm">
        <Link to="/" className="text-2xl font-bold text-blue-600">Learn DSA</Link>
        <input
          type="text"
          placeholder="Search questions..."
          className="w-60 px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-400"
        />
      </nav>

      <div className="flex flex-1 overflow-hidden border-b">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r p-5 overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">DSA Topics</h2>
          <ul className="space-y-2">
            {dsaTopics.map((topic) => {
              const active = location.pathname === topic.link
              return (
                <li key={topic.name}>
                  <Link
                    to={topic.link}
                    className={`block px-3 py-2 rounded-md font-medium 
                      ${active ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-100'}`}
                  >
                    {topic.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center ">
        <p>&copy; 2025 Learn DSA. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
