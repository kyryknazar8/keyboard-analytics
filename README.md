Keyboard Analytics — Real-time keyboard analytics

A full-stack application for collecting keyboard keystroke statistics with real-time visualization.
Implemented using NestJS + TypeORM + PostgreSQL + WebSocket + Next.js + MobX + Recharts.

Project description

The project consists of two parts:
Backend (NestJS + PostgreSQL) — receives keystrokes via WebSocket, stores them in a database, and transmits updated statistics to all clients in real time.

Frontend (Next.js + MobX) — displays dynamic keystroke statistics in the form of a graph (horizontal bar chart).

Also implemented:
SSR (Server-Side Rendering) — the first page load is available to SEO crawlers.
Optimization of database writing through memory cache.
Static pages for each key (for example: /key/a, /key/x) with auto-refresh every 60 seconds.
Statistics clearing button.

Technologies:
-Backend
-NestJS
-TypeORM
-PostgreSQL
-Socket.io

Frontend
-Next.js 14 (App Router)
-MobX
-Recharts
-TypeScript

Monorepository structure
keyboard-analytics/
│
├── apps/
│   ├── server/           # NestJS backend
│   └── frontend/         # Next.js frontend
│
├── docker-compose.yml    # PostgreSQL container
└── README.md


Installation and launch
1.Cloning the repository
git clone https://github.com/yourusername/keyboard-analytics.git
cd keyboard-analytics

2.Launching the database via Docker
docker-compose up -d

This will launch the postgres-keyboard container with the keyboard_analytics database.

3.Backend (NestJS)
Configuration

Go to apps/server and create a .env file:
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=keyboard_analytics
PORT=3001

Start the server!
cd apps/server
npm install
npm run start:dev

The server will be available at:
http://localhost:3001

4.Frontend (Next.js)
cd apps/frontend
npm install
npm run dev

The interface will be available at:
http://localhost:3000

Functionality:
Function    Description
-Key presses    Each key press is sent to the server via WebSocket.
-Storage in the database    Keys are stored in PostgreSQL with a press counter.
-Real time    Data is displayed on the graph without reloading the page.
-SEO accessibility (SSR)    When first loaded, statistics are rendered on the server.
-Recording optimization    Data is cached in memory and written to the database once per second.
-Statistics clearing    The “Clear statistics” button deletes all records from the database.
-Pages for keys	For each key, there is a page /key/[key] with the number of presses and “back/forward” buttons.
-Recording optimization (Additional task #1)

To avoid overloading the database with a large number of presses:
-Buffering via Map in memory is used.
-Presses are collected in a buffer.
-Every second, the buffer is flushed to the database (upsert via TypeORM QueryBuilder).
-This significantly reduces the number of records in the database when events occur frequently.

Code: apps/server/src/keys/keys.service.ts

Static pages (Additional task #2)

Each key has its own page /key/[key]

Data is updated once per minute (revalidate = 60)

There are navigation buttons:
-Back — key with more clicks
-Forward — key with fewer clicks

Example of operation:
→ The user opens the page.
→ Presses keys on the keyboard.
→ Keystrokes are sent via WebSocket to the server.
→ The server updates the statistics and broadcasts the updated data to all clients.
→ The front end instantly displays the changes on the graph.

REST API
Method        Endpoint                Description
GET         /keys/stats	             Get statistics
DELETE      /keys/clear             Clear statistics
GET       /keys/:key/count     Get the count for a specific key

WebSockets
Event            Direction             Description
keyPressed    client → server    The user pressed a key
statsUpdate    server → clients    Updated statistics