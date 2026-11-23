
CREATE DATABASE IF NOT EXISTS todo;

USE todo;

CREATE TABLE todos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL
);

-- recuper tout les tache
SELECT * FROM todos;

-- trouver une tache
SELECT * FROM todos
WHERE id = '1';

-- cree une tache
INSER INTO todos (title)
VALUES ("Apprendre a coder");

-- modifier une tache
UPDATE todos
SET title = TRUE
WHERE id = '2';

-- supprimer une tache
DELETE FROM todos
WHERE id = '3';

