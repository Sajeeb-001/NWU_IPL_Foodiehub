const menuItems = require("../data/menuItems");

function getMenuItems(req, res) {
  const { category, group } = req.query;
  let result = menuItems;

  if (category) {
    result = result.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (group) {
    result = result.filter((item) => item.group.toLowerCase() === group.toLowerCase());
  }

  res.json({
    count: result.length,
    data: result,
  });
}

module.exports = {
  getMenuItems,
};
