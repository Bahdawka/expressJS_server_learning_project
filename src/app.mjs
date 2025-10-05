import express from 'express'

const PORT = 3000

const app = express()

const getRootHandler = (req, res) => {
  res.end('GET root route')
}

const getUserHandler = (req, res) => {
  res.end('GET users route')
}

const postUserHandler = (req, res) => {
  res.end('POST users route')
}

app.get('/', getRootHandler)

app.get('/users', getUserHandler)
app.post('/users', postUserHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})