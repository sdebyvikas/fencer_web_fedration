export const env = {
  NEXT_PUBLIC_APP_NAME:
    import.meta.env.VITE_APP_NAME ||
    import.meta.env.NEXT_PUBLIC_APP_NAME ||
    "Axeplay Sports Portal",
  NEXT_PUBLIC_API_URL:
    import.meta.env.VITE_API_URL
};

// export const env = {
//   NEXT_PUBLIC_APP_NAME:
//     import.meta.env.VITE_APP_NAME ||
//     import.meta.env.NEXT_PUBLIC_APP_NAME ||
//     "Axeplay Sports Portal",
//   NEXT_PUBLIC_API_URL:
//     import.meta.env.VITE_API_URL ||
//     import.meta.env.NEXT_PUBLIC_API_URL ||
//     "http://localhost:5000/api/v1",
// };