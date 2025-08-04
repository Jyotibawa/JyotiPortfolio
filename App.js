import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-6 md:p-12">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold">Jyoti Bawa</h1>
        <p className="text-lg mt-2">Data Analyst | SQL • Power BI • Excel • Python</p>
      </header>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p>
          I'm a data analyst with hands-on experience in SQL, Power BI, Excel, and Python.
          I love turning raw data into actionable insights and building dashboards that drive business decisions.
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <ul className="list-disc list-inside">
          <li><strong>Data Cleaning:</strong> Excel, Power Query</li>
          <li><strong>Data Analysis:</strong> SQL (Joins, CTEs, Window Functions)</li>
          <li><strong>Visualization:</strong> Power BI (DAX, KPIs, Dashboards)</li>
          <li><strong>Programming:</strong> Python (NumPy, Pandas)</li>
          <li><strong>Soft Skills:</strong> Problem-solving, Critical Thinking, Storytelling</li>
        </ul>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Projects</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold">Telco Customer Churn Analysis</h3>
            <p>
              Cleaned and analyzed 7,000+ customer records using Excel and SQL. Built 3 interactive Power BI dashboards to identify churn trends and customer segments.
              <br />
              <a href="https://github.com/Jyotibawa/Telco-Churn-Analysis" className="text-blue-600 underline" target="_blank">View Project</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Walmart Performance Analysis</h3>
            <p>
              Analyzed 1000+ transactions across 3 cities using SQL. Built dashboards with KPIs segmented by location, gender, and payment method.
              <br />
              <a href="https://github.com/Jyotibawa/Walmart-Performance-Analysis" className="text-blue-600 underline" target="_blank">View Project</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Library Management System</h3>
            <p>
              Created and managed a SQL database for a library, with 12+ queries handling operations like issuing books, tracking returns, and generating reports. Cleaned outputs in Excel.
              <br />
              <a href="https://github.com/Jyotibawa/Library_Management" className="text-blue-600 underline" target="_blank">View Project</a>
            </p>
          </div>
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>
        <p>
          <strong>Power BI Developer (Academic Role)</strong><br />
          Jan 2025 – Mar 2025<br />
          Led Power BI development across 3 academic projects. Integrated Excel and SQL sources, created 5+ dashboards, and implemented DAX measures and KPIs.
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p>Email: <a href="mailto:bawajyoti88@gmail.com" className="text-blue-600 underline">bawajyoti88@gmail.com</a></p>
        <p>Location: Yamunanagar, Haryana</p>
        <p>LinkedIn: <a href="https://linkedin.com/in/jyotibawa" className="text-blue-600 underline" target="_blank">linkedin.com/in/jyotibawa</a></p>
        <p>GitHub: <a href="https://github.com/Jyotibawa" className="text-blue-600 underline" target="_blank">github.com/Jyotibawa</a></p>
      </section>
    </div>
  );
}