const saleData = [
  {
    id: 1,
    adminId: "Admin-1",
    branch: "Ahmedabad",
    amount: 5000,
    date: new Date().toISOString(),
  },
  {
    id: 2,
    adminId: "Admin-2",
    branch: "Surat",
    amount: 3000,
    date: new Date().toISOString(),
  }
];

localStorage.setItem("sale", JSON.stringify(saleData));
