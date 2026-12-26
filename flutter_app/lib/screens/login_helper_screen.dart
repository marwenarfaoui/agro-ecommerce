import 'package:flutter/material.dart';

class LoginHelperScreen extends StatelessWidget {
  const LoginHelperScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Login Help'),
        elevation: 0,
      ),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const SizedBox(height: 8),
            const Text(
              'Quick Login Guide',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 26, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            const Text(
              'Use the steps below if login does not work.',
              textAlign: TextAlign.center,
              style: TextStyle(color: Colors.grey, fontSize: 16),
            ),
            const SizedBox(height: 24),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: const [
                    Text('1. Create an account first.'),
                    SizedBox(height: 8),
                    Text('2. Use a valid email address.'),
                    SizedBox(height: 8),
                    Text('3. Password must be at least 6 characters.'),
                    SizedBox(height: 8),
                    Text('4. Make sure the backend server is running.'),
                    SizedBox(height: 8),
                    Text('5. Then return here and sign in.'),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: () => Navigator.pop(context),
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.green,
                padding: const EdgeInsets.all(16),
              ),
              child: const Text('Back to Login'),
            ),
          ],
        ),
      ),
    );
  }
}

