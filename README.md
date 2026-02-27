# Xartup

Xartup is a startup discovery and research platform designed for venture sourcing. It allows users to explore companies, enrich startup data, organize companies into lists, and save reusable search filters.

This project was built as part of a VC sourcing assignment and demonstrates a full-stack workflow with a modern frontend and Node.js backend.

## Features
### Company Discovery
* Browse and search startup companies
* Filter by category
* Sort by name, employees, or stage
* Pagination support
### Company Enrichment
* Fetch additional company insights using website data
* Extract summaries, keywords, and key information
### Lists (Research Buckets)
* Create custom lists
* Add companies to lists
* Remove companies from lists
* Organize research into structured buckets
### Saved Searches
* Save custom search filters
* Reapply searches instantly
* Delete saved searches
### Authentication
* Register and login users
* JWT-based authentication
* Persistent sessions using localStorage

## Tech Stack
### Frontend
* React (Vite)
* Redux Toolkit
* React Router
* Tailwind CSS
* Axios

### Backend
* Node.js
* Express.js
* MongoDB with Mongoose
* JWT Authentication
* Cheerio (for enrichment scraping)

## Project Structure
```
Xartup/
│
├── src/                  # Frontend
│   ├── api/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── utils/
│   ├── store.js
│   └── main.jsx
│
├── NodeJS/               # Backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── README.md
```
## Installation
1. Clone the repository
```bash
git clone https://github.com/Areaxis/Xartup-Project.git
cd Xartup-Project
```
2. Install frontend dependencies
```bash
cd src
npm install
```
3. Install backend dependencies
```bash
cd ../NodeJS
npm install
```
## Environment Variables

### Create a .env file inside the NodeJS folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
## Running the Project
### Start Backend
```bash
cd NodeJS
npm start
```
### Start Frontend
```bash
cd src
npm run dev
```

Frontend runs on:
```bash
http://localhost:5173
```
Backend runs on:
```bash
http://localhost:5000
```

## Author

### Khriesezo Peseyie
GitHub: https://github.com/Areaxis
LinkedIn: https://www.linkedin.com/in/khriesezo-peseyie
