// src/utils/reportGenerator.js
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // Import the plugin explicitly

export const generateDashboardReport = (stats, invoices) => {
  // Initialize jsPDF
  const doc = new jsPDF();

  // --- CONFIGURATION ---
  const primaryColor = [16, 185, 129]; // Emerald Green
  const secondaryColor = [31, 41, 55]; // Gray-800
  const pageWidth = doc.internal.pageSize.width;
  const today = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // --- HEADER SECTION ---
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Kelevalla", 14, 20);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Operations & Inventory Report", 14, 30);

  doc.setFontSize(10);
  doc.text(today, pageWidth - 14, 30, { align: "right" });

  // --- KEY METRICS SECTION ---
  let yPos = 55;
  doc.setTextColor(...secondaryColor);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Key Metrics Overview", 14, yPos);

  yPos += 10;
  
  const boxWidth = 45;
  const boxHeight = 25;
  const gap = 5;
  let xPos = 14;

  stats.forEach((stat) => {
    doc.setDrawColor(220, 220, 220);
    doc.setFillColor(250, 250, 250);
    doc.roundedRect(xPos, yPos, boxWidth, boxHeight, 3, 3, "FD");

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(stat.title.toUpperCase(), xPos + 5, yPos + 10);

    doc.setTextColor(...secondaryColor);
    doc.setFontSize(14);
    doc.text(String(stat.value), xPos + 5, yPos + 20);

    xPos += boxWidth + gap;
  });

  // --- TRANSACTIONS TABLE SECTION ---
  yPos += 40;
  doc.text("Recent Transactions", 14, yPos);

  const tableColumn = ["ID", "Client", "Items", "Status", "Date", "Amount"];
  const tableRows = invoices.map((inv) => [
    inv.id,
    inv.client,
    inv.items,
    inv.status,
    inv.date,
    inv.amount,
  ]);

  // Use autoTable directly (it's imported as a default export in newer versions)
  autoTable(doc, {
    startY: yPos + 5,
    head: [tableColumn],
    body: tableRows,
    theme: "grid",
    headStyles: {
      fillColor: primaryColor,
      textColor: 255,
      fontSize: 10,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 9,
      cellPadding: 4,
      textColor: secondaryColor,
    },
    alternateRowStyles: {
      fillColor: [240, 253, 244],
    },
  });

  // --- FOOTER ---
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Page ${i} of ${pageCount} - Generated via kelevalla Admin`,
      pageWidth / 2,
      doc.internal.pageSize.height - 10,
      { align: "center" }
    );
  }

  // --- SAVE FILE ---
  doc.save(`kelevalla_${Date.now()}.pdf`);
};