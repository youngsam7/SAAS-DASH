import { useState } from 'react'
import {
  SquareChevronLeft,
  Gauge,
  CircleDollarSign,
  MessageCircle,
  Settings,
  CircleQuestionMark,
  Sun,
} from "lucide-react";

function SidebarTesting() {
 const [collapsed, setCollapsed] = useState();

  return (
    <div className='page flex bg-blue-200 w-full min-h-screen'>
      <aside className={`aside fixed start-0 top-0 bg-gray-300 h-full transition-all duration-700 ${collapsed ? "W-20" : "W-64"} bg-gray-400`}>
        {/* Toggle Button */}
        <button className="" onClick={() => setCollapsed(!collapsed)}>Toggle</button>

        <div className="flex items-center gap-3 p-4">
          <Gauge />
          {!collapsed && <span>Dashboard</span>}
        </div>        
      </aside>

      <main className={`flex-1 transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-46'}`}>
          
          <p className='mb-100 pb-100'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure nostrum veniam optio eligendi, aut assumenda hic dolores quas est ut magnam voluptate animi veritatis quae vitae laudantium debitis earum quod quidem sint doloremque architecto officiis expedita? Facilis et officiis accusantium, soluta fugit est delectus iure provident? Temporibus impedit sapiente non?</p>
          <p className='mt-100 pt-100'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure nostrum veniam optio eligendi, aut assumenda hic dolores quas est ut magnam voluptate animi veritatis quae vitae laudantium debitis earum quod quidem sint doloremque architecto officiis expedita? Facilis et officiis accusantium, soluta fugit est delectus iure provident? Temporibus impedit sapiente non?</p>
        </main>
    </div>
  )
}

export default SidebarTesting
