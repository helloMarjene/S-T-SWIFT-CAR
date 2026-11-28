"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp, Download, FileText, Pencil, Search, Trash2, CarFront } from "lucide-react";
import type { CarWashRecord, PaymentMethod, ServiceName } from "@/types";
import { PAYMENT_METHODS, SERVICES } from "@/types";
import { formatBusinessTime, formatCurrency } from "@/lib/date-utils";

interface RecordsTableProps {
  records: CarWashRecord[];
  today: string;
  todayCount: number;
  reportBusy: boolean;
  onEdit: (record: CarWashRecord) => void;
  onDelete: (record: CarWashRecord) => void;
  onReport: () => void;
  onBackup: () => void;
}

export function RecordsTable({ records, today, todayCount, reportBusy, onEdit, onDelete, onReport, onBackup }: RecordsTableProps) {
  const [query, setQuery] = useState("");
  const [service, setService] = useState<ServiceName | "All services">("All services");
  const [method, setMethod] = useState<PaymentMethod | "All methods">("All methods");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesText = !search || record.numberPlate.toLowerCase().includes(search) || record.vehicleModel.toLowerCase().includes(search);
      const matchesService = service === "All services" || record.service === service;
      const matchesMethod = method === "All methods" || record.paymentMethod === method;
      return matchesText && matchesService && matchesMethod;
    }).sort((a, b) => sort === "newest" ? b.timestamp - a.timestamp : a.timestamp - b.timestamp);
  }, [records, query, service, method, sort]);

  return (
    <section className="panel records-panel" aria-labelledby="records-title">
      <div className="panel-heading">
        <div><h2 id="records-title">Daily records</h2><p>{records.length} retained {records.length === 1 ? "record" : "records"} · {todayCount} for today</p></div>
        <span className="section-eyebrow"><span /> {today}</span>
      </div>
      <div className="record-tools">
        <label className="search-wrap"><span className="sr-only">Search by number plate or vehicle</span><Search size={15} /><input className="tool-input" placeholder="Search plate or model" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label><span className="sr-only">Filter by service</span><select className="tool-input tool-select" value={service} onChange={(event) => setService(event.target.value as ServiceName | "All services")}><option>All services</option>{SERVICES.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="sr-only">Filter by payment method</span><select className="tool-input tool-select" value={method} onChange={(event) => setMethod(event.target.value as PaymentMethod | "All methods")}><option>All methods</option>{PAYMENT_METHODS.map((item) => <option key={item}>{item}</option>)}</select></label>
        <button className="tool-button" type="button" onClick={() => setSort((value) => value === "newest" ? "oldest" : "newest")} title={`Sort by time (${sort === "newest" ? "newest first" : "oldest first"})`}><ArrowDownUp size={14} /> {sort === "newest" ? "Newest" : "Oldest"}</button>
        <div className="tool-actions">
          <button className="tool-button" type="button" onClick={onBackup} disabled={records.length === 0}><Download size={14} /> JSON backup</button>
          <button className="tool-button primary" type="button" onClick={onReport} disabled={reportBusy || todayCount === 0}><FileText size={14} /> {reportBusy ? "Generating…" : "Generate daily PDF report"}</button>
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state"><span className="empty-icon"><CarFront size={23} /></span><strong>{records.length === 0 ? "No vehicle records yet" : "No matching records"}</strong><p>{records.length === 0 ? "Add your first vehicle using the form." : "Try a different search or filter."}</p></div>
      ) : (
        <div className="table-wrap">
          <table className="records-table">
            <thead><tr><th>No.</th><th>Time</th><th>Number Plate</th><th>Vehicle</th><th>Service</th><th>Payment</th><th>Amount</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((record, index) => (
                <tr key={record.id ?? `${record.timestamp}-${record.numberPlate}`}>
                  <td>{index + 1}</td>
                  <td>{formatBusinessTime(record.timestamp)}{record.date !== today && <small style={{ display: "block", marginTop: 3, color: "#a27b31", fontSize: 8 }}>{new Intl.DateTimeFormat("en-UG", { timeZone: "Africa/Kampala", day: "numeric", month: "short" }).format(new Date(`${record.date}T12:00:00+03:00`))}</small>}</td>
                  <td className="plate-cell">{record.numberPlate}</td><td>{record.vehicleModel}</td><td>{record.service}</td><td><span className="payment-badge">{record.paymentMethod}</span></td><td className="amount-cell">{formatCurrency(record.amountPaid)}</td>
                  <td><div className="row-actions"><button className="row-action" type="button" onClick={() => onEdit(record)} aria-label={`Edit ${record.numberPlate}`} title="Edit"><Pencil size={13} /></button><button className="row-action delete" type="button" onClick={() => onDelete(record)} aria-label={`Delete ${record.numberPlate}`} title="Delete"><Trash2 size={13} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{records.length}</strong> retained records</span><span>Amounts shown in UGX</span></div>
    </section>
  );
}

