import 'package:flutter/material.dart';
import '../models/book.dart';
class BookTile extends StatelessWidget {
  final Book book; final VoidCallback onTap;
  const BookTile({super.key, required this.book, required this.onTap});
  @override Widget build(BuildContext context) => Card(child: ListTile(onTap: onTap, leading: CircleAvatar(child: Text(book.title.substring(0,1))), title: Text(book.title, maxLines: 1), subtitle: Text('${book.language} · ⭐ ${book.avgRating.toStringAsFixed(1)}'), trailing: Text(book.isFree ? 'Free' : '\$${(book.priceCents/100).toStringAsFixed(2)}')));
}
