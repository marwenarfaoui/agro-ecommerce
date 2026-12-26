class Product {
  final String id;
  final String name;
  final String category;
  final double price;
  final String unit;
  final int stock;
  final String? imageUrl;
  final String description;
  final double rating;

  Product({
    required this.id,
    required this.name,
    required this.category,
    required this.price,
    required this.unit,
    required this.stock,
    this.imageUrl,
    required this.description,
    this.rating = 0,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['_id'] ?? '',
      name: json['name'] ?? '',
      category: json['category'] ?? '',
      price: (json['price'] ?? 0).toDouble(),
      unit: json['unit'] ?? '',
      stock: json['stock'] ?? 0,
      imageUrl: json['imageUrl'],
      description: json['description'] ?? '',
      rating: (json['rating'] ?? 0).toDouble(),
    );
  }
}


