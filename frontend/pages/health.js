import { useEffect, useState } from "react";

export default function HealthCheck() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/health`);
        const data = await res.json();
        setStatus(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setStatus({ error: "Failed to fetch" });
      }
    };

    fetchHealth();
  }, []);

  return (
    <div>
      <h1>Backend Health</h1>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  );
}
