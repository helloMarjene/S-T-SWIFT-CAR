import type { CarWashRecord } from "@/types";
import { formatCurrency, formatBusinessDate, formatBusinessTime } from "@/lib/date-utils";

const LOCATION = "The Voice Mall & Hotel, Bwebajja";
const ADDRESS = "Along Kampala-Entebbe Highway, On Basement";
const EMAIL = "soltontechnicalservices@gmail.com";
const PHONES = "0788 786932 / 0758 032415";

export async function downloadDailyReport(records: CarWashRecord[], date: string): Promise<string> {
  const [{ jsPDF }, autoTableModule] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);
  const autoTable = autoTableModule.default;
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const total = records.length;
  const revenue = records.reduce((sum, record) => sum + record.amountPaid, 0);
  const average = total ? revenue / total : 0;
  const generatedAt = new Date();
  const reportDate = new Date(`${date}T12:00:00+03:00`);

  // Compact vector brand mark, so every report contains a crisp business logo.
  doc.setFillColor(6, 28, 82);
  doc.roundedRect(14, 12, 19, 19, 2.2, 2.2, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("T&S", 23.5, 21, { align: "center" });
  doc.setDrawColor(32, 200, 245);
  doc.setLineWidth(1.1);
  doc.line(18, 25, 29, 25);

  doc.setTextColor(6, 28, 82);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("T&S SWIFT CAR WASH SERVICES", 39, 17);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(8, 121, 232);
  doc.text("YOUR CAR, OUR PRIORITY.", 39, 22);
  doc.setTextColor(86, 102, 125);
  doc.setFontSize(7.4);
  doc.text(`${LOCATION}  |  ${ADDRESS}`, 39, 27);
  doc.text(`${PHONES}  |  ${EMAIL}`, 39, 31.5);

  doc.setTextColor(6, 28, 82);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("DAILY CAR WASH REPORT", pageWidth - 14, 17, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(86, 102, 125);
  doc.text(`Reporting date: ${formatBusinessDate(reportDate)}`, pageWidth - 14, 23, { align: "right" });
  doc.text(`Generated: ${formatBusinessDate(generatedAt)} · ${formatBusinessTime(generatedAt)}`, pageWidth - 14, 28, { align: "right" });
  doc.setDrawColor(32, 200, 245);
  doc.setLineWidth(.7);
  doc.line(14, 37, pageWidth - 14, 37);

  const cardY = 42;
  const cardGap = 5;
  const cardWidth = (pageWidth - 28 - cardGap * 3) / 4;
  const summary = [
    ["TOTAL VEHICLES", String(total)],
    ["TOTAL REVENUE", formatCurrency(revenue)],
    ["AVERAGE PAYMENT", formatCurrency(average)],
    ["SERVICES RECORDED", String(total)],
  ];
  summary.forEach(([label, value], index) => {
    const x = 14 + index * (cardWidth + cardGap);
    doc.setFillColor(244, 249, 255);
    doc.roundedRect(x, cardY, cardWidth, 19, 1.5, 1.5, "F");
    doc.setTextColor(99, 117, 142);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.text(label, x + 4, cardY + 6);
    doc.setTextColor(6, 28, 82);
    doc.setFontSize(value.length > 17 ? 9 : 11);
    doc.text(value, x + 4, cardY + 14);
  });

  autoTable(doc, {
    startY: 67,
    margin: { left: 14, right: 14, top: 12, bottom: 18 },
    head: [["NO.", "TIME", "NUMBER PLATE", "VEHICLE MODEL", "SERVICE", "PAYMENT METHOD", "AMOUNT (UGX)"]],
    body: records.map((record, index) => [
      String(index + 1),
      formatBusinessTime(record.timestamp),
      record.numberPlate,
      record.vehicleModel,
      record.service,
      record.paymentMethod,
      formatCurrency(record.amountPaid),
    ]),
    theme: "grid",
    styles: { font: "helvetica", fontSize: 8, cellPadding: 3.1, textColor: [47, 65, 91], lineColor: [224, 233, 242], lineWidth: .15 },
    headStyles: { fillColor: [6, 28, 82], textColor: [255, 255, 255], fontStyle: "bold", fontSize: 7, cellPadding: 3.3 },
    alternateRowStyles: { fillColor: [248, 251, 255] },
    columnStyles: { 0: { cellWidth: 12 }, 1: { cellWidth: 23 }, 2: { cellWidth: 33 }, 3: { cellWidth: 46 }, 4: { cellWidth: 37 }, 5: { cellWidth: 36 }, 6: { halign: "right", cellWidth: 39 } },
    didDrawPage: () => {
      doc.setDrawColor(222, 232, 242);
      doc.setLineWidth(.3);
      doc.line(14, pageHeight - 13, pageWidth - 14, pageHeight - 13);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text("Quality Wash | Better Drive", 14, pageHeight - 8);
      doc.text("T&S Swift Car Wash Services", pageWidth / 2, pageHeight - 8, { align: "center" });
    },
  });

  const finalY = (doc as typeof doc & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 75;
  let signY = finalY + 13;
  if (signY + 17 > pageHeight - 17) {
    doc.addPage();
    signY = 30;
  }
  doc.setDrawColor(122, 140, 162);
  doc.setLineWidth(.35);
  doc.line(18, signY + 9, 103, signY + 9);
  doc.line(pageWidth - 103, signY + 9, pageWidth - 18, signY + 9);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(78, 94, 117);
  doc.text("Receptionist's Signature", 18, signY + 14);
  doc.text("Management Signature", pageWidth - 103, signY + 14);
  doc.setTextColor(95, 110, 131);
  doc.setFontSize(7);
  doc.text("Prepared for: T&S Swift Car Wash Services.", pageWidth / 2, signY + 14, { align: "center" });

  const pages = doc.internal.pages.length - 1;
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(`Page ${page} of ${pages}`, pageWidth - 14, pageHeight - 8, { align: "right" });
  }

  const filename = `T&S-SWIFT-DAILY-REPORT-${date}.pdf`;
  doc.save(filename);
  return filename;
}

