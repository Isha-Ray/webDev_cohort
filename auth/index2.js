// const express = require('express');

// const app = express();
// app.use(express.json());

// const users = [];

// // should return a random long string
// function generateToken() {}

// // function signinHandler(req, res) {}

// app.post("/signup", function(req, res) {
//     /// input validations using zod
//     const username = req.body.username;
//     const password = req.body.password;

//     if(users.find(u => u.username === username)) {
//         res.json({
//             message: "You are already signed up"
//         })
//         return; 
//     }

//     users.push({
//         username: username,
//         password: password
//     })

//     res.json({
//         message: "You are signed up"
//     })

//     console.log(users)
// })

// app.post("/signin", function(req, res) {

//     const username = req.body.username;
//     const password = req.body.password;

//     // maps and filter
//     let foundUser = null;

//     for(let i=0; i<users.length; i++) {
//         if(users[i].username == username && users[i].password == password) {
//             foundUser = users[i];
//         }
//     }

//     // const foundUser = users.find(function(u) {
//     //     if(u.username == username && u.password == password) {
//     //         return true;
//     //     }
//     //     else {
//     //         return false;
//     //     }
//     // })

//     if(foundUser) {
//         const token = generateToken();
//         foundUser.token = token;
//         res.json({
//             token: token
//         })
//     } else {
//         res.status(403).send({
//             message: "Invalid username or password"
//         })
//     }
//     console.log(users)
// })



// //// authenticated endpoint(ep)

// app.get("/me", function(req, res) {
//     const token = req.headers.token
//     let foundUser = null;

//     for(let i = 0; i< users.length; i++) {
//         if(users[i].token == token) {
//             foundUser = users[i]
//         }
//     }

//     if (foundUser) {
//         res.json({
//             username: foundUser.username,
//             password: foundUser.password
//         })
//     } else {
//         res.json({
//             message: "token invalid"
//         })
//     }
// })

// app.listen(3000);


// ----------------------------------------------------------------------------------------

const express = require('express');
const jwt = require('jsonwebtoken');
const JWT_SECRET = "randomishailoveyou"
const app = express();
app.use(express.json());

const users = [];

app.post("/signup", function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username: username,
        password: password
    })

    res.json({
        message: "You are signed up"
    })

    console.log(users)

})

app.post("/signin", function(req, res) {

    const username = req.body.username;
    const password = req.body.password;

    // maps and filter
    let foundUser = null;

    for(let i=0; i<users.length; i++) {
        if(users[i].username == username && users[i].password == password) {
            foundUser = users[i];
        }
    }

    if(foundUser) {
        const token = jwt.sign({
            username: username,
            password: password,
            firstname,
            lastName,
            courses: []

        }, JWT_SECRET) ;

        // foundUser.token = token;
        res.json({
            token: token
        })
    } else {
        res.status(403).send({
            message: "Invalid username or password"
        })
    }
    console.log(users)
})

app.post("/me", function(req, res) {
    const token = req.headers.token // jwt
    const decodedInformation = jwt.verify(token, JWT_SECRET);
    const unAuthDecodedInfo = jwt.decode(token,);
    const username = decodedInformation.username
    let foundUser = null;

    for(let i=0; i<users.length; i++) {
        if(users[i].username == username) {
            foundUser = users[i]
        }
    }

    if(foundUser) {
        res.json({
            username: foundUser.username,
            password: foundUser.password
        })

    } else {
        res.json({
            message: "token invalid"
        })
    }
})              

app.listen(3000);// that thhe http server is listening on port 3000