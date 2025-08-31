const checkDate = (request, response, next) => {
  const addedDate = new Date();
  const addedTime = addedDate.toString();
  console.log(`Request received at: ${addedTime}`);
  next();
};

module.exports = checkDate;