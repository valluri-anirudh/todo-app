const express = require('express');
const app = express();
app.use(express.json())
app.get('/rider1',(req,res)=>{
    res.json({
        mes : "u have successfully rider1"
    })
})
app.listen(3000);
