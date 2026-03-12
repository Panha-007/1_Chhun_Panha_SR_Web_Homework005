import React from "react";


export default function NavBarComponent() {
  return (
    <nav className="bg-black  text-white">
      <div className="flex bg-gray-900 justify-between py-6 items-center  ">
        <div className="flex w-20 h-20 ml-5 ">
          <img
            className="rounded-full border-2"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvf9ZlK1YI86Ghhqz1eab6lGKcJB6QyK-nL_oJYQuApnH-78QqiQjMTrU&s"
            alt=""
          />
          <h2 className="m-auto ml-3 font-bold text-2xl ">Dashboard</h2>
        </div>
        <div className="bg-gray-800 py-2 px-3 rounded-2xl mr-5 ">
          <input
            type="text"
            placeholder="serch by item name..."
            className="outline-0"
          />
        </div>
      </div>
    </nav>
  );
}
