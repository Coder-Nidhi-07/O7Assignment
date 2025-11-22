import React, { useState, useMemo } from 'react'
import StationeryForm from './components/StationaryForm'
import PrintingForm from './components/PrintingForm'
import SummarySection from './components/SummarySection'
import Invoice from './components/Invoice'
import { generateOrderID, formatAmt } from './utils/helpers'

const PRODUCTS = { Pen: 10, Notebook: 50, Stapler: 120, Marker: 30 }

export default function App() {
  // Customer & date
  const [customerName, setCustomerName] = useState('')
  const [orderDate] = useState(() => new Date())

  // Stationery
  const [product, setProduct] = useState('Pen')
  const [quantity, setQuantity] = useState(1)

  // Printing
  const [pages, setPages] = useState(0)
  const [printType, setPrintType] = useState('bw')
  const [urgent, setUrgent] = useState(false)

  // constants
  const DELIVERY = 50
  const TAX_RATE = 0.1

  // derived
  const unitPrice = PRODUCTS[product]
  const stationerySubtotal = Number(quantity || 0) * unitPrice
  const stationeryDiscount = Number(quantity) > 20 ? stationerySubtotal * 0.1 : 0
  const stationeryTotal = Math.max(0, stationerySubtotal - stationeryDiscount)

  const perPage = printType === 'color' ? 10 : 5
  const printingSubtotal = Number(pages || 0) * perPage
  const printingDiscount = Number(pages) > 100 ? printingSubtotal * 0.1 : 0
  const urgencyFee = urgent ? 50 : 0
  const printingTotal = Math.max(0, printingSubtotal - printingDiscount + urgencyFee)

  const combinedBeforeTax = stationeryTotal + printingTotal
  const taxAmount = combinedBeforeTax * TAX_RATE
  const grandTotal = combinedBeforeTax + taxAmount + DELIVERY

  const [showInvoice, setShowInvoice] = useState(false)
  const [orderId, setOrderId] = useState('')

  function finalize() {
    if (!customerName.trim()) {
      alert('Please enter customer name')
      return
    }
    setOrderId(generateOrderID())
    setShowInvoice(true)
  }

  function resetAll() {
    setCustomerName('')
    setProduct('Pen')
    setQuantity(1)
    setPages(0)
    setPrintType('bw')
    setUrgent(false)
    setShowInvoice(false)
    setOrderId('')
  }

  return (
    <div className="app-root" style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1 className='text-3xl font-bold underline'>Stationery & Printing — Order System</h1>

      <div style={{ marginTop: 12 }} className='bg-sky-200'>
        <label>Customer Name: </label>
        <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
        <div style={{ marginTop: 6 }}>Order Date: {orderDate.toLocaleString()}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20 }}>
        <StationeryForm
          product={product}
          setProduct={setProduct}
          quantity={quantity}
          setQuantity={setQuantity}
          products={PRODUCTS}
          unitPrice={unitPrice}
          subtotal={stationerySubtotal}
          discount={stationeryDiscount}
          total={stationeryTotal}
          formatAmt={formatAmt}
        />

        <PrintingForm
          pages={pages}
          setPages={setPages}
          printType={printType}
          setPrintType={setPrintType}
          urgent={urgent}
          setUrgent={setUrgent}
          subtotal={printingSubtotal}
          discount={printingDiscount}
          urgencyFee={urgencyFee}
          total={printingTotal}
          formatAmt={formatAmt}
        />
      </div>

      <SummarySection
        stationeryTotal={stationeryTotal}
        printingTotal={printingTotal}
        taxAmount={taxAmount}
        delivery={DELIVERY}
        grandTotal={grandTotal}
        formatAmt={formatAmt}
        onFinalize={finalize}
        onReset={resetAll}
      />

      {showInvoice && (
        <Invoice
          orderId={orderId}
          customerName={customerName}
          orderDate={orderDate}
          product={product}
          quantity={quantity}
          unitPrice={unitPrice}
          stationerySubtotal={stationerySubtotal}
          stationeryDiscount={stationeryDiscount}
          stationeryTotal={stationeryTotal}
          pages={pages}
          printType={printType}
          urgency={urgent}
          printingSubtotal={printingSubtotal}
          printingDiscount={printingDiscount}
          printingTotal={printingTotal}
          combinedBeforeTax={combinedBeforeTax}
          taxAmount={taxAmount}
          delivery={DELIVERY}
          grandTotal={grandTotal}
          formatAmt={formatAmt}
        />
      )}
    </div>
  )
}