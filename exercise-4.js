db.pizzaOrders.find({ credit_card_type: 'mastercard', quantity: { $lt: 5 } })
db.pizzaOrders.find({ size: 'small', quantity: { $gte: 5, $lte: 10 } })
db.pizzaOrders.find({ credit_card_type: null, quantity: { $gt: 10 } })
