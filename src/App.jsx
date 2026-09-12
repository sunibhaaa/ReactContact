import { useState } from "react";
import { useContacts } from "./hooks/useContacts";
import ContactForm from "./components/ContactForm";
import "./App.css";

function App() {

  const {
    contacts,
    addContact,
    updateContact,
    deleteContact
  } = useContacts();


  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);


  function handleSubmit(event) {

    event.preventDefault();


    if (firstName.trim() === "") {
      setError("Please enter your first name.");
      return;
    }

    if (lastName.trim() === "") {
      setError("Please enter your last name.");
      return;
    }

    if (phone.trim() === "") {
      setError("Please enter your phone number.");
      return;
    }

    if (email.trim() === "") {
      setError("Please enter your email.");
      return;
    }


    setError("");


    const contactData = {
      firstName: firstName,
      lastName: lastName,
      phone: phone,
      email: email
    };


    if (editingId) {

      updateContact(editingId, contactData);

    } else {

      addContact(contactData);

    }


    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setEditingId(null);
  }


  function handleEdit(contact) {

    setFirstName(contact.firstName);
    setLastName(contact.lastName);
    setPhone(contact.phone);
    setEmail(contact.email);

    setEditingId(contact.id);

  }


  function handleDelete(id) {

    deleteContact(id);

  }


  return (
    <div className="container">

      <ContactForm
        firstName={firstName}
        setFirstName={setFirstName}
        lastName={lastName}
        setLastName={setLastName}
        phone={phone}
        setPhone={setPhone}
        email={email}
        setEmail={setEmail}
        error={error}
        setError={setError}
        handleSubmit={handleSubmit}
        editingId={editingId}
      />


      <div className="saved">

        <h2>Saved Contacts</h2>


        {contacts.length === 0 ? (

          <p>No contacts added yet.</p>

        ) : (

          contacts.map((contact) => (

            <div
              className="contact"
              key={contact.id}>

              <div className="contact-info">

                <h3>
                  {contact.firstName} {contact.lastName}
                </h3>

                <p>{contact.phone}</p>

                <p>{contact.email}</p>

              </div>


              <div className="contact-buttons">

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(contact)}>
                  Edit
                </button>


                <button
                  className="delete-btn"
                  onClick={() => handleDelete(contact.id)}>
                  Delete
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default App;