"use client";
import { useState, useEffect } from "react";
import "./Sales.css";

/* ======================
   TYPE DEFINITION
====================== */
type Sale = {
  id: number;
  adminName: string;
  branch: string;
  amount: number;
  paymentType: string;
  remark?: string;
  date: string;
};

export default function AddSalePage() {
  const [adminName, setAdminName] = useState("Admin-1");
  const [branch, setBranch] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentType, setPaymentType] = useState("Cash");
  const [remark, setRemark] = useState("");
  const [sales, setSales] = useState<Sale[]>([]);

  /* ======================
     LOAD SALES
  ====================== */
  useEffect(() => {
    try {
      const raw = localStorage.getItem("saleData");
      const data: unknown = raw ? JSON.parse(raw) : [];

      if (Array.isArray(data)) {
        setSales(data as Sale[]);
      } else {
        setSales([]);
      }
    } catch (error) {
      console.error("Failed to load sales", error);
      setSales([]);
    }
  }, []);

  /* ======================
     ADD SALE
  ====================== */
  const addSale = () => {
    if (!branch || !amount) {
      alert("Branch and Amount required");
      return;
    }

    const newSale: Sale = {
      id: Date.now(),
      adminName,
      branch,
      amount: Number(amount),
      paymentType,
      remark,
      date: new Date().toLocaleString(),
    };

    const updatedSales = [...sales, newSale];
    setSales(updatedSales);
    localStorage.setItem("saleData", JSON.stringify(updatedSales));

    alert("Sale Added Successfully ✅");

    setBranch("");
    setAmount("");
    setRemark("");
    setPaymentType("Cash");
  };

  /* ======================
     DELETE SALE
  ====================== */
  const deleteSale = (id: number) => {
    const filtered = sales.filter((s) => s.id !== id);
    setSales(filtered);
    localStorage.setItem("saleData", JSON.stringify(filtered));
  };

  return (
    <div className="sale" style={{ maxWidth: 500 }}>
      <h2>Add Sale</h2>

      <input
        placeholder="Admin Name"
        value={adminName}
        onChange={(e) => setAdminName(e.target.value)}
        className="saleinput"
      />

      <input
        placeholder="Branch"
        value={branch}
        onChange={(e) => setBranch(e.target.value)}
        className="saleinput"
      />

      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="saleinput"
      />

      <select
        className="saleselect"
        value={paymentType}
        onChange={(e) => setPaymentType(e.target.value)}
      >
        <option>Cash</option>
        <option>Online</option>
        <option>Cheque</option>
      </select>

      <textarea
        className="salearea"
        placeholder="Remark (optional)"
        value={remark}
        onChange={(e) => setRemark(e.target.value)}
      />

      <button className="salebtn" onClick={addSale}>
        Add Sale
      </button>

      {sales.length > 0 && (
        <div className="salelist">
          <h3>Saved Sales</h3>
          <ul>
            {sales.map((sale) => (
              <li key={sale.id} className="sale-item">
                <strong>{sale.branch}</strong> - ₹{sale.amount} ({sale.paymentType})
                <br />
                <small>{sale.date}</small>
                {sale.remark && <div>Remark: {sale.remark}</div>}
                <button
                  className="deletebtn"
                  onClick={() => deleteSale(sale.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
