// Apply one design system without interpreting HTML strings inside scripts.
export function atlasDocument(html,css){
 let result='',cursor=0,found=false;
 const tokens=/<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b([^>]*)>([\s\S]*?)<\/style\s*>|<\/head\s*>/gi;
 for(const token of html.matchAll(tokens)){
  result+=html.slice(cursor,token.index);
  if(/^<\/head/i.test(token[0])){result+='<style id="atlas-design-system">'+css+'</style>'+html.slice(token.index);found=true;break}
  result+=/^<style/i.test(token[0])?'<style'+token[1]+'>@layer meridian-legacy{'+token[2].replace(/!important/gi,'')+'}</style>':token[0];
  cursor=token.index+token[0].length;
 }
 if(!found)throw Error('Missing HTML head');return result;
}
