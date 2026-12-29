# Mini Message Board

A small message board built with Node.js, Express, and EJS for The Odin Project. Visitors can read messages, post one under their name, and open any message to see its author, text, and posting time.

## Run locally

With Node.js and npm installed, open a terminal in the project folder and run:

```bash
npm ci
node app.js
```

Open [the board](http://127.0.0.1:3002) in your browser. The default port is `3002`. You can set the `PORT` environment variable to use a different port.

During development, you can start the server in watch mode so it restarts automatically when you edit your JavaScript files:

```bash
node --watch app.js
```

## Try it

1. Click **Naya message likho** on the homepage.
2. Enter your name and a message, then click **Post message**.
3. Find your message on the board and click **Open** to view its details.

## How it works

`GET /` renders the board using an EJS template. `GET /new` displays the submission form. When you submit it, the browser sends a `POST /new` request. Express parses the form fields, and the route adds the message and its timestamp to the array. The browser then redirects to the board.

Messages live in server memory. Refreshing the browser keeps them on the board. Restarting the server restores the original sample messages.

## Project layout

| Path | Purpose |
| --- | --- |
| `app.js` | Configures Express, form parsing, static files, and the server port |
| `routes/indexRouter.js` | Stores messages and handles requests for the board, form, and detail pages |
| `views/` | Contains the EJS templates for the board, submission form, and individual messages |
| `public/styles.css` | Styles the board and form |