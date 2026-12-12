require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public')) 
app.use((req, res, next) => {console.log(req.method, req.url); 
 next();
});
app.get('/api' , (req, res) => {
    res.send('My Week 2 API!');
});

app.get('/user/:id', (req, res)=> {
    res.send('User ${req.params.id }profile');
});

app.post('/user' , (req, res)=>
{ 
const { name, email } = req.body;
if (!name || !email) {
    return res.status(400).json({
        error: 'Name and email are required'
    });
}
res.send('Hello, ${name}!');
});




app.listen(process.env.PORT, () =>{
    console.log('Server running');
});
