import React, { use } from "react";

export default function SidbarComponent() {
  return (
    <div className="bg-black h-full text-white w-120 ">
      <aside className="bg-gray-900 mt-5 h-screen  flex">
        <div className="ml-2 mt-2">
          <p>Menu</p>
          <div className="bg-gray-800 w-75 py-2 ml-2 mt-3 rounded-xl">
            <button className="ml-3 ">Over view</button>
          </div>
          <div className="bg-gray-800 w-75 py-2 ml-2 mt-3 rounded-xl">
            <button className="ml-3 ">Items</button>
          </div>
          <div className="bg-gray-800 w-75 py-2 ml-2 mt-3 rounded-xl">
            <button className="ml-3 ">Orders</button>
          </div>
          <div className="bg-gray-800 w-75 py-2 ml-2 mt-3 rounded-xl">
            <button className="ml-3 ">Customers</button>
          </div>
          <div className="bg-gray-800 w-75 py-2 ml-2 mt-3 rounded-xl">
            <button className="ml-3 ">Sittings</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
