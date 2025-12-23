# MERN Inventory Management System

A full-stack Inventory Management System built using the **MERN stack**  
(MongoDB, Express.js, React, Node.js) with **Tailwind CSS** for styling.

This application allows users to:
- Add, edit, delete products
- View inventory statistics on a dashboard
- Track low-stock products
- Search and filter products
- Use pagination for large product lists

---

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Axios
- dotenv
- Nodemon

### Frontend
- React (Vite)
- Tailwind CSS
- Axios

---

## Project Structure

MERN-INVENTORY/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── config/
│ ├── app.js
│ └── README.md
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── index.html
│ └── README.md
│
└── README.md

Create a `.env` file inside the **backend** folder.


Add the following variables:

```env
<pre>
PORT=yourport
MONGO_URI=your_mongodb_connection_string

How to Run the Project Locally
1. Clone the Repository
git clone <your-repo-url>
cd MERN-INVENTORY

2. Run the Backend
cd backend
npm install
npm run dev


Backend will run at:

http://localhost:portno

3. Run the Frontend

Open a new terminal:

cd frontend
npm install
npm run dev


Frontend will run at:

http://localhost:5173

</pre>  

API overview
| Method | Endpoint          | Description                               |
| ------ | ----------------- | ----------------------------------------- |
| GET    | /api/products     | Get products (pagination, search, filter) |
| POST   | /api/products     | Add a new product                         |
| PUT    | /api/products/:id | Update a product                          |
| DELETE | /api/products/:id | Delete a product                          |

Dashboard Features

Total Products – Total number of products

Inventory Value – Sum of (price × quantity)

Low Stock Alert – Products with quantity < 10

Pagination – Efficient handling of large data

Search & Filter – Search by name, filter by category

Pagination Logic

Pagination is implemented on the backend to:

Reduce database load

Improve performance

Avoid sending large datasets

Frontend controls pagination via query params:

?page=1&limit=10

Future Improvements

Authentication (JWT)

Role-based access

Export inventory reports

Charts & analytics

Stock notifications

Author

Built by Farhan
MERN Stack Developer


---

## STEP 4: Verify it works

1. Save the file
2. Open it in VS Code → Markdown Preview
3. Push to GitHub:

```bash
git add README.md
git commit -m "Add main project README"
git push

