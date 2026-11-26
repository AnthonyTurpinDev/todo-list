# Guide de compilation et de lancement : My_eTodos

Ce guide explique, étape par étape, comment faire marcher le projet depuis zéro (Ubuntu), puis comment réparer les erreurs les plus courantes.

> **Règle d'or : deux terminaux.**
> - **Terminal 1** : le serveur (il reste ouvert, il occupe le terminal).
> - **Terminal 2** : tout le reste (`curl`, `git`, `mysql`...).

---

## 1. Ce dont tu as besoin

| Outil | Vérification | Résultat attendu |
|---|---|---|
| Node.js | `node -v` | un numéro de version |
| npm | `npm -v` | un numéro de version |
| MySQL | `sudo systemctl status mysql` | `active (running)` |
| git | `git --version` | un numéro de version |

Si MySQL n'est pas installé :

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

---

## 2. Récupérer le projet

```bash
git clone <url-du-depot> My_eTodos
cd My_eTodos
ls
```

Tu dois voir : `backend`, `frontend`, `my_e-todo.sql`, `README.md`.

> Les dossiers `node_modules/` et `dist/` ne sont **pas** dans git. Ils se recréent avec `npm install` et `npx tsc` (étapes 4 et 5).

---

## 3. La base de données

### 3.1 Importer le schéma

```bash
cd ~/My_eTodos
sudo mysql < my_e-todo.sql
```

Aucun message = succès.

### 3.2 Vérifier

```bash
sudo mysql -e "SHOW DATABASES; USE todo; SHOW TABLES;"
```

Tu dois voir la base `todo` et la table `todos`.

### 3.3 Créer l'utilisateur de l'API

```bash
sudo mysql -e "CREATE USER IF NOT EXISTS 'todo_user'@'localhost' IDENTIFIED BY '';"
sudo mysql -e "GRANT ALL PRIVILEGES ON todo.* TO 'todo_user'@'localhost'; FLUSH PRIVILEGES;"
```

L'utilisateur n'a pas de mot de passe : c'est acceptable en local uniquement.

### 3.4 Tester la connexion de cet utilisateur

```bash
mysql -u todo_user todo -e "SELECT COUNT(*) AS nb_taches FROM todos;"
```

Un tableau avec un nombre = la connexion marche.

> **Attention :** le fichier `my_e-todo.sql` ne s'importe qu'**une seule fois**. Une deuxième importation donne `ERROR 1050: Table 'todos' already exists`. Ce n'est pas grave, la base est déjà prête.

### 3.5 Le schéma SQL

Voici la partie « structure » du fichier `my_e-todo.sql` :

```sql
CREATE DATABASE IF NOT EXISTS todo;

USE todo;

CREATE TABLE todos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL
);
```

Ligne par ligne :

| Instruction | Rôle |
|---|---|
| `CREATE DATABASE IF NOT EXISTS todo;` | crée la base `todo`, sans erreur si elle existe déjà |
| `USE todo;` | sélectionne cette base : les commandes suivantes s'y appliquent |
| `id INT AUTO_INCREMENT PRIMARY KEY` | identifiant unique, rempli automatiquement (1, 2, 3...) |
| `title VARCHAR(255) NOT NULL` | texte de 255 caractères maximum, obligatoire |

Deux remarques :

- `AUTO_INCREMENT` **ne réutilise jamais** un id supprimé. Si tu supprimes la tâche 18, la suivante aura l'id 19. Ne suppose donc jamais que les ids se suivent.
- `CREATE TABLE todos` n'a pas de `IF NOT EXISTS` : c'est pour ça que la deuxième importation échoue (erreur 1050).

### 3.6 Les requêtes SQL (CRUD)

Ton fichier contient aussi des requêtes (lignes 11 à 29). Voici les versions qui fonctionnent, une par opération. Ce sont les mêmes requêtes que ton API envoie.

**Lire toutes les tâches**

```sql
SELECT * FROM todos;
```

**Lire une tâche**

```sql
SELECT * FROM todos WHERE id = 1;
```

**Créer une tâche**

```sql
INSERT INTO todos (title) VALUES ('Apprendre a coder');
```

**Modifier une tâche**

```sql
UPDATE todos SET title = 'Nouveau titre' WHERE id = 2;
```

**Supprimer une tâche**

```sql
DELETE FROM todos WHERE id = 3;
```

> **Deux erreurs à corriger dans ton fichier `my_e-todo.sql` :**
>
> 1. `INSER INTO` doit s'écrire `INSERT INTO` (il manque un `T`).
> 2. `SET title = TRUE` n'a pas de sens : un titre est du **texte**, comme `SET title = 'Nouveau titre'`.
>
> Tant que ces deux erreurs sont dans le fichier, l'importation s'arrête à la ligne de `INSER`.

> **Danger :** `UPDATE` et `DELETE` **sans `WHERE`** modifient ou suppriment **toutes** les lignes de la table. Écris toujours le `WHERE`, et vérifie-le avec un `SELECT` avant.

### 3.7 Exécuter une requête

