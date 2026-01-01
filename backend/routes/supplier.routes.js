import express from "express";
import * as SupplierController from "../controllers/supplierController.js";

const router = express.Router();

// Get all suppliers
router.get("/", SupplierController.getAllSuppliers);

// Get supplier by ID
router.get("/:id", SupplierController.getSupplierById);

// Create supplier
router.post("/", SupplierController.createSupplier);

// Update supplier
router.put("/:id", SupplierController.updateSupplier);

// Delete supplier
router.delete("/:id", SupplierController.deleteSupplier);

// Search suppliers
router.get("/search/query", SupplierController.searchSuppliers);

// Filter suppliers
router.get("/filter/advanced", SupplierController.filterSuppliers);

export default router;
