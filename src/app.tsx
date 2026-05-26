export default function VigorApp() {
  const stats = [
    {
      title: 'Active Volunteers',
      value: '1,248',
      color: 'bg-blue-500',
    },
    {
      title: 'Emergency Requests',
      value: '87',
      color: 'bg-red-500',
    },
    {
      title: 'Logistics Distributed',
      value: '18,320',
      color: 'bg-orange-500',
    },
    {
      title: 'Vehicles Active',
      value: '42',
      color: 'bg-green-500',
    },
  ]

  const volunteers = [
    {
      name: 'Andi Saputra',
      skill: 'Medical',
      status: 'On Mission',
    },
    {
      name: 'Rina Permata',
      skill: 'SAR',
      status: 'Available',
    },
    {
      name: 'Dewi Kartika',
      skill: 'Logistics',
      status: 'On Standby',
    },
  ]

  const requests = [
    {
      location: 'Semarang',
      request: '100 Tents',
      priority: 'Critical',
    },
    {
      location: 'Demak',
      request: 'Medical Team',
      priority: 'High',
    },
    {
      location: 'Kudus',
      request: 'Clean Water',
      priority: 'Medium',
    },
  ]

  return (
    <div className="min-h-screen bg-[#020817] text-white flex">
      {/* SIDEBAR */}
      <aside className="w-[280px] bg-[#081120] border-r border-white/10 p-6 hidden lg:block">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-wide text-orange-400">
            VIGOR
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Disaster Crisis Command Center
          </p>
        </div>

        <nav className="space-y-3">
          {[
            'Dashboard',
            'Volunteers',
            'Inventory',
            'Dispatch',
            'Live Tracking',
            'Analytics',
            'Reports',
            'Settings',
          ].map((menu) => (
            <button
              key={menu}
              className="w-full text-left px-5 py-4 rounded-2xl bg-white/5 hover:bg-orange-500 transition-all duration-300"
            >
              {menu}
            </button>
          ))}
        </nav>

        <div className="mt-10 bg-red-500/20 border border-red-500/20 rounded-3xl p-5">
          <h2 className="font-bold text-red-400 mb-2">
            Emergency Alert
          </h2>

          <p className="text-sm text-gray-300">
            Flood escalation detected in Central Java region.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto">
        {/* TOPBAR */}
        <header className="h-[90px] border-b border-white/10 bg-[#081120]/80 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
          <div>
            <h1 className="text-3xl font-bold">
              National Disaster Dashboard
            </h1>

            <p className="text-gray-400 text-sm mt-1">
              Real-time monitoring and logistics coordination
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/20">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

              <span className="text-sm text-green-300">
                System Active
              </span>
            </div>

            <img
              src="https://i.pravatar.cc/100"
              className="w-12 h-12 rounded-full border-2 border-orange-400"
            />
          </div>
        </header>

        <div className="p-8">
          {/* STATS */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:scale-[1.02] transition-all"
              >
                <div className={`w-4 h-4 rounded-full ${item.color} mb-5`} />

                <h2 className="text-gray-400 text-sm mb-2">
                  {item.title}
                </h2>

                <p className="text-5xl font-bold">
                  {item.value}
                </p>
              </div>
            ))}
          </section>

          {/* MAIN GRID */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* MAP */}
            <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-2xl font-bold">
                    Live Disaster Monitoring
                  </h2>

                  <p className="text-gray-400 text-sm mt-1">
                    Real-time area tracking and logistics movement
                  </p>
                </div>

                <button className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-2xl font-semibold transition-all">
                  Open Full Map
                </button>
              </div>

              <div className="h-[500px] rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute w-[300px] h-[300px] bg-orange-500/20 blur-[100px] rounded-full" />

                <div className="absolute top-20 left-20 w-5 h-5 rounded-full bg-red-500 animate-ping" />
                <div className="absolute top-40 right-32 w-5 h-5 rounded-full bg-orange-400 animate-ping" />
                <div className="absolute bottom-24 left-40 w-5 h-5 rounded-full bg-green-400 animate-ping" />

                <h3 className="text-3xl font-bold mb-4 text-orange-400">
                  Interactive Tactical Map
                </h3>

                <p className="text-gray-400 max-w-xl text-center">
                  Integrate Google Maps or Leaflet for live GPS tracking,
                  logistics routes, disaster heatmaps, and volunteer movement.
                </p>
              </div>
            </div>

            {/* SIDE PANEL */}
            <div className="space-y-6">
              {/* REQUESTS */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold">
                    Emergency Requests
                  </h2>

                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm">
                    LIVE
                  </span>
                </div>

                <div className="space-y-4">
                  {requests.map((item, index) => (
                    <div
                      key={index}
                      className="bg-white/5 rounded-2xl p-4 border border-white/5"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-lg">
                          {item.location}
                        </h3>

                        <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-full">
                          {item.priority}
                        </span>
                      </div>

                      <p className="text-gray-400 text-sm">
                        {item.request}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* VOLUNTEERS */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
                <h2 className="text-2xl font-bold mb-5">
                  Active Volunteers
                </h2>

                <div className="space-y-4">
                  {volunteers.map((volunteer, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-white/5 rounded-2xl p-4"
                    >
                      <div>
                        <h3 className="font-semibold">
                          {volunteer.name}
                        </h3>

                        <p className="text-sm text-gray-400">
                          {volunteer.skill}
                        </p>
                      </div>

                      <span className="text-xs px-3 py-2 rounded-full bg-green-500/20 text-green-300">
                        {volunteer.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* LOGISTICS SECTION */}
          <section className="mt-8 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  Logistics Monitoring
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Real-time stock distribution and warehouse activity
                </p>
              </div>

              <button className="bg-blue-500 hover:bg-blue-600 px-5 py-3 rounded-2xl font-semibold transition-all">
                Generate Report
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 text-left text-gray-400">
                    <th className="pb-4">Item</th>
                    <th className="pb-4">Warehouse</th>
                    <th className="pb-4">Stock</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Last Updated</th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    {
                      item: 'Emergency Tent',
                      warehouse: 'Semarang Hub',
                      stock: '540',
                      status: 'Safe',
                    },
                    {
                      item: 'Medical Kits',
                      warehouse: 'Demak Hub',
                      stock: '120',
                      status: 'Low Stock',
                    },
                    {
                      item: 'Clean Water',
                      warehouse: 'Kudus Hub',
                      stock: '980',
                      status: 'Safe',
                    },
                  ].map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-white/5"
                    >
                      <td className="py-5 font-medium">
                        {item.item}
                      </td>

                      <td className="py-5 text-gray-400">
                        {item.warehouse}
                      </td>

                      <td className="py-5">
                        {item.stock}
                      </td>

                      <td className="py-5">
                        <span
                          className={`px-3 py-2 rounded-full text-xs ${
                            item.status === 'Low Stock'
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-green-500/20 text-green-300'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="py-5 text-gray-400">
                        2 minutes ago
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
