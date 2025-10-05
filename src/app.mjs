import express from 'express'

const PORT = 3000

const app = express()

const firstHandler = (req, res, next) => {
  console.log('#1 Response from server')
  next()
}

const secondHandler = (req, res, next) => {
  console.log('#2 Response from server')
  next()
}

const thirdHandler = (req, res) => {
  console.log('#3 Response from server')
  res.end('#3 Response from server')
}

app.get('/', firstHandler, secondHandler, thirdHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})