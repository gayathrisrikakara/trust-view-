const API_URL = "http://localhost:5000/api/reviews";

export const getReviewsForMovie = async (movieId) => {
  const res = await fetch(`${API_URL}/${movieId}`);
  return res.json();
};

export const addReview = async (reviewData) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reviewData),
  });
  return res.json();
};

export const voteReview = async (id, type) => {
  const res = await fetch(`${API_URL}/${id}/vote`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type }),
  });
  return res.json();
};
