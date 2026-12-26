import 'dart:convert';

import 'package:file_picker/file_picker.dart';

Future<String?> pickImageAsDataUrl() async {
  final picked = await FilePicker.platform.pickFiles(
    type: FileType.image,
    withData: true,
  );

  if (picked == null || picked.files.isEmpty) return null;

  final file = picked.files.first;
  final bytes = file.bytes;
  if (bytes == null) return null;

  final ext = (file.extension ?? 'png').toLowerCase();
  final mime = ext == 'jpg' ? 'jpeg' : ext;
  return 'data:image/$mime;base64,${base64Encode(bytes)}';
}

