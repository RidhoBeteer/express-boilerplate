const wrapper = require("../helpers/wrapper");
module.exports = {
  getMethod: async (req, res) => {
    try {
      return wrapper.response(res, 200, "Success", null);
    } catch (error) {
      console.log("test");
    }
  },
};
