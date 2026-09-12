import { useState, useEffect } from "react";

export function useContacts() {

    const [contacts, setContacts] = useState(() => {

        const saved = localStorage.getItem("contacts");

        if (saved) {

            try {

                return JSON.parse(saved);

            } catch (error) {

                console.log("Error reading saved data:", error);

                return [];
            }
        }

        return [];
    });


    useEffect(() => {

        localStorage.setItem(
            "contacts",
            JSON.stringify(contacts)
        );

    }, [contacts]);


    const addContact = (contact) => {

        const updatedContacts = [
            ...contacts,
            {
                ...contact,
                id: Date.now()
            }
        ];

        setContacts(updatedContacts);

        console.log(updatedContacts);

    };


    const updateContact = (id, updatedFields) => {

        setContacts((prev) =>
            prev.map((c) =>
                c.id === id
                    ? { ...c, ...updatedFields }
                    : c
            )
        );

    };


    const deleteContact = (id) => {

        setContacts((prev) =>
            prev.filter((c) => c.id !== id)
        );

    };


    return {
        contacts,
        addContact,
        updateContact,
        deleteContact
    };

}