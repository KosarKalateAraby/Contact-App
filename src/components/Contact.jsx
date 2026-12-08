import { useState } from "react";
import ContactsList from "./ContactsList";
import inputs from "../contstant/inputs.js";
import { v4 } from "uuid";

function Contact() {
  //All Users
  const [contacts, setContacts] = useState([]);

  //one user
  const [contact, setContact] = useState({
    id: "",
    Name: "",
    LastName: "",
    Email: "",
    Phone: "",
  });

  //Alert
  const [alert, setAlert] = useState("");

  const ChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };

  const AddHandler = (e) => {
    e.preventDefault();

    if (
      !contact.Email ||
      !contact.LastName ||
      !contact.Name ||
      !contact.Phone
    ) {
      setAlert("Please Enter Valid Data!");
      return;
    }

    setAlert("");
    const newContact = { ...contact, id: v4() };
    setContacts((contacts) => [...contacts, newContact]);
    setContact({
      Name: "",
      LastName: "",
      Email: "",
      Phone: "",
    });
  };

  const DeleteHandler = (id) => {
    const NewContacts = contacts.filter((contact) => contact.id !== id);
    setContacts(NewContacts);
  };

  return (
    <div>
      <form className="flex flex-col gap-6 p-8 mx-auto my-auto border-1 border-gray-200 shadow-xl shadow-blue-500/10 w-3/4 rounded-2xl">
        {inputs.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-4">
            {row.map((input, index) => (
              <input
                key={index}
                className={input.className}
                type={input.type}
                name={input.name}
                placeholder={input.placeholder}
                value={contact[input.name]}
                onChange={ChangeHandler}
              />
            ))}
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-700 rounded-xl py-2 px-1 text-white hover:bg-blue-800 hover:cursor-pointer"
          onClick={AddHandler}
        >
          Add Contact
        </button>
      </form>
      <div className="mt-8">
        {alert && (
          <p className="mx-auto my-auto w-3/4 bg-red-100 text-red-700 p-1.5 rounded-md">
            {alert}
          </p>
        )}
      </div>
      <ContactsList contacts={contacts} DeleteHandler={DeleteHandler} />
    </div>
  );
}

export default Contact;
