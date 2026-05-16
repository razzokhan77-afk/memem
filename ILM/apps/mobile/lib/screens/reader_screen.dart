import 'package:flutter/material.dart';
import 'package:syncfusion_flutter_pdfviewer/pdfviewer.dart';
import '../models/book.dart';
import '../services/api_service.dart';
class ReaderScreen extends StatefulWidget { final ApiService api; final Book book; const ReaderScreen({super.key, required this.api, required this.book}); @override State<ReaderScreen> createState()=>_ReaderScreenState(); }
class _ReaderScreenState extends State<ReaderScreen>{ String? url; String? err; @override void initState(){super.initState(); widget.api.accessUrl(widget.book.id).then((v)=>setState(()=>url=v)).catchError((e)=>setState(()=>err=e.toString()));}
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:Text(widget.book.title)), body:err!=null?Center(child:Text(err!)):url==null?const Center(child:CircularProgressIndicator()):SfPdfViewer.network(url!)); }
