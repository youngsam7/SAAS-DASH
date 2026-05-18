// import { Link } from "react-router";
import { useState, Link } from "react";
import {
  Kanban,
SquareChevronLeft,
  Gauge,
  CircleDollarSign,
  MessageCircle,
  Settings,
  CircleQuestionMark,
  Sun,
} from "lucide-react";
import Logo from "../assets/logo.png";

// Left nav
function Sidebar() {
 const [collapsed, setCollapsed] = useState(true)

  return (
    <nav className="sidebar bg-sidebar w-[30%] p-5 shadow-card fixed start-0 top-0  h-screen">
      <div className="logo flex items-center justify-between">
        <img src={Logo} alt="SAAS Dash" className="logo" />

        <SquareChevronLeft className="w-5 h-5 text-muted" />
      </div>

      {/* Menu */}
      <ul className="menu relative mt-4 py-8 h-full">
        <li className="nav-item active flex items-center p-3">
          <Gauge className="icon w-5 h-5" />
          <a href="#" className="nav-link px-3">
            Dashboard
          </a>
        </li>
        <li className="nav-item flex items-center p-3">
          <CircleDollarSign className="icon w-5 h-5" />
          <a href="#" className="nav-link px-3">
            Products
          </a>
        </li>
        <li className="nav-item flex items-center p-3">
          <MessageCircle className="icon w-5 h-5" />
          <a href="#" className="nav-link px-3">
            Conversations
          </a>
        </li>
        <li className="line my-7"></li>
        <li className="nav-item flex items-center p-3">
          <Settings className="icon w-5 h-5" />
          <a href="#" className="nav-link px-3">
            Setting
          </a>
        </li>
        <li className="nav-item flex items-center p-3">
          <CircleQuestionMark className="icon w-5 h-5" />
          <a href="#" className="nav-link px-3">
            Help Center
          </a>
        </li>

        <li className="absolute flex items-center justify-between w-full bottom-20">
          <div className="">
            <Sun className="icon w-5 h-5" />
            <a href="#" className="nav-link px-3"></a>
          </div>
          <div className="mode-toggler relative bg-success">
            <span className="switcher absolute start-0 bg-primary px-4"></span>
          </div>
        </li>
      </ul>
    </nav>


      

    
  );
}

export default Sidebar;



