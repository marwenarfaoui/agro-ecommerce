import 'package:flutter/foundation.dart';
import '../models/user.dart';
import '../services/api_service.dart';

class AuthProvider extends ChangeNotifier {
  User? _currentUser;
  String? _token;
  bool _isLoading = false;
  String? _error;

  User? get currentUser => _currentUser;
  String? get token => _token;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isAuthenticated => _token != null && _currentUser != null;

  User _userFromResponse(
    Map<String, dynamic> response, {
    required String email,
    required String name,
  }) {
    final dynamic rawUser = response['user'];
    if (rawUser is Map<String, dynamic>) {
      return User.fromJson(rawUser);
    }

    return User(
      id: (response['userId'] ?? '').toString(),
      email: email,
      name: name,
      phone: '',
      address: '',
      city: '',
      postalCode: '',
    );
  }

  Future<bool> signup(String email, String password, String name) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await ApiService.signup(email, password, name);
      _token = response['token'];
      if (_token != null) ApiService.setToken(_token!);
      _currentUser = _userFromResponse(response, email: email, name: name);
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await ApiService.login(email, password);
      _token = response['token'];
      if (_token != null) ApiService.setToken(_token!);
      final dynamic rawUser = response['user'];
      _currentUser = rawUser is Map<String, dynamic>
          ? User.fromJson(rawUser)
          : _userFromResponse(response, email: email, name: '');
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  void logout() {
    _currentUser = null;
    _token = null;
    _error = null;
    notifyListeners();
  }

  Future<void> updateProfile(String name, String phone, String address, String city, String postalCode) async {
    try {
      if (_currentUser == null) return;
      
      final updated = User(
        id: _currentUser!.id,
        email: _currentUser!.email,
        name: name,
        phone: phone,
        address: address,
        city: city,
        postalCode: postalCode,
        paymentMethods: _currentUser!.paymentMethods,
        orders: _currentUser!.orders,
      );

      // In a real app, call API to update
      _currentUser = updated;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      notifyListeners();
    }
  }
}


