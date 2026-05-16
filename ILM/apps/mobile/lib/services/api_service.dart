import 'dart:convert';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;
import '../models/book.dart';

class ApiService {
  static const baseUrl = String.fromEnvironment('API_URL', defaultValue: 'http://localhost:4000/api/v1');
  final storage = const FlutterSecureStorage();
  Future<Map<String, String>> _headers() async {
    final token = await storage.read(key: 'token');
    return {'Content-Type': 'application/json', if (token != null) 'Authorization': 'Bearer $token'};
  }
  Future<T> _decode<T>(http.Response res, T Function(dynamic) map) async {
    final body = jsonDecode(res.body.isEmpty ? '{}' : res.body);
    if (res.statusCode >= 400) throw Exception(body['error']?['message'] ?? 'Request failed');
    return map(body['data']);
  }
  Future<void> login(String email, String password) async {
    final res = await http.post(Uri.parse('$baseUrl/auth/login'), headers: await _headers(), body: jsonEncode({'email': email, 'password': password}));
    final data = await _decode<Map<String, dynamic>>(res, (d) => d);
    await storage.write(key: 'token', value: data['accessToken']);
  }
  Future<List<Book>> books({String q = ''}) async {
    final res = await http.get(Uri.parse('$baseUrl/books?q=$q'), headers: await _headers());
    return _decode<List<Book>>(res, (d) => (d['items'] as List).map((e) => Book.fromJson(e)).toList());
  }
  Future<List<Book>> library() async {
    final res = await http.get(Uri.parse('$baseUrl/users/library'), headers: await _headers());
    return _decode<List<Book>>(res, (d) => (d as List).map((e) => Book.fromJson(e['book'])).toList());
  }
  Future<String> accessUrl(String id) async {
    final res = await http.get(Uri.parse('$baseUrl/books/$id/access?mode=read'), headers: await _headers());
    return _decode<String>(res, (d) => d['url']);
  }
  Future<void> addFree(String id) async { await http.post(Uri.parse('$baseUrl/books/$id/library'), headers: await _headers()); }
}
