# Electricity Bill Generator (PowerBill)

A premium, interactive, dashboard-inspired landing page and calculator that allows consumers to calculate their electricity bill instantly based on current tariff rates.

## ⚡ Tariff Structure
The billing engine calculates base rates using a tiered structure:
- **First 100 Units**: ₹5.00 per unit
- **Next 200 Units (101 - 300)**: ₹7.00 per unit
- **Units exceeding 300 (301+)**: ₹10.00 per unit

### Connection Type Modifiers
To represent real-world utility models, connection type adjustments are applied:
- **Domestic**:
  - Base multiplier: **1.0x**
  - Fixed Service Fee: **₹50.00**
- **Commercial**:
  - Base multiplier: **1.25x** (applies to all tier unit rates)
  - Fixed Service Fee: **₹150.00**

---

## 🎁 Rebate Deductions
If the pre-GST bill total (calculated from tiered rates + connection fixed charge) is **greater than ₹5,000.00**:
- A **5% rebate** is deducted from the original bill amount.

---

## 📈 Taxes & Charges
- **GST (Goods and Services Tax)**: An optional **18% GST** charge is calculated on the net bill (Original Bill minus Rebate) when the user enables it in the form.

---

## 📊 Status Badges
Status tags are calculated based on the net bill amount:
- **Low Bill**: Under ₹1,000.00 (Green Badge)
- **Medium Bill**: ₹1,000.00 to ₹3,000.00 (Orange Badge)
- **High Bill**: Greater than ₹3,000.00 (Red Badge)

---

## 🖨️ Printing & Downloading
- Clicking the **Print Bill** button triggers `window.print()`.
- The stylesheet includes print-only rules (`@media print`) that hide all header navs, forms, features, FAQs, and footers, formatting the generated bill card into a clean, standalone invoice ready for physical print or saving as a PDF.
