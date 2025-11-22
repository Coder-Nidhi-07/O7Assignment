import React from 'react'

export default function PrintingForm({ pages, setPages, printType, setPrintType, urgent, setUrgent, subtotal, discount, urgencyFee, total, formatAmt }) {
  return (
    <section style={{ padding: 12, border: '1px solid #0d1d52ff', borderRadius: 8 }} className='w-full bg-sky-200 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5'>
      <h2 className='text-3xl'>Section 2 — Printing</h2>

      <div style={{ marginTop: 8 }}>
        <label>Pages</label>
        <input type="number" min={0} value={pages} onChange={(e) => setPages(e.target.value)} />
      </div>

      <div style={{ marginTop: 8 ,border: '1px solid rgba(99, 92, 128, 1)', borderRadius: 8}}>
        <label>Print Type</label>
        <select value={printType} onChange={(e) => setPrintType(e.target.value)}>
          <option value="bw">Black & White ——Price is:       ₹5/page</option>
          <option value="color">Color —Price is:     ₹10/page</option>
        </select>
      </div>

      <div style={{ marginTop: 8 }}>
        <label>
          <input type="checkbox"  onChange={(e) => setUrgent(e.target.checked)} className='' />
          {' '}Urgent (+₹50)
        </label>
      </div>

      <div style={{ marginTop: 8 }}>
        <div>Subtotal: {formatAmt(subtotal)}</div>
        <div>Discount: {formatAmt(discount)}</div>
        <div>Urgency Fee: {formatAmt(urgencyFee)}</div>
        <div style={{ fontWeight: 600 }}>Total: {formatAmt(total)}</div>
      </div>
    </section>
  )
}