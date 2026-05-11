 require('dotenv').config()
 const PORT = 2500
 require('./config/database')
 require('./models/user')
 const swagger = require('./swagger')
 const swaggerUi = require('swagger-ui-express')
 const express_session = require('express-session')
 const userInfo = require('./router/user')
 const groupRouter = require('./router/group')
 const express = require('express')
const router = require('./router/user')
const requestRouter = require('./router/request')
const paymentRouter = require('./router/paymentRouter')

 require('./middlewares/passport')
 const passport = require('passport')
 const app = express()
 app.use(express.json())
 app.use('/apisDocs', swaggerUi.serve, swaggerUi.setup(swagger))

 app.use(express_session({
  secret: 'dabest',
  resave: true,
  saveUninitialized: true
 }))
 app.use(passport.initialize());
 app.use(passport.session())
 app.use(userInfo)
 app.use('/api/v1/group',groupRouter)
 app.use('/api/v1/user',router)
app.use('/api/v1',requestRouter)
app.use('/api/v1/payment',paymentRouter)

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'  
  })
})

app.use((err, req, res, next)=>{

  if(err.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Session expired: please login to continue'
            })
        }

        if(err.name === 'MulterError'){
          return res.status(400).json({
            message: err.message
          })
        }
  console.log(err.message)
  res.status(500).json({
    message: 'something went wrong'
  })
})


const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('Connected to Database');
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})  
}).catch((error) => {
    console.error('Error connecting to Database:', error.message);
});     