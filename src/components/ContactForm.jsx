function ContactForm({
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phone,
    setPhone,
    email,
    setEmail,
    error,
    setError,
    handleSubmit,
    editingId
}) {

    return (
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

                    {editingId ? "Update Contact" : "Add Contact"}

                </button>

            </form>

        </div>
    );
}

export default ContactForm;