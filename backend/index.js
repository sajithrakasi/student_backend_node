const express=require('express')
const student=require("./routes/Student")
const login=require("./routes/Login")
const mongoose=require('mongoose')
const path = require('path');
const app=express()
const cors=require('cors')
app.use(cors())
mongoose.connect('mongodb://127.0.0.1/student')
mongoose.connection.on('connected',()=>{
    console.log("Mongodb is connected succesfully")
})
app.get('/login',(req,res)=>{
    res.send("Home page")
})
 app.use('/student',student)

 app.use('/login',login)

 // Serve static files from the React build directory
app.use(express.static(path.join(__dirname,'..', 'project','build')));

// This should be the last route to handle all requests
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..','project','build', 'index.html'));
});

 const PORT = process.env.PORT || 3000;

app.listen(3000,()=>{
    console.log(`server is running on port ${PORT}`)
})

