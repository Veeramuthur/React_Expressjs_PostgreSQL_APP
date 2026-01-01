import pool from "../config/database.js";

// Fetch all suppliers
export const fetchAllSuppliers = async () => {
  try {
    const result = await pool.query(
      "SELECT * FROM supplier_master ORDER BY created_at DESC"
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Error fetching suppliers: ${error.message}`);
  }
};

// Fetch supplier by ID
export const fetchSupplierById = async (id) => {
  try {
    const result = await pool.query(
      "SELECT * FROM supplier_master WHERE id = $1",
      [id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error fetching supplier: ${error.message}`);
  }
};

// Create supplier
export const createSupplier = async (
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
  physicalAddress
) => {
  try {
    const result = await pool.query(
      `INSERT INTO supplier_master
       (product_name, product_id, supplier_name, supplier_id, per_product_cost, 
        cost_currency, moq, website_link, account_manager, contact_info, physical_address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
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
      ]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error creating supplier: ${error.message}`);
  }
};

// Update supplier
export const updateSupplier = async (
  id,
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
  physicalAddress
) => {
  try {
    const result = await pool.query(
      `UPDATE supplier_master
       SET product_name = $1,
           product_id = $2,
           supplier_name = $3,
           supplier_id = $4,
           per_product_cost = $5,
           cost_currency = $6,
           moq = $7,
           website_link = $8,
           account_manager = $9,
           contact_info = $10,
           physical_address = $11
       WHERE id = $12
       RETURNING *`,
      [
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
        id,
      ]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error updating supplier: ${error.message}`);
  }
};

// Delete supplier
export const deleteSupplier = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM supplier_master WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error deleting supplier: ${error.message}`);
  }
};

// Search suppliers
export const searchSuppliers = async (searchTerm) => {
  try {
    const result = await pool.query(
      `SELECT * FROM supplier_master
       WHERE product_name ILIKE $1
          OR product_id ILIKE $1
          OR supplier_name ILIKE $1
          OR supplier_id ILIKE $1
       ORDER BY created_at DESC`,
      [`%${searchTerm}%`]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Error searching suppliers: ${error.message}`);
  }
};

// Filter suppliers
export const filterSuppliers = async (filters) => {
  try {
    let query = "SELECT * FROM supplier_master WHERE 1=1";
    const values = [];
    let paramCount = 1;

    if (filters.productName) {
      query += ` AND product_name ILIKE $${paramCount}`;
      values.push(`%${filters.productName}%`);
      paramCount++;
    }

    if (filters.supplierName) {
      query += ` AND supplier_name ILIKE $${paramCount}`;
      values.push(`%${filters.supplierName}%`);
      paramCount++;
    }

    if (filters.minCost !== undefined) {
      query += ` AND per_product_cost >= $${paramCount}`;
      values.push(filters.minCost);
      paramCount++;
    }

    if (filters.maxCost !== undefined) {
      query += ` AND per_product_cost <= $${paramCount}`;
      values.push(filters.maxCost);
      paramCount++;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, values);
    return result.rows;
  } catch (error) {
    throw new Error(`Error filtering suppliers: ${error.message}`);
  }
};
