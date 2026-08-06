const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = process.env.PORT || 8080;

// Health
app.get(["/health", "/api/health"], (req, res) => {
  res.json({
    service: "api-gateway",
    status: "UP",
  });
});

// Auth
app.use(
  "/api/auth",
  createProxyMiddleware({
    target: "http://auth.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/auth": "",
    },
  }),
);

// Patient
app.use(
  "/api/patient",
  createProxyMiddleware({
    target: "http://patient.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/patient": "",
    },
  }),
);

// Doctor
app.use(
  "/api/doctor",
  createProxyMiddleware({
    target: "http://doctor.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/doctor": "",
    },
  }),
);

// Appointment
app.use(
  "/api/appointment",
  createProxyMiddleware({
    target: "http://appointment.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/appointment": "",
    },
  }),
);

// Billing
app.use(
  "/api/billing",
  createProxyMiddleware({
    target: "http://billing.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/billing": "",
    },
  }),
);

// Notification
app.use(
  "/api/notification",
  createProxyMiddleware({
    target: "http://notification.healthcare.svc.cluster.local",
    changeOrigin: true,
    pathRewrite: {
      "^/api/notification": "",
    },
  }),
);

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
