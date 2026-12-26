class CartItem {
  final String id;
  final String name;
  final double price;
  int quantity;
  final String unit;
  final String? imageUrl;

  CartItem({
    required this.id,
    required this.name,
    required this.price,
    this.quantity = 1,
    required this.unit,
    this.imageUrl,
  });
}


