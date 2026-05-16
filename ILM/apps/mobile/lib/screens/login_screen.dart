import 'package:flutter/material.dart';
import '../services/api_service.dart';
class LoginScreen extends StatefulWidget { final ApiService api; const LoginScreen({super.key, required this.api}); @override State<LoginScreen> createState()=>_LoginScreenState(); }
class _LoginScreenState extends State<LoginScreen>{ final email=TextEditingController(); final password=TextEditingController(); String msg='';
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Login')), body:Padding(padding:const EdgeInsets.all(16), child:Column(children:[TextField(controller:email, decoration:const InputDecoration(labelText:'Email')), TextField(controller:password, obscureText:true, decoration:const InputDecoration(labelText:'Password')), const SizedBox(height:16), FilledButton(onPressed:() async{try{await widget.api.login(email.text,password.text); if(context.mounted) Navigator.pop(context);}catch(e){setState(()=>msg=e.toString());}}, child:const Text('Login')), if(msg.isNotEmpty) Text(msg, style:const TextStyle(color:Colors.red))]))); }
}
