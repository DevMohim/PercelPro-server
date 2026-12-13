// @ts-ignore Express type declarations are not installed.
import express from 'express'
import cors from 'cors'
import BranchRouter from './modules/branch/branch.route.js'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use('/api/v1', BranchRouter)


app.get('/', (req, res) => {
  res.send({
   success: true,
   message: 'Welcome to the PercelPro API',
  })
})

export default app