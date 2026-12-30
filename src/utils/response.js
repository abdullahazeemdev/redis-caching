const sucRes = (statuscode, status, message,data = [], res) => {
  res.status(statuscode).json({
    status,
    message,
    data
  });
};

const errRes = (statuscode, status, message, res) => {
  res.status(statuscode).json({
    status,
    message,
  });
};

export {sucRes , errRes}