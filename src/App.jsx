import {useState} from "react"
import NoteForm from "./components/Noteform";
import NoteList from "./components/NoteList";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState("")

  const handleAddNote = (note) =>{
    setNotes([note,...notes])
  }

  const handleDelete = (id)=>{
    setNotes(notes.filter((note)=> note.id!=id))
  }

  const filteredNotes = notes.filter((note)=> 
    note.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h1 className="app.title">NoteBook</h1>

      <SearchBar search = {search} setSearch={setSearch}/>
      <Stats total = {notes.length} showing={filteredNotes.length}/>
      <NoteForm onAddNote={handleAddNote}/>
      <NoteList notes = {filteredNotes} onDelete={handleDelete}/>
    </div>
  );
}

export default App;