Dans le terminal, avec `-e` (pratique pour un test rapide) :

```bash
sudo mysql -e "USE todo; SELECT * FROM todos;"
```

Dans le client MySQL (plusieurs requêtes à la suite) :

```bash
sudo mysql
```

```sql
USE todo;
SELECT * FROM todos;
exit
```

> Une commande SQL tapée directement dans le terminal donne `commande introuvable`. Elle se tape dans le prompt `mysql>`, ou après `-e`.

### 3.8 Commandes utiles pour inspecter la base

```sql
SHOW DATABASES;          -- toutes les bases
USE todo;                -- choisir la base
SHOW TABLES;             -- les tables de la base
DESCRIBE todos;          -- les colonnes de la table
SELECT COUNT(*) FROM todos;   -- combien de tâches
```

`DESCRIBE todos;` affiche pour chaque colonne le type, si elle accepte `NULL` (`YES`) ou non (`NO`), la clé et la valeur par défaut.

### 3.9 Repartir de zéro (phase de conception seulement)

Pour supprimer la base et la recréer :

```bash
sudo mysql -e "DROP DATABASE IF EXISTS todo;"
sudo mysql < my_e-todo.sql
```

`DROP DATABASE` **efface toutes les données**. Ne le mets jamais dans le fichier `my_e-todo.sql` : il est livré à d'autres personnes.

---

## 4. Compiler et lancer le back-end

### 4.1 Installer les dépendances

```bash
cd ~/My_eTodos/backend
npm install
```

### 4.2 Compiler

```bash
npx tsc && echo "tsc : OK"
```

- **Aucun message d'erreur + `tsc : OK`** : la compilation est bonne.
- Les fichiers JavaScript sont créés dans `backend/dist/`.

### 4.3 Lancer (Terminal 1)

```bash
cd ~/My_eTodos/backend
node dist/index.js
```

Tu dois voir :

```
Serveur démarré sur http://localhost:3000
```

Laisse ce terminal ouvert. Pour arrêter le serveur : `Ctrl+C`.

> **Lance toujours le serveur depuis le dossier `backend/`.**

### 4.4 Tester l'API (Terminal 2)

```bash
curl -s -w "\n[HTTP %{http_code}]\n" http://localhost:3000/todos
```

Attendu : `[]` (ou la liste de tes tâches) et `[HTTP 200]`.

Créer une tâche de test :

```bash
curl -s -w "\n[HTTP %{http_code}]\n" -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" -d '{"title":"ma premiere tache"}'
```

Attendu : `{"message":"Tache cree","id":...}` et `[HTTP 201]`.

---

## 5. Compiler le front-end

```bash
cd ~/My_eTodos/frontend
npm install
npx tsc
```

Les fichiers JavaScript sont créés dans `frontend/dist/`. La page `index.html` les charge : **sans cette étape, la page ne fonctionne pas** dans un clone neuf.

