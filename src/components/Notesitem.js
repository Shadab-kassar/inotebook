import React, { useContext } from 'react'
import noteContext from '../context/notes/noteContext'

const Notesitem = (props) => {
    const context = useContext(noteContext)
    const {deleteNote} = context
    const { note, updatenote } = props

    const deletenote=()=>{
        props.showalert("Deleted Successfully", "success")
        deleteNote(note._id)
    }

    return (
        <div className='col-md-3 my-3'>
            <div className="card">
                <div className="card-body">
                    <div className='d-flex align-items-center'>
                        <h5 className="card-title">{note.title}</h5>
                        <i className="fa-solid fa-trash mx-2" onClick={deletenote}></i>
                        <i className="fa-solid fa-pen-to-square mx-2" onClick={()=>{updatenote(note)}} ></i>
                    </div>
                    <p className="card-text">{note.description}</p>
                    
                </div>
            </div>
        </div>
    )
}

export default Notesitem
