import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function PageRenderer({ html, title }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (title) document.title = title;
    window.scrollTo(0, 0);
  }, [title]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleClick = (e) => {
      const toggleBtn = e.target.closest(".sidebar-toggle");
      if (toggleBtn) {
        toggleBtn.classList.toggle("active");
        el.querySelector(".sidebar")?.classList.toggle("active");
        el.querySelector(".dashboard-main")?.classList.toggle("active");
        return;
      }

      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      if (href.endsWith(".html")) {
        e.preventDefault();
        const cleanHref = href.replace(/^\.?\//, "");
        const route = cleanHref === "index.html" ? "/" : "/" + cleanHref.replace(/\.html$/, "");
        navigate(route);
      }
    };

    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, [navigate, html]);

  useEffect(() => {
    const chartEl = document.getElementById("newAdmissions");
    if (!chartEl || !window.ApexCharts) return;

    chartEl.innerHTML = "";
    const chart = new window.ApexCharts(chartEl, {
      series: [15, 15, 5, 10],
      labels: ["English", "Math", "Biology", "Physics"],
      colors: ["#16a34a", "#2563eb", "#ff9f29", "#25A194"],
      chart: {
        type: "donut",
        height: 270,
        sparkline: { enabled: false },
      },
      legend: { show: false },
      dataLabels: { enabled: false },
      stroke: { width: 2, colors: ["#fff"] },
      plotOptions: {
        pie: {
          donut: {
            size: "72%",
          },
        },
      },
      tooltip: {
        y: {
          formatter: (val) => `${val} Admissions`,
        },
      },
    });
    chart.render();

    return () => {
      try {
        chart.destroy();
      } catch (_) {}
    };
  }, [html]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
