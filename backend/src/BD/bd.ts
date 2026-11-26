import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "todo_user",
  password: "",
  database: "todo",
  port: 3306,
});

/* Ajouter tout les tache */
export async function getAllTodos() {
  const [rows] = await db.query("SELECT * FROM todos");
  return rows;
}

/* recuperer une seul tache */
export async function getTodoById(id: number) {
  const [rows] = await db.query("SELECT * FROM todos WHERE id = ?", [id]);
  return rows;
}

/* cree une seul tache */
export async function creatTodo(title: string) {
  const [result] = await db.query("INSERT INTO todos (title) VALUES (?)", [title]);
  return result;
}

/* Modifier une tache */
export async function updateTodos(id: number, title: string) {
  const [result] = await db.query("UPDATE todos SET title = ? WHERE id = ?", [title, id]);
  return result;
}

/* supprimer une tache */
export async function deleteTodos(id: number) {
  const [result] = await db.query("DELETE FROM todos WHERE id = ?", [id]);
  return result;
}
