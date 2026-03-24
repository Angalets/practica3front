const URL = 'http://localhost:3000/comments';

export const API = {
    // GET
    async fetchComments() {
        const res = await fetch(URL);
        if (!res.ok) throw new Error("Error al cargar datos");
        return await res.json();
    },
    // POST
    async saveComment(data) {
        const res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    // DELETE
    async deleteComment(id) {
        await fetch(`${URL}/${id}`, { method: 'DELETE' });
    }
};