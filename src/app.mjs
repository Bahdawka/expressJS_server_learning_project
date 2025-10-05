import express from 'express'

const PORT = 3000

const app = express()

// root
const getRootHandler = (req, res) => {
  res.end('Get root route')
}

// users
const getUserHandler = (req, res) => {
  res.end('Get users route')
}

const postUserHandler = (req, res) => {
  res.end('Post users route')
}

// users/:id
const getUserByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Get user by id route: ${id}`)
}

const deleteUserByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Delete user by id route: ${id}`)
}

const putUserByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Put user by id route: ${id}`)
}

const patchUserByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Patch user by id route: ${id}`)
}

// articles
const getArticlesHandler = (req, res) => {
  res.end('Get articles route')
}

const postArticlesHandler = (req, res) => {
  res.end('Post articles route')
}

// articles/:id
const getArticleByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Get article by id: ${id}`)
}

const deleteArticleByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Delete article by id rout: ${id}`)
}

const putArticleByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Put article by id: ${id}`)
}

const patchArticleByIdHandler = (req, res) => {
  const { id } = req.params
  res.end(`Patch article by id route: ${id}`)
}

app.get('/', getRootHandler)

app.route('/users')
  .get(getUserHandler)
  .post(postUserHandler)

app.route('/users/:id')
  .get(getUserByIdHandler)
  .delete(deleteUserByIdHandler)
  .put(putUserByIdHandler)
  .patch(patchUserByIdHandler)

app.route('/articles')
  .get(getArticlesHandler)
  .post(postArticlesHandler)

app.route('/articles/:id')
  .get(getArticleByIdHandler)
  .delete(deleteArticleByIdHandler)
  .put(putArticleByIdHandler)
  .patch(patchArticleByIdHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})