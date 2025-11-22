export default function SummarySection({ stationeryTotal, printingTotal, taxAmount, delivery, grandTotal, formatAmt, onFinalize, onReset }) {
  return (
    <section style={{ marginTop: 20 ,border: '1px solid rgba(43, 16, 150, 1)', borderRadius: 8 }} className='w-full bg-sky-200 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5'>
      <h2 className="text-3xl" >Section 3 — Combined & Tax</h2>
      <div>Stationery Total: {formatAmt(stationeryTotal)}</div>
      <div>Printing Total: {formatAmt(printingTotal)}</div>
      <div>Tax: {formatAmt(taxAmount)}</div>
      <div>Delivery: {formatAmt(delivery)}</div>
      <div style={{ fontWeight: 700 }}>Grand Total: {formatAmt(grandTotal)}</div>

      <div style={{ marginTop: 10 }}>
        <button onClick={onFinalize} style={{ marginRight: 8 }}>Finalize & Invoice</button>
        <button onClick={onReset}>Reset</button>
      </div>
    </section>
  )
}