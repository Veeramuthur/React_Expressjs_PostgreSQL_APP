import * as SupplierModel from "../models/supplierModel.js";

// Get all suppliers
export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await SupplierModel.fetchAllSuppliers();
    res.json({ success: true, data: suppliers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get supplier by ID
export const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;
    const supplier = await SupplierModel.fetchSupplierById(id);
    if (!supplier) {
      return res
        .status(404)
        .json({ success: false, error: "Supplier not found" });
    }
    res.json({ success: true, data: supplier });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create supplier
export const createSupplier = async (req, res) => {
  try {
    const {
      productName,
      productId,
      supplierName,
      supplierId,
      perProductCost,
      costCurrency,
      moq,
      websiteLink,
      accountManager,
      contactInfo,
      physicalAddress,
    } = req.body;

    if (
      !productName ||
      !productId ||
      !supplierName ||
      !supplierId ||
      perProductCost === undefined
    ) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const supplier = await SupplierModel.createSupplier(
      productName,
      productId,
      supplierName,
      supplierId,
      perProductCost,
      costCurrency || "USD",
      moq || 0,
      websiteLink || "",
      accountManager || "",
      contactInfo || "",
      physicalAddress || ""
    );
    res.status(201).json({ success: true, data: supplier });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update supplier
export const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      productName,
      productId,
      supplierName,
      supplierId,
      perProductCost,
      costCurrency,
      moq,
      websiteLink,
      accountManager,
      contactInfo,
      physicalAddress,
    } = req.body;

    if (
      !productName ||
      !productId ||
      !supplierName ||
      !supplierId ||
      perProductCost === undefined
    ) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const supplier = await SupplierModel.updateSupplier(
      id,
      productName,
      productId,
      supplierName,
      supplierId,
      perProductCost,
      costCurrency || "USD",
      moq || 0,
      websiteLink || "",
      accountManager || "",
      contactInfo || "",
      physicalAddress || ""
    );

    if (!supplier) {
      return res
        .status(404)
        .json({ success: false, error: "Supplier not found" });
    }

    res.json({ success: true, data: supplier });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete supplier
export const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const supplier = await SupplierModel.deleteSupplier(id);

    if (!supplier) {
      return res
        .status(404)
        .json({ success: false, error: "Supplier not found" });
    }

    res.json({
      success: true,
      message: "Supplier deleted successfully",
      data: supplier,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Search suppliers
export const searchSuppliers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res
        .status(400)
        .json({ success: false, error: "Search query is required" });
    }

    const suppliers = await SupplierModel.searchSuppliers(query);
    res.json({ success: true, data: suppliers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Filter suppliers
export const filterSuppliers = async (req, res) => {
  try {
    const filters = req.query;
    const suppliers = await SupplierModel.filterSuppliers(filters);
    res.json({ success: true, data: suppliers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
