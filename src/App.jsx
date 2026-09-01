import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [contacts, setContacts] = useState(() => {

    const savedContacts = localStorage.getItem("contacts");

    if (savedContacts) {

      try {

        return JSON.parse(savedContacts);

      } catch (error) {

        console.log("Error reading saved contacts:", error);

        return [];
      }
    }

    return [];
  });


  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");


  useEffect(() => {

    localStorage.setItem(
      "contacts",
      JSON.stringify(contacts)
    );

  }, [contacts]);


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


    const newContact = {
      id: Date.now(),
      firstName: firstName,
      lastName: lastName,
      phone: phone,
      email: email
    };

    const updatedContacts = [
      ...contacts,
      newContact
    ];

    setContacts(updatedContacts);


    console.log(updatedContacts);

    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
  }


  return (
    <div className="container">

      <div className="form-container">

        <h1>Contact Book</h1>

        <div className="photo">

          <div className="avatar">
            <img
              src="/images/user.png"
              className="profile-icon"
              alt="User profile" />
          </div>

        </div>


        <form onSubmit={handleSubmit}>

          <label>First Name</label>
          <input
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(event) => {

              setFirstName(event.target.value);
              setError("");
            }} />


          <label>Last Name</label>
          <input
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(event) => {

              setLastName(event.target.value);
              setError("");
            }} />


          <label>Phone</label>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(event) => {

              setPhone(event.target.value);
              setError("");
            }} />


          <label>Email</label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(event) => {

              setEmail(event.target.value);
              setError("");
            }} />


          {error && (
            <p className="error-message">
              {error}
            </p>
          )}


          <button
            className="save-btn"
            type="submit">
            Add Contact
          </button>


        </form>

      </div>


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

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default App;