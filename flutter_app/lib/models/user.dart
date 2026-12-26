class User {
  final String id;
  final String email;
  final String name;
  final String role;
  final String phone;
  final String address;
  final String city;
  final String postalCode;
  final List<String> paymentMethods; // IDs of payment methods
  final List<String> orders; // Order IDs

  User({
    required this.id,
    required this.email,
    required this.name,
    this.role = 'customer',
    required this.phone,
    required this.address,
    required this.city,
    required this.postalCode,
    this.paymentMethods = const [],
    this.orders = const [],
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['_id'] ?? '',
      email: json['email'] ?? '',
      name: json['name'] ?? '',
      role: json['role'] ?? 'customer',
      phone: json['phone'] ?? '',
      address: json['address'] ?? '',
      city: json['city'] ?? '',
      postalCode: json['postalCode'] ?? '',
      paymentMethods: List<String>.from(json['paymentMethods'] ?? []),
      orders: List<String>.from(json['orders'] ?? []),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      '_id': id,
      'email': email,
      'name': name,
      'role': role,
      'phone': phone,
      'address': address,
      'city': city,
      'postalCode': postalCode,
      'paymentMethods': paymentMethods,
      'orders': orders,
    };
  }
}


