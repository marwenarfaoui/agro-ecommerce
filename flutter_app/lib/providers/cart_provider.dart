import 'package:flutter/foundation.dart';
import '../models/cart_item.dart';

class CartProvider extends ChangeNotifier {
  final List<CartItem> _items = [];

  List<CartItem> get items => _items;

  double get totalAmount =>
      _items.fold(0, (sum, item) => sum + (item.price * item.quantity));

  void addItem(CartItem item) {
    try {
      final existingIndex = _items.indexWhere((i) => i.id == item.id);
      if (existingIndex != -1) {
        _items[existingIndex].quantity += item.quantity;
      } else {
        _items.add(item);
      }
      notifyListeners();
    } catch (e) {
      if (kDebugMode) print('Error adding item: $e');
    }
  }

  void removeItem(String id) {
    _items.removeWhere((item) => item.id == id);
    notifyListeners();
  }

  void updateQuantity(String id, int quantity) {
    final item = _items.firstWhere((i) => i.id == id, orElse: () => CartItem(id: '', name: '', price: 0, unit: ''));
    if (item.id.isNotEmpty) {
      item.quantity = quantity;
      notifyListeners();
    }
  }

  void clearCart() {
    _items.clear();
    notifyListeners();
  }

  List<Map<String, dynamic>> getOrderItems() {
    return _items
        .map((item) => {
              'productId': item.id,
              'productName': item.name,
              'price': item.price,
              'quantity': item.quantity,
              'unit': item.unit,
            })
        .toList();
  }
}


