
const ROUTES = {
    HOME: "/",

    LOGIN: "/login",
    REGISTER: "/register",

    EVENTS: "/events",
    EVENT_DETAILS: "/events/:id",

    MY_BOOKINGS: "/my-bookings",

    ADMIN: "/admin",
    ADMIN_EVENTS: "/admin/events",
    ADMIN_ADD_EVENT: "/admin/events/new",
    ADMIN_EDIT_EVENT: "/admin/events/:id/edit",

    USER_DASHBOARD: "/user-dashboard",

    NOT_FOUND: "*",
};

export default ROUTES;
