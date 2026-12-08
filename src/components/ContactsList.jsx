import React from "react";
import ItemsList from "./ItemsList";

function ContactsList({ contacts , DeleteHandler }) {
  console.log(contacts);
  return (
    <div className="mt-5">
      <h1 className="text-blue-700 font-black text-3xl text-center">
        Contact List
      </h1>
      <div className="border border-gray-100 shadow-md shadow-gray-300/10 rounded-xl p-5 w-3/4 mx-auto my-auto mt-8">
        {contacts.length ? (
          <ul className="flex flex-col gap-3">
            {contacts.map((contact) => (
              <ItemsList key={contact.id} data={contact} DeleteHandler={DeleteHandler} />
            ))}
          </ul>
        ) : (
          <p className="text-center text-lg text-gray-600">No Contents Yet!</p>
        )}
      </div>
    </div>
  );
}

export default ContactsList;
