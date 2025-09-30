import {useState} from "react"

function NoteForm({onAddNote}){
    const [title, setTitle] = useState("")
    const [desc, setDesc] = useState("")

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(!title.trim() || !desc.trim()) return;
        onAddNote({id:Date.now(),title,desc})
        setTitle("")
        setDesc("")
    }

    return(
        <form className="note-form" onSubmit={handleSubmit}>
            <label> Note Title:</label>
            <input
            type = "text"
            value = {title}
            onChange={(e)=>setTitle(e.target.value)}
            />

            <label>Note Desc:</label>
            <textarea 
            value = {desc}
            onChange={(e)=>setDesc(e.target.value)}
            />

            <button type = "submit"> Add to Book</button>
        </form>
        
    )

}
export default NoteForm;