# Grocery Mart Management System

CS2134 Database Systems project. A web system for a supermarket: inventory, billing (POS), suppliers, customers, finance and reports.

- Requirements: [docs/srs.docx](docs/srs.docx)
- Phase plan: [docs/PHASES.md](docs/PHASES.md)
- Database design: [docs/database-design.md](docs/database-design.md) · ER diagram: open `docs/er-diagram.html` in a browser (rebuild with `npm run er`)

**Stack:** Node.js + Express · MySQL 8.0 · HTML/CSS/JavaScript

## Folder layout

```
database/   schema.sql and seed.sql (the database)
docs/       SRS and phase plan
public/     web pages (HTML, CSS, JS)
src/        Express server code
```

## Setup (do this once on your PC)

### 1. Install the tools

- [Node.js LTS](https://nodejs.org) (v20 or newer)
- [MySQL 8.0 Community Server + Workbench](https://dev.mysql.com/downloads/installer/)
- [Git](https://git-scm.com)
- VS Code

Check they work (in a terminal):

```
node -v
mysql --version
git --version
```

### 2. Get the code

```
git clone https://github.com/ayeshamumtaz88/grocery-mart.git
cd grocery-mart
npm install
```

### 3. Create the database and a user

Open MySQL Workbench (or `mysql -u root -p`) and run, choosing your own password:

```sql
CREATE DATABASE grocery_mart CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER 'grocery_app'@'localhost' IDENTIFIED BY 'your_password_here';
GRANT ALL PRIVILEGES ON grocery_mart.* TO 'grocery_app'@'localhost';
FLUSH PRIVILEGES;
```

From Phase 3 onwards, also load the tables and sample data:

```
mysql -u grocery_app -p grocery_mart < database/schema.sql
mysql -u grocery_app -p grocery_mart < database/seed.sql
```

### 4. Create your `.env` file

Copy `.env.example` to `.env` and put your password in it:

```
copy .env.example .env
```

**Never commit `.env`.** It is already in `.gitignore`.

### 5. Run the app

```
npm run dev
```

Open http://localhost:5050. It should say **Database status: connected**.

## Team workflow

1. `git pull` before you start work.
2. Make a branch for your task: `git checkout -b phase5-products`
3. Commit small changes with clear messages.
4. `git push` and open a Pull Request; a teammate reviews it.
5. Schema changes only in `database/schema.sql`, agreed with the group.
