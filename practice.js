const express = require('express');
const app = express();
user = [{
    name : 'anirudh',
    kidney : [{
        type : 'good',
    }]
}];
app.use(express.json());
app.get('/user',(req,res)=>{
    const iskidney = user[0].kidney
    const numberofkid = iskidney.length
    let healthy = 0
    let unhealthy = 0
    for(let i=0;i<numberofkid;i++){
        if(iskidney[i].type === 'good'){
            healthy = healthy + 1
        }else if(iskidney[i].type === 'bad'){
            unhealthy = unhealthy + 1
        }
    }
    res.json({numberofkid,healthy,unhealthy})
})
app.post('/user',(req,res)=>{
    const health = req.body.ishealthy
    user[0].kidney.push({
        type : health
    })
    res.json({
        msg:"done"
    })
})
app.put('/user',(req,res)=>{
    for (let i=0;i<user[0].kidney.length;i++){
        user[0].kidney[i].type = 'good'
    }
    res.json({
        mes:"done"
    })
})
app.delete('/user',(req,res)=>{
    user[0].kidney.pop()
    res.json({
        mes:"done"
    })
})
app.listen(3000)