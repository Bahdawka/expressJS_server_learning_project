import express from 'express'
import rootRouter from './routes/root.mjs'
import usersRouter from './routes/users.mjs'
import articlesRouter from './routes/articles.mjs'

const PORT = 3000
const app = express()

app.use('/', rootRouter)
app.use('/users', usersRouter)
app.use('/articles', articlesRouter)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})