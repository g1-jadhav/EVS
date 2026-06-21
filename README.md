# EcoTrack: Carbon Footprint Assessment of a College Student

An interactive, premium, web-based analytics dashboard designed as an engineering **Experiential Learning Project** at **RV College of Engineering®** (Academic Year 2025–26). 

**EcoTrack** enables students to calculate, analyze, and visualize the greenhouse gas emissions ($CO_2$ equivalent) generated from daily student routines. By bridging abstract planetary science with daily lifestyle actions, it highlights areas for personal footprint reductions.

---

## 🌟 Key Features

* **Real-Time Interactive Calculator**: Sliders and synchronized numerical inputs covering 9 daily activities.
* **Dynamic Chart.js Analytics**: 
  * *Activity Share Doughnut*: Proportional contribution of each activity to the daily carbon index.
  * *Benchmark Comparison Bar Chart*: Measures the student's yearly carbon output against Indian national, global, and sustainable targets.
* **Academic Dashboard Aesthetic**: Premium layout featuring custom glassmorphism overlays (`backdrop-filter`), smooth hover transitions, and HSL-based green glow accents.
* **Dynamic Active Anchors & Progress Bar**: Top scroll progress indicator with a scroll listener highlighting navbar links.
* **Light / Dark Mode Toggle**: Instant transitions across stylesheets and Chart.js text scales based on user choice or default system preference.
* **Integrated Modal Lightbox**: Interactive mock screens showing calculator interfaces and data flow logic.
* **Testing & Quality Assurance Metrics**: Scroll-triggered percentage bar counters detailing validation outcomes.
* **Fully Responsive**: Optimized fluid grid layouts for desktop, tablet, and mobile browsers.

---

## 📐 Mathematical Model & Emission Factors

The computational engine aggregates direct and indirect activity emissions using coefficient guidelines from international and local databases:

| Activity Parameter | Unit Measure | Emission Factor | Primary Reference Database |
| :--- | :--- | :--- | :--- |
| **Electricity Usage** | kWh / day | $0.82 \text{ kg CO}_2 / \text{kWh}$ | Central Electricity Authority (CEA India Grid) |
| **Transportation (Petrol)** | Litres / day | $2.31 \text{ kg CO}_2 / \text{Litre}$ | DEFRA (Department for Env, Food & Rural Affairs) |
| **Water Usage** | Litres / day | $0.0003 \text{ kg CO}_2 / \text{Litre}$ | DEFRA |
| **Chicken Diet** | kg / day | $6.90 \text{ kg CO}_2 / \text{kg}$ | FAO (Food and Agriculture Organization) |
| **Rice Diet** | kg / day | $2.70 \text{ kg CO}_2 / \text{kg}$ | FAO |
| **Vegetables Diet** | kg / day | $2.00 \text{ kg CO}_2 / \text{kg}$ | FAO |
| **Mobile Data Usage** | GB / day | $0.02 \text{ kg CO}_2 / \text{GB}$ | Network Transceiver energy baseline |
| **Gym Routine** | Minutes / day | $0.0083 \text{ kg CO}_2 / \text{min}$ | Shared machine runtime & ventilation allocation |
| **College Presence** | Hours / day | $0.20 \text{ kg CO}_2 / \text{hour}$ | Proportional classroom & laboratory utility load |

### Core Equation
$$\text{Daily Emission (kg CO}_2\text{-eq)} = \sum_{i=1}^{n} (\text{Activity Quantity}_i \times \text{Emission Factor}_i)$$

$$\text{Monthly Projections} = \text{Daily} \times 30$$
$$\text{Yearly Projections} = \text{Daily} \times 365$$

---

## 🛠️ Tools & Technologies Used

* **HTML5**: Semantic tags layout.
* **CSS3**: Variables, fluid layouts, glassmorphism filters, scroll animations.
* **ES6 JavaScript**: Real-time DOM calculations, state sync, scroll triggers, event coordination.
* **Chart.js (via CDN)**: Interactive dashboard rendering (doughnuts and bars).
* **Lucide Icons (via CDN)**: Minimalist vector glyphs.

---

## 🚀 Running Locally

Because **EcoTrack** is a high-performance, client-side static application, you can run it directly:

### Option 1: Direct File Open
Simply double-click the [index.html](file:///c:/Users/jeeva/OneDrive/Desktop/EVS/index.html) file inside your explorer to load the page in any modern web browser.

### Option 2: Local HTTP Server (Recommended)
To prevent CORS blockages during modular assets expansion and track live updates, run a local development server using **npm**:

```bash
# Serve directory using static http-server
npx http-server -p 3000
```
Open [http://localhost:3000](http://localhost:3000) inside your browser.

---

## 🎓 Academic Team & Credits

* **Institution**: RV College of Engineering® (RVCE), Bengaluru
* **Department**: Mechanical Engineering Department
* **Coursework**: Experiential Learning Project Showcase
* **Academic Year**: 2025–26
* **Student Project Members**:
  * **Aditya Sharma** (USN: `1RV22ME014`) — Lead Developer & Computational Analyst
  * **Neha K. Rao** (USN: `1RV22ME058`) — UI/UX Designer & Data Researcher
* **Faculty Mentor**:
  * **Dr. Rajesh Kumar** — Associate Professor, Cluster of Mechanical Engineering Design
