"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, CarFront, Clock3, LogOut, Receipt, Wallet, Wrench, ShieldCheck, XCircle } from "lucide-react";
import type { CarWashRecord } from "@/types";
import { database, deleteRecords, listRecords } from "@/lib/database";
import { STAFF_SESSION_KEY } from "@/lib/auth";
import { formatBusinessDate, formatClock, formatCurrency, formatDay, getBusinessDate } from "@/lib/date-utils";
import { downloadDailyReport } from "@/lib/pdf-generator";
import { ConfirmDialog } from "@/components/staff/ConfirmDialog";
import { VehicleForm, type VehicleDraft } from "@/components/staff/VehicleForm";
import { RecordsTable } from "@/components/staff/RecordsTable";

type DialogState = null | { kind: "report" } | { kind: "delete"; record: CarWashRecord } | { kind: "expired" };
type PendingReport = { date: string; ids: number[]; count: number };

export default function StaffDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [ready, setReady] = useState(false);
  const [records, setRecords] = useState<CarWashRecord[]>([]);
  const [storageError, setStorageError] = useState("");
  const [editing, setEditing] = useState<CarWashRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [reportBusy, setReportBusy] = useState(false);
  const [dialogBusy, setDialogBusy] = useState(false);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [pendingReport, setPendingReport] = useState<PendingReport | null>(null);
  const [clock, setClock] = useState(new Date());
  const [toast, setToast] = useState<{ message: string; error?: boolean } | null>(null);
  const toastTimer = useRef<number | null>(null);
  const operationLock = useRef(false);

  const refreshRecords = useCallback(async () => {
    try {
      const saved = await listRecords();
      setRecords(saved);
      setStorageError("");
    } catch {
      setStorageError("Local browser storage could not be opened. Your records were not changed. Try another browser profile or check storage permissions.");
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(STAFF_SESSION_KEY) !== "verified") {
      router.replace("/staff/login");
      return;
    }
    let active = true;
    const timer = window.setTimeout(() => {
      void refreshRecords().then(() => {
        if (active) setAuthorized(true);
      });
    }, 0);
    return () => { active = false; window.clearTimeout(timer); };
  }, [refreshRecords, router]);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
  }, []);

  const today = getBusinessDate(clock);
  const todayRecords = useMemo(() => records.filter((record) => record.date === today), [records, today]);
  const revenue = todayRecords.reduce((sum, record) => sum + record.amountPaid, 0);
  const average = todayRecords.length ? revenue / todayRecords.length : 0;
  const retentionCutoff = clock.getTime() - 24 * 60 * 60 * 1000;
  const expiredRecords = records.filter((record) => record.timestamp < retentionCutoff);
  const priorDayRecords = records.filter((record) => record.date !== today && record.timestamp >= retentionCutoff);

  function notify(message: string, error = false) {
    setToast({ message, error });
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3800);
  }

  async function saveRecord(draft: VehicleDraft): Promise<boolean> {
    setSaving(true);
    try {
      const stamp = new Date();
      if (editing?.id !== undefined) {
        await database.records.put({
          ...editing,
          ...draft,
          numberPlate: draft.numberPlate.trim().toUpperCase(),
          vehicleModel: draft.vehicleModel.trim(),
          updatedAt: stamp.toISOString(),
        });
        notify(`Updated the ${draft.numberPlate.trim().toUpperCase()} record.`);
      } else {
        const newRecord: CarWashRecord = {
          ...draft,
          numberPlate: draft.numberPlate.trim().toUpperCase(),
          vehicleModel: draft.vehicleModel.trim(),
          date: getBusinessDate(stamp),
          timestamp: stamp.getTime(),
          createdAt: stamp.toISOString(),
          updatedAt: stamp.toISOString(),
        };
        await database.records.add(newRecord);
        notify(`Added ${newRecord.numberPlate} to today’s records.`);
      }
      setEditing(null);
      await refreshRecords();
      return true;
    } catch {
      notify("The record could not be saved to this browser. Your form is still available to retry.", true);
      setStorageError("IndexedDB could not save this record. Check browser storage availability before continuing.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleReport() {
    if (todayRecords.length === 0) {
      notify("There are no vehicle records for today’s report.", true);
      return;
    }
    setReportBusy(true);
    try {
      const ids = todayRecords.flatMap((record) => record.id === undefined ? [] : [record.id]);
      if (ids.length !== todayRecords.length) throw new Error("A record is missing its local identifier.");
      const filename = await downloadDailyReport(todayRecords, today);
      setPendingReport({ date: today, ids, count: ids.length });
      setDialog({ kind: "report" });
      notify(`Generated ${filename}.`);
    } catch {
      notify("The PDF could not be generated. Your records are still saved.", true);
    } finally {
      setReportBusy(false);
    }
  }

  async function handleBackup() {
    if (records.length === 0) {
      notify("There are no records to include in a backup.", true);
      return;
    }
    try {
      const backup = {
        business: "T&S Swift Car Wash Services",
        exportedAt: new Date().toISOString(),
        timeZone: "Africa/Kampala",
        records,
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `T&S-SWIFT-RECORDS-BACKUP-${today}.json`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify("Your local records backup has been downloaded.");
    } catch {
      notify("The JSON backup could not be created.", true);
    }
  }

  async function clearExportedRecords() {
    if (!pendingReport || operationLock.current) return;
    operationLock.current = true;
    setDialogBusy(true);
    try {
      await deleteRecords(pendingReport.ids);
      await refreshRecords();
      setPendingReport(null);
      setDialog(null);
      setEditing(null);
      notify("Exported records cleared. The dashboard is ready for the next reporting period.");
    } catch {
      notify("The exported records could not be cleared. They remain in local storage.", true);
    } finally {
      setDialogBusy(false);
      operationLock.current = false;
    }
  }

  async function deleteSingleRecord(record: CarWashRecord) {
    if (operationLock.current || record.id === undefined) return;
    operationLock.current = true;
    setDialogBusy(true);
    try {
      await deleteRecords([record.id]);
      if (editing?.id === record.id) setEditing(null);
      setDialog(null);
      await refreshRecords();
      notify(`Deleted the ${record.numberPlate} record.`);
    } catch {
      notify("This record could not be deleted. It remains in local storage.", true);
    } finally {
      setDialogBusy(false);
      operationLock.current = false;
    }
  }

  async function clearExpiredRecords() {
    if (operationLock.current) return;
    const expiredIds = records.filter((record) => record.timestamp < Date.now() - 24 * 60 * 60 * 1000).flatMap((record) => record.id === undefined ? [] : [record.id]);
    if (expiredIds.length === 0) {
      setDialog(null);
      notify("No records have passed the 24-hour retention period.");
      return;
    }
    operationLock.current = true;
    setDialogBusy(true);
    try {
      await deleteRecords(expiredIds);
      setDialog(null);
      await refreshRecords();
      notify(`Cleared ${expiredIds.length} expired ${expiredIds.length === 1 ? "record" : "records"}.`);
    } catch {
      notify("Expired records could not be cleared. They remain available in local storage.", true);
    } finally {
      setDialogBusy(false);
      operationLock.current = false;
    }
  }

  function logout() {
    sessionStorage.removeItem(STAFF_SESSION_KEY);
    router.replace("/staff/login");
  }

  if (!authorized || !ready) {
    return <div className="loading-page"><div><span className="staff-loader" /><span>Opening the staff dashboard…</span></div></div>;
  }

  return (
    <div className="staff-page">
      <header className="staff-topbar">
        <Link className="brand" href="/" aria-label="T&S Swift home"><span className="brand-symbol"><span>T</span><i>&amp;</i><span>S</span></span><span className="brand-copy"><strong>T&amp;S SWIFT</strong><small>CAR WASH SERVICES</small></span></Link>
        <div className="staff-top-actions"><Link className="staff-back" href="/"><ArrowLeft size={15} /> Public website</Link><button className="dashboard-logout" type="button" onClick={logout}><LogOut size={14} /> Log out</button></div>
      </header>
      <main className="dashboard-shell">
        <div className="dashboard-heading">
          <div><span className="section-eyebrow"><span /> RECEPTION MANAGEMENT</span><h1>Daily Car Wash Records</h1><p>T&amp;S Swift Car Wash Services · The Voice Mall &amp; Hotel, Bwebajja</p></div>
          <div className="dashboard-header-actions"><span className="session-pill"><i /> STAFF SESSION ACTIVE</span></div>
        </div>
        <div className="dashboard-meta"><span className="meta-item"><Clock3 size={14} /> {formatBusinessDate(clock)}</span><i className="meta-divider" /><span className="meta-item">{formatDay(clock)}</span><i className="meta-divider" /><span className="meta-item">{formatClock(clock)} · Kampala time</span></div>

        {storageError && <div className="expiry-warning" role="alert"><XCircle size={17} /><div><strong>Browser storage needs attention</strong><span>{storageError}</span></div></div>}
        {expiredRecords.length > 0 && <div className="expiry-warning" role="status"><AlertTriangle size={17} /><div><strong>{expiredRecords.length} {expiredRecords.length === 1 ? "record has" : "records have"} passed the 24-hour retention period</strong><span>These financial records are still saved. Back them up if needed, then explicitly confirm before clearing them.</span><button type="button" onClick={() => setDialog({ kind: "expired" })}>Review expired records</button></div></div>}
        {priorDayRecords.length > 0 && <div className="expiry-warning" role="status"><AlertTriangle size={17} /><div><strong>{priorDayRecords.length} earlier {priorDayRecords.length === 1 ? "record is" : "records are"} still retained</strong><span>They remain available in the records list until the 24-hour limit. Daily PDF reports include today’s records only.</span></div></div>}

        <section className="stats-grid" aria-label="Today’s statistics">
          <article className="stat-card"><div className="stat-card-head"><span>TOTAL CARS</span><span className="stat-icon"><CarFront size={17} /></span></div><strong>{todayRecords.length}</strong><small>Vehicles recorded today</small></article>
          <article className="stat-card"><div className="stat-card-head"><span>TOTAL REVENUE</span><span className="stat-icon"><Wallet size={17} /></span></div><strong>{formatCurrency(revenue)}</strong><small>Collected today in UGX</small></article>
          <article className="stat-card"><div className="stat-card-head"><span>AVERAGE PAYMENT</span><span className="stat-icon"><Receipt size={17} /></span></div><strong>{formatCurrency(average)}</strong><small>Average per vehicle today</small></article>
          <article className="stat-card"><div className="stat-card-head"><span>SERVICES RECORDED</span><span className="stat-icon"><Wrench size={17} /></span></div><strong>{todayRecords.length}</strong><small>Services entered today</small></article>
        </section>

        <div className="dashboard-columns">
          <section className="panel form-panel" aria-labelledby="record-form-title">
            <div className="panel-heading"><div><h2 id="record-form-title">{editing ? "Edit vehicle record" : "Record a vehicle"}</h2><p>{editing ? `Correcting ${editing.numberPlate}` : "Add each service as it is completed."}</p></div>{editing && <span className="section-eyebrow"><span /> EDITING</span>}</div>
            <VehicleForm key={editing?.id ?? "new-record"} initialRecord={editing} busy={saving} onSave={saveRecord} onCancelEdit={() => setEditing(null)} />
          </section>
          <div>
            <RecordsTable records={records} today={today} todayCount={todayRecords.length} reportBusy={reportBusy} onEdit={setEditing} onDelete={(record) => setDialog({ kind: "delete", record })} onReport={() => void handleReport()} onBackup={() => void handleBackup()} />
            <p className="backup-note">Records are saved on this browser only. Keep a JSON backup and download the daily PDF before clearing exported records.</p>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {toast && <motion.div className={`dashboard-toast ${toast.error ? "error" : ""}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} role={toast.error ? "alert" : "status"}>{toast.error ? <AlertTriangle size={17} /> : <ShieldCheck size={17} />}{toast.message}<button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)} style={{ marginLeft: 8, border: 0, background: "transparent", color: "inherit", cursor: "pointer" }}><XCircle size={15} /></button></motion.div>}
      </AnimatePresence>

      {dialog?.kind === "report" && pendingReport && <ConfirmDialog title="Daily report generated" message="Your daily report has been generated. Have you successfully downloaded and saved the PDF?" footnote={`Only the ${pendingReport.count} records included in the ${pendingReport.date} report will be cleared. Any later records stay saved.`} confirmLabel="YES, CLEAR TODAY'S RECORDS" onConfirm={clearExportedRecords} onCancel={() => { setDialog(null); setPendingReport(null); notify("Your records have been kept in this browser."); }} busy={dialogBusy} />}
      {dialog?.kind === "delete" && <ConfirmDialog title="Delete this vehicle record?" message={`Delete the ${dialog.record.numberPlate} record for ${dialog.record.vehicleModel}? This action cannot be undone.`} confirmLabel="DELETE RECORD" variant="danger" onConfirm={() => deleteSingleRecord(dialog.record)} onCancel={() => setDialog(null)} busy={dialogBusy} />}
      {dialog?.kind === "expired" && <ConfirmDialog title="Clear expired records?" message={`${expiredRecords.length} record${expiredRecords.length === 1 ? "" : "s"} have passed the 24-hour retention period. They are still stored. Export the JSON backup first if you may need to recover these details.`} footnote="Nothing is deleted until you confirm this action." confirmLabel="CLEAR EXPIRED RECORDS" variant="warning" onConfirm={clearExpiredRecords} onCancel={() => setDialog(null)} busy={dialogBusy} />}
    </div>
  );
}



