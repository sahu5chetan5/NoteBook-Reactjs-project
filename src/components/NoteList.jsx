import NoteCard from "./NoteCard";
function NoteList({notes,onDelete}){
    return (
        <div className="notes-list">
            {notes.map((note)=>(
                <NoteCard key={note.id} note = {note} onDelete={onDelete}/>
                ))}

        </div>
    )
}

export default NoteList
