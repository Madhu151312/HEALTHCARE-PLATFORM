require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { store, newId, persist } = require('./store');

const app = express();
const PORT = process.env.PORT || 8080;
const SECRET = process.env.JWT_SECRET || 'development-only-secret';
const ROLES = ['ADMIN', 'DOCTOR', 'PATIENT'];
// Admin provisioning is deliberately environment-controlled, never exposed as public registration.
if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && !store.users.some((u) => u.email === process.env.ADMIN_EMAIL.toLowerCase())) {
  store.users.push({ id: 'admin-bootstrap', name: process.env.ADMIN_NAME || 'MediCare Administrator',
    email: process.env.ADMIN_EMAIL.toLowerCase(), passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD, 12),
    role: 'ADMIN', createdAt: new Date().toISOString() });
  persist();
}
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json());
app.use(morgan('tiny'));

function audit(req, action, resource, resourceId) {
  store.audits.push({ id: newId('audit'), at: new Date().toISOString(), action, resource, resourceId,
    actorId: req.user?.id || 'anonymous', actorRole: req.user?.role || 'ANONYMOUS', ip: req.ip });
  persist();
}
function notify(userId, subject, body) {
  store.notifications.push({ id: newId('notice'), userId, subject, body, channel: 'EMAIL', read: false, createdAt: new Date().toISOString() });
  // Integrate SMTP/SES here. The notification is retained for reliable delivery/audit.
}
function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Bearer token required' });
  try { req.user = jwt.verify(token, SECRET); return next(); }
  catch { return res.status(401).json({ error: 'Invalid or expired token' }); }
}
function allow(...roles) {
  return (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'Insufficient permissions' });
}
function ownedByPatientOrStaff(req, res, next) {
  const patientId = req.params.patientId || req.body.patientId;
  if (req.user.role !== 'PATIENT' || req.user.id === patientId) return next();
  return res.status(403).json({ error: 'Patients can access only their own health information' });
}
function findOr404(res, collection, id, label) {
  const item = collection.find((x) => x.id === id);
  if (!item) { res.status(404).json({ error: `${label} not found` }); return null; }
  return item;
}

