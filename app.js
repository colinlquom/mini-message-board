const express = require("express"); 
const path = require("node:path"); 
const indexRouter = require("./routes/indexRouter");

const app = express(); 

app.set("views", path.join(__dirname, "views")); 
app.set("view engine", "ejs"); 

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/", indexRouter);

const port = Number(process.env.PORT ?? 3002);

app.listen(port, "0.0.0.0", (error) => {
  if (error) throw error;
  console.log(`Message board listening on port ${port}`);
});