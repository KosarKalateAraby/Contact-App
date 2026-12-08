import React from "react";
import DeleteIcon from "../assets/delete-icon.svg";

function ItemsList({ data: { id, Name, Email, Phone }, DeleteHandler }) {
  console.log(id, Name);
  return (
    <li
      key={id}
      className="bg-gray-100 p-4 rounded-xl flex items-center justify-center gap-4"
    >
      <span className="w-1/3">{Name}</span>
      <span className="w-1/3">{Email}</span>
      <span className="w-1/3">{Phone}</span>
      <img
        onClick={() => DeleteHandler(id)}
        src={DeleteIcon}
        alt="delete icon"
        className="cursor-pointer w-10"
      />
    </li>
  );
}

export default ItemsList;
