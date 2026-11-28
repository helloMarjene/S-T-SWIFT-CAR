import Dexie, { type Table } from "dexie";
import type { CarWashRecord } from "@/types";

class SwiftWashDatabase extends Dexie {
  records!: Table<CarWashRecord, number>;

  constructor() {
    super("ts-swift-car-wash");
    this.version(1).stores({
      records: "++id, date, timestamp, numberPlate, vehicleModel, service, paymentMethod",
    });
  }
}

export const database = new SwiftWashDatabase();

export async function listRecords(): Promise<CarWashRecord[]> {
  return database.records.orderBy("timestamp").reverse().toArray();
}

export async function listBusinessDayRecords(date: string): Promise<CarWashRecord[]> {
  return database.records.where("date").equals(date).reverse().sortBy("timestamp");
}

export async function deleteRecords(ids: number[]): Promise<void> {
  await database.records.bulkDelete(ids);
}

export async function deleteRecordsForDate(date: string): Promise<void> {
  await database.records.where("date").equals(date).delete();
}

export async function deleteExpiredRecords(cutoff: number): Promise<void> {
  await database.records.where("timestamp").below(cutoff).delete();
}
