db.pizzaOrders.find({
    $and: [{ quantity: { $lt: 5 } }, { credit_card_type: "mastercard" }],
  });

  db.pizzaOrders.find({
    size: "small",
    quantity: { $gte: 1, $lte: 5 },
  });

  db.pizzaOrders.find({ credit_card_type:  {$ne: "Credit Card" }, quantity: { $gte: 10 } });

  