module.exports = {
  response: (response, statusCode, statusText, data, pagination) => {
    const result = {
      statusCode,
      statusText,
      data,
      pagination,
    };
    return response.status(statusCode).json(result);
  },
};
