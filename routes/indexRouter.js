const express = require("express"); 
const router = express.Router(); 

const messages = [
  { id: 1, user: "Sachin", text: "Welcome to the board!", added: new Date() },
  { id: 2, user: "Neha", text: "Kal coding meetup hai.", added: new Date() },
  { id: 3, user: "Rohit", text: "Kya kar rahe ho?", added: new Date() },
];

router.get("/", (req, res) => {
  res.render("index", { title: "Mini Message Board", messages });
});

router.get("/new", (req, res) => {
  res.render("form");
});

router.post("/new", (req, res) => {
  const messageUser = req.body.messageUser;
  const messageText = req.body.messageText;

  messages.push({
    id: messages.length + 1,
    user: messageUser,
    text: messageText,
    added: new Date(),
  });

  res.redirect("/");
});
router.get("/messages/:id", (req, res) => {
  const id = Number(req.params.id);
  const message = messages.find((item) => item.id === id);

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("message", { message });
});
module.exports = router ; 
