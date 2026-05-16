import 'package:flutter/material.dart';
import '../models/book.dart';
import '../services/api_service.dart';
import '../widgets/book_tile.dart';
import 'reader_screen.dart';

class HomeScreen extends StatefulWidget { final ApiService api; const HomeScreen({super.key, required this.api}); @override State<HomeScreen> createState()=>_HomeScreenState(); }
class _HomeScreenState extends State<HomeScreen> { List<Book> books=[]; String q=''; bool loading=true;
  @override void initState(){ super.initState(); load(); }
  Future<void> load() async { setState(()=>loading=true); try{ books=await widget.api.books(q:q); } finally { if(mounted) setState(()=>loading=false); } }
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('ILM'), actions:[IconButton(onPressed:()=>Navigator.pushNamed(context,'/library'), icon:const Icon(Icons.local_library)), IconButton(onPressed:()=>Navigator.pushNamed(context,'/login'), icon:const Icon(Icons.login))]), body:Column(children:[Padding(padding:const EdgeInsets.all(12), child:SearchBar(hintText:'Search books', onSubmitted:(v){q=v; load();})), Expanded(child:loading?const Center(child:CircularProgressIndicator()):ListView.builder(itemCount:books.length,itemBuilder:(_,i)=>BookTile(book:books[i], onTap:() async { if(books[i].isFree) await widget.api.addFree(books[i].id); if(context.mounted) Navigator.push(context, MaterialPageRoute(builder:(_)=>ReaderScreen(api:widget.api, book:books[i]))); }))) ])); }
}
