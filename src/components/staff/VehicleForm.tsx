"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { PAYMENT_METHODS, SERVICES, type CarWashRecord, type PaymentMethod, type ServiceName } from "@/types";
import { formatBusinessDate, formatBusinessTime } from "@/lib/date-utils";

export interface VehicleDraft {
  numberPlate: string;
  vehicleModel: string;
  service: ServiceName;
  amountPaid: number;
  paymentMethod: PaymentMethod;
}

interface VehicleFormProps {
  initialRecord: CarWashRecord | null;
  busy: boolean;
  onSave: (draft: VehicleDraft) => Promise<boolean>;
  onCancelEdit: () => void;
}

export function VehicleForm({ initialRecord, busy, onSave, onCancelEdit }: VehicleFormProps) {
  const [numberPlate, setNumberPlate] = useState(initialRecord?.numberPlate ?? "");
  const [vehicleModel, setVehicleModel] = useState(initialRecord?.vehicleModel ?? "");
  const [service, setService] = useState<ServiceName>(initialRecord?.service ?? "Body Wash");
  const [amountPaid, setAmountPaid] = useState(initialRecord?.amountPaid === undefined ? "" : String(initialRecord.amountPaid));
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(initialRecord?.paymentMethod ?? "Cash");
  const isEditing = initialRecord !== null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(amountPaid);
    if (!Number.isFinite(amount) || amount < 0 || amountPaid.trim() === "") return;
    const saved = await onSave({ numberPlate: numberPlate.trim().toUpperCase(), vehicleModel: vehicleModel.trim(), service, amountPaid: amount, paymentMethod });
    if (saved && !isEditing) {
      setNumberPlate("");
      setVehicleModel("");
      setService("Body Wash");
      setAmountPaid("");
      setPaymentMethod("Cash");
    }
  }

  return (
    <form className="record-form" onSubmit={(event) => void submit(event)}>
      <div className="field-group">
        <label htmlFor="vehicle-plate">VEHICLE NUMBER PLATE</label>
        <input className="field-input" id="vehicle-plate" required maxLength={16} autoCapitalize="characters" placeholder="e.g. UBA 123X" value={numberPlate} onChange={(event) => setNumberPlate(event.target.value.toUpperCase())} />
      </div>
      <div className="field-group">
        <label htmlFor="vehicle-model">VEHICLE TYPE / MODEL</label>
        <input className="field-input" id="vehicle-model" required maxLength={80} placeholder="e.g. Toyota RAV4" value={vehicleModel} onChange={(event) => setVehicleModel(event.target.value)} />
      </div>
      <div className="field-group">
        <label htmlFor="vehicle-service">SERVICE PROVIDED</label>
        <select className="field-input" id="vehicle-service" value={service} onChange={(event) => setService(event.target.value as ServiceName)}>
          {SERVICES.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="vehicle-payment">PAYMENT METHOD</label>
        <select className="field-input" id="vehicle-payment" value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}>
          {PAYMENT_METHODS.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="vehicle-amount">AMOUNT PAID (UGX)</label>
        <input className="field-input" id="vehicle-amount" type="number" inputMode="numeric" min="0" step="1" required placeholder="Enter amount" value={amountPaid} onChange={(event) => setAmountPaid(event.target.value)} />
      </div>
      <div className="field-group">
        <label htmlFor="vehicle-recorded">DATE &amp; TIME</label>
        <input className="field-input" id="vehicle-recorded" readOnly value={initialRecord ? `${formatBusinessDate(new Date(`${initialRecord.date}T12:00:00+03:00`))} · ${formatBusinessTime(initialRecord.timestamp)}` : "Automatically recorded when saved"} />
      </div>
      {isEditing && <p className="record-form-help">Original date and time are preserved while correcting this record.</p>}
      <button className="staff-submit" type="submit" disabled={busy}>
        {busy ? <><span className="staff-loader" /> SAVING…</> : <>{isEditing ? "SAVE CHANGES" : "ADD RECORD"} <ArrowRight size={15} /></>}
      </button>
      {isEditing && <button className="cancel-edit" type="button" onClick={onCancelEdit} disabled={busy}><X size={13} /> Cancel editing</button>}
    </form>
  );
}


