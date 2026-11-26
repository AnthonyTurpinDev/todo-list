const API_URL = "http://localhost:3000/todos";

interface Todo {
  id: number;
  title: string;
}

const tab = document.querySelector<HTMLInputElement>("#tab");
const button = document.querySelector<HTMLButtonElement>("#add");
const list = document.querySelector<HTMLUListElement>("#list");
const errorBox = document.querySelector<HTMLParagraphElement>("#error");

function showError(message: string): void {
    if (errorBox) errorBox.textContent = message;
}


function renderTodo(todo: Todo): void {
    if (!list) return;

    const li = document.createElement('li');
    li.dataset.id = String(todo.id);
    li.textContent = todo.title;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete');

    li.appendChild(deleteButton);
    list.appendChild(li);
}


async function loadTodos(): Promise<void> {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erreur " + response.status);
        }

        const todos: Todo[] = await response.json();

        if (list) list.innerHTML = '';
        todos.forEach(renderTodo);
        showError('');
    } catch (error) {
        console.error(error);
        showError("Impossible de charger les tâches");
    }
}

/* Ajouter une tache */
button?.addEventListener('click', async () => {
    if (!tab || !list) return;

    const title = tab.value;
    if (title.trim() === '') return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Erreur " + response.status);
        }

        tab.value = '';
        await loadTodos();
    } catch (error) {
        console.error(error);
        showError("Impossible d'ajouter la tâche");
    }
});

// Suppression individuelle des tâches (DELETE)
list?.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;

    if (!target.matches('.delete')) return;

    const item = target.closest('li');
    if (!item) return;

    const id = Number(item.dataset.id);

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

        if (!response.ok) {
            throw new Error("Erreur " + response.status);
        }

        item.remove();
        console.log('Tâche supprimée :', id);
    } catch (error) {
        console.error(error);
        showError("Impossible de supprimer la tâche");
    }
});

void loadTodos();
