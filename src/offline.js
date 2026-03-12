import localforage from "localforage";
import CryptoJS from "crypto-js";

// ⚠️ In Phase 4 this will move to an environment variable
const SECRET_KEY = "sofas-ges-2025-secure-key";

const offlineStore = localforage.createInstance({
  name: "sofas-offline",
  storeName: "pending_attendance"
});

// Encrypt data before saving
const encrypt = (data) => {
  const json = JSON.stringify(data);
  return CryptoJS.AES.encrypt(json, SECRET_KEY).toString();
};

// Decrypt data after reading
const decrypt = (cipherText) => {
  const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
  const json  = bytes.toString(CryptoJS.enc.Utf8);
  return JSON.parse(json);
};

// Save encrypted attendance record locally
export const saveOffline = async (record) => {
  const key       = `attendance_${record.teacherId}_${record.date}`;
  const encrypted = encrypt(record);
  await offlineStore.setItem(key, encrypted);
};

// Get all pending records (decrypted)
export const getPendingRecords = async () => {
  const records = [];
  await offlineStore.iterate((value) => {
    try {
      records.push(decrypt(value));
    } catch (e) {
      console.error("Failed to decrypt record:", e);
    }
  });
  return records;
};

// Remove a synced record
export const removeOfflineRecord = async (teacherId, date) => {
  const key = `attendance_${teacherId}_${date}`;
  await offlineStore.removeItem(key);
};

// Count pending records
export const getPendingCount = async () => {
  return await offlineStore.length();
};