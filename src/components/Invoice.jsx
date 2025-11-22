import React from 'react'

export default function Invoice({ orderId, customerName, orderDate, product, quantity, unitPrice, stationerySubtotal, stationeryDiscount, stationeryTotal, pages, printType, urgency, printingSubtotal, printingDiscount, printingTotal, combinedBeforeTax, taxAmount, delivery, grandTotal, formatAmt }) {
  return (
    <section style={{ marginTop: 20, padding: 12, border: '1px solid #ccc', borderRadius: 8 }} className='w-full bg-sky-200 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5'>
      <h2 className='text-3xl'>Order Summary / Invoice</h2>
      <div>Order ID: {orderId}</div>
      <div>Customer: {customerName}</div>
      <div>Date: {orderDate.toLocaleString()}</div>

      <h3 style={{ marginTop: 10 }}>Stationery</h3>
      <div>{product} — Qty: {quantity} — Unit: {formatAmt(unitPrice)} — Subtotal: {formatAmt(stationerySubtotal)}</div>
      <div>Discount: -{formatAmt(stationeryDiscount)}</div>
      <div style={{ fontWeight: 600 }}>Total: {formatAmt(stationeryTotal)}</div>

      <h3 style={{ marginTop: 10 }}>Printing</h3>
      <div>Pages: {pages} — Type: {printType === 'color' ? 'Color' : 'B&W'}</div>
      <div>Subtotal: {formatAmt(printingSubtotal)}</div>
      <div>Discount: -{formatAmt(printingDiscount)}</div>
      <div>Urgency: {urgency ? formatAmt(50) : formatAmt(0)}</div>
      <div style={{ fontWeight:400}}>Total: {formatAmt(printingTotal)}</div>

      <div style={{ marginTop: 12 }}>
        <div>Subtotal (both): {formatAmt(combinedBeforeTax)}</div>
        <div>Tax: {formatAmt(taxAmount)}</div>
        <div>Delivery: {formatAmt(delivery)}</div>
        <div style={{ fontWeight: 800 }}>Grand Total: {formatAmt(grandTotal)}</div>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => window.print()} style={{ marginRight: 8 }}>Print / Save as PDF</button>
      </div>
    </section>
  )
}