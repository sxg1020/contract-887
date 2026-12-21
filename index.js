import pdf from "./answer.pdf";
const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"};
function page(error=false){
return new Response(`<!doctype html><html lang="zh-CN"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>887 地质学综合 · 参考答案</title>
<style>*{box-sizing:border-box}body{margin:0;background:#eff3ef;color:#163933;font:16px/1.7 system-ui,sans-serif;display:grid;min-height:100svh;place-items:center;padding:20px}main{width:min(100%,430px);background:white;border-radius:18px;overflow:hidden;box-shadow:0 16px 55px #123a3214}header{background:#124a40;color:white;padding:28px 28px 18px}small{letter-spacing:2px;color:#d0e3ce}h1{font:700 28px serif;margin:16px 0 6px}form{padding:24px 28px}input,button{display:block;width:100%;padding:14px;border:1px solid #aec4bd;border-radius:8px;font-size:17px;margin:9px 0 16px}input{letter-spacing:2px}button{background:#14574c;color:white;font-weight:600;cursor:pointer}p{font-size:14px;color:#526962;margin:6px 0}strong{color:#a43922}svg{display:block;width:100%;margin-top:14px}</style>
<main><header><small>2028 版　/　分章练习</small><h1>887 地质学综合</h1>课后习题参考答案 · PDF
<svg viewBox="0 0 320 40" fill="none" stroke="#bcdaac"><path d="M0 14Q40 47 100 16T220 16T320 6 M0 21Q40 54 100 23T220 23T320 13 M0 28Q40 61 100 30T220 30T320 20"/></svg></header>
<form method=post action="/2028"><label for=c>请输入题册第 2 页二维码下方的提取码</label>
<input id=c name=code required maxlength=16 autocomplete=off autocapitalize=characters placeholder="8 位字母或数字">
${error?'<strong role=alert>提取码不正确，请核对后重试。</strong>':''}
<button>下载参考答案</button><p>微信内无法保存时，请在浏览器中打开本页，再输入提取码。</p><p>售后微信　Geology887</p></form></main></html>`,{status:error?403:200,headers:{...headers,"Content-Type":"text/html; charset=utf-8"}})}
export default {async fetch(req,env){
const path=new URL(req.url).pathname;
if(!["/","/2028"].includes(path))return new Response("Not found",{status:404});
if(req.method==="GET")return page();
if(req.method!=="POST"||Number(req.headers.get("Content-Length")||0)>512||!req.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded"))return new Response(null,{status:405});
const code=new URLSearchParams(await req.text()).get("code")?.trim().toUpperCase();
if(!env.ACCESS_CODE||code!==env.ACCESS_CODE)return page(true);
return new Response(pdf,{headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":"attachment; filename=887-2028-answers.pdf"}})
}};