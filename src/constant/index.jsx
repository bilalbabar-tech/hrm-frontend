export const baseURL =
  import.meta.env.VITE_APP_ENV == "development"
    ? "http://localhost:3000"
    : import.meta.env.VITE_APP_ENV == "stagging"
    ? "https://fbwkw45j-9009.inc1.devtunnels.ms"
    : "https://lightpink-hyena-612071.hostingersite.com";
export const socketBaseURL =
  import.meta.env.VITE_APP_ENV == "development"
    ? "http://localhost:3000"
    : import.meta.env.VITE_APP_ENV == "stagging"
    ? "https://fbwkw45j-9009.inc1.devtunnels.ms"
    : "https://lightpink-hyena-612071.hostingersite.com";
