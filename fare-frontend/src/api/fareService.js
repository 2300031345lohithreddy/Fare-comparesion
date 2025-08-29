// src/api/fareService.js

// Compare fares API
export async function compareFares(data) {
  const response = await fetch("http://localhost:8081/api/fares/compare", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch fares");
  }

  return await response.json();
}

// Save fare record API
export async function saveFareRecord(data) {
  const response = await fetch("http://localhost:8081/api/fares/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to save fare record");
  }

  return await response.json();
}
