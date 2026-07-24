import { useState, useEffect } from "react"


const NoteForm = ({ onSubmit, initialData }) => {

    const [note, setNotes] = useState(initialData)

    // Necesitamos actualizar los cambios si los datos inicializados cambian
    useEffect(() => {
        setNotes(initialData)
    }, [initialData])

    const hhandleChange = (e) => {
        setNotes({ ...note, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(note)
    }

    return (
        <form onSubmit={handleSubmit} className="bg-base-300 rounded-lg max-w-4xl mx-auto p-10">
            <input
                className="block w-full mb-8 input lg:input-lg focus:ring-0 focus:outline-0 border-0"  
                placeholder="Titulo" 
                type="text" 
                id="title" 
                name="title" 
                value={note.title}
                onChange={hhandleChange}
                required
            />  

            <textarea 
                className="input lg:input-lg resize-y w-full mb-8 textarea focus:outline-0 border-0"
                name="description" 
                id="description" 
                placeholder="Descripción de la tarea" 
                value={note.description}
                onChange={hhandleChange}
                required>
            </textarea>
            <button className="btn btn-soft btn-primary w-full">Guardar</button>
        </form>

    

    
    
  )
}

export default NoteForm

