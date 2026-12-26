import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../services/image_picker_service.dart';
import '../widgets/product_image.dart';

class AdminProductsScreen extends StatefulWidget {
  const AdminProductsScreen({Key? key}) : super(key: key);

  @override
  State<AdminProductsScreen> createState() => _AdminProductsScreenState();
}

class _AdminProductsScreenState extends State<AdminProductsScreen> {
  List<dynamic> _products = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() => _loading = true);
    try {
      final products = await ApiService.adminListProducts();
      setState(() => _products = products);
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
    } finally {
      setState(() => _loading = false);
    }
  }

  Future<void> _delete(String id) async {
    try {
      await ApiService.adminDeleteProduct(id);
      await _load();
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Deleted')));
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
    }
  }

  Future<void> _openEditDialog(Map<String, dynamic> product) async {
    final nameController = TextEditingController(text: (product['name'] ?? '').toString());
    final categoryController = TextEditingController(text: (product['category'] ?? '').toString());
    final priceController = TextEditingController(text: (product['price'] ?? '').toString());
    final stockController = TextEditingController(text: (product['stock'] ?? '').toString());
    final imageUrlController = TextEditingController(text: (product['imageUrl'] ?? '').toString());

    final formKey = GlobalKey<FormState>();
    bool saving = false;

    await showDialog<void>(
      context: context,
      barrierDismissible: !saving,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (context, setDialogState) {
            Future<void> submit() async {
              if (!(formKey.currentState?.validate() ?? false)) {
                return;
              }

              final id = (product['_id'] ?? product['id'])?.toString();
              if (id == null || id.isEmpty) {
                ScaffoldMessenger.of(this.context).showSnackBar(
                  const SnackBar(content: Text('Invalid product id')),
                );
                Navigator.of(dialogContext).pop();
                return;
              }

              final parsedPrice = double.tryParse(priceController.text.trim());
              final parsedStock = int.tryParse(stockController.text.trim());

              if (parsedPrice == null || parsedStock == null) {
                ScaffoldMessenger.of(this.context).showSnackBar(
                  const SnackBar(content: Text('Price and stock must be valid numbers')),
                );
                return;
              }

              setDialogState(() => saving = true);
              try {
                await ApiService.adminUpdateProduct(id, {
                  'name': nameController.text.trim(),
                  'category': categoryController.text.trim(),
                  'price': parsedPrice,
                  'stock': parsedStock,
                  'imageUrl': imageUrlController.text.trim(),
                });

                if (mounted) {
                  Navigator.of(dialogContext).pop();
                  await _load();
                  ScaffoldMessenger.of(this.context).showSnackBar(
                    const SnackBar(content: Text('Product updated')),
                  );
                }
              } catch (e) {
                if (mounted) {
                  ScaffoldMessenger.of(this.context).showSnackBar(
                    SnackBar(content: Text(e.toString())),
                  );
                }
              } finally {
                if (mounted) {
                  setDialogState(() => saving = false);
                }
              }
            }

            Future<void> selectImageFile() async {
              try {
                final dataUrl = await pickImageAsDataUrl();
                if (dataUrl == null || dataUrl.isEmpty) {
                  ScaffoldMessenger.of(this.context).showSnackBar(
                    const SnackBar(content: Text('No image selected')),
                  );
                  return;
                }

                imageUrlController.text = dataUrl;
                setDialogState(() {});
              } catch (e) {
                if (mounted) {
                  ScaffoldMessenger.of(this.context).showSnackBar(
                    SnackBar(content: Text('Failed to pick image: $e')),
                  );
                }
              }
            }

            return AlertDialog(
              title: const Text('Edit Product'),
              content: SingleChildScrollView(
                child: Form(
                  key: formKey,
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      TextFormField(
                        controller: nameController,
                        decoration: const InputDecoration(labelText: 'Name'),
                        validator: (value) {
                          if (value == null || value.trim().isEmpty) {
                            return 'Name is required';
                          }
                          return null;
                        },
                      ),
                      TextFormField(
                        controller: categoryController,
                        decoration: const InputDecoration(labelText: 'Type / Category'),
                        validator: (value) {
                          if (value == null || value.trim().isEmpty) {
                            return 'Type is required';
                          }
                          return null;
                        },
                      ),
                      TextFormField(
                        controller: priceController,
                        decoration: const InputDecoration(labelText: 'Price'),
                        keyboardType: const TextInputType.numberWithOptions(decimal: true),
                        validator: (value) {
                          if (value == null || value.trim().isEmpty) {
                            return 'Price is required';
                          }
                          if (double.tryParse(value.trim()) == null) {
                            return 'Enter a valid number';
                          }
                          return null;
                        },
                      ),
                      TextFormField(
                        controller: stockController,
                        decoration: const InputDecoration(labelText: 'Stock'),
                        keyboardType: TextInputType.number,
                        validator: (value) {
                          if (value == null || value.trim().isEmpty) {
                            return 'Stock is required';
                          }
                          if (int.tryParse(value.trim()) == null) {
                            return 'Enter a whole number';
                          }
                          return null;
                        },
                      ),
                      TextFormField(
                        controller: imageUrlController,
                        decoration: const InputDecoration(labelText: 'Image URL'),
                      ),
                      const SizedBox(height: 10),
                      Row(
                        children: [
                          OutlinedButton.icon(
                            onPressed: saving ? null : selectImageFile,
                            icon: const Icon(Icons.folder_open),
                            label: const Text('Select Image File'),
                          ),
                          const SizedBox(width: 8),
                          TextButton(
                            onPressed: saving
                                ? null
                                : () {
                                    imageUrlController.clear();
                                    setDialogState(() {});
                                  },
                            child: const Text('Clear'),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                          imageUrlController.text.startsWith('data:image')
                              ? 'Selected from device'
                              : 'Using URL or no image',
                          style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                        ),
                      ),
                      const SizedBox(height: 8),
                      SizedBox(
                        width: 80,
                        height: 80,
                        child: ProductImage(
                          imageUrl: imageUrlController.text,
                          width: 80,
                          height: 80,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              actions: [
                TextButton(
                  onPressed: saving ? null : () => Navigator.of(dialogContext).pop(),
                  child: const Text('Cancel'),
                ),
                ElevatedButton(
                  onPressed: saving ? null : submit,
                  child: saving
                      ? const SizedBox(
                          width: 16,
                          height: 16,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Text('Save'),
                ),
              ],
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Manage Products')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _load,
              child: ListView.builder(
                itemCount: _products.length,
                itemBuilder: (context, i) {
                  final p = _products[i] as Map<String, dynamic>;
                  final imageUrl = (p['imageUrl'] ?? '').toString().trim();
                  return ListTile(
                    leading: imageUrl.isNotEmpty
                        ? ProductImage(
                            imageUrl: imageUrl,
                            width: 48,
                            height: 48,
                            fit: BoxFit.cover,
                          )
                        : const SizedBox(width: 48, height: 48),
                    title: Text(p['name'] ?? ''),
                    subtitle: Text('${p['price'] ?? ''} TND - ${p['stock'] ?? ''} in stock'),
                    trailing: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        IconButton(
                          icon: const Icon(Icons.edit),
                          onPressed: () => _openEditDialog(p),
                        ),
                        IconButton(
                          icon: const Icon(Icons.delete),
                          onPressed: () => _delete(p['_id'] ?? p['id']),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Create product not implemented')));
        },
        child: const Icon(Icons.add),
      ),
    );
  }
}


