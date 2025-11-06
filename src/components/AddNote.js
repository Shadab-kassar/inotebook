import React, { useContext, useState } from 'react'
import noteContext from '../context/notes/noteContext'


const AddNote = (props) => {

  const context = useContext(noteContext)
  const {addNote} = context

  const [note,setnote] = useState({title:"", description:"", tag:""})

  const handleclick = (e)=>{
    e.preventDefault()
    addNote(note.title, note.description, note.tag)
    props.showalert("Note Added Successfully", "success")
    setnote({title:"", description: "", tag:""})
  }

  const onchange= (e)=>{
    setnote({...note, [e.target.name]: e.target.value})
  }

  

  return (
    <div className='container py-4'>
      <h2>Add a Note</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input type="text" className="form-control" value={note.title} id="title" name="title" aria-describedby="emailHelp"  onChange={onchange} minLength={5} required/>
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <input type="text" className="form-control" value={note.description} id="description" name="description" onChange={onchange} minLength={5} required/>
        </div>
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">Tag</label>
          <input type="text" className="form-control" value={note.tag} id="tag" name="tag" onChange={onchange}/>
        </div>
        
        <button disabled={note.title.length<5 || note.description.length<5} type="submit" className="btn btn-primary" onClick={handleclick}>Submit</button>
      </form>
    </div>
  )
}

export default AddNote
