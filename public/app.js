const notesContainer = document.getElementById('notes-container');
const addBtn = document.getElementById('add-btn');

// Fetch notes on load
document.addEventListener('DOMContentLoaded', getNotes);

addBtn.addEventListener('click', () => {
    const noteObj = {
        id: Date.now().toString(),
        content: ""
    };
    createNoteElement(noteObj.id, noteObj.content);
    saveNote(noteObj);
});

async function getNotes() {
    try {
        const response = await fetch('/api/notes');
        const notes = await response.json();
        notes.forEach(note => {
            createNoteElement(note.id, note.content);
        });
    } catch (error) {
        console.error('Error fetching notes:', error);
    }
}

function createNoteElement(id, content) {
    const noteElement = document.createElement('div');
    noteElement.classList.add('sticky-note');
    noteElement.dataset.id = id;

    const textarea = document.createElement('textarea');
    textarea.value = content;
    textarea.placeholder = "Write something...";

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerText = '×';

    noteElement.appendChild(deleteBtn);
    noteElement.appendChild(textarea);
    notesContainer.appendChild(noteElement);

    textarea.addEventListener('input', () => {
        updateNote(id, textarea.value);
    });

    deleteBtn.addEventListener('click', () => {
        const confirmDelete = confirm("Are you sure you want to delete this note?");
        if (confirmDelete) {
            deleteNote(id, noteElement);
        }
    });

    return noteElement;
}

async function saveNote(note) {
    try {
        await fetch('/api/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(note)
        });
    } catch (error) {
        console.error('Error saving note:', error);
    }
}

// Debounce update to avoid too many requests
let updateTimeout;
function updateNote(id, content) {
    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(async () => {
        try {
            await fetch('/api/notes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, content })
            });
        } catch (error) {
            console.error('Error updating note:', error);
        }
    }, 500);
}

async function deleteNote(id, element) {
    try {
        await fetch(`/api/notes/${id}`, {
            method: 'DELETE'
        });
        notesContainer.removeChild(element);
    } catch (error) {
        console.error('Error deleting note:', error);
    }
}
