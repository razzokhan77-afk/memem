import 'package:flutter/material.dart';
import 'services/api_service.dart';
import 'screens/home_screen.dart';
import 'screens/login_screen.dart';
import 'screens/library_screen.dart';

void main() => runApp(const IlmApp());
class IlmApp extends StatelessWidget {
  const IlmApp({super.key});
  @override Widget build(BuildContext context) {
    final api = ApiService();
    return MaterialApp(
      title: 'ILM', debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.lightBlue), useMaterial3: true),
      darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.lightBlue, brightness: Brightness.dark), useMaterial3: true),
      routes: {'/': (_) => HomeScreen(api: api), '/login': (_) => LoginScreen(api: api), '/library': (_) => LibraryScreen(api: api)},
    );
  }
}
