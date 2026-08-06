// ===========================================
// MediCare Enterprise API Client
// ===========================================

class ApiClient {
  constructor() {
    this.baseUrl = CONFIG.API_BASE_URL;
  }

  headers(auth = true) {
    const headers = {
      "Content-Type": "application/json",
    };

    if (auth) {
      const token = getToken();

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async request(endpoint, method = "GET", body = null, auth = true) {
    const options = {
      method,

      headers: this.headers(auth),
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(this.baseUrl + endpoint, options);

      const data = await response.json();

      if (!response.ok) {
        throw data;
      }

      return data;
    } catch (err) {
      console.error(err);

      throw err;
    }
  }

  get(endpoint, auth = true) {
    return this.request(endpoint, "GET", null, auth);
  }

  post(endpoint, body, auth = true) {
    return this.request(endpoint, "POST", body, auth);
  }

  put(endpoint, body, auth = true) {
    return this.request(endpoint, "PUT", body, auth);
  }

  delete(endpoint, auth = true) {
    return this.request(endpoint, "DELETE", null, auth);
  }
}

const api = new ApiClient();

// ===========================================
// Authentication
// ===========================================

async function login(email, password) {
  const result = await api.post(
    CONFIG.ENDPOINTS.LOGIN,

    {
      email,

      password,
    },

    false,
  );

  saveToken(result.token);

  saveUser(result.user);

  return result;
}

async function register(user) {
  return api.post(
    CONFIG.ENDPOINTS.REGISTER,

    user,

    false,
  );
}

async function profile() {
  return api.get(CONFIG.ENDPOINTS.PROFILE);
}

// ===========================================
// Patient APIs
// ===========================================

function getPatients() {
  return api.get(CONFIG.ENDPOINTS.PATIENTS);
}

function createPatient(patient) {
  return api.post(
    CONFIG.ENDPOINTS.PATIENTS,

    patient,
  );
}

function updatePatient(id, patient) {
  return api.put(
    CONFIG.ENDPOINTS.PATIENTS + "/" + id,

    patient,
  );
}

function deletePatient(id) {
  return api.delete(CONFIG.ENDPOINTS.PATIENTS + "/" + id);
}

// ===========================================
// Doctor APIs
// ===========================================

function getDoctors() {
  return api.get(CONFIG.ENDPOINTS.DOCTORS);
}

function createDoctor(doctor) {
  return api.post(
    CONFIG.ENDPOINTS.DOCTORS,

    doctor,
  );
}

function updateDoctor(id, doctor) {
  return api.put(
    CONFIG.ENDPOINTS.DOCTORS + "/" + id,

    doctor,
  );
}

function deleteDoctor(id) {
  return api.delete(CONFIG.ENDPOINTS.DOCTORS + "/" + id);
}

// ===========================================
// Appointment APIs
// ===========================================

function getAppointments() {
  return api.get(CONFIG.ENDPOINTS.APPOINTMENTS);
}

function createAppointment(data) {
  return api.post(
    CONFIG.ENDPOINTS.APPOINTMENTS,

    data,
  );
}

function updateAppointment(id, data) {
  return api.put(
    CONFIG.ENDPOINTS.APPOINTMENTS + "/" + id,

    data,
  );
}

function deleteAppointment(id) {
  return api.delete(CONFIG.ENDPOINTS.APPOINTMENTS + "/" + id);
}

// ===========================================
// Billing APIs
// ===========================================

function getBills() {
  return api.get(CONFIG.ENDPOINTS.BILLS);
}

function createBill(data) {
  return api.post(
    CONFIG.ENDPOINTS.BILLS,

    data,
  );
}

function updateBill(id, data) {
  return api.put(
    CONFIG.ENDPOINTS.BILLS + "/" + id,

    data,
  );
}

function deleteBill(id) {
  return api.delete(CONFIG.ENDPOINTS.BILLS + "/" + id);
}

// ===========================================
// Notification APIs
// ===========================================

function getNotifications() {
  return api.get(CONFIG.ENDPOINTS.NOTIFICATIONS);
}

function createNotification(data) {
  return api.post(
    CONFIG.ENDPOINTS.NOTIFICATIONS,

    data,
  );
}

function updateNotification(id, data) {
  return api.put(
    CONFIG.ENDPOINTS.NOTIFICATIONS + "/" + id,

    data,
  );
}

function deleteNotification(id) {
  return api.delete(CONFIG.ENDPOINTS.NOTIFICATIONS + "/" + id);
}
