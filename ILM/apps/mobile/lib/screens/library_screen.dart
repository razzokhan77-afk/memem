import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/api_service.dart';
import '../widgets/book_tile.dart';
import 'reader_screen.dart';
class LibraryScreen extends StatefulWidget { final ApiService api; const LibraryScreen({super.key, required this.api}); @override State<LibraryScreen> createState()=>_LibraryScreenState(); }
class _LibraryScreenState extends State<LibraryScreen>{ List<Book> books=[]; @override void initState(){super.initState(); widget.api.library().then((v)=>setState(()=>books=v)).catchError((_){ });}
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('My Library')), body:ListView.builder(itemCount:books.length,itemBuilder:(_,i)=>BookTile(book:books[i], onTap:()=>Navigator.push(context, MaterialPageRoute(builder:(_)=>ReaderScreen(api:widget.api, book:books[i])))))); }
