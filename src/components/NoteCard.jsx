function NoteCard({note,onDelete}){

    return (
        <div className="note-card">
            <h2>{note.title}</h2>
            <p>{note.desc}</p>
            <button className="delete-btn" onClick = {()=>onDelete(note.id)}> DELETE </button>
        </div>
    )
}
export default NoteCard