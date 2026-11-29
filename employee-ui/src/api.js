const BASE_URL = "http://localhost:5235/api/employees";

async function handle(response) {
  if (response.ok) {
    return response.status === 204 ? null : response.json();
  }
  const text = await response.text();
  let message = text || `Request failed (${response.status})`;
  try {
    const data = JSON.parse(text);
    if (data.errors) {
      message = Object.values(data.errors).flat().join(" ");
    }
  } catch {
    // plain text message, keep as is
  }
  throw new Error(message);
}

export async function getEmployees() {
  return handle(await fetch(BASE_URL));
}

export async function createEmployee(employee) {
  return handle(
    await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    })
  );
}

export async function updateEmployee(id, employee) {
  return handle(
    await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    })
  );
}

export async function deleteEmployee(id) {
  return handle(await fetch(`${BASE_URL}/${id}`, { method: "DELETE" }));
}