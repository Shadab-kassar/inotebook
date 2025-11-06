import React, { useContext, useEffect, useRef, useState } from 'react'
import noteContext from '../context/notes/noteContext'
import Notesitem from './Notesitem'
import AddNote from './AddNote'
import { useNavigate } from 'react-router-dom'

const Notes = (props) => {

  const [note,setnote] = useState({id:"", uptitle:"", updescription:"", uptag:""})
  const context = useContext(noteContext)
  const { notes, editNote, getNotes } = context
  const navigate= useNavigate();

  useEffect(() => {
    if (localStorage.getItem('token'))
    {   getNotes() }
    else{
      navigate('/login')
    }
  })

  const ref = useRef(null)
  const ref2 = useRef(null)

  const updatenote=(currentnote)=>{
    ref.current.click()
    setnote({id: currentnote._id, uptitle: currentnote.title, updescription: currentnote.description, uptag: currentnote.tag})
  }

  const handleclick = (e)=>{
    e.preventDefault()
    editNote(note.id, note.uptitle, note.updescription, note.uptag)
    props.showalert("Update Successfully", "success")
    ref2.current.click()
  }

  const onchange= (e)=>{
    setnote({...note, [e.target.name]: e.target.value})
  }


  return (
    <div className="container">
      <AddNote showalert={props.showalert} />
      {/* <!-- Button trigger modal --> */}
      <button ref={ref} type="button" className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Launch demo modal
      </button>

      {/* <!-- Modal --> */}
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">Edit Note</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="uptitle" className="form-label">Title</label>
                  <input type="text" className="form-control" id="uptitle" name="uptitle" aria-describedby="emailHelp" value={note.uptitle} onChange={onchange} minLength={5} required/>
                </div>
                <div className="mb-3">
                  <label htmlFor="updescription" className="form-label">Description</label>
                  <input type="text" className="form-control" id="updescription" name="updescription" value={note.updescription} onChange={onchange} minLength={5} required/>
                </div>
                <div className="mb-3">
                  <label htmlFor="uptag" className="form-label">Tag</label>
                  <input type="text" value={note.uptag} className="form-control" id="uptag" name="uptag" onChange={onchange} />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button ref={ref2} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button disabled={note.uptitle.length<5 || note.updescription.length<5}  type="button" className="btn btn-primary" onClick={handleclick}>Save changes</button>
            </div>
          </div>
        </div>
      </div>
      <div className='row my-3'>
        <h2>Your Notes</h2>
        {
          notes.map((note) => {
            return (<Notesitem updatenote={updatenote} key={note._id} note={note} showalert={props.showalert} />)
          })
        }
      </div>
    </div>
  )
}

export default Notes
