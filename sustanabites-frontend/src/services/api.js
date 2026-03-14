const API_BASE = 'http://localhost:5000/api';

// Complete API service
export const apiService = {
  // ===== AUTHENTICATION =====
  login: async (email, password) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    return await response.json();
  },

  signup: async (userData) => {
    console.log('=== API SERVICE: SIGNUP ===');
    console.log('Data being sent to API:', userData);
    console.log('Phone in userData:', userData.phone);
    console.log('Stringified data:', JSON.stringify(userData));
    
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    
    const result = await response.json();
    console.log('=== API SERVICE: RESPONSE ===');
    console.log('Response from backend:', result);
    console.log('Phone in response:', result.data?.user?.phone);
    
    return result;
  },

  // ===== FOOD DEALS =====
  getFoodDeals: async (location = null) => {
    try {
      const url = location 
        ? `${API_BASE}/food-deals?location=${encodeURIComponent(location)}`
        : `${API_BASE}/food-deals`;
      
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      console.error('Error fetching food deals:', error);
      return { status: 'error', data: { foodDeals: [] } };
    }
  },

  getFoodDeal: async (id) => {
    const response = await fetch(`${API_BASE}/food-deals/${id}`);
    return await response.json();
  },

  // ===== ORDERS =====
  createOrder: async (orderData) => {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });
    return await response.json();
  },

  getUserOrders: async (userId) => {
    const response = await fetch(`${API_BASE}/orders/user/${userId}`);
    return await response.json();
  },

  getOrder: async (orderId) => {
    const response = await fetch(`${API_BASE}/orders/${orderId}`);
    return await response.json();
  }
};