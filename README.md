# 🔗 URL Shortener

A simple URL shortener built using Node.js, Express, and PostgreSQL.
It converts long URLs into short, easy-to-share links and redirects users back to the original URL.

This project helped me understand how backend systems like bit.ly work at a basic level.

---

## 🚀 Features

* Shorten long URLs into unique short IDs
* Redirect short URL → original URL
* PostgreSQL database integration
* Simple REST API structure
* Basic URL storage system

---

## 🛠️ Tech Stack

| Technology | Purpose                   |
| ---------- | ------------------------- |
| Node.js    | Backend runtime           |
| Express.js | Web framework             |
| PostgreSQL | Database                  |
| nanoid     | Generate unique short IDs |

---

## 📦 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/url-shortener.git
cd URL_Shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env` file:

```
DATABASE_URL=your_postgres_connection_string
PORT=3000
```

### 4. Run the project

```bash
npm start
```

or

```bash
nodemon index.js
```

---

## 🧠 How it works

| Step | Description                              |
| ---- | ---------------------------------------- |
| 1    | User sends a long URL                    |
| 2    | Backend generates short ID using nanoid  |
| 3    | URL + ID stored in PostgreSQL            |
| 4    | Visiting short URL redirects to original |

---

## 📌 API Routes

| Method | Route     | Description              |
| ------ | --------- | ------------------------ |
| POST   | /shorten  | Create short URL         |
| GET    | /:shortId | Redirect to original URL |

### Example Request

```json
{
  "original_url": "https://example.com"
}
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE urls (
    id SERIAL PRIMARY KEY,
    original_url TEXT NOT NULL,
    short_id VARCHAR(20) UNIQUE NOT NULL,
    clicks INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📚 What I Learned

* Backend development using Node.js + Express
* PostgreSQL database integration
* REST API design
* URL redirection logic
* Generating unique IDs using nanoid

---

## 🔮 Future Improvements

* Add click analytics
* Custom short URLs
* Frontend UI
* Authentication system

---

