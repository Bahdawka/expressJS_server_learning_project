import Joi from 'joi'

const userSchema = Joi.object({
  name: Joi.string().required().min(3).max(30),
  email: Joi.string().required().email(),
  age: Joi.number().required().min(0).max(100)
})

const validateUserPost = (req, res, next) => {
  const { error } = userSchema.validate(req.body)
  if (error) {
    return res.status(400).json(error.details[0].message)
  }
  next()
}

const validateUserPut = (req, res, next) => {
  const { error } = userSchema.validate(req.body)
  if (error) {
    return res.status(400).json(error.details[0].message)
  }
}

export { validateUserPost, validateUserPut }