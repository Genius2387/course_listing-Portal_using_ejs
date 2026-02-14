const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const courses = [
  { id: 1, name: "MERN Stack", duration: "6 Months", fees: 25000 },
  { id: 2, name: "Python Full Stack", duration: "5 Months", fees: 20000 },
  { id: 3, name: "Java Development", duration: "4 Months", fees: 18000 }
];

app.get("/", (req, res) => {
  res.render("home", { totalCourses: courses.length });
});

app.get("/courses", (req, res) => {
  res.render("courses", { courses });
});


app.get("/course/:id", (req, res) => {
  const courseId = parseInt(req.params.id);
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return res.send("Course Not Found");
  }

  res.render("course-details", { course });
});


app.get("/about", (req, res) => {
  res.render("about");
});

const PORT=3000
const HOST="127.0.0.1"
app.listen(PORT,HOST,()=>{
    console.log(`Server is Running....on http://${HOST}:${PORT}`)
})  