Ouvre ensuite `frontend/index.html` dans ton navigateur (le serveur de l'étape 4.3 doit tourner).

Pour voir ce qui se passe : touche `F12`, onglet **Console**.

---

## 6. Vérification complète en un seul bloc

À coller dans un terminal. Le bloc lance le serveur, le teste, puis l'arrête. Il crée une tâche `verif_auto` puis la supprime.

```bash
cd ~/My_eTodos

echo "===== PORT 3000 LIBRE ? ====="
ss -ltn | grep -q ":3000 " && echo "ATTENTION : port 3000 deja pris" || echo "OK : libre"

echo; echo "===== BACK-END ====="
cd backend
rm -rf dist
npx tsc && echo "tsc backend : OK"
node dist/index.js > /tmp/server.log 2>&1 &
SERVER_PID=$!
sleep 2
kill -0 $SERVER_PID 2>/dev/null && echo "serveur en vie" || { echo "serveur arrete :"; cat /tmp/server.log; }
echo "--- GET :"
curl -s -w "\n[HTTP %{http_code}]\n" http://localhost:3000/todos
echo "--- POST :"
curl -s -w "\n[HTTP %{http_code}]\n" -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" -d '{"title":"verif_auto"}'
echo "--- GET apres POST :"
curl -s -w "\n[HTTP %{http_code}]\n" http://localhost:3000/todos
echo "--- log serveur :"; cat /tmp/server.log
kill $SERVER_PID 2>/dev/null
wait $SERVER_PID 2>/dev/null
cd ..
sudo mysql -e "USE todo; DELETE FROM todos WHERE title='verif_auto'; SELECT COUNT(*) AS restantes FROM todos;"

echo; echo "===== FRONT-END ====="
(cd frontend && npx tsc --noEmit && echo "tsc frontend : OK")

echo; echo "===== GIT ====="
git add -n . | grep -v node_modules
ss -ltn | grep ":3000 " || echo "port 3000 libre"
```

### Comment lire le résultat

| Ligne | Attendu |
|---|---|
| port 3000 | `OK : libre` |
| `tsc backend` / `tsc frontend` | `OK` |
| serveur | `serveur en vie` |
| GET | `[HTTP 200]` |
| POST | `[HTTP 201]` |
| GET après POST | la tâche `verif_auto` apparaît |
| `restantes` | `0` (le nettoyage a fonctionné) |
| git | pas de `dist/`, pas de `.map`, pas de `node_modules` |

---

## 7. Test final : un clone neuf

C'est ce que fera le jury. Fais-le **après** un `git commit`, car le clone ne contient que ce qui est commité.

```bash
rm -rf /tmp/test_clone
git clone ~/My_eTodos /tmp/test_clone
cd /tmp/test_clone
ls
cd backend && npm install && npx tsc && echo "backend : OK"
cd ../frontend && npm install && npx tsc && echo "frontend : OK"
```

Si une compilation échoue dans le clone, un fichier manque dans ton dépôt.

---

## 8. Les erreurs courantes

### `ERR_CONNECTION_REFUSED` dans la console du navigateur

**Cause :** aucun serveur n'écoute sur le port 3000. Ce n'est pas un bug de code.
**Solution :** lance le serveur (étape 4.3). Vérifie avec `curl http://localhost:3000/todos`.

### `Failed to fetch`

Même cause que ci-dessus : le serveur n'est pas lancé, ou il a été arrêté.

### `EADDRINUSE` (adresse déjà utilisée)

**Cause :** un autre serveur tourne déjà sur le port 3000.
**Solution :**

```bash
ss -ltnp | grep 3000
```

Repère le numéro `pid=...` dans la ligne, puis :

```bash
kill <pid>
```

Vérifie que `ss -ltnp | grep 3000` n'affiche plus rien.

### `Cannot find module '.../index.js'`

**Cause :** tu es dans le mauvais dossier, ou tu n'as pas compilé.
**Solution :** le fichier compilé est dans `backend/dist/`. Depuis `backend/` :

```bash
npx tsc
node dist/index.js
```

### `ERROR 1050: Table 'todos' already exists`

**Cause :** tu as importé le fichier SQL une deuxième fois.
**Solution :** rien à faire, la table existe déjà.

### `ERROR 1824: Failed to open the referenced table`

**Cause :** une clé étrangère pointe vers une table qui n'existe pas encore.
**Règle :** une table référencée doit être créée **avant** celle qui la référence.

### `ERROR 1364: Field 'xxx' doesn't have a default value`

**Cause :** tu insères une ligne sans remplir une colonne obligatoire (`NOT NULL`) qui n'a pas de valeur par défaut.
**Solution :** renseigner la colonne dans l'`INSERT`, ou lui donner une valeur par défaut.

### `Access denied for user 'todo_user'@'localhost'` (HTTP 500 sur l'API)

**Cause :** le mot de passe envoyé par le code ne correspond pas à celui de l'utilisateur MySQL.
**Solution :** vérifie que le code et MySQL sont d'accord. Avec le code actuel, qui envoie un mot de passe vide, l'utilisateur doit être sans mot de passe :

```bash
sudo mysql -e "ALTER USER 'todo_user'@'localhost' IDENTIFIED BY '';"
```

Le message du serveur (Terminal 1) indique `using password: NO` ou `YES` : c'est la clé pour comprendre.

### `has no exported member named 'xxx'` (erreur `tsc`)

**Cause :** une fonction a été renommée dans un fichier, mais pas dans ceux qui l'importent.
**Solution :** chercher tous les endroits où l'ancien nom apparaît :

```bash
cd ~/My_eTodos/backend/src
grep -rn "ancienNom" .
```

Il faut corriger l'`import` **et** chaque appel.

### Les erreurs `tsc` apparaissent par vagues

`tsc` affiche d'abord les erreurs de **syntaxe**. Tant qu'il y en a, il ne montre pas les erreurs de **logique**. Quand tu en corriges, une nouvelle liste (souvent plus longue) peut apparaître : c'est normal.

### Les modifications du code n'ont aucun effet

**Cause :** tu as oublié de recompiler. Le serveur lance `dist/`, pas `src/`.
**Solution :** après chaque modification :

```bash
npx tsc
# puis arrête (Ctrl+C) et relance le serveur
node dist/index.js
```

### Ma commande SQL donne `commande introuvable`

**Cause :** tu l'as tapée dans le shell au lieu du prompt `mysql>`.
**Solution :** soit tu ouvres le client (`sudo mysql`), soit tu utilises `sudo mysql -e "ta commande;"`.

---

## 9. Mémo des commandes

| Action | Commande | Où |
|---|---|---|
| Importer la base | `sudo mysql < my_e-todo.sql` | racine |
| Installer le back | `npm install` | `backend/` |
| Compiler le back | `npx tsc` | `backend/` |
| Lancer le serveur | `node dist/index.js` | `backend/` |
| Compiler le front | `npx tsc` | `frontend/` |
| Tester l'API | `curl http://localhost:3000/todos` | n'importe où |
| Voir qui utilise le port | `ss -ltnp \| grep 3000` | n'importe où |
| Arrêter le serveur | `Ctrl+C` | Terminal 1 |