app.get('/health', (_, res) => res.json({ status: 'ok', service: 'medicare-api', time: new Date().toISOString() }));

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role = 'PATIENT', specialty, licenseNumber } = req.body;
  if (!name || !email || !password || !ROLES.includes(role)) return res.status(400).json({ error: 'name, email, password and a valid role are required' });
  if (role !== 'PATIENT') return res.status(403).json({ error: 'Only patients can self-register. Doctors and administrators must be created by an administrator.' });
  if (store.users.some((u) => u.email === email.toLowerCase())) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: newId('user'), name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12), role, createdAt: new Date().toISOString() };
  store.users.push(user);
  if (role === 'DOCTOR') store.doctors.push({ id: user.id, name, specialty, licenseNumber, available: true });
  notify(user.id, 'Welcome to MediCare', 'Your MediCare account has been created.');
  audit({ user }, 'REGISTER', 'USER', user.id);
  res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = store.users.find((u) => u.email === email?.toLowerCase());
  if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password' });
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, SECRET, { expiresIn: '8h' });
  audit({ user, ip: req.ip }, 'LOGIN', 'USER', user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/doctors', authenticate, (_, res) => res.json(store.doctors));
app.get('/api/catalog', authenticate, (_, res) => res.json({ medicines: store.medicines, labTests: store.labTests }));
app.post('/api/catalog/medicines', authenticate, allow('DOCTOR', 'ADMIN'), (req, res) => {
  const { name, strength, form } = req.body;
  if (!name || !strength || !form) return res.status(400).json({ error: 'name, strength and form are required' });
  if (store.medicines.some((m) => m.name.toLowerCase() === name.toLowerCase() && m.strength.toLowerCase() === strength.toLowerCase())) return res.status(409).json({ error: 'Medicine already exists' });
  const medicine = { id: newId('med'), name, strength, form }; store.medicines.push(medicine); audit(req, 'CREATE', 'MEDICINE', medicine.id); res.status(201).json(medicine);
});
app.post('/api/catalog/lab-tests', authenticate, allow('DOCTOR', 'ADMIN'), (req, res) => {
  const { name, specimen } = req.body;
  if (!name || !specimen) return res.status(400).json({ error: 'name and specimen are required' });
  if (store.labTests.some((t) => t.name.toLowerCase() === name.toLowerCase())) return res.status(409).json({ error: 'Lab test already exists' });
  const test = { id: newId('lab'), name, specimen }; store.labTests.push(test); audit(req, 'CREATE', 'LAB_TEST', test.id); res.status(201).json(test);
});
app.get('/api/patients', authenticate, allow('DOCTOR', 'ADMIN'), (_, res) => res.json(store.users
  .filter((u) => u.role === 'PATIENT')
  .map(({ passwordHash, ...patient }) => patient)));
app.get('/api/doctor/catalog', authenticate, allow('DOCTOR'), (_, res) => res.json({ medicines: store.medicines, labTests: store.labTests }));
app.get('/api/doctor/dashboard', authenticate, allow('DOCTOR'), (req, res) => {
  const appointments = store.appointments.filter((a) => a.doctorId === req.user.id);
  res.json({ appointments, medicines: store.medicines, labTests: store.labTests, prescriptions: store.prescriptions.filter((p) => p.doctorId === req.user.id) });
});

app.post('/api/appointments', authenticate, allow('PATIENT'), (req, res) => {
  const { doctorId, scheduledAt, reason } = req.body;
  if (!doctorId || !scheduledAt || !reason) return res.status(400).json({ error: 'doctorId, scheduledAt and reason are required' });
  if (!findOr404(res, store.doctors, doctorId, 'Doctor')) return;
  const appointment = { id: newId('appt'), patientId: req.user.id, doctorId, scheduledAt, reason, status: 'BOOKED', createdAt: new Date().toISOString() };
  store.appointments.push(appointment); notify(doctorId, 'New appointment booking', `${req.user.name} booked an appointment for ${scheduledAt}.`); audit(req, 'CREATE', 'APPOINTMENT', appointment.id);
  res.status(201).json(appointment);
});
app.get('/api/appointments', authenticate, (req, res) => res.json(store.appointments.filter((a) => req.user.role === 'ADMIN' || a.patientId === req.user.id || a.doctorId === req.user.id)));
app.patch('/api/appointments/:id/status', authenticate, allow('DOCTOR', 'ADMIN'), (req, res) => {
  const item = findOr404(res, store.appointments, req.params.id, 'Appointment'); if (!item) return;
  if (req.user.role === 'DOCTOR' && item.doctorId !== req.user.id) return res.status(403).json({ error: 'Not your appointment' });
  if (!['BOOKED', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].includes(req.body.status)) return res.status(400).json({ error: 'Invalid status' });
  item.status = req.body.status; audit(req, 'UPDATE_STATUS', 'APPOINTMENT', item.id); res.json(item);
});

app.post('/api/patients/:patientId/records', authenticate, allow('DOCTOR'), ownedByPatientOrStaff, (req, res) => {
  const { diagnosis, notes, allergies = [] } = req.body; if (!diagnosis || !notes) return res.status(400).json({ error: 'diagnosis and notes are required' });
  const record = { id: newId('emr'), patientId: req.params.patientId, doctorId: req.user.id, diagnosis, notes, allergies, createdAt: new Date().toISOString() }; store.records.push(record); audit(req, 'CREATE', 'EMR', record.id); res.status(201).json(record);
});
app.get('/api/patients/:patientId/records', authenticate, ownedByPatientOrStaff, (req, res) => res.json(store.records.filter((x) => x.patientId === req.params.patientId)));

app.post('/api/prescriptions', authenticate, allow('DOCTOR'), (req, res) => {
  const { patientId, medicines, instructions = '', labTestIds = [], nextReview = null, issue = '' } = req.body;
  if (!patientId || !Array.isArray(medicines) || !medicines.length) return res.status(400).json({ error: 'patientId and at least one medicine are required' });
  const invalidMed = medicines.find((m) => !store.medicines.some((x) => x.id === m.medicineId)); const invalidTest = labTestIds.find((id) => !store.labTests.some((x) => x.id === id));
  if (invalidMed || invalidTest) return res.status(400).json({ error: 'Unknown medicine or lab test' });
  const prescription = { id: newId('rx'), patientId, doctorId: req.user.id, medicines, instructions, labTestIds, nextReview, issue, status: 'ACTIVE', createdAt: new Date().toISOString() }; store.prescriptions.push(prescription); notify(patientId, 'New prescription', 'Your doctor has issued a new prescription.'); audit(req, 'CREATE', 'PRESCRIPTION', prescription.id); res.status(201).json(prescription);
});
app.get('/api/prescriptions', authenticate, (req, res) => res.json(store.prescriptions.filter((p) => req.user.role === 'ADMIN' || p.patientId === req.user.id || p.doctorId === req.user.id)));

app.post('/api/lab-reports', authenticate, allow('DOCTOR', 'ADMIN'), (req, res) => {
  const { patientId, testId, result, status = 'FINAL' } = req.body; if (!patientId || !testId || !result || !findOr404(res, store.labTests, testId, 'Lab test')) return;
  const report = { id: newId('labreport'), patientId, testId, result, status, reportedBy: req.user.id, reportedAt: new Date().toISOString() }; store.labReports.push(report); notify(patientId, 'Laboratory report available', 'A new laboratory report is ready to view.'); audit(req, 'CREATE', 'LAB_REPORT', report.id); res.status(201).json(report);
});
app.get('/api/lab-reports', authenticate, (req, res) => res.json(store.labReports.filter((r) => req.user.role === 'ADMIN' || r.patientId === req.user.id || r.reportedBy === req.user.id)));

app.post('/api/invoices', authenticate, allow('ADMIN'), (req, res) => { const { patientId, amount, description } = req.body; if (!patientId || !amount || !description) return res.status(400).json({ error: 'patientId, amount, description required' }); const invoice = { id: newId('invoice'), patientId, amount, description, status: 'UNPAID', createdAt: new Date().toISOString() }; store.invoices.push(invoice); notify(patientId, 'New invoice', `An invoice for ${amount} has been issued.`); audit(req, 'CREATE', 'INVOICE', invoice.id); res.status(201).json(invoice); });
app.get('/api/invoices', authenticate, (req, res) => res.json(store.invoices.filter((i) => req.user.role === 'ADMIN' || i.patientId === req.user.id)));
app.post('/api/invoices/:id/pay', authenticate, allow('PATIENT'), (req, res) => { const invoice = findOr404(res, store.invoices, req.params.id, 'Invoice'); if (!invoice) return; if (invoice.patientId !== req.user.id) return res.status(403).json({ error: 'Not your invoice' }); invoice.status = 'PAID'; invoice.paidAt = new Date().toISOString(); audit(req, 'PAY', 'INVOICE', invoice.id); res.json(invoice); });

app.get('/api/notifications', authenticate, (req, res) => res.json(store.notifications.filter((n) => n.userId === req.user.id)));
app.get('/api/admin/dashboard', authenticate, allow('ADMIN'), (_, res) => res.json({ users: store.users.length, doctors: store.doctors.length, appointments: store.appointments.length, invoices: store.invoices, auditEvents: store.audits.length }));
app.post('/api/admin/users', authenticate, allow('ADMIN'), async (req, res) => {
  const { name, email, password, role, specialty, licenseNumber } = req.body;
  if (!name || !email || !password || !['DOCTOR', 'ADMIN'].includes(role)) return res.status(400).json({ error: 'name, email, password and role (DOCTOR or ADMIN) are required' });
  if (role === 'DOCTOR' && (!specialty || !licenseNumber)) return res.status(400).json({ error: 'Doctor specialty and license number are required' });
  if (store.users.some((u) => u.email === email.toLowerCase())) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: newId('user'), name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12), role, createdAt: new Date().toISOString() };
  store.users.push(user);
  if (role === 'DOCTOR') store.doctors.push({ id: user.id, name, specialty, licenseNumber, available: true });
  notify(user.id, 'Your MediCare account is ready', `An administrator created your ${role.toLowerCase()} account.`);
  audit(req, 'CREATE', role, user.id);
  res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role, specialty: specialty || null });
});
app.get('/api/admin/audit-logs', authenticate, allow('ADMIN'), (_, res) => res.json(store.audits));
app.use((err, _, res, __) => { console.error(err); res.status(500).json({ error: 'Unexpected server error' }); });
app.listen(PORT, () => console.log(`MediCare API listening on port ${PORT}`));
