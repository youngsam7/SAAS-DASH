import { SquareChevronLeft } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import SidebarTesting from "./testings/sidebar";

function App() {
  return (
    <div className="w-full h-full overflow-hidden">
      {/* Left nav */}
      <Sidebar />

      {/* Section - the right section (Dashboard contents) */}
      <section className="p-5">
        <Header />
        <Dashboard />
      </section>



        {/* <SidebarTesting /> */}
    </div>
  );
}

export default App;
