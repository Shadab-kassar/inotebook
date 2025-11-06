const express  = require('express')
const router = express.Router()
const Notes = require('../models/Notes')
var fetchuser = require('../middleware/fetchuser')
const { body, validationResult } = require('express-validator');


// Route 1
router.get('/fetchallnotes', fetchuser, async(req, res)=>{
    try{
    const notes = await Notes.find({user: req.user.id})
    res.json(notes)
    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

// Route 2
router.post('/addnotes', fetchuser,[

    body('title', 'Enter a Valid Title').isLength({min:3}),
    body('description', 'Enter a Valid description').isLength({min:5})
    ], async(req, res)=>{ 
      
    try{
    const {title, description, tag} = req.body;
    const error = validationResult(req);
    
    if (!error.isEmpty()) {
    return res.status(400).json({error: error.array() });
    }
    const note = new Notes({
        title, description, tag, user : req.user.id
    })
    const savednote = await note.save()

    res.json(savednote)
    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

// Route 3
router.put('/updatenote/:id', fetchuser, async(req, res)=>{ 
    const {title, description, tag} = req.body;
    
    try{
    const newNote = {}
    if(title){newNote.title= title}
    if(description){newNote.description= description}
    if(tag){newNote.tag= tag}

    let note = await Notes.findById(req.params.id);
    if(!note){return res.status(404).send("Not Found")} 

    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed")
    }

    note = await Notes.findByIdAndUpdate(req.params.id, {$set: newNote}, {new: true})
    res.json(note)
    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

// Route 4
router.delete('/deletenote/:id', fetchuser, async(req, res)=>{ 
    // const {title, description, tag} = req.body;

    try{
    let note = await Notes.findById(req.params.id);
    if(!note){return res.status(404).send("Not Found")} 

    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed")
    }

    note = await Notes.findByIdAndDelete(req.params.id)
    res.json("Success Note has been Deleted")
    }catch(err){
        console.error(err.message)
        res.status(500).send("some error occured")
    }
})

module.exports = router