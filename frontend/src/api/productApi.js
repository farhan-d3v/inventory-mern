import axios from "axios";

const API_URL = "http://localhost:5001/api/products";

export const getProducts = async ({ page, limit, search, category }) => {
    const res = await axios.get(API_URL, {
        params: { page, limit, search, category }
    });
    return res.data;
};
