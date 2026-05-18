import User from "../assets/avatar.jpg";
import {
  Funnel,
  EllipsisVertical,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronDown,
} from "lucide-react";
import SalesBarChart from "./BarChart";
import TrafficChart from "./TrafficChannelChart";

function Dashboard() {
  return (
    <div className=" ml-80 py-5 mt-12">
      <div className="flex items-center justify-between mb-12">
        <div className="title">
          <h1 className="text-4xl font-bold leading-dashboard">Dashboard</h1>
          <p className="text-sm text-muted">
            Here is your analytics for this month
          </p>
        </div>
        <a
          href=""
          className="filter bg-sidebar py-2 px-3 rounded-md  font-medium hover:bg-gray-200 transition-colors"
        >
          <Funnel className="inline w-5 h-5 mr-2" /> Filter by
        </a>
      </div>

      {/* Stats grid */}
      <div className="w-full grid grid-cols-2 gap-5 py-5">
        <div className="stats-grid grid grid-cols-2 gap-4">
          <div className="stat-card shadow-card rounded-card border border-border p-3">
            <div className="header flex items-center justify-between mb-5 pb-5">
              <h2 className="text-sm font-medium">Total Sales</h2>
              <button className="btn hover:bg-gray-200 rounded-full p-2">
                <EllipsisVertical className="w-4 h-4" />
              </button>
            </div>
            <div className="body mb-8">
              <h2 className="text-2xl font-bold mb-3">$21,750</h2>
              <div className="flex text-sm font-medium">
                <span className="text-success flex items-center mr-5 mb-3">
                  <ArrowUpRight className="w-4 h-4 mr-1" /> 12.23%
                </span>
                <span className="text-muted">+2676 today</span>
              </div>
            </div>
            <div className="line"></div>
            <div className="footer mt-3">
              <a href="" className="flex items-center">
                <span>View Report</span> <ArrowRight className="w-5 h-5 ml-3" />
              </a>
            </div>
          </div>

          <div className="stat-card shadow-card rounded-card border border-border p-3">
            <div className="header flex items-center justify-between mb-5 pb-5">
              <h2 className="text-sm font-medium">Total Orders</h2>
              <button className="btn hover:bg-gray-200 rounded-full p-2">
                <EllipsisVertical className="w-4 h-4" />
              </button>
            </div>
            <div className="body mb-8">
              <h2 className="text-2xl font-bold mb-3">29,465</h2>
              <div className="flex text-sm font-medium">
                <span className="text-success flex items-center mr-5 mb-3">
                  <ArrowUpRight className="w-4 h-4 mr-1" /> 47.29%
                </span>
                <span className="text-muted">23,676 today</span>
              </div>
            </div>
            <div className="line"></div>
            <div className="footer mt-3">
              <a href="" className="flex items-center">
                <span>View Report</span> <ArrowRight className="w-5 h-5 ml-3" />
              </a>
            </div>
          </div>

          <div className="stat-card shadow-card rounded-card border border-border p-3">
            <div className="header flex items-center justify-between mb-5 pb-5">
              <h2 className="text-sm font-medium">Visitors</h2>
              <button className="btn hover:bg-gray-200 rounded-full p-2">
                <EllipsisVertical className="w-4 h-4" />
              </button>
            </div>
            <div className="body mb-8">
              <h2 className="text-2xl font-bold mb-3">19,215</h2>
              <div className="flex text-sm font-medium">
                <span className="text-danger flex items-center mr-5 mb-3">
                  <ArrowDownLeft className="w-4 h-4 mr-1" /> 47.29%
                </span>
                <span className="text-muted">910 today</span>
              </div>
            </div>
            <div className="line"></div>
            <div className="footer mt-3">
              <a href="" className="flex items-center">
                <span>View Report</span> <ArrowRight className="w-5 h-5 ml-3" />
              </a>
            </div>
          </div>

          <div className="stat-card shadow-card rounded-card border border-border p-3">
            <div className="header flex items-center justify-between mb-5 pb-5">
              <h2 className="text-sm font-medium">Refunded</h2>
              <button className="btn hover:bg-gray-200 rounded-full p-2">
                <EllipsisVertical className="w-4 h-4" />
              </button>
            </div>
            <div className="body mb-8">
              <h2 className="text-2xl font-bold mb-3">2,215</h2>
              <div className="flex text-sm font-medium">
                <span className="text-success flex items-center mr-5 mb-3">
                  <ArrowUpRight className="w-4 h-4 mr-1" /> 7%
                </span>
                <span className="text-muted">119 today</span>
              </div>
            </div>
            <div className="line"></div>
            <div className="footer mt-3">
              <a href="" className="flex items-center">
                <span>View Report</span> <ArrowRight className="w-5 h-5 ml-3" />
              </a>
            </div>
          </div>
        </div>
        <div className="revenue-chart shadow-card rounded-card border border-border p-3">
          <div className="header flex items-center justify-between mb-5 pb-5">
            <h2 className="text-sm font-medium">Revenue</h2>
            <button className="btn hover:bg-gray-200 flex items-center bg-sidebar px-3 py-2 rounded-md">
              Month <ChevronDown className="w-5 h-5 ml-2" />
            </button>
          </div>

          <div className="body mb-8">
            <h2 className="text-3xl font-bold mb-3">$95,000.14</h2>
            <div className="flex text-sm font-medium">
              <span className="text-success flex items-center mr-5 mb-3">
                <ArrowUpRight className="w-4 h-4 mr-1" /> 12.17%
              </span>
              <span className="text-muted">$1,236,89 today</span>
            </div>
          </div>

          <div className="bar-chart">
            <SalesBarChart />
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="w-full grid grid-cols-3 gap-5 py-5">
        <div className="recent-activities shadow-card col-span-2 rounded-card border border-border p-3">
          <div className="header flex items-center justify-between mb-5 pb-5">
            <h2 className="text-md font-bold">Revenue</h2>
            <button className="btn hover:bg-gray-200 flex items-center bg-sidebar text-sm px-3 py-2 rounded-md">
              Last 24H <ChevronDown className="w-5 h-5 ml-2" />
            </button>
          </div>
          <div className="body">
            <table className="w-full overflow-x-auto">
              <thead>
                <tr>
                  <th className="text-left text-sm text-start font-medium text-muted pe-5 py-5">
                    Customer
                  </th>
                  <th className="text-left text-sm text-center font-medium text-muted pe-5 py-5">
                    Status
                  </th>
                  <th className="text-left text-sm text-center font-medium text-muted pe-5 py-5">
                    Customer ID
                  </th>
                  <th className="text-left text-sm text-center font-medium text-muted pe-5 py-5">
                    Time
                  </th>
                  <th className="text-left text-sm text-center font-medium text-muted pe-5 py-5">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="pe-5 py-5 ">
                    <div className="flex items-center">
                      <div className="user-img w-12 h-12 rounded-full overflow-hidden mr-3">
                        <img src={User} className="" />
                      </div>
                      <div className="use">
                        <h3 className=" font-bold leading-dashboard">
                          Emmannuel Adams
                        </h3>
                        <p className="text-xs text-muted font-medium">
                          emmannueladams@example.com
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="pe-5 py-5">
                    <span className="bg-sidebar p-3 rounded-full">Member</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>#76637988h</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>5 mins ago</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>$1000</span>
                  </td>
                </tr>
                <tr>
                  <td className="pe-5 py-5 ">
                    <div className="flex items-center">
                      <div className="user-img w-12 h-12 rounded-full overflow-hidden mr-3">
                        <img src={User} className="" />
                      </div>
                      <div className="use">
                        <h3 className=" font-bold leading-dashboard">
                          Lisa Doe
                        </h3>
                        <p className="text-xs text-muted font-medium">
                          lisadoe19@example.com
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="pe-5 py-5">
                    <span className="bg-blue-500 text-white p-3 rounded-full">
                      Signed Up
                    </span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>#67637988a</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>12 mins ago</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>$1350</span>
                  </td>
                </tr>
                <tr>
                  <td className="pe-5 py-5 ">
                    <div className="flex items-center">
                      <div className="user-img w-12 h-12 rounded-full overflow-hidden mr-3">
                        <img src={User} className="" />
                      </div>
                      <div className="use">
                        <h3 className=" font-bold leading-dashboard">
                          Ronald Wayne
                        </h3>
                        <p className="text-xs text-muted font-medium">
                          ronaldwayne@example.com
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="pe-5 py-5">
                    <span className="bg-success text-white p-3 rounded-full">
                      Customer
                    </span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>#67637955e</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>8 mins ago</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>$900</span>
                  </td>
                </tr>
                <tr>
                  <td className="pe-5 py-5 ">
                    <div className="flex items-center">
                      <div className="user-img w-12 h-12 rounded-full overflow-hidden mr-3">
                        <img src={User} className="" />
                      </div>
                      <div className="use">
                        <h3 className=" font-bold leading-dashboard">
                          Mariam Altman
                        </h3>
                        <p className="text-xs text-muted font-medium">
                          mariam111@example.com
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="pe-5 py-5">
                    <span className="bg-sidebar p-3 rounded-full">Member</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>#67637945d</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>5 mins ago</span>
                  </td>
                  <td className="pe-5 py-5">
                    <span>$850</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/*  */}
        <div className="traffic-channel shadow-card rounded-card border border-border p-3">
          <div className="header flex items-center justify-between mb-5 pb-5">
            <h2 className="text-md font-bold">Traffic Channel</h2>
            <button className="btn hover:bg-gray-200 flex items-center bg-sidebar text-sm px-3 py-2 rounded-md">
              All Time <ChevronDown className="w-5 h-5 ml-2" />
            </button>
          </div>
          <div className="body">
            <TrafficChart />

            <div className="flex items-center justify-around pt-7 mt-7">
              <div className="flex items-center text-sm">
                <span className="p-1 w-3 h-3 bg-[#111827] me-3 rounded-full"></span> Direct
              </div>
              <div className="flex items-center text-sm">
                <span className="p-1 w-3 h-3 bg-[#cfcfea] me-3 rounded-full"></span> Referral
              </div>
              <div className="flex items-center text-sm">
                <span className="p-1 w-3 h-3 bg-[#e7e7f4] me-3 rounded-full"></span> Organic
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
