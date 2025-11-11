import { Router } from 'express'
import { getHealth } from '../../services/health.service.js'

const router = Router()

router.get('/', (_req, res) => {
  const data = getHealth()
  res.json(data)
})

export default router



