// Vercel Web Analytics Configuration
// This file configures Vercel Analytics for the application

// Initialize the analytics queue
window.va = window.va || function () {
  (window.vaq = window.vaq || []).push(arguments);
};

// Optional: Add beforeSend hook to filter/modify events
// Uncomment to exclude specific routes from analytics
/*
window.va('beforeSend', (event) => {
  // Example: Don't track private routes
  if (event.url.includes('/api/')) {
    return null;
  }
  return event;
});
*/
