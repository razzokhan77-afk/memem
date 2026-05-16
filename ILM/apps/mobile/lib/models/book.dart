class Book {
  final String id, title, description, language;
  final int priceCents;
  final bool isFree;
  final double avgRating;
  Book({required this.id, required this.title, required this.description, required this.language, required this.priceCents, required this.isFree, required this.avgRating});
  factory Book.fromJson(Map<String, dynamic> j) => Book(id: j['id'], title: j['title'], description: j['description'] ?? '', language: j['language'] ?? 'en', priceCents: j['priceCents'] ?? 0, isFree: j['isFree'] ?? true, avgRating: (j['avgRating'] ?? 0).toDouble());
}
