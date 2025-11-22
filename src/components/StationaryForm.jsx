import React from 'react'

export default function StationeryForm({ product, setProduct, quantity, setQuantity, products, unitPrice, subtotal, discount, total, formatAmt }) {
  return (
    <section style={{ padding: 12, border: '1px solid rgba(43, 16, 150, 1)', borderRadius: 8 }}  className='w-full bg-sky-200 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5'>
      <h2 className='text-3xl '>Section 1 — Stationery</h2>
      <div style={{ marginTop: 8 }} className='w-full'>
        <label >Product Name:</label>
        <select value={product} onChange={(e) => setProduct(e.target.value)}>
          {Object.keys(products).map((p) => (
            <option key={p} value={p}>{p} —Product Price per unit in Rupees: ₹{products[p]}</option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 8 }}>
        <label>Quantity</label>
        <input type="number" min={0} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
      </div>

      <div style={{ marginTop: 8 }} >
        <div>Unit Price: {formatAmt(unitPrice)}</div>
        <div>Subtotal: {formatAmt(subtotal)}</div>
        <div>Discount: {formatAmt(discount)}</div>
        <div style={{ fontWeight: 600 }}>Total: {formatAmt(total)}</div>
      </div>
    </section>
  )
}