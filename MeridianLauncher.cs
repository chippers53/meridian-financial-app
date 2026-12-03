using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Diagnostics;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using System.Drawing;
internal static class MeridianLauncher {
 const int Port=43753; const string Product="meridian-local-files-v1";
 static TcpListener listener; static string folder; static string rootToken; static bool stopping;
 [STAThread] static void Main(string[] args){
  folder=AppDomain.CurrentDomain.BaseDirectory;using(var sha=System.Security.Cryptography.SHA256.Create()){rootToken=BitConverter.ToString(sha.ComputeHash(Encoding.UTF8.GetBytes(folder.ToLowerInvariant()))).Replace("-","");}
  if(!File.Exists(Path.Combine(folder,"Meridian.html"))){MessageBox.Show("Keep Meridian.exe beside Meridian.html.","Meridian");return;}
  string url="http://127.0.0.1:"+Port+"/";
  bool serveOnly=Array.IndexOf(args,"--serve-only")>=0;
  try{listener=new TcpListener(IPAddress.Loopback,Port);listener.Start(8);}catch(SocketException){
   try{using(var client=new WebClient()){client.Proxy=null;var info=client.DownloadString(url+"launcher-info.json");if(info.Contains(Product)&&info.Contains(rootToken)){if(!serveOnly)Open(url);return;}}}catch{}
   MessageBox.Show("Meridian could not use its local file port (43753). Close the conflicting program and try again. No remote connection was opened.","Meridian");return;
  }
  var thread=new Thread(Serve);thread.IsBackground=true;thread.Start();
  if(serveOnly){thread.Join();return;}
  Application.EnableVisualStyles();
  using(var tray=new NotifyIcon()){
   string icon=Path.Combine(folder,"meridian.ico");tray.Icon=File.Exists(icon)?new Icon(icon):SystemIcons.Application;tray.Text="Meridian · local browser app";tray.Visible=true;
   var menu=new ContextMenu();menu.MenuItems.Add("Open Meridian",(s,e)=>Open(url));menu.MenuItems.Add("Exit local file host",(s,e)=>{stopping=true;listener.Stop();Application.Exit();});tray.ContextMenu=menu;tray.DoubleClick+=(s,e)=>Open(url);Open(url);Application.Run();tray.Visible=false;
  }
 }
 static void Open(string url){Process.Start(new ProcessStartInfo(url){UseShellExecute=true});}
 static void Serve(){while(!stopping)try{var client=listener.AcceptTcpClient();ThreadPool.QueueUserWorkItem(Handle,client);}catch(SocketException){if(stopping)return;}catch(ObjectDisposedException){return;}}
 static void Handle(object state){using(var client=(TcpClient)state){try{client.ReceiveTimeout=5000;client.SendTimeout=30000;using(var stream=client.GetStream()){
  var request=new MemoryStream();int b=0,previous=0,terminator=0;while(request.Length<16384&&(b=stream.ReadByte())>=0){request.WriteByte((byte)b);if((previous==13&&b==10)||terminator==2&&b==13){terminator++;if(terminator==3&&b==10)break;}else if(b!=13)terminator=0;previous=b;if(request.Length>=4){var bytes=request.GetBuffer();int n=(int)request.Length;if(bytes[n-4]==13&&bytes[n-3]==10&&bytes[n-2]==13&&bytes[n-1]==10)break;}}
  string first=Encoding.ASCII.GetString(request.ToArray()).Split(new[]{"\r\n"},StringSplitOptions.None)[0];var parts=first.Split(' ');if(parts.Length!=3||request.Length>=16384){Reply(stream,400,"text/plain",Encoding.UTF8.GetBytes("Bad request"),false);return;}
  bool head=parts[0]=="HEAD";if(parts[0]!="GET"&&!head){Reply(stream,405,"text/plain",Encoding.UTF8.GetBytes("GET/HEAD only"),head);return;}
  string route=parts[1].Split('?')[0];if(route=="/launcher-info.json"){Reply(stream,200,"application/json",Encoding.UTF8.GetBytes("{\"product\":\""+Product+"\",\"root\":\""+rootToken+"\",\"scope\":\"loopback static files only; no data proxy\"}"),head);return;}
  string file=null,type=null;if(route=="/"||route=="/Meridian.html"){file="Meridian.html";type="text/html; charset=utf-8";}else if(route=="/favicon.ico"||route=="/meridian.ico"){file="meridian.ico";type="image/x-icon";}
  if(file==null||!File.Exists(Path.Combine(folder,file))){Reply(stream,404,"text/plain",Encoding.UTF8.GetBytes("Not found"),head);return;}
  using(var input=new FileStream(Path.Combine(folder,file),FileMode.Open,FileAccess.Read,FileShare.ReadWrite)){Header(stream,200,type,input.Length);if(!head)input.CopyTo(stream,81920);}
 }}catch(IOException){}catch(SocketException){}catch(ObjectDisposedException){}}}
 static void Header(Stream stream,int status,string type,long size){string text="HTTP/1.1 "+status+" "+(status==200?"OK":"Error")+"\r\nContent-Type: "+type+"\r\nContent-Length: "+size+"\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n";var bytes=Encoding.ASCII.GetBytes(text);stream.Write(bytes,0,bytes.Length);}
 static void Reply(Stream stream,int status,string type,byte[] body,bool head){Header(stream,status,type,body.Length);if(!head)stream.Write(body,0,body.Length);}
}
