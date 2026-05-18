import { Bell, EllipsisVertical } from "lucide-react";
import SearchBar from "../components/SearchBar";
import UserAvatar from "../assets/avatar.jpg";

function Header() {
  return (
    <div className="w-full h-10 flex items-center justify-between gap-5 mb-7 ml-80">
      <SearchBar />
      <div className="w-[35%] h-10 flex items-center gap-5 px-3">
        <Bell className="w-7 h-7 text-muted" />
        <div className="flex items-center gap-2 ">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img
              src={UserAvatar}
              alt="User"
              className="user-avatar w-full h-full object-cover"
            />
          </div>

          <div className="w-full">
            <h3 className="text-sm font-bold leading-tight">John Doe</h3>
            <span className="text-xs font-bold text-muted">CEO</span>
          </div>
        </div>
        <div className="text-right">
          <a href="">
            <EllipsisVertical className="w-7 h-7 text-muted flex-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Header;
