import API_URL from './api';

export function home(){
  document.location.href="/";
};

export function name(){
  document.location.href="/home";
};

export async function delet(id) {
  const response = await fetch(`${API_URL}/send/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error(`Delete request failed with status ${response.status}`);
  }

  return response.json();
};