import { useState } from 'react';
import noteContext from './noteContext';
import { element } from 'prop-types';

const NoteState = (props) => {

  const host = "http://localhost:5000"

  const notesinitial = []

  const [notes, setnotes] = useState(notesinitial);

  // fetch all notes
  const getNotes=async()=>{
    const url = `${host}/api/notes/fetchallnotes`
    try {
      const response = await fetch(url, {
      method: "GET",
      headers: {"auth-token": localStorage.getItem('token')}
      })

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setnotes(result)

    } catch (error) {
      console.error(error.message);
    }
  }

  // add Note
  const addNote= async(title, description, tag)=>{
    const url = `${host}/api/notes/addnotes`
    try {
      const response = await fetch(url, {
      method: "POST",
      headers: {'Content-Type': 'application/json',
        "auth-token": localStorage.getItem('token')},
      body: JSON.stringify({title, description, tag})
      })

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      
      console.log("adding a note")

    } catch (error) {
      console.error(error.message);
    }

  }

  // Delete Note
  const deleteNote=async(id)=>{
    const url = `${host}/api/notes/deletenote/${id}`
    try {
      const response = await fetch(url, {
      method: "DELETE",
      headers: {"auth-token": localStorage.getItem('token')}
      })

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

    } catch (error) {
      console.error(error.message);
    }
  }

  // Edit Note
  const editNote= async(id, title, description, tag)=>{
    const url = `${host}/api/notes/updatenote/${id}`
    try {
      const response = await fetch(url, {
      method: "PUT",
      headers: {
        "auth-token": localStorage.getItem('token'),
        "Content-Type": "application/json"
        },
      body: JSON.stringify({ title, description, tag })
      });
       
      const json = await response.json()

      const newNotes = notes.map(note => {
      if (note._id === id) {
        return { ...note, title, description, tag };
      }
        return note;
      });

      setnotes(newNotes);

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

    } catch (error) {
      console.error(error.message);
    }
  }

  return (
    <noteContext.Provider value={{notes, setnotes, addNote, deleteNote, editNote, getNotes}}>
      {props.children}
    </noteContext.Provider>
  );
};

export default NoteState;