import { Outlet, NavLink } from 'react-router-dom';
import { MENU_ITEMS } from './Constants/menuData.js';
import ButtonLogout from './ButtonLogout.jsx';


const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen  bg-gray-100">
      {/* SIDEBAR (KIRI) */}
      <aside className="w-64 bg-[#1e293b] text-gray-300 flex flex-col">
        <div className="p-6 text-white font-bold text-xl flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-md"></div> SCHOOL
        </div>
        
        <nav className="flex-1  space-y-2 justify-between flex flex-col">
            <div className='flex flex-col gap-1 px-4'>

          {MENU_ITEMS.map((item) => (
            <NavLink 
              key={item.id}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 p-3 rounded-lg transition-all ${
                  isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'
                }`
              }
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
            </div>
            <div className="flex  items-center mt-4 pt-4 ">
            <ButtonLogout />
            </div>
        </nav>
      </aside>

      {/* AREA KONTEN (KANAN) */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-bold text-gray-800">Admin</p>
            <p className="text-gray-500 text-xs">Jason Statham</p>
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden border">
            <img src="https://ui-avatars.com/api/?name=Jason+Statham" alt="profile" />
          </div>
        </header>

        {/* Isi Halaman yang Berubah-ubah */}
        <div className="p-8 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;