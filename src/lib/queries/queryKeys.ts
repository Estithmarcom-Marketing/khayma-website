export const queryKeys = {
  currentUser: ["currentUser"] as const,

  cart: () => [...queryKeys.currentUser, "cart"] as const,

  favorites: () => [...queryKeys.currentUser, "favorites"] as const,

  notifications: () => [...queryKeys.currentUser, "notifications"] as const,

  productReminders: () =>
    [...queryKeys.currentUser, "product-reminders"] as const,
};
