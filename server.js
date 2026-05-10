// step 1: import the express module
const express = require('express');

//step 2: create an express application instance
const app = express();

const studentInfo = [
    { name: "Alice", age: 20, grade: "A" },
    { name: "Bob", age: 21, grade: "B" },
    { name: "charlie", age: 22, grade: "c" }
]

app.get("/all-data",(req , res)=>{
    res.json(studentInfo)
})

// step 3: Define a route handler for GET request to /
app.get('/', function(req, res) {
    res.send('Hello, World! Welome to Express.js!');
});

app.get("/about" , (request , response)=>{
    response.send("this is about page")
})

app.get("/contact" , (request , response)=>{
    response.send("this is contact page")
})

// Step 4: Start listening on port 3000
app.listen(3000, function(){
    console.log('Server is up and runing');
});
