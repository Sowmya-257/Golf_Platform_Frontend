const BASE_URL = "https://golf-platform-4x85.onrender.com/api";

export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};


export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getScores = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/scores`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const addScore = async (data) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/scores/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};


export const getCharities = async () => {
  const res = await fetch(`${BASE_URL}/charities`);
  return res.json();
};

export const selectCharity = async (data) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/charities/select`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};