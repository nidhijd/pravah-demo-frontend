const button = document.getElementById("verify");
const result = document.getElementById("result");

function apiBase() {
  return `http://${window.location.hostname}:8080`;
}

async function verifyDeployment() {
  result.textContent = "Running checks…";
  const base = apiBase();
  const lines = [`API base: ${base}`];

  try {
    const health = await fetch(`${base}/health`);
    const healthBody = await health.text();
    lines.push(`GET /health → ${health.status} ${healthBody}`);
    if (!health.ok) {
      result.textContent = lines.join("\n");
      return;
    }

    const statusResponse = await fetch(`${base}/api/status`);
    const status = await statusResponse.json();
    lines.push(`GET /api/status → ${statusResponse.status}`);
    lines.push(JSON.stringify(status, null, 2));

    if (!statusResponse.ok || !status.ok) {
      lines.push("\nFAIL");
    } else {
      lines.push(`\nPASS — ${status.product} is healthy`);
    }
  } catch (error) {
    lines.push(`\nFAIL — ${error}`);
  }

  result.textContent = lines.join("\n");
}

button.addEventListener("click", verifyDeployment);