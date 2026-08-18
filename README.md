# 🌾 AgriConnect — Smart Marketplace & Seasonal Crop Intelligence Platform

> **"Grow Smarter. Sell Better."**

AgriConnect connects farmers directly with commercial buyers while using seasonal crop suitability, mandi prices, market activity, and weather insights to help farmers make better decisions about what to grow and when/how to sell it.

---

## 🚀 Quick Start Instructions

### Prerequisites
- Node.js (v18+)

### Running the Application

1. **Install Dependencies** (from project root):
   ```bash
   npm run install:all
   ```

2. **Start Backend API** (Port 5000):
   ```bash
   npm run server
   ```

3. **Start Frontend Client** (Port 5173):
   ```bash
   npm run client
   ```

4. **Open in Browser**:
   [http://localhost:5173](http://localhost:5173)

---

## ⚡ 1-Click Demo Accounts (Top Bar)

| Account | Role | Region |
| :--- | :--- | :--- |
| **Ramesh Kumar** | Farmer | Peddapalli (Black Soil) |
| **Sita Devi** | Farmer | Warangal (Red Soil) |
| **Sri Lakshmi Traders** | Buyer (Wholesale) | Peddapalli / Karimnagar |
| **FreshMart Wholesale** | Buyer (Retail Chain) | Hyderabad |
| **AgriConnect Admin** | Directorate Admin | State Agritech Board |

---

## 🌟 Key Features

1. **Seasonal Crop Intelligence**: Evaluates 12 crops for soil, season, and water fit + Mandi momentum to compute an explainable **Opportunity Score (1-100 & ⭐ Stars)**.
2. **Market Price Intelligence**: Benchmark Expected Price vs Local Mandi Average vs Best Observed Price with a live gain estimator.
3. **Direct Farmer-to-Buyer Marketplace**: Filter verified listings, submit purchase proposals, and negotiate terms.
4. **Order Lifecycle Stepper**: Live tracking (`Pending` $\rightarrow$ `Accepted` $\rightarrow$ `Confirmed` $\rightarrow$ `Completed`).
5. **Weather Harvest Advisory**: Contextual alerts for rainfall risks near planned harvest dates.
6. **Admin Oversight**: Interactive analytics charts and verification controls.
