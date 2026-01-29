const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();

// Import routes
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const employeeRoutes = require("./routes/employees");
const departmentRoutes = require("./routes/departments");
const attendanceRoutes = require("./routes/attendance");
const leaveRoutes = require("./routes/leaves");
const payrollRoutes = require("./routes/payroll");
const productRoutes = require("./routes/products");
const categoryRoutes = require("./routes/categories");
const inventoryRoutes = require("./routes/inventory");
const customerRoutes = require("./routes/customers");
const supplierRoutes = require("./routes/suppliers");
const salesOrderRoutes = require("./routes/salesOrders");
const purchaseOrderRoutes = require("./routes/purchaseOrders");
const invoiceRoutes = require("./routes/invoices");
const expenseRoutes = require("./routes/expenses");
const projectRoutes = require("./routes/projects");
const taskRoutes = require("./routes/tasks");
const reportRoutes = require("./routes/reports");
const dashboardRoutes = require("./routes/dashboard");
const settingsRoutes = require("./routes/settings");

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("🚀 Connected to MongoDB - FedTech Toga ERP"))
  .catch((err) => console.error("MongoDB connection error:", err));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/sales-orders", salesOrderRoutes);
app.use("/api/purchase-orders", purchaseOrderRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/settings", settingsRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "FedTech Toga ERP API is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║                                                           ║
  ║   🤖 FedTech Toga ERP - AI Powered Enterprise System      ║
  ║                                                           ║
  ║   Server running on port ${PORT}                            ║
  ║   Created by: FEDRO SAUT WIBISONO TOGATOROP              ║
  ║   Website: https://fedrotogatorop.fun/                    ║
  ║                                                           ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
});
