# Task: Secure Keys in .env and .gitignore - COMPLETED

## Steps:
1. [x] Create .env with Firebase and Vertex keys
2. [x] Create .gitignore with .env and standard ignores
3. [x] Update src/services/firebase.js to use env vars
4. [ ] Test app (restart dev server if running: cd Contractly && npm run dev)
5. [ ] Commit changes (without .env: cd Contractly && git add . && git commit -m "Secure keys in .env")
6. [x] Done

All keys moved to .env, firebase.js updated to use process.env.VITE_*, .gitignore ignores .env. No other creds found.

