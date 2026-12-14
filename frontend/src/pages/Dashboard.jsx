import { useEffect, useState } from "react";
import {
  FiUsers,
  FiSearch,
  FiClipboard,
  FiCheckCircle,
  FiClock,
  FiActivity,
} from "react-icons/fi";
import api from "../services/api";

const cards = [
  {
    key: "totalClients",
    label: "Total Clients",
    icon: FiUsers,
    color: "blue",
  },
  {
    key: "totalKeywords",
    label: "Total Keywords",
    icon: FiSearch,
    color: "purple",
  },
  {
    key: "totalTasks",
    label: "Total Tasks",
    icon: FiClipboard,
    color: "cyan",
  },
  {
    key: "completedTasks",
    label: "Completed Tasks",
    icon: FiCheckCircle,
    color: "green",
  },
  {
    key: "pendingTasks",
    label: "Pending Tasks",
    icon: FiClock,
    color: "orange",
  },
  {
    key: "inProgressTasks",
    label: "In Progress",
    icon: FiActivity,
    color: "purple",
  },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/stats");
        setStats(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  const completionRate = stats.totalTasks
    ? Math.round(
        (stats.completedTasks / stats.totalTasks) * 100
      )
    : 0;

  return (
    <>
      <div className="page-heading">
        <h1>Dashboard</h1>
        <p>Monitor your clients, keywords and SEO performance.</p>
      </div>

      <div className="row g-4">
        {cards.map(({ key, label, icon: Icon, color }) => (
          <div
            className="col-12 col-sm-6 col-xl-4"
            key={key}
          >
            <div className="stat-card">
              <div className={`stat-icon ${color}`}>
                <Icon />
              </div>

              <div>
                <p>{label}</p>
                <h2>{stats[key]}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="content-card mt-4">
        <h4>Task Completion Overview</h4>

        <p className="text-muted">
          Track the progress of your SEO tasks.
        </p>

        <div className="d-flex justify-content-between mb-2">
          <span>Completion Rate</span>
          <strong>{completionRate}%</strong>
        </div>

        <div className="progress" style={{ height: "12px" }}>
          <div
            className="progress-bar bg-success"
            role="progressbar"
            aria-label="Task completion rate"
            aria-valuenow={completionRate}
            aria-valuemin={0}
            aria-valuemax={100}
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <p className="text-muted mt-3 mb-0">
          {stats.completedTasks} of {stats.totalTasks} tasks
          completed
        </p>
      </div>
    </>
  );
}