export function getHealth() {
  return {
    ok: true,
    message: 'API is healthy',
    time: new Date().toISOString()
  }
}



