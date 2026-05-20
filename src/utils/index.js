export const createPageUrl = (page) => {
  switch (page) {
    case "CreateProfile":
      return "/create-profile";
    case "Home":
      return "/";
    default:
      return "/";
  }
};
