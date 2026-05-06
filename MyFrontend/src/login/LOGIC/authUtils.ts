// Utility functions for authentication-related operations

export const hasStoredToken = (): boolean => {
  return Boolean(
    localStorage.getItem("token") || sessionStorage.getItem("token")
  );
};

export const shouldWaitForAuth = (isLoggedIn: boolean): boolean => {
  return !isLoggedIn && hasStoredToken();
};

export const getAuthState = (isLoggedIn: boolean) => {
  return {
    shouldRedirect: isLoggedIn,
    shouldWaitForAuth: shouldWaitForAuth(isLoggedIn)
  };
};
