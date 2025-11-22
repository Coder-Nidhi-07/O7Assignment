export function generateOrderID() {
  const d = new Date()
  const datePart = d.toISOString().slice(0,10).replace(/-/g,'')
  const ts = String(d.getTime()).slice(-6)
  const rnd = Math.floor(Math.random()*900 + 100)
  return `ORD-${datePart}-${ts}-${rnd}`
}

export function formatAmt(n) {
  return '₹' + (Number(n || 0)).toFixed(2)
}