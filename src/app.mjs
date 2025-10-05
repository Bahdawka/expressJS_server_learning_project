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

const getUserByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Get user by id route: ${id}`)
}

app.get('/', getRootHandler)

app.get('/users', getUserHandler)
app.post('/users', postUserHandler)

app.get('/users/:id', getUserByIdHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})