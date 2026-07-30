// Small file-backed repository for local/demo deployments. Mount DATA_DIR as a
// persistent Docker volume; replace this module with PostgreSQL for production.
const fs = require('fs');
const path = require('path');
const dataDir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const dataFile = path.join(dataDir, 'medicare.json');
const defaults = {
  users: [], doctors: [], appointments: [], records: [], prescriptions: [],
  labReports: [], invoices: [], notifications: [], audits: [], medicines: [
    { id: 'med-paracetamol', name: 'Paracetamol', strength: '500 mg', form: 'Tablet' },
    { id: 'med-amoxicillin', name: 'Amoxicillin', strength: '500 mg', form: 'Capsule' },
    { id: 'med-cetirizine', name: 'Cetirizine', strength: '10 mg', form: 'Tablet' }
  ],
  labTests: [
    { id: 'lab-cbc', name: 'Complete Blood Count (CBC)', specimen: 'Blood' },
    { id: 'lab-lipid', name: 'Lipid Profile', specimen: 'Blood' },
    { id: 'lab-hba1c', name: 'HbA1c', specimen: 'Blood' }
  ]
};
let saved = {};
try { if (fs.existsSync(dataFile)) saved = JSON.parse(fs.readFileSync(dataFile, 'utf8')); }
catch (error) { console.warn('Could not read persisted data; starting with an empty store:', error.message); }
const store = Object.fromEntries(Object.keys(defaults).map((key) => [key, Array.isArray(saved[key]) ? saved[key] : defaults[key]]));
function persist() {
  fs.mkdirSync(dataDir, { recursive: true });
  const temporary = `${dataFile}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(temporary, dataFile);
}
const newId = (type) => `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
module.exports = { store, newId, persist, dataFile };
