import { Router, type Request, type Response } from "express";
import type { ResultSetHeader } from "mysql2";
import {
  getAllTodos,
  getTodoById,
  creatTodo,
  updateTodos,
  deleteTodos
} from "../BD/bd";

const router = Router();

// voir toutes les tâches
router.get("/", async (req: Request, res: Response) => {
  try {
    const todo = await getAllTodos();
    res.status(200).json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// voir une tâche
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const todo = await getTodoById(id);
    res.status(200).json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// créer une tâche
router.post("/", async (req: Request, res: Response) => {
  try {
    const title = req.body.title;
    const result = (await creatTodo(title)) as ResultSetHeader;
    res.status(201).json({
      message: "Tache cree",
      id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// mettre à jour une tâche
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const title = req.body.title;
    await updateTodos(id, title);
    res.status(200).json({ message: "tache modifiée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// supprimer une tâche
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const result = (await deleteTodos(id)) as ResultSetHeader;

    if (result.affectedRows === 0) {
      res.status(404).json({ message: "Tache introuvable" });
      return;
    }

    res.status(200).json({ message: "Tache supprimée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la supp" });
  }
});

export default router;
