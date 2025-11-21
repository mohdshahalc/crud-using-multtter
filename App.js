const express=require('express')
const route=require('./Router/Router')

const app=express()

app.use(express.json())


app.use('/',route)


app.listen(3000)

