import { API } from './api.js';

const form = document.querySelector('#comment-form');
const container = document.querySelector('#comments-container');

// 1. Mostrar comentarios 
async function loadComments() {
    try {
        const data = await API.fetchComments();
        
        // Ordenar
        data.sort((a, b) => new Date(b.date) - new Date(a.date));

        if (data.length === 0) {
            container.innerHTML = '<p>No hay comentarios aún</p>';
            return;
        }

container.innerHTML = data.map(c => `
    <div class="comment-card">
        <div class="comment-header">
            <h4>@${c.username}</h4>
            <button class="btn-delete" onclick="deleteComment(${c.id})">Eliminar</button>
        </div>
        <p>${c.message}</p>
        <small>📅 ${new Date(c.date).toLocaleString()}</small>
    </div>
`).join('');
    } catch (err) {
        console.error("Error:", err);
    }
}

// 2. Crear comentario 
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = document.querySelector('#username').value;
    const msg = document.querySelector('#message').value;

    // Validaciones
    if (!user || msg.length < 5) {
        alert("Revisa los campos: Usuario obligatorio y mensaje mín. 5 caracteres.");
        return;
    }

    const payload = {
        username: user,
        message: msg,
        date: new Date().toISOString()
    };

    await API.saveComment(payload);
    form.reset();
    loadComments(); // Recarga sin refrescar la página
});

// 3. Eliminar 
window.deleteComment = async (id) => {
    if (confirm("¿Deseas eliminar este comentario?")) {
        await API.deleteComment(id);
        loadComments();
    }
};

// Carga inicial al abrir la web

loadComments();
