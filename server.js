const express = require("express")
const port = 2222
const app = express()
app.use(express.json())
require("./config/database")
const userRouter = require("./routes/userRouter")

app.use(userRouter)


app.listen(port, ()=>{
  console.log(`server is running on port ${port}`);
  
})