import { Router } from 'express'
import {
  getUserHandler,
  postUserHandler,
  getUserByIdHandler,
  deleteUserByIdHandler,
  putUserByIdHandler,
  patchUserByIdHandler
} from '../controllers/users.mjs'
import { validateUserPost, validateUserPut } from '../validators/userValidator.mjs'

export const router = Router()

router.route('/')
  .get(getUserHandler)
  .post(validateUserPost, postUserHandler)

router.route('/:id')
  .get(getUserByIdHandler)
  .delete(deleteUserByIdHandler)
  .put(validateUserPut, putUserByIdHandler)
  .patch(patchUserByIdHandler)

export default router