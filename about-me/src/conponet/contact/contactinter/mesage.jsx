 import API_URL from './api';


export async function send(formData) {
  const response = await fetch(`${API_URL}/send`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(formData)
  });

  if (!response.ok) {
    throw new Error(`Message request failed with status ${response.status}`);
  }

  return response.json();
}

