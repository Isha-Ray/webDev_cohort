// const fs = require("fs");

// fs.readFile("a.txt", "utf-8", function(err, data){
//     console.log(data);
// })

const express = require("express")
const app = express()

// route handlers
// / route
// GET method
// app.get('/', function(req, res){
//     // all things related to the request
//     // res.send('Hello World')
//     res.json({
//         name: "isha"
//     })
//     // res.send("<b>hi there</b>")
// })

// req - request
// res - response

// app.post('/', function(req, res){
//     res.send('Hello World from the post endpoint');
// })

// app.get('/asd', function(req, res){
//     res.send('Hello from the asd endpoint')
// })

// let todos = []; // todos is not a global array

let users = {
    1: {
        todos: []
    },
    2: {
        todos: []
    }
}
/////////// store the data in a file, foundation for databases///////////////////
/////////// add user logic
app.post('/', function(req, res){
    // create a random id fro the todo
    // extract the todo title from the body
    todos.push({
        title,
        id
    })
})

app.delete('/', function(req, res) {
    // extract the todo id
    // remove the todo from here
})

app.get('/', function(req, res) {
    res.json({
        todos
    })
})






app.listen(3000) // which port