// middleware.js
const isWorkingHours = (req, res, next) => {
  // Get the current date and time
  const date = new Date();
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = date.getHours();

  // Check if it's Monday (1) to Friday (5) and between 9am (9) and 5pm (17)
  if (dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 17) {
    // If within working hours, proceed to the next middleware or route handler
    next();
  } else {
    // If outside working hours, render the 'unavailable' page
    res.render("unavailable");
  }
};

module.exports = isWorkingHours;
