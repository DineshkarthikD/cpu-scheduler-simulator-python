⚙️ CPU Scheduling Simulator

Operating Systems • Scheduling Algorithms • Visualization Tool

The CPU Scheduling Simulator is a web-based educational platform designed to simulate, visualize, and analyze CPU scheduling algorithms used in operating systems.
It helps students understand how scheduling decisions affect process execution order, waiting time, turnaround time, and CPU utilization through an interactive and intuitive interface.

This project focuses on clarity, correctness, and visualization, making it ideal for academic use and OS lab submissions.

✨ Key Features

🧮 Multiple Scheduling Algorithms
Simulates widely used CPU scheduling techniques:

FCFS (First Come First Serve)

SJF (Non-Preemptive & Preemptive)

Priority Scheduling (Non-Preemptive & Preemptive)

Round Robin Scheduling

📊 Gantt Chart Visualization

Color-coded execution timeline

Clear representation of preemptive and non-preemptive execution

Explicit visualization of CPU Idle Time

📈 Performance Metrics
Automatically calculates:

Completion Time

Waiting Time

Turnaround Time

Average Waiting Time

Average Turnaround Time

🧠 Algorithm Behavior Insight
Helps users visually compare how different algorithms impact system performance and fairness.

📱 Responsive UI

Clean dashboard-style interface

Works smoothly on desktop and mobile screens

🔒 Design Philosophy

To ensure a clean and professional academic submission, this project follows a Minimal & Honest Design Principle:

No external libraries for scheduling logic

No fake or exaggerated features

Pure algorithm-focused implementation

Clear mapping between theory and visualization

🏗️ System Architecture

The simulator is modular and logically structured:

User Input Module – Collects process details and algorithm selection

Scheduling Engine – Executes CPU scheduling logic

Gantt Chart Module – Visualizes CPU execution and idle states

Metrics Module – Computes scheduling performance values

UI Rendering Module – Dynamically updates results and charts

📂 Project Structure
├── index.html        # Application structure
├── style.css         # UI styling & responsive design
├── script.js         # Scheduling algorithms & logic
└── README.md         # Project documentation

🛠️ Technology Stack

This project is built using lightweight and reliable web technologies:

HTML – Application structure

CSS – Styling, theming, and responsiveness

JavaScript – CPU scheduling algorithms and dynamic updates

No frameworks. No dependencies. Pure logic.

🚀 How to Run the Project
Prerequisites

Any modern web browser (Chrome, Firefox, Edge)

Steps

Clone the repository:

git clone https://github.com/your-username/cpu-scheduling-simulator.git


Open the project folder:

cd cpu-scheduling-simulator


Run the application:

Open index.html in your browser

That’s it. No setup required.

📘 Use Cases

Operating Systems lab assignments

Understanding CPU scheduling concepts

Academic demonstrations

Visual learning for scheduling algorithms

🔮 Future Enhancements

User-defined time quantum input for Round Robin

Side-by-side algorithm comparison dashboard

Step-by-step execution animation

Exporting results as PDF or CSV

Multiprocessor scheduling simulation

⚠️ Disclaimer

This project is a simulation and visualization tool intended for educational purposes.
It does not interact with real operating system kernels or hardware-level scheduling.