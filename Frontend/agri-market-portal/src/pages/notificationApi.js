import axios from "axios";

const BASE_URL = "http://localhost:8080/api/notifications";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});


export const getFarmerNotifications = (farmerId) => {
  console.log("API GET:", `${BASE_URL}/farmer/${farmerId}`);
  console.log("Headers:", authHeader());
  return axios.get(`${BASE_URL}/farmer/${farmerId}`, authHeader())
    .then(res => {
      console.log("API response:", res.data);
      return res;
    })
    .catch(err => {
      console.error("API error:", err.response || err);
      throw err;
    });
};

export const getRetailerNotifications = (retailerId) => {
  console.log("API GET:", `${BASE_URL}/retailer/${retailerId}`);
  console.log("Headers:", authHeader());
  return axios.get(`${BASE_URL}/retailer/${retailerId}`, authHeader())
    .then(res => {
      console.log("API response:", res.data);
      return res;
    })
    .catch(err => {
      console.error("API error:", err.response || err);
      throw err;
    });
};

export const markAsRead = (notificationId) =>
  axios.put(`${BASE_URL}/read/${notificationId}`, {}, authHeader());
