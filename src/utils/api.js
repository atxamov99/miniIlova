const API_URL = "http://localhost:9000/api";

export const apiService = {
  // Fetch all data
  async getData() {
    const response = await fetch(`${API_URL}/data`);
    if (!response.ok) throw new Error("Failed to fetch data");
    return response.json();
  },

  // Products
  async addProduct(product) {
    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error("Failed to add product");
    return response.json();
  },

  async updateProduct(id, product) {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error("Failed to update product");
    return response.json();
  },

  async deleteProduct(id) {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete product");
    return response.json();
  },

  // Sales
  async recordSale(sale) {
    const response = await fetch(`${API_URL}/sales`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sale),
    });
    if (!response.ok) throw new Error("Failed to record sale");
    return response.json();
  },
};
