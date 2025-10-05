import { Router } from 'express'
import {
  getUserHandler,
  postUserHandler,
  getUserByIdHandler,
  deleteUserByIdHandler,
  putUserByIdHandler,
  patchUserByIdHandler
} from '../controllers/users.mjs'
import { validateUserPost, validateUserPut, validateUserIdParam } from '../validators/userValidator.mjs'

export const router = Router()

router.route('/')
  .get(getUserHandler)
  .post(validateUserPost, postUserHandler)

router.route('/:id')
  .get(validateUserIdParam, getUserByIdHandler)
  .delete(validateUserIdParam, deleteUserByIdHandler)
  .put(validateUserIdParam, validateUserPut, putUserByIdHandler)
  .patch(validateUserIdParam, patchUserByIdHandler)

export default router