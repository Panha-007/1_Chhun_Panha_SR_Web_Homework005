"use client";
import React, { useState } from "react";
import { Notebook } from "lucide-react";
import { ArrowDownZA } from "lucide-react";
import { ArrowDownAZ } from "lucide-react";
import { Bookmark } from "lucide-react";
import { items } from "../../public/data/items";
export default function CardComponent() {
  const [itemData, setItemData] = useState(items);
  function sortItemsSync() {
    const item_sort = [...itemData].sort((first_item, second_item) =>
      first_item.item_name.localeCompare(second_item.item_name),
    );
    setItemData(item_sort);
  }

  function sortItemsAsync() {
    const item_sort = [...itemData].sort((first_item, second_item) =>
      second_item.item_name.localeCompare(first_item.item_name),
    );
    setItemData(item_sort);
  }
  const [selectedItem, setSelectedItem] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const clickOnItem = (item) => {
    setSelectedItem(item);
    setOpenDialog(true);
  };

  const handleCloseModal = () => {
    setOpenDialog(false);
    setSelectedItem(null);
  };

  return (
    <div className="w-full mt-5 ml-5">
      <div className="flex justify-between">
        <button className="bg-white px-3 rounded-2xl">Back</button>
        <div className="text-md font-bold mr-7 flex gap-4 text-white items-center">
          <p>Your bookmark</p>
          <Notebook />
          <ArrowDownAZ onClick={sortItemsSync} />
          <ArrowDownZA onClick={sortItemsAsync} />
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {itemData.map((i) => (
          <div
            key={i.id}
            className="flex items-center justify-between bg-slate-900 p-4 rounded-xl"
          >
            <div className="flex gap-4 items-center">
              <img
                src={i.image}
                alt={i.item_name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h2 className="text-white font-semibold flex">
                  {i.item_name} ${i.item_price} {<Bookmark />}
                </h2>

                <p className="text-gray-400 text-sm">{i.item_description}</p>
              </div>
            </div>
            <button
              onClick={() => clickOnItem(i)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg "
            >
              View
            </button>
          </div>
        ))}
      </div>
      
    </div>
  );
}
