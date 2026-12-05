# Run GodzillaCoder SupportDesk in VS Code on Windows

This guide runs your **existing backend (Project A)** and the **new React frontend** side by side.
Nothing in the backend needs to be changed.

---

## 1. Install the tools (one time)

1. **Node.js LTS** – download from https://nodejs.org and install with the default options.
2. **VS Code** – https://code.visualstudio.com
3. Open a new terminal (PowerShell) and check:
   ```powershell
   node -v
   npm -v
   ```
   Both should print a version number. If not, restart your computer and try again.

> If PowerShell says *"running scripts is disabled on this system"* when you run `npm`, run this once:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer **Y**.

---

## 2. Put the folders side by side

Create one project folder, for example `C:\COMP229\GodzillaCoder`, and unzip both into it:

```
C:\COMP229\GodzillaCoder\
├── Project A\                            ← your existing backend (unchanged)
└── godzillacoder-supportdesk-frontend\   ← the new React frontend
```

In VS Code: **File → Open Folder…** → choose `C:\COMP229\GodzillaCoder`.

---

## 3. Check the backend `.env`

Open `Project A\.env`. It must contain three lines (your team already has real values):

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/support_ticket_db?retryWrites=true&w=majority
JWT_SECRET=<your-secret>
```

**MongoDB Atlas network access:** in Atlas go to **Network Access → Add IP Address → Add Current IP Address**.
On the college network you may need **Allow Access from Anywhere (0.0.0.0/0)** for the demo.

---

## 4. Start the backend (Terminal 1)

In VS Code: **Terminal → New Terminal**, then:

```powershell
cd "Project A"
npm install
npm start
```

You should see:

```
Connected to MongoDB Atlas
Server running on port 5000
```

Leave this terminal running. (Optional check: open http://localhost:5000 – it shows *"Support Ticket Management API is running..."*.)

---

## 5. Start the frontend (Terminal 2)

Click the **+** in the terminal panel to open a second terminal, then:

```powershell
cd godzillacoder-supportdesk-frontend
npm install
npm run dev
```

You should see `Local: http://localhost:5173/`. **Ctrl + click** the link (or open it in Chrome/Edge).

---

## 6. Create the accounts for the demo

### A regular user
On the website click **Register here**, fill in the form, and click **Create Account**. You are logged in automatically.

### The first administrator
The registration form always creates normal users. Create an admin once using **Thunder Client** (VS Code extension) or **Postman**:

- Method: `POST`
- URL: `http://localhost:5000/api/auth/register`
- Body → JSON:
  ```json
  {
    "name": "Admin GodzillaCoder",
    "email": "admin@godzillacoder.com",
    "password": "Admin123!",
    "role": "admin"
  }
  ```

You should get `"User registered successfully"`. Log in on the website with that email and password – the **Admin Dashboard** link appears in the sidebar.

After that, the admin can promote other users from **Admin Dashboard → User Management → Role**.

Or use PowerShell instead of Thunder Client:
```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/register -ContentType "application/json" -Body '{"name":"Admin GodzillaCoder","email":"admin@godzillacoder.com","password":"Admin123!","role":"admin"}'
```

---

## 7. Suggested live demo order (about 5 minutes)

1. **Login page** – try a wrong password to show the *Invalid credentials* error.
2. **Register** a new student account → lands on the **Dashboard** (empty).
3. **Create Ticket** – submit 2–3 tickets with different priorities → redirected to **My Tickets**.
4. **My Tickets** – show the search bar and the status filter.
5. **Ticket Details** – click **View Details**, then **Edit Ticket**, change the status, **Save Changes**.
6. **Sign out**, log in as the **admin**.
7. **Admin Dashboard** – show the statistics, change a ticket status from the drop-down, open **User Management**, change a role.
8. Resize the browser (or press F12 → device toolbar) to show the tablet and mobile layouts.

---

## 8. Take the screenshots for the design document

1. Keep both terminals running and open http://localhost:5173 in Chrome or Edge.
2. Press **Ctrl + 0** (100% zoom) and make the window full screen.
3. Make sure there are a few tickets so tables are not empty.
4. Press **Windows + Shift + S** → **Window** mode → click the browser.
5. In `GodzillaCoder_External_Design_Document.docx`, Section 6, click in the grey box for the page, delete the placeholder text and press **Ctrl + V**. Right-click the image → **Size and Position** → width **6.5"**.

Capture: Login, Dashboard, Create Ticket, My Tickets, Ticket Details, Admin Dashboard.

---

## 9. Common problems

| Problem | Fix |
|---|---|
| Website says *"Cannot reach the server. Make sure the backend is running on port 5000."* | Terminal 1 is stopped or crashed. Run `npm start` in `Project A` again. |
| Backend prints `MongoDB connection error` | Check `MONGO_URI` in `.env` and the Atlas **Network Access** IP list. |
| `Port 5173 is already in use` | Another `npm run dev` is still running. Close the old terminal, or Vite will offer another port. |
| Backend runs on a port other than 5000 | In the frontend folder, copy `.env.example` to `.env`, set `VITE_BACKEND_URL=http://localhost:<port>`, then restart `npm run dev`. |
| Logged out suddenly | The JWT expires after 1 day. Log in again. |
| Admin Dashboard link missing | The account's role is `user`. Create/promote an admin (step 6). |
| `npm` not recognised | Node.js is not installed or VS Code was open during install. Reinstall Node.js and restart VS Code. |

---

## 10. Optional: production build

```powershell
cd godzillacoder-supportdesk-frontend
npm run build      # creates the dist/ folder
npm run preview    # serves the built site on http://localhost:4173 (uses the same /api proxy)
```

For a deployed site (no proxy), set `VITE_API_URL` in `.env` to the full backend URL (for example `https://your-api.onrender.com/api`) **before** `npm run build`. The backend already has `cors()` enabled, so cross-origin requests are allowed.
