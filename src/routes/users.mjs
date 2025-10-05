import { Router } from 'express'
import {
  getUserHandler,
  postUserHandler,
  getUserByIdHandler,
  deleteUserByIdHandler,
  putUserByIdHandler,
  patchUserByIdHandler
} from '../controllers/users.mjs'

export const router = Router()

router.route('/')
  .get(getUserHandler)
  .post(postUserHandler)

router.route('/:id')
  .get(getUserByIdHandler)
  .delete(deleteUserByIdHandler)
  .put(putUserByIdHandler)
  .patch(patchUserByIdHandler)

export default router