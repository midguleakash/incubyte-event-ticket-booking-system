
import api from "../../../lib/axios";

export const getEvents = async () => {
    const response = await api.get("/events");
    return response.data;
};

export const searchEvents = async (filters) => {
    const response = await api.get("/events/search", {
        params: filters,
    });
    return response.data;
};
