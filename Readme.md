### 📘 Notes API – RESTful CRUD with Node.js, Express & MongoDB

This is a beginner-friendly Notes API that supports **Create**, **Read**, **Update**, and **Delete** operations for note-taking applications. Built using:

* ✅ Node.js
* ✅ Express.js
* ✅ MongoDB + Mongoose

---

### 🛠 Features

* ✍️ Add a new note
* 📚 Get all notes
* 📄 Get a single note
* 📝 Update a note
* ❌ Delete a note

---

### 🚀 Installation & Setup

```bash
git clone https://github.com/tejasderle24/notes-api.git
cd notes-api
npm install
```

Create a `.env` file and add your MongoDB URI:

```env
MONGODB_URI=mongodb://localhost:27017/notesdb
PORT=5000
```

Start the server:

```bash
npm run dev
```

---

### 📂 Folder Structure

```
📁 notes-api
├── 📁 models
│   └── Note.js
├── 📁 routes
│   └── noteRoutes.js
├── 📁 controllers
│   └── noteController.js
├── 📁 config
│   └── db.js
├── index.js
└── .env
```

---

### 📬 API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/notes`     | Get all notes     |
| GET    | `/api/notes/:id` | Get single note   |
| POST   | `/api/notes`     | Create a new note |
| PUT    | `/api/notes/:id` | Update a note     |
| DELETE | `/api/notes/:id` | Delete a note     |

---

### 📦 Sample Note Object

```json
{
  "title": "Meeting Notes",
  "content": "Discuss the roadmap for Q4"
}
```

---

### 🧪 Test with Postman

1. Open Postman
2. Set base URL to `http://localhost:5000/api/notes`
3. Test each route (GET, POST, PUT, DELETE)

---

### 🤝 Contributing

Pull requests are welcome! Open an issue first to discuss changes.

---

### 📄 License

MIT License


---

## ✍️ Author

**Tejas Derle**\
Full-Stack Web Developer\
[LinkedIn](https://www.linkedin.com/in/tejasderle) | [GitHub](https://github.com/tejasderle24)

