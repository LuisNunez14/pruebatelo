var X$=Object.create;var Qf=Object.defineProperty;var j$=Object.getOwnPropertyDescriptor;var Y$=Object.getOwnPropertyNames;var Q$=Object.getPrototypeOf,Z$=Object.prototype.hasOwnProperty;var nr=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Nt=(r,t)=>{for(var e in t)Qf(r,e,{get:t[e],enumerable:!0})},J$=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Y$(t))!Z$.call(r,n)&&n!==e&&Qf(r,n,{get:()=>t[n],enumerable:!(o=j$(t,n))||o.enumerable});return r};var Zf=(r,t,e)=>(e=r!=null?X$(Q$(r)):{},J$(t||!r||!r.__esModule?Qf(e,"default",{value:r,enumerable:!0}):e,r));var hb=nr((fH,db)=>{db.exports=Ut;var sr=null;try{sr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Ut(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}Ut.prototype.__isLong__;Object.defineProperty(Ut.prototype,"__isLong__",{value:!0});function Be(r){return(r&&r.__isLong__)===!0}Ut.isLong=Be;var sb={},ab={};function Ha(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=ab[r],o)?o:(e=Ht(r,(r|0)<0?-1:0,!0),n&&(ab[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=sb[r],o)?o:(e=Ht(r,r<0?-1:0,!1),n&&(sb[r]=e),e))}Ut.fromInt=Ha;function ar(r,t){if(isNaN(r))return t?Ua:ir;if(t){if(r<0)return Ua;if(r>=ub)return fb}else{if(r<=-cb)return Me;if(r+1>=cb)return mb}return r<0?ar(-r,t).neg():Ht(r%Ui|0,r/Ui|0,t)}Ut.fromNumber=ar;function Ht(r,t,e){return new Ut(r,t,e)}Ut.fromBits=Ht;var Tu=Math.pow;function ld(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return ir;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return ld(r.substring(1),t,e).neg();for(var n=ar(Tu(e,8)),s=ir,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),c=parseInt(r.substring(a,a+i),e);if(i<8){var l=ar(Tu(e,i));s=s.mul(l).add(ar(c))}else s=s.mul(n),s=s.add(ar(c))}return s.unsigned=t,s}Ut.fromString=ld;function Sr(r,t){return typeof r=="number"?ar(r,t):typeof r=="string"?ld(r,t):Ht(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}Ut.fromValue=Sr;var ib=65536,A2=1<<24,Ui=ib*ib,ub=Ui*Ui,cb=ub/2,lb=Ha(A2),ir=Ha(0);Ut.ZERO=ir;var Ua=Ha(0,!0);Ut.UZERO=Ua;var Gi=Ha(1);Ut.ONE=Gi;var pb=Ha(1,!0);Ut.UONE=pb;var cd=Ha(-1);Ut.NEG_ONE=cd;var mb=Ht(-1,2147483647,!1);Ut.MAX_VALUE=mb;var fb=Ht(-1,-1,!0);Ut.MAX_UNSIGNED_VALUE=fb;var Me=Ht(0,-2147483648,!1);Ut.MIN_VALUE=Me;var J=Ut.prototype;J.toInt=function(){return this.unsigned?this.low>>>0:this.low};J.toNumber=function(){return this.unsigned?(this.high>>>0)*Ui+(this.low>>>0):this.high*Ui+(this.low>>>0)};J.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Me)){var e=ar(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=ar(Tu(t,6),this.unsigned),a=this,i="";;){var c=a.div(s),l=a.sub(c.mul(s)).toInt()>>>0,u=l.toString(t);if(a=c,a.isZero())return u+i;for(;u.length<6;)u="0"+u;i=""+u+i}};J.getHighBits=function(){return this.high};J.getHighBitsUnsigned=function(){return this.high>>>0};J.getLowBits=function(){return this.low};J.getLowBitsUnsigned=function(){return this.low>>>0};J.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Me)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};J.isZero=function(){return this.high===0&&this.low===0};J.eqz=J.isZero;J.isNegative=function(){return!this.unsigned&&this.high<0};J.isPositive=function(){return this.unsigned||this.high>=0};J.isOdd=function(){return(this.low&1)===1};J.isEven=function(){return(this.low&1)===0};J.equals=function(t){return Be(t)||(t=Sr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};J.eq=J.equals;J.notEquals=function(t){return!this.eq(t)};J.neq=J.notEquals;J.ne=J.notEquals;J.lessThan=function(t){return this.comp(t)<0};J.lt=J.lessThan;J.lessThanOrEqual=function(t){return this.comp(t)<=0};J.lte=J.lessThanOrEqual;J.le=J.lessThanOrEqual;J.greaterThan=function(t){return this.comp(t)>0};J.gt=J.greaterThan;J.greaterThanOrEqual=function(t){return this.comp(t)>=0};J.gte=J.greaterThanOrEqual;J.ge=J.greaterThanOrEqual;J.compare=function(t){if(Be(t)||(t=Sr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};J.comp=J.compare;J.negate=function(){return!this.unsigned&&this.eq(Me)?Me:this.not().add(Gi)};J.neg=J.negate;J.add=function(t){Be(t)||(t=Sr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,c=t.low>>>16,l=t.low&65535,u=0,p=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+c,p+=m>>>16,m&=65535,p+=o+i,u+=p>>>16,p&=65535,u+=e+a,u&=65535,Ht(m<<16|f,u<<16|p,this.unsigned)};J.subtract=function(t){return Be(t)||(t=Sr(t)),this.add(t.neg())};J.sub=J.subtract;J.multiply=function(t){if(this.isZero())return ir;if(Be(t)||(t=Sr(t)),sr){var e=sr.mul(this.low,this.high,t.low,t.high);return Ht(e,sr.get_high(),this.unsigned)}if(t.isZero())return ir;if(this.eq(Me))return t.isOdd()?Me:ir;if(t.eq(Me))return this.isOdd()?Me:ir;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(lb)&&t.lt(lb))return ar(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,c=t.high&65535,l=t.low>>>16,u=t.low&65535,p=0,m=0,f=0,d=0;return d+=a*u,f+=d>>>16,d&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*u,p+=m>>>16,m&=65535,m+=s*l,p+=m>>>16,m&=65535,m+=a*c,p+=m>>>16,m&=65535,p+=o*u+n*l+s*c+a*i,p&=65535,Ht(f<<16|d,p<<16|m,this.unsigned)};J.mul=J.multiply;J.divide=function(t){if(Be(t)||(t=Sr(t)),t.isZero())throw Error("division by zero");if(sr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?sr.div_u:sr.div_s)(this.low,this.high,t.low,t.high);return Ht(e,sr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Ua:ir;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Ua;if(t.gt(this.shru(1)))return pb;s=Ua}else{if(this.eq(Me)){if(t.eq(Gi)||t.eq(cd))return Me;if(t.eq(Me))return Gi;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(ir)?t.isNegative()?Gi:cd:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Me))return this.unsigned?Ua:ir;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=ir}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),c=i<=48?1:Tu(2,i-48),l=ar(o),u=l.mul(t);u.isNegative()||u.gt(n);)o-=c,l=ar(o,this.unsigned),u=l.mul(t);l.isZero()&&(l=Gi),s=s.add(l),n=n.sub(u)}return s};J.div=J.divide;J.modulo=function(t){if(Be(t)||(t=Sr(t)),sr){var e=(this.unsigned?sr.rem_u:sr.rem_s)(this.low,this.high,t.low,t.high);return Ht(e,sr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};J.mod=J.modulo;J.rem=J.modulo;J.not=function(){return Ht(~this.low,~this.high,this.unsigned)};J.and=function(t){return Be(t)||(t=Sr(t)),Ht(this.low&t.low,this.high&t.high,this.unsigned)};J.or=function(t){return Be(t)||(t=Sr(t)),Ht(this.low|t.low,this.high|t.high,this.unsigned)};J.xor=function(t){return Be(t)||(t=Sr(t)),Ht(this.low^t.low,this.high^t.high,this.unsigned)};J.shiftLeft=function(t){return Be(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ht(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Ht(0,this.low<<t-32,this.unsigned)};J.shl=J.shiftLeft;J.shiftRight=function(t){return Be(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ht(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Ht(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};J.shr=J.shiftRight;J.shiftRightUnsigned=function(t){if(Be(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return Ht(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Ht(e,0,this.unsigned):Ht(e>>>t-32,0,this.unsigned)};J.shru=J.shiftRightUnsigned;J.shr_u=J.shiftRightUnsigned;J.toSigned=function(){return this.unsigned?Ht(this.low,this.high,!1):this};J.toUnsigned=function(){return this.unsigned?this:Ht(this.low,this.high,!0)};J.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};J.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};J.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Ut.fromBytes=function(t,e,o){return o?Ut.fromBytesLE(t,e):Ut.fromBytesBE(t,e)};Ut.fromBytesLE=function(t,e){return new Ut(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Ut.fromBytesBE=function(t,e){return new Ut(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var jb=nr(()=>{});var Yb=nr(()=>{});var D0=nr((_0,hg)=>{(function(r,t,e){function o(i){var c=this,l=a();c.next=function(){var u=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=u-(c.c=u|0)},c.c=1,c.s0=l(" "),c.s1=l(" "),c.s2=l(" "),c.s0-=l(i),c.s0<0&&(c.s0+=1),c.s1-=l(i),c.s1<0&&(c.s1+=1),c.s2-=l(i),c.s2<0&&(c.s2+=1),l=null}function n(i,c){return c.c=i.c,c.s0=i.s0,c.s1=i.s1,c.s2=i.s2,c}function s(i,c){var l=new o(i),u=c&&c.state,p=l.next;return p.int32=function(){return l.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,l),p.state=function(){return n(l,{})}),p}function a(){var i=4022871197,c=function(l){l=String(l);for(var u=0;u<l.length;u++){i+=l.charCodeAt(u);var p=.02519603282416938*i;i=p>>>0,p-=i,p*=i,i=p>>>0,p-=i,i+=p*4294967296}return(i>>>0)*23283064365386963e-26};return c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(_0,typeof hg=="object"&&hg,typeof define=="function"&&define)});var P0=nr((O0,gg)=>{(function(r,t,e){function o(a){var i=this,c="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var u=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^u^u>>>8},a===(a|0)?i.x=a:c+=a;for(var l=0;l<c.length+64;l++)i.x^=c.charCodeAt(l)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(O0,typeof gg=="object"&&gg,typeof define=="function"&&define)});var M0=nr((L0,xg)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var u=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(u^u<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:c+=a;for(var l=0;l<c.length+64;l++)i.x^=c.charCodeAt(l)|0,l==c.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(L0,typeof xg=="object"&&xg,typeof define=="function"&&define)});var V0=nr((B0,yg)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.x,u=i.i,p,m,f;return p=l[u],p^=p>>>7,m=p^p<<24,p=l[u+1&7],m^=p^p>>>10,p=l[u+3&7],m^=p^p>>>3,p=l[u+4&7],m^=p^p<<7,p=l[u+7&7],p=p^p<<13,m^=p^p<<9,l[u]=m,i.i=u+1&7,m};function c(l,u){var p,m,f=[];if(u===(u|0))m=f[0]=u;else for(u=""+u,p=0;p<u.length;++p)f[p&7]=f[p&7]<<15^u.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],l.x=f,l.i=0,p=256;p>0;--p)l.next()}c(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.x&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(B0,typeof yg=="object"&&yg,typeof define=="function"&&define)});var W0=nr((z0,bg)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.w,u=i.X,p=i.i,m,f;return i.w=l=l+1640531527|0,f=u[p+34&127],m=u[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=u[p]=f^m,i.i=p,f+(l^l>>>16)|0};function c(l,u){var p,m,f,d,h,g=[],x=128;for(u===(u|0)?(m=u,u=null):(u=u+"\0",m=0,x=Math.max(x,u.length)),f=0,d=-32;d<x;++d)u&&(m^=u.charCodeAt((d+32)%u.length)),d===0&&(h=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(h=h+1640531527|0,p=g[d&127]^=m+h,f=p==0?f+1:0);for(f>=128&&(g[(u&&u.length||0)&127]=-1),f=127,d=512;d>0;--d)m=g[f+34&127],p=g[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,g[f]=m^p;l.w=h,l.X=g,l.i=f}c(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.X&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(z0,typeof bg=="object"&&bg,typeof define=="function"&&define)});var U0=nr((G0,vg)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var u=i.b,p=i.c,m=i.d,f=i.a;return u=u<<25^u>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-u|0,i.b=u=u<<20^u>>>12^p,i.c=p=p-m|0,i.d=m<<16^p>>>16^f,i.a=f-u|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):c+=a;for(var l=0;l<c.length+20;l++)i.b^=c.charCodeAt(l)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(G0,typeof vg=="object"&&vg,typeof define=="function"&&define)});var H0=nr(()=>{});var q0=nr((K0,Yu)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),c=e.pow(2,s),l=c*2,u=o-1,p;function m(C,S,k){var $=[];S=S==!0?{entropy:!0}:S||{};var R=g(h(S.entropy?[C,b(t)]:C??x(),3),$),A=new f($),F=function(){for(var _=A.g(n),O=i,L=0;_<c;)_=(_+L)*o,O*=o,L=A.g(1);for(;_>=l;)_/=2,O/=2,L>>>=1;return(_+L)/O};return F.int32=function(){return A.g(4)|0},F.quick=function(){return A.g(4)/4294967296},F.double=F,g(b(A.S),t),(S.pass||k||function(_,O,L,M){return M&&(M.S&&d(M,A),_.state=function(){return d(A,{})}),L?(e[a]=_,O):_})(F,R,"global"in S?S.global:this==e,S.state)}function f(C){var S,k=C.length,$=this,R=0,A=$.i=$.j=0,F=$.S=[];for(k||(C=[k++]);R<o;)F[R]=R++;for(R=0;R<o;R++)F[R]=F[A=u&A+C[R%k]+(S=F[R])],F[A]=S;($.g=function(_){for(var O,L=0,M=$.i,V=$.j,B=$.S;_--;)O=B[M=u&M+1],L=L*o+B[u&(B[M]=B[V=u&V+O])+(B[V]=O)];return $.i=M,$.j=V,L})(o)}function d(C,S){return S.i=C.i,S.j=C.j,S.S=C.S.slice(),S}function h(C,S){var k=[],$=typeof C,R;if(S&&$=="object")for(R in C)try{k.push(h(C[R],S-1))}catch{}return k.length?k:$=="string"?C:C+"\0"}function g(C,S){for(var k=C+"",$,R=0;R<k.length;)S[u&R]=u&($^=S[u&R]*19)+k.charCodeAt(R++);return b(S)}function x(){try{var C;return p&&(C=p.randomBytes)?C=C(o):(C=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(C)),b(C)}catch{var S=r.navigator,k=S&&S.plugins;return[+new Date,r,k,r.screen,b(t)]}}function b(C){return String.fromCharCode.apply(0,C)}if(g(e.random(),t),typeof Yu=="object"&&Yu.exports){Yu.exports=m;try{p=H0()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:K0,[],Math)});var wg=nr((wot,X0)=>{var X_=D0(),j_=P0(),Y_=M0(),Q_=V0(),Z_=W0(),J_=U0(),oi=q0();oi.alea=X_;oi.xor128=j_;oi.xorwow=Y_;oi.xorshift7=Q_;oi.xor4096=Z_;oi.tychei=J_;X0.exports=oi});var pi={};Nt(pi,{Abs:()=>os,Acos:()=>Mo,Acosh:()=>Bo,AdadeltaOptimizer:()=>Wn,AdagradOptimizer:()=>Gn,AdamOptimizer:()=>Un,AdamaxOptimizer:()=>Hn,Add:()=>lo,AddN:()=>ns,All:()=>Ai,Any:()=>Fi,ArgMax:()=>ss,ArgMin:()=>as,Asin:()=>Vo,Asinh:()=>zo,Atan:()=>Wo,Atan2:()=>Uo,Atanh:()=>Go,AvgPool:()=>is,AvgPool3D:()=>cs,AvgPool3DGrad:()=>Wc,AvgPoolGrad:()=>zc,BatchMatMul:()=>ls,BatchToSpaceND:()=>us,Bincount:()=>ps,BroadcastArgs:()=>ms,BroadcastTo:()=>v2,Cast:()=>uo,Ceil:()=>Ho,ClipByValue:()=>Ko,Complex:()=>fs,ComplexAbs:()=>ds,Concat:()=>hs,Conv2D:()=>gs,Conv2DBackpropFilter:()=>xs,Conv2DBackpropInput:()=>ys,Conv3D:()=>bs,Conv3DBackpropFilterV2:()=>Gc,Conv3DBackpropInputV2:()=>vs,Cos:()=>ws,Cosh:()=>qo,CropAndResize:()=>Ts,Cumprod:()=>Cs,Cumsum:()=>Ss,DataStorage:()=>Po,DenseBincount:()=>Ns,DepthToSpace:()=>Is,DepthwiseConv2dNative:()=>ks,DepthwiseConv2dNativeBackpropFilter:()=>Es,DepthwiseConv2dNativeBackpropInput:()=>$s,Diag:()=>Rs,Dilation2D:()=>As,Dilation2DBackpropFilter:()=>Cu,Dilation2DBackpropInput:()=>wu,ENV:()=>vu,Einsum:()=>Fs,Elu:()=>_s,EluGrad:()=>Uc,Environment:()=>Ri,Equal:()=>jo,Erf:()=>Ds,Exp:()=>Os,ExpandDims:()=>Ps,Expm1:()=>Yo,FFT:()=>_i,Fill:()=>Ls,FlipLeftRight:()=>Ms,Floor:()=>Qo,FloorDiv:()=>Zo,FromPixels:()=>Bi,FusedBatchNorm:()=>Bs,FusedConv2D:()=>Rn,FusedDepthwiseConv2D:()=>An,GatherNd:()=>zs,GatherV2:()=>Vs,Greater:()=>Jo,GreaterEqual:()=>tn,IFFT:()=>Ws,Identity:()=>po,Imag:()=>Gs,IsFinite:()=>en,IsInf:()=>rn,IsNan:()=>on,KernelBackend:()=>Pr,LRN:()=>Di,LRNGrad:()=>Hc,LeakyRelu:()=>Us,Less:()=>nn,LessEqual:()=>sn,LinSpace:()=>Hs,Log:()=>Ks,Log1p:()=>an,LogSoftmax:()=>C2,LogicalAnd:()=>cn,LogicalNot:()=>ln,LogicalOr:()=>un,LogicalXor:()=>w2,LowerBound:()=>S2,Max:()=>Oi,MaxPool:()=>qs,MaxPool3D:()=>Xs,MaxPool3DGrad:()=>qc,MaxPoolGrad:()=>Kc,MaxPoolWithArgmax:()=>js,Maximum:()=>pn,Mean:()=>Ys,Min:()=>Pi,Minimum:()=>mn,MirrorPad:()=>Qs,Mod:()=>Zs,MomentumOptimizer:()=>Kn,Multinomial:()=>Js,Multiply:()=>fn,Neg:()=>Li,NonMaxSuppressionV3:()=>ta,NonMaxSuppressionV4:()=>ea,NonMaxSuppressionV5:()=>ra,NotEqual:()=>dn,OP_SCOPE_SUFFIX:()=>Ru,OneHot:()=>na,OnesLike:()=>oa,Optimizer:()=>Te,OptimizerConstructors:()=>pr,Pack:()=>sa,PadV2:()=>aa,Pool:()=>T2,Pow:()=>ia,Prelu:()=>ca,Prod:()=>la,RMSPropOptimizer:()=>qn,RaggedGather:()=>ua,RaggedTensorToTensor:()=>pa,Range:()=>ma,Rank:()=>Eu,Real:()=>fa,RealDiv:()=>Xo,Reciprocal:()=>hn,Reduction:()=>Kt,Relu:()=>gn,Relu6:()=>xn,Reshape:()=>da,ResizeBilinear:()=>ga,ResizeBilinearGrad:()=>jc,ResizeNearestNeighbor:()=>ha,ResizeNearestNeighborGrad:()=>Xc,Reverse:()=>xa,RotateWithOffset:()=>Ga,Round:()=>yn,Rsqrt:()=>bn,SGDOptimizer:()=>Yr,ScatterNd:()=>ya,SearchSorted:()=>ba,Select:()=>va,Selu:()=>vn,Sigmoid:()=>Sn,Sign:()=>Cn,Sin:()=>Ca,Sinh:()=>wn,Slice:()=>wa,Softmax:()=>Na,Softplus:()=>Tn,SpaceToBatchND:()=>Sa,SparseFillEmptyRows:()=>Ia,SparseReshape:()=>ka,SparseSegmentMean:()=>Ea,SparseSegmentSum:()=>$a,SparseToDense:()=>Ra,SplitV:()=>Ta,Sqrt:()=>Nn,Square:()=>Yc,SquaredDifference:()=>In,Step:()=>En,StridedSlice:()=>Aa,StringNGrams:()=>Fa,StringSplit:()=>_a,StringToHashBucketFast:()=>Da,Sub:()=>Oa,Sum:()=>Mi,Tan:()=>Pa,Tanh:()=>kn,Tensor:()=>kt,TensorBuffer:()=>Rt,Tile:()=>mo,TopK:()=>La,Transform:()=>Ma,Transpose:()=>fo,Unique:()=>Ba,Unpack:()=>Va,UnsortedSegmentSum:()=>za,UpperBound:()=>N2,Variable:()=>Vr,ZerosLike:()=>Wa,_FusedMatMul:()=>$n,abs:()=>ce,acos:()=>Yd,acosh:()=>Qd,add:()=>et,addN:()=>Zd,all:()=>Jd,any:()=>th,argMax:()=>dl,argMin:()=>eh,asin:()=>rh,asinh:()=>oh,atan:()=>nh,atan2:()=>sh,atanh:()=>ah,avgPool:()=>hl,avgPool3d:()=>uh,backend:()=>Vd,backend_util:()=>N,basicLSTMCell:()=>ph,batchNorm:()=>bo,batchNorm2d:()=>mh,batchNorm3d:()=>fh,batchNorm4d:()=>dh,batchToSpaceND:()=>gl,bincount:()=>xl,booleanMaskAsync:()=>j0,broadcastArgs:()=>hh,broadcastTo:()=>vo,broadcast_util:()=>Ir,browser:()=>pl,buffer:()=>rt,cast:()=>ht,ceil:()=>gh,clipByValue:()=>xh,clone:()=>Fe,complex:()=>ke,concat:()=>Pt,concat1d:()=>yh,concat2d:()=>bh,concat3d:()=>vh,concat4d:()=>wh,conv1d:()=>Ch,conv2d:()=>wo,conv2dTranspose:()=>Sh,conv3d:()=>Th,conv3dTranspose:()=>Nh,copyRegisteredKernels:()=>R2,cos:()=>Ih,cosh:()=>kh,cosineWindow:()=>nc,cumprod:()=>Eh,cumsum:()=>$h,customGrad:()=>Ce,denseBincount:()=>Rh,deprecationWarn:()=>s0,depthToSpace:()=>Ah,depthwiseConv2d:()=>ei,device_util:()=>ho,diag:()=>Fh,dilation2d:()=>_h,disableDeprecationWarnings:()=>$R,dispose:()=>Zt,disposeVariables:()=>RR,div:()=>yt,divNoNan:()=>Dh,dot:()=>Oh,dropout:()=>rv,einsum:()=>Ph,elu:()=>yl,enableDebugMode:()=>ER,enableProdMode:()=>kR,enclosingPowerOfTwo:()=>ep,engine:()=>ze,env:()=>D,equal:()=>Ln,erf:()=>Lh,euclideanNorm:()=>Bh,exp:()=>Ze,expandDims:()=>De,expm1:()=>Vh,eye:()=>bl,fft:()=>si,fill:()=>kr,findBackend:()=>LR,findBackendFactory:()=>MR,floor:()=>vl,floorDiv:()=>fl,fused:()=>rp,gather:()=>wl,gatherND:()=>tv,gather_util:()=>Wd,getBackend:()=>Bd,getGradient:()=>Su,getKernel:()=>zi,getKernelsForBackend:()=>Zc,grad:()=>$0,grads:()=>R0,greater:()=>qr,greaterEqual:()=>Cl,ifft:()=>zn,imag:()=>yo,image:()=>sc,inTopKAsync:()=>ov,io:()=>Ji,irfft:()=>Vl,isFinite:()=>zh,isInf:()=>Wh,isNaN:()=>Gh,keep:()=>We,kernel_impls:()=>me,leakyRelu:()=>Sl,less:()=>Uh,lessEqual:()=>ri,linalg:()=>jv,linspace:()=>Hh,localResponseNormalization:()=>Kh,log:()=>Xr,log1p:()=>Tl,logSigmoid:()=>qh,logSoftmax:()=>Xh,logSumExp:()=>Il,logicalAnd:()=>Bn,logicalNot:()=>kl,logicalOr:()=>El,logicalXor:()=>jh,losses:()=>Yv,lowerBound:()=>Yh,matMul:()=>vt,math:()=>zd,max:()=>Er,maxPool:()=>$l,maxPool3d:()=>Qh,maxPoolWithArgmax:()=>Zh,maximum:()=>Rl,mean:()=>Vn,memory:()=>AR,meshgrid:()=>Jh,min:()=>rc,minimum:()=>Al,mirrorPad:()=>tg,mod:()=>eg,moments:()=>rg,movingAverage:()=>Y0,mul:()=>q,multiRNNCell:()=>og,multinomial:()=>ng,neg:()=>ve,nextFrame:()=>cp,norm:()=>Mn,notEqual:()=>Fl,oneHot:()=>Pn,ones:()=>$r,onesLike:()=>sg,op:()=>T,outerProduct:()=>ag,pad:()=>Rr,pad1d:()=>ig,pad2d:()=>cg,pad3d:()=>_l,pad4d:()=>lg,pool:()=>ug,pow:()=>Kr,prelu:()=>Ol,print:()=>al,prod:()=>pg,profile:()=>FR,raggedGather:()=>mg,raggedTensorToTensor:()=>fg,rand:()=>dg,randomGamma:()=>Cg,randomNormal:()=>Pl,randomStandardNormal:()=>Sg,randomUniform:()=>Ll,range:()=>lr,ready:()=>OR,real:()=>Ur,reciprocal:()=>Tg,registerBackend:()=>ll,registerGradient:()=>k2,registerKernel:()=>Wi,relu:()=>To,relu6:()=>Ml,removeBackend:()=>PR,reshape:()=>P,reverse:()=>Oe,reverse1d:()=>Ng,reverse2d:()=>Ig,reverse3d:()=>kg,reverse4d:()=>Eg,rfft:()=>ai,round:()=>Bl,rsqrt:()=>$g,scalar:()=>st,scatterND:()=>Q0,scatter_util:()=>Gu,searchSorted:()=>oc,selu:()=>Rg,separableConv2d:()=>Ag,serialization:()=>Hd,setBackend:()=>DR,setPlatform:()=>BR,setdiff1dAsync:()=>Fg,sigmoid:()=>Ge,sign:()=>_g,signal:()=>Xv,sin:()=>Dg,sinh:()=>Og,slice:()=>St,slice1d:()=>Pg,slice2d:()=>Lg,slice3d:()=>Mg,slice4d:()=>Bg,slice_util:()=>ne,softmax:()=>Vg,softplus:()=>Nl,spaceToBatchND:()=>Dl,sparse:()=>Qv,sparseToDense:()=>J0,spectral:()=>qv,split:()=>jr,sqrt:()=>$e,square:()=>le,squaredDifference:()=>zl,squeeze:()=>Ue,stack:()=>Se,step:()=>Wl,stridedSlice:()=>zg,string:()=>Zv,sub:()=>ct,sum:()=>$t,sumOutType:()=>Dn,tan:()=>Wg,tanh:()=>ec,tensor:()=>pe,tensor1d:()=>ge,tensor2d:()=>No,tensor3d:()=>ul,tensor4d:()=>Gg,tensor5d:()=>Ug,tensor6d:()=>Hg,tensor_util:()=>bd,test_util:()=>jd,tidy:()=>it,tile:()=>So,time:()=>_R,topk:()=>Kg,train:()=>qO,transpose:()=>Ya,truncatedNormal:()=>qg,unique:()=>Xg,unregisterGradient:()=>$2,unregisterKernel:()=>E2,unsortedSegmentSum:()=>jg,unstack:()=>He,upcastType:()=>Yt,upperBound:()=>Yg,util:()=>y,valueAndGrad:()=>A0,valueAndGrads:()=>F0,variable:()=>Qg,variableGrads:()=>qu,version_core:()=>C0,where:()=>cr,whereAsync:()=>Gl,zeros:()=>Je,zerosLike:()=>ee});var Po=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Pr=class{refCount(t){return Ye("refCount")}incRef(t){return Ye("incRef")}timerAvailable(){return!0}time(t){return Ye("time")}read(t){return Ye("read")}readSync(t){return Ye("readSync")}readToGPU(t,e){return Ye("readToGPU")}numDataIds(){return Ye("numDataIds")}disposeData(t,e){return Ye("disposeData")}write(t,e,o){return Ye("write")}move(t,e,o,n,s){return Ye("move")}memory(){return Ye("memory")}floatPrecision(){return Ye("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Ye("dispose")}};function Ye(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Zy(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,yu(r,t,e)}function t2(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,yu(r,e,o),yu(t,e,o)}function Ii(r,t,e){return Math.max(r,Math.min(t,e))}function e2(r){return r%2===0?r:r+1}function yu(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function r2(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function o2(r,t){let e=Math.random();return t*e+(1-e)*r}function n2(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Lt(r,t,e=""){E(Le(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Qe(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function wr(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||oe(r)&&!e)for(let o=0;o<r.length;++o)wr(r[o],t,e);else t.push(r);return t}function Ct(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function s2(r){return r.length===0}function Le(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function co(r){return r%1===0}function a2(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function i2(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function c2(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return Zy(t),t}function rs(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function l2(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let c=t(a);if(e!=null&&a>=e){s();return}o(i,c)};i()})}function u2(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Lo(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>co(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Jf(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Lo(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function td(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function ed(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function rd(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function od(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function p2(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function oe(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function bu(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function nd(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function Cr(r){return typeof r=="string"||r instanceof String}function Jy(r){return typeof r=="boolean"}function tb(r){return typeof r=="number"}function ki(r){return Array.isArray(r)?ki(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":tb(r)?"float32":Cr(r)?"string":Jy(r)?"bool":"float32"}function Lr(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Ei(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Mr(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function eb(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((c,l)=>c*l)*(o?2:1);for(let c=0;c<s;c++)n[c]=eb(r+c*i,a,e,o)}return n}function es(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return eb(0,r,t,e)}function Lc(r,t){let e=$i(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function $i(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function m2(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return es(r,new Float32Array(e));if(t==="int32")return es(r,new Int32Array(e));if(t==="bool")return es(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Mc(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function f2(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function d2(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Bc(r){return r&&r.then&&typeof r.then=="function"}var rb="tfjsflags",Ri=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=g2,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(D().getBool("IS_TEST")||D().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];D().getBool("IS_TEST")||D().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Bc(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);rb in t&&t[rb].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=y2(n,s)})}};function g2(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(x2(t,o[0],o[1]),o.join("="))),t}function x2(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function y2(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function D(){return vu}var vu=null;function ob(r){vu=r}var sd;function ad(){if(sd==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");sd=r}return sd}function b2(){let r=ad();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Vc(r,t){let e=b2();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var os="Abs",Mo="Acos",Bo="Acosh",lo="Add",ns="AddN",Ai="All",Fi="Any",ss="ArgMax",as="ArgMin",Vo="Asin",zo="Asinh",Wo="Atan",Go="Atanh",Uo="Atan2",is="AvgPool",zc="AvgPoolGrad",cs="AvgPool3D",Wc="AvgPool3DGrad",ls="BatchMatMul",us="BatchToSpaceND",ps="Bincount",v2="BroadcastTo",ms="BroadcastArgs",uo="Cast",Ho="Ceil",Ko="ClipByValue",fs="Complex",ds="ComplexAbs",hs="Concat",gs="Conv2D",xs="Conv2DBackpropFilter",ys="Conv2DBackpropInput",bs="Conv3D",Gc="Conv3DBackpropFilterV2",vs="Conv3DBackpropInputV2",ws="Cos",qo="Cosh",Cs="Cumprod",Ss="Cumsum",Ts="CropAndResize",Ns="DenseBincount",Is="DepthToSpace",ks="DepthwiseConv2dNative",Es="DepthwiseConv2dNativeBackpropFilter",$s="DepthwiseConv2dNativeBackpropInput",Rs="Diag",As="Dilation2D",wu="Dilation2DBackpropInput",Cu="Dilation2DBackpropFilter",Xo="RealDiv",Fs="Einsum",_s="Elu",Uc="EluGrad",Ds="Erf",jo="Equal",Os="Exp",Ps="ExpandDims",Yo="Expm1",_i="FFT",Ls="Fill",Ms="FlipLeftRight",Qo="Floor",Zo="FloorDiv",Bs="FusedBatchNorm",Vs="GatherV2",zs="GatherNd",Jo="Greater",tn="GreaterEqual",po="Identity",Ws="IFFT",Gs="Imag",en="IsFinite",rn="IsInf",on="IsNan",Us="LeakyRelu",nn="Less",sn="LessEqual",Hs="LinSpace",Ks="Log",an="Log1p",cn="LogicalAnd",ln="LogicalNot",un="LogicalOr",w2="LogicalXor",C2="LogSoftmax",S2="LowerBound",Di="LRN",Hc="LRNGrad",Oi="Max",pn="Maximum",qs="MaxPool",Kc="MaxPoolGrad",Xs="MaxPool3D",qc="MaxPool3DGrad",js="MaxPoolWithArgmax",Ys="Mean",Pi="Min",mn="Minimum",Qs="MirrorPad",Zs="Mod",Js="Multinomial",fn="Multiply",Li="Neg",dn="NotEqual",ta="NonMaxSuppressionV3",ea="NonMaxSuppressionV4",ra="NonMaxSuppressionV5",oa="OnesLike",na="OneHot",sa="Pack",aa="PadV2",T2="Pool",ia="Pow",ca="Prelu",la="Prod",ua="RaggedGather",pa="RaggedTensorToTensor",ma="Range",fa="Real",hn="Reciprocal",gn="Relu",da="Reshape",ha="ResizeNearestNeighbor",Xc="ResizeNearestNeighborGrad",ga="ResizeBilinear",jc="ResizeBilinearGrad",xn="Relu6",xa="Reverse",yn="Round",bn="Rsqrt",ya="ScatterNd",ba="SearchSorted",va="Select",vn="Selu",wa="Slice",Ca="Sin",wn="Sinh",Cn="Sign",Sn="Sigmoid",Tn="Softplus",Nn="Sqrt",Mi="Sum",Sa="SpaceToBatchND",Ta="SplitV",Na="Softmax",Ia="SparseFillEmptyRows",ka="SparseReshape",Ea="SparseSegmentMean",$a="SparseSegmentSum",Ra="SparseToDense",In="SquaredDifference",Yc="Square",Aa="StridedSlice",Fa="StringNGrams",_a="StringSplit",Da="StringToHashBucketFast",Oa="Sub",Pa="Tan",kn="Tanh",mo="Tile",La="TopK",Ma="Transform",fo="Transpose",Ba="Unique",Va="Unpack",za="UnsortedSegmentSum",N2="UpperBound",Wa="ZerosLike",En="Step",Bi="FromPixels",Ga="RotateWithOffset",$n="_FusedMatMul",Rn="FusedConv2D",An="FusedDepthwiseConv2D";function Br(...r){D().getBool("IS_TEST")||D().getBool("PROD")||console.warn(...r)}function I2(...r){D().getBool("IS_TEST")||D().getBool("PROD")||console.log(...r)}var Vi=Vc("kernelRegistry",()=>new Map),Qc=Vc("gradRegistry",()=>new Map);function zi(r,t){let e=id(r,t);return Vi.get(e)}function Su(r){return Qc.get(r)}function Zc(r){let t=Vi.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function Wi(r){let{kernelName:t,backendName:e}=r,o=id(t,e);Vi.has(o)&&Br(`The kernel '${t}' for backend '${e}' is already registered`),Vi.set(o,r)}function k2(r){let{kernelName:t}=r;Qc.has(t)&&D().getBool("DEBUG")&&Br(`Overriding the gradient for '${t}'`),Qc.set(t,r)}function E2(r,t){let e=id(r,t);if(!Vi.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);Vi.delete(e)}function $2(r){if(!Qc.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);Qc.delete(r)}function R2(r,t){Zc(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});Wi(n)})}function id(r,t){return`${t}_${r}`}var y={};Nt(y,{arraysEqual:()=>Le,assert:()=>E,assertNonNegativeIntegerDimensions:()=>Mc,assertNonNull:()=>Qe,assertShapesMatch:()=>Lt,bytesFromStringArray:()=>nd,bytesPerElement:()=>bu,checkConversionForErrors:()=>rd,clamp:()=>Ii,computeStrides:()=>Mr,createScalarValue:()=>L2,createShuffledIndices:()=>c2,decodeString:()=>Ki,distSquared:()=>n2,encodeString:()=>_n,fetch:()=>B2,fingerPrint64:()=>P2,flatten:()=>wr,getArrayFromDType:()=>ed,getTypedArrayFromDType:()=>td,hasEncodingLoss:()=>p2,hexToLong:()=>Jc,indexToLoc:()=>d2,inferDtype:()=>ki,inferFromImplicitShape:()=>u2,isBoolean:()=>Jy,isFunction:()=>Lr,isInt:()=>co,isNumber:()=>tb,isPromise:()=>Bc,isScalarShape:()=>s2,isString:()=>Cr,isTypedArray:()=>oe,isValidDtype:()=>od,locToIndex:()=>f2,makeOnesTypedArray:()=>Lc,makeZerosNestedTypedArray:()=>m2,makeZerosTypedArray:()=>$i,nearestDivisor:()=>Ei,nearestLargerEven:()=>e2,now:()=>Xa,parseAxisParam:()=>Lo,randUniform:()=>o2,repeatedTry:()=>l2,rightPad:()=>rs,shuffle:()=>Zy,shuffleCombo:()=>t2,sizeFromShape:()=>Ct,sizeToSquarishShape:()=>i2,squeezeShape:()=>Jf,sum:()=>r2,swap:()=>yu,tanh:()=>a2,toNestedArray:()=>es,toTypedArray:()=>Hi});var pd=Zf(hb());var qa=pd.default||pd;function Jc(r){return qa.fromString(r,!0,16)}var xb=Jc("c3a5c85c97cb3127"),Ka=Jc("b492b66fbe98f273"),Ie=Jc("9ae16a3b2f90404f");function ud(r){return r.xor(r.shru(47))}function yb(r,t,e){let o=r.slice(t,t+e);return qa.fromBytes(Array.from(o),!0,!0)}function Vt(r,t){return yb(r,t,8)}function gb(r,t){return yb(r,t,4)}function ue(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Fn(r,t,e=Jc("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function F2(r,t,e,o,n,s){n=n.add(r),s=ue(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(ue(n,44)),[n.add(o),s.add(a)]}function Nu(r,t,e,o){return F2(Vt(r,t),Vt(r,t+8),Vt(r,t+16),Vt(r,t+24),e,o)}function _2(r,t=r.length){if(t>=8){let e=Ie.add(t*2),o=Vt(r,0).add(Ie),n=Vt(r,t-8),s=ue(n,37).mul(e).add(o),a=ue(o,25).add(n).mul(e);return Fn(s,a,e)}if(t>=4){let e=Ie.add(t*2),o=gb(r,0);return Fn(o.shl(3).add(t),gb(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return ud(Ie.mul(s).xor(xb.mul(a))).mul(Ie)}return Ie}function D2(r,t=r.length){let e=Ie.add(t*2),o=Vt(r,0).mul(Ka),n=Vt(r,8),s=Vt(r,t-8).mul(e),a=Vt(r,t-16).mul(Ie);return Fn(ue(o.add(n),43).add(ue(s,30)).add(a),o.add(ue(n.add(Ie),18)).add(s),e)}function O2(r,t=r.length){let e=Ie.add(t*2),o=Vt(r,0).mul(Ie),n=Vt(r,8),s=Vt(r,t-8).mul(e),a=Vt(r,t-16).mul(Ie),i=ue(o.add(n),43).add(ue(s,30)).add(a),c=Fn(i,o.add(ue(n.add(Ie),18)).add(s),e),l=Vt(r,16).mul(e),u=Vt(r,24),p=i.add(Vt(r,t-32)).mul(e),m=c.add(Vt(r,t-24)).mul(e);return Fn(ue(l.add(u),43).add(ue(p,30)).add(m),l.add(ue(u.add(o),18)).add(p),e)}function P2(r,t=r.length){let e=qa.fromNumber(81,!0);if(t<=32)return t<=16?_2(r,t):D2(r,t);if(t<=64)return O2(r,t);let o=e,n=e.mul(Ka).add(113),s=ud(n.mul(Ie).add(113)).mul(Ie),a=[qa.UZERO,qa.UZERO],i=[qa.UZERO,qa.UZERO];o=o.mul(Ie).add(Vt(r,0));let c=0,l=(t-1>>6)*64,u=l+(t-1&63)-63;do o=ue(o.add(n).add(a[0]).add(Vt(r,c+8)),37).mul(Ka),n=ue(n.add(a[1]).add(Vt(r,c+48)),42).mul(Ka),o=o.xor(i[1]),n=n.add(a[0]).add(Vt(r,c+40)),s=ue(s.add(i[0]),33).mul(Ka),a=Nu(r,c,a[1].mul(Ka),o.add(i[0])),i=Nu(r,c+32,s.add(i[1]),n.add(Vt(r,c+16))),[s,o]=[o,s],c+=64;while(c!==l);let p=Ka.add(s.and(255).shl(1));return c=u,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=ue(o.add(n).add(a[0]).add(Vt(r,c+8)),37).mul(p),n=ue(n.add(a[1]).add(Vt(r,c+48)),42).mul(p),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Vt(r,c+40))),s=ue(s.add(i[0]),33).mul(p),a=Nu(r,c,a[1].mul(p),o.add(i[0])),i=Nu(r,c+32,s.add(i[1]),n.add(Vt(r,c+16))),[s,o]=[o,s],Fn(Fn(a[0],i[0],p).add(ud(n).mul(xb)).add(s),Fn(a[1],i[1],p).add(o),p)}function L2(r,t){return t==="string"?_n(r):Hi([r],t)}function M2(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Hi(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=wr(r)),D().getBool("DEBUG")&&rd(r,t),M2(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Xa(){return D().platform.now()}function B2(r,t){return D().platform.fetch(r,t)}function _n(r,t="utf-8"){return t=t||"utf-8",D().platform.encode(r,t)}function Ki(r,t="utf-8"){return t=t||"utf-8",D().platform.decode(r,t)}var Iu=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new md)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=Xa();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();a=Promise.resolve({kernelMs:Xa()-i})}if(D().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let u=n[l];u.data().then(p=>{V2(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(l=>l.kernelMs),extraInfo:a.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(c=>{this.logger.logKernelProfile(e,i,c[0],c[1],s,c[2])})})}};function V2(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var md=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?rs(`${n}ms`,9):n.error,c=rs(t,25),l=e.rank,u=e.size,p=rs(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let h=d.shape||e.shape,g=h.length;m+=`${f}: ${g}D ${g>0?h:""} `}}console.log(`%c${c}	%c${i}	%c${l}D ${p}	%c${u}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function bb(r,t,e){let o={},n={};for(let c=0;c<t.length;c++)o[t[c].id]=!0;for(let c=0;c<r.length;c++){let l=r[c],u=l.inputs;for(let p in u){let m=u[p],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){l.outputs.forEach(h=>o[h.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let c=r.length-1;c>=0;c--){let l=r[c],u=l.inputs;for(let p=0;p<l.outputs.length;p++)if(s[l.outputs[p].id]){for(let m in u)s[u[m].id]=!0,a[l.id]=!0;break}}let i=[];for(let c=0;c<r.length;c++){let l=r[c];if(n[l.id]&&a[l.id]){let u={};for(let m in l.inputs){let f=l.inputs[m];o[f.id]&&(u[m]=f)}let p=Object.assign({},l);p.inputs=u,p.outputs=l.outputs,i.push(p)}}return i}function vb(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(c=>{let l=r[c.id];l!=null?a.push(l):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let c in s.inputs){if(!(c in i))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(i)}.`);let l=e(()=>i[c]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${l.dtype}'`);let u=s.inputs[c];if(!Le(l.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${l.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=l;else{let p=r[u.id];r[u.id]=o(p,l),p.dispose()}}}}var wb=20,tl=3,fd=7;function Cb(r,t,e,o){let n=Mr(t),s=z2(r,t,e,n),a=t.length,i=ku(r,t,e,n,s),c=["Tensor"];return o&&(c.push(`  dtype: ${e}`),c.push(`  rank: ${a}`),c.push(`  shape: [${t}]`),c.push("  values:")),c.push(i.map(l=>"    "+l).join(`
`)),c.join(`
`)}function z2(r,t,e,o){let n=Ct(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,c=e==="complex64"?rl(r):r;if(i>1)for(let l=0;l<n/s;l++){let u=l*s;for(let p=0;p<s;p++)a[p]=Math.max(a[p],el(c[u+p],0,e).length)}return a}function el(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(fd))} + ${parseFloat(r[1].toFixed(fd))}j`:Cr(r)?o=`'${r}'`:e==="bool"?o=Sb(r):o=parseFloat(r.toFixed(fd)).toString(),rs(o,t)}function Sb(r){return r===0?"false":"true"}function ku(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],c=t.length;if(c===0){if(e==="complex64"){let h=rl(r);return[el(h[0],0,e)]}return e==="bool"?[Sb(r[0])]:[r[0].toString()]}if(c===1){if(i>wb){let g=tl*a,x=Array.from(r.slice(0,g)),b=Array.from(r.slice((i-tl)*a,i*a));return e==="complex64"&&(x=rl(x),b=rl(b)),["["+x.map((C,S)=>el(C,n[S],e)).join(", ")+", ..., "+b.map((C,S)=>el(C,n[i-tl+S],e)).join(", ")+"]"]}return["["+(e==="complex64"?rl(r):Array.from(r)).map((g,x)=>el(g,n[x],e)).join(", ")+"]"]}let l=t.slice(1),u=o.slice(1),p=o[0]*a,m=[];if(i>wb){for(let h=0;h<tl;h++){let g=h*p,x=g+p;m.push(...ku(r.slice(g,x),l,e,u,n,!1))}m.push("...");for(let h=i-tl;h<i;h++){let g=h*p,x=g+p;m.push(...ku(r.slice(g,x),l,e,u,n,h===i-1))}}else for(let h=0;h<i;h++){let g=h*p,x=g+p;m.push(...ku(r.slice(g,x),l,e,u,n,h===i-1))}let f=c===2?",":"";m[0]="["+m[0]+f;for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+f;let d=`,
`;for(let h=2;h<c;h++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function rl(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Rt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Ct(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||ed(e,this.size),this.strides=Mr(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return Tr().makeTensor(this.values,this.shape,this.dtype)}},Tr=null,qi=null,W2=null;function Tb(r){Tr=r}function Nb(r){qi=r}function Ib(r){W2=r}var kt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Ct(t),this.strides=Mr(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return qi.buffer(this.shape,this.dtype,t)}bufferSync(){return qi.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return es(this.shape,t,this.dtype==="complex64")}arraySync(){return es(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=Tr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>Ki(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),Tr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=Tr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Ki(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await Tr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(Tr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return qi.print(this,t)}clone(){return this.throwIfDisposed(),qi.clone(this)}toString(t=!1){let e=this.dataSync();return Cb(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),qi.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),Tr().makeVariable(this,t,e,o)}};Object.defineProperty(kt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function G2(){return Vc("Tensor",()=>kt)}G2();var Vr=class extends kt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Le(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);Tr().disposeTensor(this),this.dataId=t.dataId,Tr().incRef(this,null)}dispose(){Tr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Vr,Symbol.hasInstance,{value:r=>r instanceof kt&&r.assign!=null&&r.assign instanceof Function});var bd={};Nt(bd,{assertTypesMatch:()=>yd,getTensorsInContainer:()=>ol,isTensorInList:()=>H2,makeTypesMatch:()=>gt});var Eu;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Eu||(Eu={}));var dd;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(dd||(dd={}));var hd;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(hd||(hd={}));var gd;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(gd||(gd={}));var xd;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(xd||(xd={}));var U2={float32:gd,int32:dd,bool:hd,complex64:xd};function Yt(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return U2[r][t]}function Dn(r){return Yt(r,"int32")}function gt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Yt(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function yd(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function H2(r,t){return t.some(e=>e.id===r.id)}function ol(r){let t=[];return kb(r,t,new Set),t}function kb(r,t,e){if(r==null)return;if(r instanceof kt){t.push(r);return}if(!K2(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),kb(s,t,e))}}function K2(r){return Array.isArray(r)||typeof r=="object"}function vd(r){return r.kernelName!=null}var $u=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},nl=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new $u}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Br(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Iu(this.backendInstance),!0}setupRegisteredKernels(){Zc(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Zc(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Pr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Br(`Initialization of backend ${t} failed`),Br(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Br(`Initialization of backend ${t} failed`),Br(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=I.runKernel(po,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",c={x:a},l={dtype:i};return I.runKernel(uo,c,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(zi(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(c=>{s+=c.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let c,l=vd(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(vd(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=zi(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();c=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let C=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,C);let S=C.map(k=>k.rank!=null?k:this.makeTensorFromTensorInfo(k));if(n){let k=this.getTensorsForGradient(d,h,S);o=this.saveTensorsForBackwardMode(k)}return S}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};i=()=>{let g=this.backend.numDataIds();c=this.tidy(()=>d(this.backend,h));let x=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,g,x),x}}let{inputs:u,attrs:p}=t,m=vd(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(l,u,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,u,e,m,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(c)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=Su(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(l=>e[l])):i=s.map(l=>e[l]);let c=o.filter((l,u)=>a[u]);return i.concat(c)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&Cr(t[0])&&(s=t.map(c=>_n(c)));let a=n.write(s,e,o),i=new kt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let c=this.state.tensorInfo.get(a),l=nd(s);this.state.numBytes+=l-c.bytes,c.bytes=l}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new kt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Vr(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*bu(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Vr||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*bu(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},c=Su(t);c!=null&&(n=c.gradFunc),n!=null&&(i.gradient=l=>(l=l.map((u,p)=>{if(u==null){let m=o[p],f=$i(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(l.length>1?l:l[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=ol(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof kt,()=>"The result y returned by f() must be a tensor.");let a=bb(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??q2(s.shape),vb(i,a,l=>this.tidy(l),X2);let c=e.map(l=>i[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let u of l.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(t){return E(Lr(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof kt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,c)=>{n[c]=i});let s=(i,c)=>(o=t(...e,c),E(o.value instanceof kt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(Lr(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,c)=>{let l=o.gradFunc(i,c),u=Array.isArray(l)?l:[l];E(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(u.every(m=>m instanceof kt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Xa(),o=await this.backend.time(t);return o.wallMs=Xa()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new $u;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};nl.nextTensorId=0;nl.nextVariableId=0;function q2(r){let t=Lc(Ct(r),"float32");return I.makeTensor(t,r,"float32")}function wd(){let r=ad();if(r._tfengine==null){let t=new Ri(r);r._tfengine=new nl(t)}return ob(r._tfengine.ENV),Tb(()=>r._tfengine),r._tfengine}var I=wd();function X2(r,t){let e={a:r,b:t};return I.runKernel("Add",e)}var ho={};Nt(ho,{isBrowser:()=>Sd,isMobile:()=>Q2,mockIsMobile:()=>Y2});function j2(){return typeof navigator<"u"&&navigator!=null}var Cd;function Y2(r){Cd=r}function Q2(r){if(Cd!==void 0)return Cd;if(r||j2()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Sd(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Ve=D();Ve.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Ve.registerFlag("IS_BROWSER",()=>Sd());Ve.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Ve.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Ve.registerFlag("PROD",()=>!1);Ve.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Ve.getBool("DEBUG"));Ve.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Ve.registerFlag("IS_TEST",()=>!1);Ve.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);Ve.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Ve.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);Ve.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Ve.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function he(r,t){let e=r;if(oe(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||oe(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&D().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&$b(r,o,[]),o}function $b(r,t,e){if(e=e||[],!Array.isArray(r)&&!oe(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)$b(r[n],o,e.concat(n))}function Eb(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function w(r,t,e,o="numeric"){if(r instanceof kt)return Eb(o,r.dtype,t,e),r;let n=ki(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),Eb(o,n,t,e),r==null||!oe(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let c=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${c}'`)}let s=he(r,n);!oe(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Hi(r,n):wr(r,[],!0);return I.makeTensor(i,s,n)}function go(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>w(s,`${t}[${a}]`,e,o))}var Ru="__op";function T(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Ru;let n=(...s)=>{I.startScope(e);try{let a=o(...s);return Bc(a)&&console.error("Cannot return a Promise inside of tidy."),I.endScope(a),a}catch(a){throw I.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function Z2(r,t){let e=w(r,"real","complex"),o=w(t,"imag","complex");Lt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return I.runKernel(fs,n)}var ke=T({complex_:Z2});function Ee(r,t,e,o){if(o==null&&(o=ki(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!oe(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Mc(t);let n=Ct(t),s=Ct(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],c=a===e.length-1?i!==Ct(t.slice(a)):!0;E(e[a]===t[a]||!c,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!oe(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Hi(r,o):wr(r,[],!0),I.makeTensor(r,t,o)}function pe(r,t,e){let o=he(r,e);return Ee(r,t,o,e)}var sl={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Au=4;async function Ab(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],c=Array.isArray(r)?r[a].tensor:r[i];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${c.dtype}`);let l={name:i,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){let u=new Promise(async p=>{let m=await c.bytes(),f=m.reduce((g,x)=>g+x.length,0)+Au*m.length,d=new Uint8Array(f),h=0;for(let g=0;g<m.length;g++){let x=m[g],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,h),h+=Au,d.set(x,h),h+=x.length}p(d)});o.push(u)}else o.push(c.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(o);return{data:J2(s),specs:e}}function Fu(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,c=s.shape,l=Ct(c),u;if("quantization"in s){let p=s.quantization;if(p.dtype==="uint8"||p.dtype==="uint16"){if(!("min"in p&&"scale"in p))throw new Error(`Weight ${s.name} with quantization ${p.dtype} doesn't have corresponding metadata min and scale.`)}else if(p.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${p.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${p.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=sl[p.dtype],f=r.slice(n,n+l*m),d=p.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(p.dtype==="uint8"||p.dtype==="uint16"){u=new Float32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];u[h]=g*p.scale+p.min}}else if(p.dtype==="float16")o===void 0&&(o=oR()),u=o(d);else throw new Error(`Unsupported quantization type ${p.dtype} for weight type float32.`);else if(i==="int32"){if(p.dtype!=="uint8"&&p.dtype!=="uint16")throw new Error(`Unsupported quantization type ${p.dtype} for weight type int32.`);u=new Int32Array(d.length);for(let h=0;h<d.length;h++){let g=d[h];u[h]=Math.round(g*p.scale+p.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*m}else if(i==="string"){let p=Ct(s.shape);u=[];for(let m=0;m<p;m++){let f=new Uint32Array(r.slice(n,n+Au))[0];n+=Au;let d=new Uint8Array(r.slice(n,n+f));u.push(d),n+=f}}else{let p=sl[i],m=r.slice(n,n+l*p);if(i==="float32")u=new Float32Array(m);else if(i==="int32")u=new Int32Array(m);else if(i==="bool")u=new Uint8Array(m);else if(i==="complex64"){u=new Float32Array(m);let f=new Float32Array(u.length/2),d=new Float32Array(u.length/2);for(let x=0;x<f.length;x++)f[x]=u[x*2],d[x]=u[x*2+1];let h=pe(f,c,"float32"),g=pe(d,c,"float32");e[a]=ke(h,g),h.dispose(),g.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*p}i!=="complex64"&&(e[a]=pe(u,c,i))}return e}function J2(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Td=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Rb(r){return Td?Buffer.byteLength(r):new Blob([r]).size}function Fb(r){if(Td)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function _b(r){if(Td){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function Xi(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function Nd(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function _u(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Id(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function ji(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Id(r,e,o)}function zr(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:Rb(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:Rb(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Du(r){let t=[];for(let e of r)t.push(...e.weights);return t}function tR(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function eR(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function rR(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function oR(){let r=tR(),t=eR(),e=rR();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],c=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=c}return new Float32Array(n)}}var ie=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},Db=r=>ie.registerSaveRouter(r),Ob=r=>ie.registerLoadRouter(r),Pb=r=>ie.getSaveHandlers(r),Lb=(r,t)=>ie.getLoadHandlers(r,t);var kd="tensorflowjs",Ed=1,ja="models_store",On="model_info_store";function Mb(){if(!D().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function $d(r){let t=r.result;t.createObjectStore(ja,{keyPath:"modelPath"}),t.createObjectStore(On,{keyPath:"modelPath"})}var Wr=class{constructor(t){if(this.indexedDB=Mb(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(kd,Ed);s.onupgradeneeded=()=>$d(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(ja,"readonly"),l=i.objectStore(ja).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(l.result.modelArtifacts)},l.onerror=u=>(a.close(),n(l.error)),i.oncomplete=()=>a.close()}else{let i=zr(e),c=a.transaction(On,"readwrite"),l=c.objectStore(On),u=l.put({modelPath:this.modelPath,modelArtifactsInfo:i}),p;u.onsuccess=()=>{p=a.transaction(ja,"readwrite");let f=p.objectStore(ja).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{l=c.objectStore(On);let h=l.delete(this.modelPath);h.onsuccess=()=>(a.close(),n(f.error)),h.onerror=g=>(a.close(),n(f.error))}},u.onerror=m=>(a.close(),n(u.error)),c.oncomplete=()=>{p==null?a.close():p.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};Wr.URL_SCHEME="indexeddb://";var Bb=r=>D().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Wr.URL_SCHEME)?nR(r.slice(Wr.URL_SCHEME.length)):null;ie.registerSaveRouter(Bb);ie.registerLoadRouter(Bb);function nR(r){return new Wr(r)}function sR(r){return r.startsWith(Wr.URL_SCHEME)?r.slice(Wr.URL_SCHEME.length):r}var Ou=class{constructor(){this.indexedDB=Mb()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(kd,Ed);o.onupgradeneeded=()=>$d(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(On,"readonly"),i=s.objectStore(On).getAll();i.onsuccess=()=>{let c={};for(let l of i.result)c[l.modelPath]=l.modelArtifactsInfo;t(c)},i.onerror=c=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=sR(t),new Promise((e,o)=>{let n=this.indexedDB.open(kd,Ed);n.onupgradeneeded=()=>$d(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(On,"readwrite"),i=a.objectStore(On),c=i.get(t),l;c.onsuccess=()=>{if(c.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=i.delete(t),p=()=>{l=s.transaction(ja,"readwrite");let f=l.objectStore(ja).delete(t);f.onsuccess=()=>e(c.result.modelArtifactsInfo),f.onerror=d=>o(c.error)};u.onsuccess=p,u.onerror=m=>(p(),s.close(),o(c.error))}},c.onerror=u=>(s.close(),o(c.error)),a.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var xo="/",Yi="tensorflowjs_models",Vb="info",aR="model_topology",iR="weight_specs",cR="weight_data",lR="model_metadata";function zb(r){return{info:[Yi,r,Vb].join(xo),topology:[Yi,r,aR].join(xo),weightSpecs:[Yi,r,iR].join(xo),weightData:[Yi,r,cR].join(xo),modelMetadata:[Yi,r,lR].join(xo)}}function Wb(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function uR(r){let t=r.split(xo);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(xo)}function pR(r){return r.startsWith(Gr.URL_SCHEME)?r.slice(Gr.URL_SCHEME.length):r}var Gr=class{constructor(t){if(!D().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=zb(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=zr(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Fb(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw Wb(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=_b(a),e}};Gr.URL_SCHEME="localstorage://";var Gb=r=>D().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Gr.URL_SCHEME)?mR(r.slice(Gr.URL_SCHEME.length)):null;ie.registerSaveRouter(Gb);ie.registerLoadRouter(Gb);function mR(r){return new Gr(r)}var Pu=class{constructor(){E(D().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=Yi+xo,o=xo+Vb;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=uR(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=pR(t);let e=zb(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return Wb(e),o}};var Qi="://",Nr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Qi)&&(t=t.slice(0,t.indexOf(Qi))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Lu(r){if(r.indexOf(Qi)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Nr.getSchemes().join(",")}`);return{scheme:r.split(Qi)[0],path:r.split(Qi)[1]}}async function Ub(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=ie.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=ie.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Lu(r).scheme,c=Lu(r).path,l=i===Lu(r).scheme,u=await n.load();e&&l&&await Nr.getManager(i).removeModel(c);let p=await a.save(u);return e&&!l&&await Nr.getManager(i).removeModel(c),p.modelArtifactsInfo}async function Hb(){let r=Nr.getSchemes(),t={};for(let e of r){let o=await Nr.getManager(e).listModels();for(let n in o){let s=e+Qi+n;t[s]=o[n]}}return t}async function Kb(r){let t=Lu(r);return Nr.getManager(t.scheme).removeModel(t.path)}async function qb(r,t){return Ub(r,t,!1)}async function Xb(r,t){return Ub(r,t,!0)}var Rd=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!D().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(D().get("IS_BROWSER")){D().setPlatform("browser",new Rd);try{Nr.registerManager(Gr.URL_SCHEME,new Pu)}catch{}try{Nr.registerManager(Wr.URL_SCHEME,new Ou)}catch{}}var fR={importFetch:()=>jb()},Ad;var Fd=class{constructor(){this.util=Yb(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return D().global.fetch!=null?D().global.fetch(t,e):(Ad==null&&(Ad=fR.importFetch()),Ad(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};D().get("IS_NODE")&&!D().get("IS_BROWSER")&&D().setPlatform("node",new Fd);function rt(r,t="float32",e){return t=t||"float32",Mc(r),new Rt(r,t,e)}function dR(r,t){let e=w(r,"x","cast");if(!od(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return I.runKernel(uo,o,n)}var ht=T({cast_:dR});function hR(r){let e={x:w(r,"x","clone","string_or_numeric")};return I.runKernel(po,e)}var Fe=T({clone_:hR});function al(r,t=!1){console.log(r.toString(t))}wd();var gR={buffer:rt,cast:ht,clone:Fe,print:al};Nb(gR);var Ji={};Nt(Ji,{browserFiles:()=>Zb,browserHTTPRequest:()=>e0,concatenateArrayBuffers:()=>Xi,copyModel:()=>qb,decodeWeights:()=>Fu,encodeWeights:()=>Ab,fromMemory:()=>r0,fromMemorySync:()=>Md,getLoadHandlers:()=>Lb,getModelArtifactsForJSON:()=>ji,getModelArtifactsForJSONSync:()=>Id,getModelArtifactsInfoForJSON:()=>zr,getSaveHandlers:()=>Pb,getWeightSpecs:()=>Du,http:()=>Bu,isHTTPScheme:()=>Mu,listModels:()=>Hb,loadWeights:()=>Jb,moveModel:()=>Xb,registerLoadRouter:()=>Ob,registerSaveRouter:()=>Db,removeModel:()=>Kb,weightsLoaderFactory:()=>Pd,withSaveHandler:()=>o0,withSaveHandlerSync:()=>n0});var xR="model",yR=".json",bR=".weights.bin";function Qb(r){return new Promise(t=>setTimeout(t)).then(r)}var Zi=class r{constructor(t){if(!D().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=xR),this.modelJsonFileName=t+yR,this.weightDataFileName=t+bR}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=_u(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await Qb(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await Qb(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:zr(t)}}}};Zi.URL_SCHEME="downloads://";var _d=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let c=ji(s,l=>this.loadWeights(l));t(c)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,Xi(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Nd(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=Nd(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},vR=r=>D().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Zi.URL_SCHEME)?wR(r.slice(Zi.URL_SCHEME.length)):null;ie.registerSaveRouter(vR);function wR(r="model"){return new Zi(r)}function Zb(r){return new _d(r)}function Dd(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=c=>(c.then(l=>{let u=e+ ++n/r.length*(o-e);return t(u),l}),c);function a(c){E(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function i(c,l){E(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),E(l>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${l}`)}return Promise.all(r.map(s))}async function Od(r,t){t==null&&(t={});let e=t.fetchFunc==null?D().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await Dd(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(i):await Dd(i,t.onProgress,.5,1)}async function Jb(r,t="",e,o){return Pd(a=>Od(a,{requestInit:o}))(r,t,e)}function Pd(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let h=0;f.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,b=sl[x]*Ct(g.shape),C=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:b})};o!=null?o.forEach((S,k)=>{S===g.name&&(C(),a[k]=!0)}):C(),i.push(g.name),h+=b})}),!a.every(f=>f)){let f=o.filter((d,h)=>!a[h]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let c=n.reduce((f,d,h)=>(d&&f.push(h),f),[]),l=[];c.forEach(f=>{t[f].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;l.push(h)})});let u=await r(l),p={},m=0;return c.forEach(f=>{let d=t[f].paths.length,h=0;for(let S=0;S<d;S++)h+=u[m+S].byteLength;let g=new ArrayBuffer(h),x=new Uint8Array(g),b=0;for(let S=0;S<d;S++){let k=new Uint8Array(u[m+S]);x.set(k,b),b+=k.byteLength}s[f].forEach(S=>{let k=g.slice(S.groupOffset,S.groupOffset+S.sizeBytes),$=Fu(k,[S.manifestEntry]);for(let R in $)p[R]=$[R]}),m+=d}),p}}var CR="application/octet-stream",SR="application/json",il=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=D().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=_u(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:SR}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:CR}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:zr(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return ji(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=TR(e),s=this.weightPathPrefix||o,a=Du(t),i=[],c=[];for(let u of t)for(let p of u.paths)this.weightUrlConverter!=null?c.push(this.weightUrlConverter(p)):i.push(s+p+n);this.weightUrlConverter&&i.push(...await Promise.all(c));let l=await Od(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,Xi(l)]}};il.URL_SCHEME_REGEX=/^https?:\/\//;function TR(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function Mu(r){return r.match(il.URL_SCHEME_REGEX)!=null}var t0=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>Mu(o)):e=Mu(r),e)return Bu(r,t)}return null};ie.registerSaveRouter(t0);ie.registerLoadRouter(t0);function Bu(r,t){return new il(r,t)}function e0(r,t){return Bu(r,t)}var cl=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Vu=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Ld=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function r0(r,t,e,o){let n=arguments;return new Ld(Md(...n))}function Md(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new cl(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new cl({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new cl({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function o0(r){return new Vu(r)}function n0(r){return new Vu(r)}var zd={};Nt(zd,{confusionMatrix:()=>a0});function NR(r,t,e=!1,o=!1){let n=w(r,"a","matMul"),s=w(t,"b","matMul");[n,s]=gt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return I.runKernel(ls,a,i)}var vt=T({matMul_:NR});function IR(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:w(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return I.runKernel(na,a,i)}var Pn=T({oneHot_:IR});function kR(){D().set("PROD",!0)}function ER(){D().set("DEBUG",!0)}function $R(){D().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function s0(r){D().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Ib(s0);function RR(){I.disposeVariables()}function ze(){return I}function AR(){return I.memory()}function FR(r){return I.profile(r)}function it(r,t){return I.tidy(r,t)}function Zt(r){ol(r).forEach(e=>e.dispose())}function We(r){return I.keep(r)}function _R(r){return I.time(r)}function DR(r){return I.setBackend(r)}function OR(){return I.ready()}function Bd(){return I.backendName}function PR(r){I.removeBackend(r)}function LR(r){return I.findBackend(r)}function MR(r){return I.findBackendFactory(r)}function ll(r,t,e=1){return I.registerBackend(r,t,e)}function Vd(){return I.backend}function BR(r,t){D().setPlatform(r,t)}function VR(r){let e={input:w(r,"input","imag")};return I.runKernel(Gs,e)}var yo=T({imag_:VR});function zR(r){let e={x:w(r,"x","neg")};return I.runKernel("Neg",e)}var ve=T({neg_:zR});function WR(r){let e={input:w(r,"input","real")};return I.runKernel(fa,e)}var Ur=T({real_:WR});function GR(r,t,e){let o=w(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?it(()=>{let a=Ur(o),i=yo(o);return a=I.runKernel(fo,{x:a},s),i=I.runKernel(fo,{x:i},s),e&&(i=ve(i)),ke(a,i)}):I.runKernel(fo,n,s)}var Ya=T({transpose_:GR});function UR(r,t,e){let o=w(r,"labels","confusionMatrix"),n=w(t,"predictions","confusionMatrix");E(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),E(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),E(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),E(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),E(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=Pn(ht(o,"int32"),e),a=Pn(ht(n,"int32"),e),i=Ya(s),c=vt(i,a);return ht(c,"int32")}var a0=T({confusionMatrix_:UR});var Ir={};Nt(Ir,{assertAndGetBroadcastShape:()=>Et,getBroadcastDims:()=>i0,getReductionAxes:()=>zu});function i0(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function zu(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Et(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}var pl={};Nt(pl,{fromPixels:()=>QR,fromPixelsAsync:()=>jR,toPixels:()=>YR});function ul(r,t,e){if(Qe(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=he(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ee(r,t,o,e)}var Qa;function c0(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(zi(Bi,I.backendName)!=null){let d={pixels:r},h={numChannels:t};return I.runKernel(Bi,d,h)}let[l,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(a)p=r.getContext("2d").getImageData(0,0,l,u).data;else if(o||e)p=r.data;else if(s||n||i){if(Qa==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Qa=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Qa=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Qa.canvas.width=l,Qa.canvas.height=u,Qa.drawImage(r,0,0,l,u),p=Qa.getImageData(0,0,l,u).data}let m;if(t===4)m=new Int32Array(p);else{let d=l*u;m=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)m[h*t+g]=p[h*4+g]}return ul(m,[u,l,t],"int32")}function HR(r){return r!=null&&r.data instanceof Uint8Array}function KR(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function qR(r){return r!=null&&r.width!==0&&r.height!==0}function XR(r){return KR()&&!(r instanceof ImageBitmap)&&qR(r)&&!HR(r)}async function jR(r,t=3){let e=null;if(D().getBool("WRAP_TO_IMAGEBITMAP")&&XR(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return c0(e,t)}async function YR(r,t){let e=w(r,"img","toPixels");if(!(r instanceof kt)){let l=e;e=ht(l,"int32"),l.dispose()}if(e.rank!==2&&e.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${e.rank}.`);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2];if(s>4||s===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${s}`);if(e.dtype!=="float32"&&e.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${e.dtype}. Please use float32 or int32 tensors.`);let a=await e.data(),i=e.dtype==="float32"?255:1,c=new Uint8ClampedArray(n*o*4);for(let l=0;l<o*n;++l){let u=[0,0,0,255];for(let m=0;m<s;m++){let f=a[l*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(u[0]=f*i,u[1]=f*i,u[2]=f*i):u[m]=f*i}let p=l*4;c[p+0]=Math.round(u[0]),c[p+1]=Math.round(u[1]),c[p+2]=Math.round(u[2]),c[p+3]=Math.round(u[3])}if(t!=null){t.width=n,t.height=o;let l=t.getContext("2d"),u=new ImageData(c,n,o);l.putImageData(u,0,0)}return e!==r&&e.dispose(),c}var QR=T({fromPixels_:c0});var Wd={};Nt(Wd,{prepareAndValidate:()=>l0});function l0(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Ct(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let p=0;p<n.length-1;++p)a*=n[p];let i=r.shape,c=n.slice();c.pop();let l=1;for(let p=s;p<e;++p)l*=i[p],c.push(i[p]);let u=[...Mr(r.shape).map(p=>p/l),1].slice(0,s);return[c,a,l,u]}var Gu={};Nt(Gu,{calculateShapes:()=>u0,validateInput:()=>Wu,validateUpdateShape:()=>Gd});function Gd(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function Wu(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Gd(e,t,r)}function u0(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let p=n;p<s;++p)a*=e[p];let i=n<1?1:n,c=Ct(t.shape)/i,l=[...Mr(e.slice(0,n)),1],u=Ct(e);return{sliceRank:n,numUpdates:c,sliceSize:a,strides:l,outputSize:u}}var ne={};Nt(ne,{assertParamsValid:()=>JR,computeFlatOffset:()=>nA,computeOutShape:()=>eA,getNormalizedAxes:()=>rA,isSliceContinous:()=>oA,maskToAxes:()=>tA,parseSliceParams:()=>sA,sliceInfo:()=>aA,startForAxis:()=>y0,startIndicesWithElidedDims:()=>h0,stopForAxis:()=>b0,stopIndicesWithElidedDims:()=>g0,stridesForAxis:()=>x0,stridesWithElidedDims:()=>m0});var Ud=-2,ZR=-1;function JR(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function tA(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function eA(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function m0(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function f0(r,t,e){return e<=r?e:e-(t-1)}function d0(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function rA(r,t,e,o,n,s,a,i,c){let l=r.length,u=new Array(l),p=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],d=e+1;u=h0(a,f,d,o,r),p=g0(i,f,d,n,r),m=m0(s,f,d,r)}else for(let f=0;f<l;f++)u[f]=y0(a,o,s,r,f,c),p[f]=b0(i,n,s,r,f,c),m[f]=x0(s,f,c);return{begin:u,end:p,strides:m}}function h0(r,t,e,o,n){let s=[...n],a=d0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let c=f0(t,e,i),l=o[c];r&1<<c&&(l=0),s[i]=l}return s}function g0(r,t,e,o,n){let s=[...n],a=d0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let c=f0(t,e,i),l=o[c];r&1<<c&&(l=Number.MAX_SAFE_INTEGER),s[i]=l}for(let i=0;i<s.length;i++){let c=n[i];s[i]<0&&(s[i]+=c),s[i]=Ii(0,s[i],n[i])}return s}function x0(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function y0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),a=Ii(0,a,c-1),a}function b0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),i>0?a=Ii(0,a,c):a=Ii(-1,a,c-1),a}function oA(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function nA(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function sA(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function aA(r,t,e,o,n,s,a,i,c){let l;if(o==null?(l=new Array(t.length),l.fill(1)):l=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};for(let C=0;C<p.dims;C++)u&&(1<<C&i)!==0&&p.numAddAxisAfterEllipsis++,1<<C&a&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};iA(p,m);let f=!0,d=!0,h=!0,g=[],x=[];for(let C=0;C<r.length;++C){if(m.strides[C]===0)throw Error(`strides[${C}] must be non-zero`);let S=!!(m.shrinkAxisMask&1<<C),k=r[C];if(k===-1){g.push(S?1:-1);continue}let $=[m.beginMask&1<<C,m.endMask&1<<C],R=[m.strides[C]>0?0:-1,m.strides[C]>0?k:k-1];if(S&&m.strides[C]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[C]===1;let A=!!(m.beginMask&1<<C&&m.endMask&1<<C);if(m.beginValid&&m.endValid){if(S){let L=m.begin[C]<0?k+m.begin[C]:m.begin[C];if(m.begin[C]=L,m.end[C]=m.begin[C]+1,L<0||L>=k)throw Error(`slice index ${m.begin[C]} of dimension ${C} out of bounds.`)}else m.begin[C]=p0(m.begin[C],0,m.strides[C],k,$,R),m.end[C]=p0(m.end[C],1,m.strides[C],k,$,R);let O=m.strides[C]===1&&m.begin[C]===0&&m.end[C]===k;f=f&&O,d=d&&(C===0&&m.strides[C]===1||O)}else f=f&&m.strides[C]===1&&A,d=d&&(C===0&&m.strides[C]===1||A);let F,_=!1;if(m.beginValid&&m.endValid?(F=m.end[C]-m.begin[C],_=!0):S?(F=1,_=!0):A&&k>=0&&(m.strides[C]<0?F=-k:F=k,_=!0),_){let O;F===0||F<0!=m.strides[C]<0?O=0:O=Math.trunc(F/m.strides[C])+(F%m.strides[C]!==0?1:0),g.push(O)}else g.push(-1)}for(let C=0;C<m.finalShapeGatherIndices.length;++C){let S=m.finalShapeGatherIndices[C];S>=0?x.push(g[S]):S===Ud&&x.push(1)}return{finalShapeSparse:x.filter((C,S)=>m.finalShapeGatherIndices[S]!==Ud),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function iA(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Ud),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(ZR),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function p0(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var Hd={};Nt(Hd,{Serializable:()=>ml,SerializationMap:()=>Uu,registerClass:()=>_e});var ml=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},Uu=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function _e(r){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),Uu.register(r)}var jd={};Nt(jd,{TEST_EPSILON_FLOAT16:()=>v0,createVideoElement:()=>hA,encodeStrings:()=>w0,expectArrayBuffersEqual:()=>dA,expectArraysClose:()=>lA,expectArraysEqual:()=>pA,expectNumbersClose:()=>mA,expectPromiseToFail:()=>uA,expectValuesInRange:()=>fA,play:()=>gA,testEpsilon:()=>qd});var cA=.001,v0=.1;function lA(r,t,e){return e==null&&(e=qd()),Kd(r,t,(o,n)=>Xd(o,n,e))}function qd(){return I.backend.floatPrecision()===32?cA:v0}function Kd(r,t,e){let o=!0;if((oe(r)||oe(t))&&(o=!1),oe(r)&&oe(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=he(r),i=he(t);if(!Le(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=oe(r)?r:wr(r),s=oe(t)?t:wr(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],c=s[a];if(!e(i,c))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${c}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function uA(r,t){r().then(()=>t.fail(),()=>t()),typeof expect<"u"&&expect().nothing()}function pA(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return Cr(r)||Cr(r[0])||Cr(t)||Cr(t[0])?Kd(r,e,(o,n)=>o==n):Kd(r,t,(o,n)=>Xd(o,n,0))}function mA(r,t,e){if(e==null&&(e=qd()),!Xd(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect<"u"&&expect().nothing()}function Xd(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function fA(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function dA(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function w0(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?w0(e):r[t]=_n(e)}return r}function hA(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function gA(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var C0="3.21.0";function xA(r,t){let e=w(r,"a","add"),o=w(t,"b","add");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel("Add",n)}var et=T({add_:xA});function yA(r,t){let e=w(r,"a","floorDiv"),o=w(t,"b","floorDiv");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel(Zo,n)}var fl=T({floorDiv_:yA});function bA(r,t){let e=w(r,"a","div"),o=w(t,"b","div");if([e,o]=gt(e,o),e.dtype==="int32"&&o.dtype==="int32")return fl(e,o);let n={a:e,b:o},s={};return I.runKernel(Xo,n,s)}var yt=T({div_:bA});function vA(r,t){let e=w(r,"a","mul"),o=w(t,"b","mul");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel(fn,n)}var q=T({mul_:vA});function wA(r){let t=w(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return I.runKernel(ds,e)}else{let e={x:t};return I.runKernel("Abs",e)}}var ce=T({abs_:wA});function CA(r){let e={x:w(r,"x","acos")};return I.runKernel(Mo,e)}var Yd=T({acos_:CA});function SA(r){let e={x:w(r,"x","acosh")};return I.runKernel(Bo,e)}var Qd=T({acosh_:SA});function TA(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>w(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Le(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return I.runKernel(ns,o)}var Zd=T({addN_:TA});function NA(r,t=null,e=!1){let n={x:w(r,"x","all","bool")},s={axis:t,keepDims:e};return I.runKernel("All",n,s)}var Jd=T({all_:NA});function IA(r,t=null,e=!1){let n={x:w(r,"x","any","bool")},s={axis:t,keepDims:e};return I.runKernel("Any",n,s)}var th=T({any_:IA});function kA(r,t=0){let o={x:w(r,"x","argMax")},n={axis:t};return I.runKernel(ss,o,n)}var dl=T({argMax_:kA});function EA(r,t=0){let o={x:w(r,"x","argMin")},n={axis:t};return I.runKernel(as,o,n)}var eh=T({argMin_:EA});function $A(r){let e={x:w(r,"x","asin")};return I.runKernel(Vo,e)}var rh=T({asin_:$A});function RA(r){let e={x:w(r,"x","asinh")};return I.runKernel(zo,e)}var oh=T({asinh_:RA});function AA(r){let e={x:w(r,"x","atan")};return I.runKernel(Wo,e)}var nh=T({atan_:AA});function FA(r,t){let e=w(r,"a","atan2"),o=w(t,"b","atan2");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel(Uo,n)}var sh=T({atan2_:FA});function _A(r){let e={x:w(r,"x","atanh")};return I.runKernel(Go,e)}var ah=T({atanh_:_A});function DA(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],c=T0(n);return ti(r,i,e,s,o,null,null,c)}function ch(r,t,e,o,n,s,a="channelsLast"){let[i,c]=Hu(t),l;if(a==="channelsLast")l=[i,c,r[3],r[3]];else if(a==="channelsFirst")l=[i,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return ti(r,l,e,o,n,s,!1,a)}function OA(r,t,e,o,n,s,a="NDHWC"){let[i,c,l]=ih(t),u,p;if(a==="NDHWC")p="channelsLast",u=[i,c,l,r[4],r[4]];else if(a==="NCDHW")p="channelsFirst",u=[i,c,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return S0(r,u,e,o,n,!1,p,s)}function ti(r,t,e,o,n,s,a=!1,i="channelsLast"){let[c,l,u,p]=[-1,-1,-1,-1];if(i==="channelsLast")[c,l,u,p]=r;else if(i==="channelsFirst")[c,p,l,u]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[h,g]=Hu(e),[x,b]=Hu(o),C=tc(m,x),S=tc(f,b),{padInfo:k,outHeight:$,outWidth:R}=MA(n,l,u,h,g,C,S,s,i),A=a?d*p:d,F;return i==="channelsFirst"?F=[c,A,$,R]:i==="channelsLast"&&(F=[c,$,R,A]),{batchSize:c,dataFormat:i,inHeight:l,inWidth:u,inChannels:p,outHeight:$,outWidth:R,outChannels:A,padInfo:k,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:f,effectiveFilterHeight:C,effectiveFilterWidth:S,dilationHeight:x,dilationWidth:b,inShape:r,outShape:F,filterShape:t}}function S0(r,t,e,o,n,s=!1,a="channelsLast",i){let[c,l,u,p,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[c,l,u,p,m]=r;else if(a==="channelsFirst")[c,m,l,u,p]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,h,,g]=t,[x,b,C]=ih(e),[S,k,$]=ih(o),R=tc(f,S),A=tc(d,k),F=tc(h,$),{padInfo:_,outDepth:O,outHeight:L,outWidth:M}=BA(n,l,u,p,x,b,C,R,A,F,i),V=s?g*m:g,B;return a==="channelsFirst"?B=[c,V,O,L,M]:a==="channelsLast"&&(B=[c,O,L,M,V]),{batchSize:c,dataFormat:a,inDepth:l,inHeight:u,inWidth:p,inChannels:m,outDepth:O,outHeight:L,outWidth:M,outChannels:V,padInfo:_,strideDepth:x,strideHeight:b,strideWidth:C,filterDepth:f,filterHeight:d,filterWidth:h,effectiveFilterDepth:R,effectiveFilterHeight:A,effectiveFilterWidth:F,dilationDepth:S,dilationHeight:k,dilationWidth:$,inShape:r,outShape:B,filterShape:t}}function PA(r,t,e,o,n){o==null&&(o=lh(r,t,e));let s=r[0],a=r[1],i=Za((s-t+2*o)/e+1,n),c=Za((a-t+2*o)/e+1,n);return[i,c]}function LA(r,t,e,o,n,s){n==null&&(n=lh(r,t,o));let a=r[0],i=r[1],c=r[2],l=Za((a-t+2*n)/o+1,s),u=Za((i-t+2*n)/o+1,s),p=Za((c-t+2*n)/o+1,s);return[l,u,p,e]}function lh(r,t,e,o=1){let n=tc(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function Hu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function ih(r){return typeof r=="number"?[r,r,r]:r}function tc(r,t){return t<=1?r:r+(r-1)*(t-1)}function MA(r,t,e,o,n,s,a,i,c){let l,u,p;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=PA([t,e],s,o,r,i);u=f[0],p=f[1]}else if(r==="same"){u=Math.ceil(t/o),p=Math.ceil(e/n);let m=Math.max(0,(u-1)*o+s-t),f=Math.max(0,(p-1)*n+a-e),d=Math.floor(m/2),h=m-d,g=Math.floor(f/2),x=f-g;l={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=c==="channelsLast"?r[1][0]:r[2][0],f=c==="channelsLast"?r[1][1]:r[2][1],d=c==="channelsLast"?r[2][0]:r[3][0],h=c==="channelsLast"?r[2][1]:r[3][1];l={top:m,bottom:f,left:d,right:h,type:m===0&&f===0&&d===0&&h===0?"VALID":"EXPLICIT"},u=Za((t-s+m+f)/o+1,i),p=Za((e-a+d+h)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outHeight:u,outWidth:p}}function BA(r,t,e,o,n,s,a,i,c,l,u){let p,m,f,d;if(typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=LA([t,e,o,1],i,1,n,r,u);m=g[0],f=g[1],d=g[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let h=(m-1)*n+i-t,g=(f-1)*s+c-e,x=(d-1)*a+l-o,b=Math.floor(h/2),C=h-b,S=Math.floor(g/2),k=g-S,$=Math.floor(x/2),R=x-$;p={top:S,bottom:k,left:$,right:R,front:b,back:C,type:"SAME"}}else if(r==="valid")p={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-c+1)/s),d=Math.ceil((o-l+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function Za(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function Ja(r){let[t,e,o]=Hu(r);return t===1&&e===1&&o===1}function we(r,t){return Ja(r)||Ja(t)}function T0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Jt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(co(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(co(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function VA(r,t){let o={x:w(r,"x","reshape","string_or_numeric")},n={shape:t};return I.runKernel(da,o,n)}var P=T({reshape_:VA});function zA(r,t,e,o,n){let s=w(r,"x","avgPool","float32"),a=1;E(we(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,c=!1;s.rank===3&&(c=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),Jt("avgPool",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=I.runKernel(is,l,u);return p=ht(p,s.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var hl=T({avgPool_:zA});function WA(r,t,e,o,n,s="NDHWC"){let a=w(r,"x","avgPool3d","float32"),i=a,c=!1;a.rank===4&&(c=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("avgPool3d",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=I.runKernel(cs,l,u);return p=ht(p,i.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var uh=T({avgPool3d_:WA});function GA(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=go(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Fe(e[0]);let o=e,n={axis:t};return I.runKernel(hs,o,n)}var Pt=T({concat_:GA});function UA(r){let e={x:w(r,"x","sigmoid","float32")};return I.runKernel(Sn,e)}var Ge=T({sigmoid_:UA});function HA(r,t,e){let o=w(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return I.runKernel(wa,n,s)}var St=T({slice_:HA});function KA(r){let e={x:w(r,"x","tanh","float32")};return I.runKernel(kn,e)}var ec=T({tanh_:KA});function qA(r,t,e,o,n,s){let a=w(r,"forgetBias","basicLSTMCell"),i=w(t,"lstmKernel","basicLSTMCell"),c=w(e,"lstmBias","basicLSTMCell"),l=w(o,"data","basicLSTMCell"),u=w(n,"c","basicLSTMCell"),p=w(s,"h","basicLSTMCell"),m=Pt([l,p],1),f=vt(m,i),d=et(f,c),h=d.shape[0],g=d.shape[1]/4,x=[h,g],b=St(d,[0,0],x),C=St(d,[0,g],x),S=St(d,[0,g*2],x),k=St(d,[0,g*3],x),$=et(q(Ge(b),ec(C)),q(u,Ge(et(a,S)))),R=q(ec($),Ge(k));return[$,R]}var ph=T({basicLSTMCell_:qA});function XA(r,t,e){let o=w(r,"x","batchToSpaceND"),n=t.reduce((i,c)=>i*c);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return I.runKernel(us,s,a)}var gl=T({batchToSpaceND_:XA});function N0(r){let t;return r.rank===0||r.rank===1?t=P(r,[1,1,1,r.size]):r.rank===2?t=P(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function jA(r,t,e,o,n,s){s==null&&(s=.001);let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),c=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let u;o!=null&&(u=w(o,"offset","batchNorm")),E(i.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:N0(a),scale:l,offset:u,mean:i,variance:c},f={varianceEpsilon:s},d=I.runKernel(Bs,m,f);return P(d,a.shape)}var bo=T({batchNorm_:jA});function YA(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),c=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let u;return o!=null&&(u=w(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),bo(a,i,c,u,l,s)}var mh=T({batchNorm2d_:YA});function QA(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),c=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let u;return o!=null&&(u=w(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),bo(a,i,c,u,l,s)}var fh=T({batchNorm3d_:QA});function ZA(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),c=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let u;return o!=null&&(u=w(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),bo(a,i,c,u,l,s)}var dh=T({batchNorm4d_:ZA});function JA(r,t,e){let o=w(r,"x","bincount"),n=w(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return I.runKernel(ps,s,a)}var xl=T({bincount_:JA});function tF(r,t){let e=w(r,"s0","broadcastArgs","int32"),o=w(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return I.runKernel(ms,n)}var hh=T({broadcastArgs_:tF});function eF(r,t){let e=w(r,"broadcastTo","x"),o=e.shape;if(t.some(l=>!(l>0)||l%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=P(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((l,u)=>l>1?u:-1).filter(l=>l>=0).length===0)return Fe(e);let i={x:e},c={reps:s};return I.runKernel(mo,i,c)}var vo=T({broadcastTo_:eF});function rF(r){let e={x:w(r,"x","ceil","float32")};return I.runKernel(Ho,e)}var gh=T({ceil_:rF});function kr(r,t,e){let o={shape:r,value:t,dtype:e};return I.runKernel(Ls,{},o)}function oF(r,t,e){let o=w(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return kr(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return I.runKernel(Ko,n,s)}var xh=T({clipByValue_:oF});function nF(r){return Pt(r,0)}var yh=T({concat1d_:nF});function sF(r,t){return Pt(r,t)}var bh=T({concat2d_:sF});function aF(r,t){return Pt(r,t)}var vh=T({concat3d_:aF});function iF(r,t){return Pt(r,t)}var wh=T({concat4d_:iF});function cF(r,t,e,o,n="NHWC",s=[1,1],a){let i=w(r,"x","conv2d","float32"),c=w(t,"filter","conv2d","float32"),l=i,u=!1;i.rank===3&&(u=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),E(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),Jt("conv2d",o,a);let p=n==="NHWC"?l.shape[3]:l.shape[1];E(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),E(we(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:l,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=I.runKernel(gs,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var wo=T({conv2d_:cF});function lF(r,t,e,o,n="NWC",s=1,a){let i=w(r,"x","conv1d"),c=w(t,"filter","conv1d"),l=i,u=!1;i.rank===2&&(u=!0,l=P(i,[1,i.shape[0],i.shape[1]])),E(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),E(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),Jt("conv1d",o,a),E(l.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${c.shape[1]}.`),E(we(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=P(c,[1,c.shape[0],c.shape[1],c.shape[2]]),m=P(l,[l.shape[0],1,l.shape[1],l.shape[2]]),g=wo(m,p,[1,e],o,"NHWC",[1,s],a);return u?P(g,[g.shape[2],g.shape[3]]):P(g,[g.shape[0],g.shape[2],g.shape[3]])}var Ch=T({conv1d_:lF});function uF(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,c=t,l=!1;t.rank===3&&(l=!0,c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?i[3]:i[1],p=s==="NHWC"?c.shape[3]:c.shape[1];E(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),E(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),Jt("conv2dDerInput",n,a);let m={dy:c,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=I.runKernel(ys,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ku=T({conv2DBackpropInput_:uF});function pF(r,t,e,o,n,s){let a=w(r,"x","conv2dTranspose"),i=w(t,"filter","conv2dTranspose");return Ku(e,a,i,o,n,"NHWC",s)}var Sh=T({conv2dTranspose_:pF});function mF(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=w(r,"x","conv3d"),i=w(t,"filter","conv3d"),c=a,l=!1;a.rank===4&&(l=!0,c=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(c.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(we(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let u={x:c,filter:i},p={strides:e,pad:o,dataFormat:n,dilations:s},m=I.runKernel(bs,u,p);return l?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Th=T({conv3d_:mF});function fF(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let c=s[4],l=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(c===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[3]}.`),E(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let u={dy:a,filter:e},p={pad:n,strides:o,inputShape:s},m=I.runKernel(vs,u,p);return i?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var I0=T({conv3DBackpropInput_:fF});function dF(r,t,e,o,n){let s=w(r,"x","conv3dTranspose"),a=w(t,"filter","conv3dTranspose");return I0(e,s,a,o,n)}var Nh=T({conv3dTranspose_:dF});function hF(r){let e={x:w(r,"x","cos","float32")};return I.runKernel("Cos",e)}var Ih=T({cos_:hF});function gF(r){let e={x:w(r,"x","cosh","float32")};return I.runKernel(qo,e)}var kh=T({cosh_:gF});function xF(r,t=0,e=!1,o=!1){let s={x:w(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return I.runKernel(Cs,s,a)}var Eh=T({cumprod_:xF});function yF(r,t=0,e=!1,o=!1){let s={x:w(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return I.runKernel(Ss,s,a)}var $h=T({cumsum_:yF});function bF(r,t,e,o=!1){let n=w(r,"x","denseBincount"),s=w(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return I.runKernel(Ns,a,i)}var Rh=T({denseBincount_:bF});function vF(r,t,e="NHWC"){let o=w(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},c={blockSize:t,dataFormat:e};return I.runKernel(Is,i,c)}var Ah=T({depthToSpace_:vF});function wF(r,t,e,o,n="NHWC",s=[1,1],a){let i=w(r,"x","depthwiseConv2d","float32"),c=w(t,"filter","depthwiseConv2d","float32"),l=i,u=!1;i.rank===3&&(u=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),E(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let p=n==="NHWC"?l.shape[3]:l.shape[1];E(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),Jt("depthwiseConv2d",o,a);let m={x:l,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=I.runKernel(ks,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var ei=T({depthwiseConv2d_:wF});function CF(r){let e={x:w(r,"x","diag")};return I.runKernel(Rs,e)}var Fh=T({diag_:CF});function SF(r,t,e,o,n=[1,1],s="NHWC"){let a=w(r,"x","dilation2d"),i=w(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=a,l=!1;a.rank===3&&(c=P(a,[1,a.shape[0],a.shape[1],a.shape[2]]),l=!0);let u={x:c,filter:i},p={strides:e,pad:o,dilations:n},m=I.runKernel(As,u,p);return l?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var _h=T({dilation2d_:SF});function TF(r,t){let e=w(r,"a","equal","string_or_numeric"),o=w(t,"b","equal","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(jo,n)}var Ln=T({equal_:TF});function NF(r,t,e){let o=w(t,"a","where"),n=w(e,"b","where"),s=w(r,"condition","where","bool"),a=Et(Et(s.shape,o.shape),n.shape),i=vo(s,a),c=vo(o,a),l=vo(n,a),u={condition:i,t:c,e:l};return I.runKernel(va,u)}var cr=T({where_:NF});function IF(r){let e={x:w(r,"x","zerosLike")};return I.runKernel(Wa,e)}var ee=T({zerosLike_:IF});function kF(r,t){let e=w(r,"a","div"),o=w(t,"b","div");[e,o]=gt(e,o);let n=yt(e,o),s=ee(n),a=Ln(o,s);return cr(a,s,n)}var Dh=T({divNoNan_:kF});function EF(r,t){let e=w(r,"t1","dot"),o=w(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=P(e,[1,-1]),i=P(o,[-1,1]),c=vt(a,i);return P(c,[])}else if(e.rank===1&&o.rank===2){let a=P(e,[1,-1]),i=P(o,[o.shape[0],o.shape[1]]),c=vt(a,i);return P(c,[c.size])}else if(e.rank===2&&o.rank===1){let a=P(o,[-1,1]),i=vt(e,a);return P(i,[i.size])}else{let a=P(o,[o.shape[0],o.shape[1]]);return vt(e,a)}}var Oh=T({dot_:EF});function $F(r,...t){let e=t.map((n,s)=>w(n,`tensors${s}`,"einsum")),o={equation:r};return I.runKernel(Fs,e,o)}var Ph=T({einsum_:$F});function RF(r){let e={x:w(r,"x","elu","float32")};return I.runKernel("Elu",e)}var yl=T({elu_:RF});function AF(r){let t=w(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=ht(t,"float32"));let e={x:t};return I.runKernel("Erf",e)}var Lh=T({erf_:AF});function Mh(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function k0(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function FF(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Co(r,t){let e=t.map(o=>1);return k0(r,e,t)}function _F(r,t,e){E(Mh(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function DF(r,t){if(Mh(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function OF(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function PF(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function MF(r,t=null,e=!1){let n={x:w(r,"x","max")},s={reductionIndices:t,keepDims:e};return I.runKernel("Max",n,s)}var Er=T({max_:MF});function BF(r,t=null,e=!1){let n={x:w(r,"x","min")},s={axis:t,keepDims:e};return I.runKernel("Min",n,s)}var rc=T({min_:BF});function VF(r,t){let e=w(r,"base","pow"),o=w(t,"exp","pow");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel("Pow",n)}var Kr=T({pow_:VF});function st(r,t){if((oe(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&oe(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ee(r,[],[],t)}function zF(r){let e={x:w(r,"x","sqrt","float32")};return I.runKernel(Nn,e)}var $e=T({sqrt_:zF});function WF(r){let t=w(r,"x","square"),e={};return I.runKernel("Square",{x:t},e)}var le=T({square_:WF});function GF(r,t=null,e=!1){let o=w(r,"x","sum");o.dtype==="bool"&&(o=ht(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return I.runKernel("Sum",n,s)}var $t=T({sum_:GF});function UF(r,t="euclidean",e=null,o=!1){r=w(r,"x","norm");let n=E0(r,t,e),s=n.shape;if(o){let a=Lo(e,r.shape);s=Co(n.shape,a)}return P(n,s)}function E0(r,t,e=null){if(r.rank===0)return ce(r);if(r.rank!==1&&e===null)return E0(P(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return $t(ce(r),e);if(t===1/0)return Er(ce(r),e);if(t===-1/0)return rc(ce(r),e);if(t==="euclidean"||t===2)return $e($t(Kr(ce(r),st(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Er($t(ce(r),e[0]),e[1]-1);if(t===1/0)return Er($t(ce(r),e[1]),e[0]);if(t===-1/0)return rc($t(ce(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return $e($t(le(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Mn=T({norm_:UF});function HF(r,t=null,e=!1){return Mn(r,"euclidean",t,e)}var Bh=T({euclideanNorm_:HF});function KF(r){let e={x:w(r,"x","exp")};return I.runKernel("Exp",e)}var Ze=T({exp_:KF});function qF(r,t=0){let e=w(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return I.runKernel(Ps,o,n)}var De=T({expandDims_:qF});function XF(r){let e={x:w(r,"x","expm1")};return I.runKernel(Yo,e)}var Vh=T({expm1_:XF});function jF(r,t){let e=w(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return I.runKernel(mo,o,n)}var So=T({tile_:jF});function YF(r,t,e,o="float32"){t==null&&(t=r);let n=rt([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=P(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return So(De(a,0),[e[0],1,1]);if(e.length===2)return So(De(De(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return So(De(De(De(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var bl=T({eye_:YF});function QF(r){let e={x:w(r,"x","floor","float32")};return I.runKernel(Qo,e)}var vl=T({floor_:QF});function ZF(r,t,e=0,o=0){let n=w(r,"x","gather"),s=w(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return I.runKernel(Vs,a,i)}var wl=T({gather_:ZF});function JF(r,t){let e=w(r,"a","greater","string_or_numeric"),o=w(t,"b","greater","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(Jo,n)}var qr=T({greater_:JF});function t_(r,t){let e=w(r,"a","greaterEqual","string_or_numeric"),o=w(t,"b","greaterEqual","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(tn,n)}var Cl=T({greaterEqual_:t_});function e_(r){let e={x:w(r,"x","isFinite")};return I.runKernel(en,e)}var zh=T({isFinite_:e_});function r_(r){let e={x:w(r,"x","isInf")};return I.runKernel(rn,e)}var Wh=T({isInf_:r_});function o_(r){let e={x:w(r,"x","isNaN")};return I.runKernel(on,e)}var Gh=T({isNaN_:o_});function n_(r,t=.2){let o={x:w(r,"x","leakyRelu")},n={alpha:t};return I.runKernel(Us,o,n)}var Sl=T({leakyRelu_:n_});function s_(r,t){let e=w(r,"a","less","string_or_numeric"),o=w(t,"b","less","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(nn,n)}var Uh=T({less_:s_});function a_(r,t){let e=w(r,"a","lessEqual","string_or_numeric"),o=w(t,"b","lessEqual","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(sn,n)}var ri=T({lessEqual_:a_});function Hh(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return I.runKernel(Hs,{},o)}function i_(r,t=5,e=1,o=1,n=.5){let s=w(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(co(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let c={x:a},l={depthRadius:t,bias:e,alpha:o,beta:n},u=I.runKernel("LRN",c,l);return i?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Kh=T({localResponseNormalization_:i_});function c_(r){let e={x:w(r,"x","log","float32")};return I.runKernel("Log",e)}var Xr=T({log_:c_});function l_(r){let e={x:w(r,"x","log1p")};return I.runKernel(an,e)}var Tl=T({log1p_:l_});function $0(r){return E(Lr(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=w(t,"x","tf.grad","string_or_numeric"),n=e!=null?w(e,"dy","tf.grad"):null;return I.tidy(()=>{let{value:s,grads:a}=I.gradients(()=>r(o),[o],n);return n!=null&&Lt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),Xu(a),a[0]})}}function R0(r){return E(Lr(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{E(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=go(t,"args","tf.grads","string_or_numeric"),n=e!=null?w(e,"dy","tf.grads"):null;return I.tidy(()=>{let{value:s,grads:a}=I.gradients(()=>r(...o),o,n);return n!=null&&Lt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Xu(a),a})}}function A0(r){return E(Lr(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{E(t instanceof kt,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),E(e==null||e instanceof kt,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=I.gradients(()=>r(t),[t],e);return Xu(o),{grad:o[0],value:n}}}function F0(r){return E(Lr(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{E(Array.isArray(t)&&t.every(n=>n instanceof kt),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),E(e==null||e instanceof kt,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=I.gradients(()=>r(...t),t,e);return e!=null&&Lt(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Xu(o.grads),o}}function qu(r,t){E(Lr(r),()=>"The f passed in variableGrads(f) must be a function"),E(t==null||Array.isArray(t)&&t.every(l=>l instanceof Vr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let l in I.registeredVariables)t.push(I.registeredVariables[l])}let o=e?t.filter(l=>!l.trainable):null,n=t.length;t=t.filter(l=>l.trainable),E(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=I.gradients(r,t,null,s);E(i.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let c={};return t.forEach((l,u)=>{i[u]!=null&&(c[l.name]=i[u])}),o?.forEach(l=>c[l.name]=null),{value:a,grads:c}}function Ce(r){return I.customGrad(r)}function Xu(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function u_(r){let e={x:w(r,"x","softplus")};return I.runKernel(Tn,e)}var Nl=T({softplus_:u_});function p_(r){let t=w(r,"x","logSigmoid");return Ce(o=>({value:ve(Nl(ve(o))),gradFunc:a=>q(a,Ge(ve(o)))}))(t)}var qh=T({logSigmoid_:p_});function m_(r,t){let e=w(r,"a","sub"),o=w(t,"b","sub");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel("Sub",n)}var ct=T({sub_:m_});function f_(r,t=-1){let e=w(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Ce((n,s)=>{let i=Er(n,t,!0),c=ct(n,i),l=ct(ht(c,"float32"),Xr($t(Ze(c),t,!0)));return s([l]),{value:l,gradFunc:(p,m)=>{let[f]=m,d=!0,h=Ze(f);return ct(p,q($t(p,t,d),h))}}})(e)}var Xh=T({logSoftmax_:f_});function d_(r,t=null,e=!1){let o=w(r,"x","logSumExp"),n=Lo(t,o.shape),s=Er(o,n,!0),a=ct(o,s),i=Ze(a),c=$t(i,n),l=Xr(c),u=et(P(s,l.shape),l);if(e){let p=Co(u.shape,n);return P(u,p)}return u}var Il=T({logSumExp_:d_});function h_(r,t){let e=w(r,"a","logicalAnd","bool"),o=w(t,"b","logicalAnd","bool");Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(cn,n)}var Bn=T({logicalAnd_:h_});function g_(r){let e={x:w(r,"x","logicalNot","bool")};return I.runKernel(ln,e)}var kl=T({logicalNot_:g_});function x_(r,t){let e=w(r,"a","logicalOr","bool"),o=w(t,"b","logicalOr","bool");Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(un,n)}var El=T({logicalOr_:x_});function y_(r,t){let e=w(r,"a","logicalXor","bool"),o=w(t,"b","logicalXor","bool");return Et(e.shape,o.shape),Bn(El(r,t),kl(Bn(r,t)))}var jh=T({logicalXor_:y_});var ju=2147483648;function b_(r,t,e="left"){let o=w(r,"sortedSequence","searchSorted"),n=w(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=P(o,[-1,s]),c=P(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(Ct(c.shape)>=ju)throw new Error(`values tensor size must less than ${ju}`);if(i.shape[1]>=ju)throw new Error(`trailing dim_size must less than ${ju} for int32 output type, was ${i.shape[1]}`);let l={sortedSequence:i,values:c},u={side:e};return I.runKernel(ba,l,u)}var oc=T({searchSorted_:b_});function Yh(r,t){return oc(r,t,"left")}function v_(r,t,e,o,n){let s=w(r,"x","maxPool"),a=1,i=s,c=!1;s.rank===3&&(c=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(we(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),Jt("maxPool",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=I.runKernel(qs,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var $l=T({maxPool_:v_});function w_(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=w(r,"x","maxPool3d"),i=a,c=!1;a.rank===4&&(c=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("maxPool3d",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=I.runKernel(Xs,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Qh=T({maxPool3d_:w_});function C_(r,t,e,o,n=!1){let a={x:w(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},c=I.runKernel(js,a,i);return{result:c[0],indexes:c[1]}}var Zh=T({maxPoolWithArgmax_:C_});function S_(r,t){let e=w(r,"a","maximum"),o=w(t,"b","maximum");[e,o]=gt(e,o),e.dtype==="bool"&&(e=ht(e,"int32"),o=ht(o,"int32")),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(pn,n)}var Rl=T({maximum_:S_});function T_(r,t=null,e=!1){let n={x:w(r,"x","mean")},s={axis:t,keepDims:e};return I.runKernel(Ys,n,s)}var Vn=T({mean_:T_});function Je(r,t="float32"){if(t==="complex64"){let o=Je(r,"float32"),n=Je(r,"float32");return ke(o,n)}let e=$i(Ct(r),t);return I.makeTensor(e,r,t)}function $r(r,t="float32"){if(t==="complex64"){let o=$r(r,"float32"),n=Je(r,"float32");return ke(o,n)}let e=Lc(Ct(r),t);return I.makeTensor(e,r,t)}function Jh(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=w(r,"x","meshgrid",r instanceof kt?r.dtype:"float32");if(t===void 0)return[o];let n=w(t,"y","meshgrid",t instanceof kt?t.dtype:"float32"),s=Ct(o.shape),a=Ct(n.shape);return e==="xy"?(o=P(o,[1,-1]),n=P(n,[-1,1]),[vt($r([a,1],o.dtype),o),vt(n,$r([1,s],n.dtype))]):(o=P(o,[-1,1]),n=P(n,[1,-1]),[vt(o,$r([1,a],o.dtype)),vt($r([s,1],n.dtype),n)])}function N_(r,t){let e=w(r,"a","minimum"),o=w(t,"b","minimum");[e,o]=gt(e,o),e.dtype==="bool"&&(e=ht(e,"int32"),o=ht(o,"int32")),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(mn,n)}var Al=T({minimum_:N_});function I_(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=w(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return I.runKernel(Qs,a,s)}var tg=T({mirrorPad_:I_});function k_(r,t){let e=w(r,"a","mod"),o=w(t,"b","mod");[e,o]=gt(e,o);let n={a:e,b:o};return I.runKernel("Mod",n)}var eg=T({mod_:k_});function E_(r,t=null,e=!1){r=w(r,"x","moments");let o=Lo(t,r.shape),n=Vn(r,o,e),s=n.shape;e||(s=Co(n.shape,o));let a=le(ct(ht(r,"float32"),P(n,s))),i=Vn(a,o,e);return{mean:n,variance:i}}var rg=T({moments_:E_});function $_(r,t,e,o){let n=w(t,"data","multiRNNCell"),s=go(e,"c","multiRNNCell"),a=go(o,"h","multiRNNCell"),i=n,c=[];for(let p=0;p<r.length;p++){let m=r[p](i,s[p],a[p]);c.push(m[0]),c.push(m[1]),i=m[1]}let l=[],u=[];for(let p=0;p<c.length;p+=2)l.push(c[p]),u.push(c[p+1]);return[l,u]}var og=T({multiRNNCell_:$_});function R_(r,t,e,o=!1){let n=w(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let c={logits:a===1?P(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:o},u=I.runKernel(Js,c,l);return a===1?P(u,[u.size]):u}var ng=T({multinomial_:R_});function A_(r,t){let e=w(r,"a","notEqual","string_or_numeric"),o=w(t,"b","notEqual","string_or_numeric");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o};return I.runKernel(dn,n)}var Fl=T({notEqual_:A_});function F_(r){let e={x:w(r,"x","onesLike")};return I.runKernel(oa,e)}var sg=T({onesLike_:F_});function __(r,t){let e=w(r,"v1","outerProduct"),o=w(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=P(e,[-1,1]),s=P(o,[1,-1]);return vt(n,s)}var ag=T({outerProduct_:__});function D_(r,t,e=0){let o=w(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return I.runKernel(aa,s,n)}var Rr=T({pad_:D_});function O_(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Rr(r,[t],e)}var ig=T({pad1d_:O_});function P_(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var cg=T({pad2d_:P_});function L_(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var _l=T({pad3d_:L_});function M_(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var lg=T({pad4d_:M_});function B_(r,t,e){let o=w(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,c)=>c>0&&c<=t.length?a&&(i+e[c-1][0]+e[c-1][1])%t[c-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return I.runKernel(Sa,n,s)}var Dl=T({spaceToBatchND_:B_});function V_(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=w(r,"x","maxPool"),c=i,l=!1;i.rank===3&&(l=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(we(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=ch(c.shape,t,s,n,o),p=[u.dilationHeight,u.dilationWidth],m;o==="same"?m=W_([u.filterHeight,u.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,h]=z_([u.inHeight,u.inWidth],p,m),g=f?o:"valid",x=f?c:Dl(c,p,d),C=(e==="avg"?()=>hl(x,t,s,g,a):()=>$l(x,t,s,g,a))(),S=f?C:gl(C,p,h);return l?P(S,[S.shape[1],S.shape[2],S.shape[3]]):S}function z_(r,t,e){let o=e.map(u=>u[0]),n=e.map(u=>u[1]),s=r.concat(o,n),a=t.map((u,p)=>(u-s[p]%u)%u),i=n.map((u,p)=>u+a[p]),c=t.map((u,p)=>[o[p],i[p]]),l=t.map((u,p)=>[0,a[p]]);return[c,l]}function W_(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var ug=T({pool_:V_});function G_(r,t){let e=w(r,"x","prelu"),o=w(t,"alpha","prelu"),n={x:e,alpha:o};return I.runKernel(ca,n)}var Ol=T({prelu_:G_});function U_(r,t=null,e=!1){let o=w(r,"x","prod");o.dtype==="bool"&&(o=ht(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return I.runKernel(la,n,s)}var pg=T({prod_:U_});function H_(r,t,e,o){let n=r.map((u,p)=>w(u,`tensors${p}`,"raggedGather","int32")),s=w(t,"paramsDenseValues","raggedGather"),a=w(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},c={outputRaggedRank:o},l=I.runKernel(ua,i,c);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var mg=T({raggedGather_:H_});function K_(r,t,e,o,n){let s=w(r,"shape","raggedTensorToTensor","int32"),a=w(t,"values","raggedTensorToTensor"),i=w(e,"defaultValue","raggedTensorToTensor",a.dtype),c=o.map((p,m)=>w(p,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:a,defaultValue:i,rowPartitionTensors:c},u={rowPartitionTypes:n};return I.runKernel(pa,l,u)}var fg=T({raggedTensorToTensor_:K_});function q_(r,t,e){let o=Ct(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return I.makeTensor(n,r,e)}var dg=T({rand_:q_});var Ju=Zf(wg());var ni=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Ju.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Qu=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Ju.alea(s.toString()),this.randn=new ni(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},Zu=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Ju.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function tD(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Qu(t,e,o,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Cg=T({randomGamma_:tD});function eD(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new ni(t,e,o,!1,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Pl=T({randomNormal_:eD});function rD(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Pl(r,0,1,t,e)}var Sg=T({randomStandardNormal_:rD});function oD(r,t=0,e=1,o="float32",n){let s=rt(r,o),a=new Zu(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var Ll=T({randomUniform_:oD});function lr(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return I.runKernel(ma,{},n)}function nD(r){let e={x:w(r,"x","reciprocal")};return I.runKernel(hn,e)}var Tg=T({reciprocal_:nD});function sD(r){let e={x:w(r,"x","relu")};return I.runKernel(gn,e)}var To=T({relu_:sD});function aD(r){let e={x:w(r,"x","relu6")};return I.runKernel(xn,e)}var Ml=T({relu6_:aD});function iD(r,t){let o={x:w(r,"x","reverse")},n={dims:t};return I.runKernel(xa,o,n)}var Oe=T({reverse_:iD});function cD(r){let t=w(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),Oe(t,0)}var Ng=T({reverse1d_:cD});function lD(r,t){let e=w(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),Oe(e,t)}var Ig=T({reverse2d_:lD});function uD(r,t){let e=w(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),Oe(e,t)}var kg=T({reverse3d_:uD});function pD(r,t){let e=w(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),Oe(e,t)}var Eg=T({reverse4d_:pD});function mD(r){let e={x:w(r,"x","round")};return I.runKernel(yn,e)}var Bl=T({round_:mD});function fD(r){let e={x:w(r,"x","rsqrt","float32")};return I.runKernel(bn,e)}var $g=T({rsqrt_:fD});function dD(r){let e={x:w(r,"x","selu")};return I.runKernel(vn,e)}var Rg=T({selu_:dD});function hD(r,t,e,o,n,s=[1,1],a="NHWC"){let i=w(r,"x","separableConv2d"),c=w(t,"depthwiseFilter","separableConv2d"),l=w(e,"pointwiseFilter","separableConv2d"),u=i,p=!1;if(i.rank===3&&(p=!0,u=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),E(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),E(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),E(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),E(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=c.shape[2],f=c.shape[3];E(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let d=ei(u,c,o,n,a,s),g=wo(d,l,1,"valid",a);return p?P(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var Ag=T({separableConv2d_:hD});async function gD(r,t){let e=w(r,"x","setdiff1d"),o=w(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let u=0;u<n.length;u++)a.has(n[u])||i++;let c=new Rt([i],e.dtype),l=new Rt([i],"int32");for(let u=0,p=0;u<n.length;u++)a.has(n[u])||(c.values[p]=n[u],l.values[p]=u,p++);return[c.toTensor(),l.toTensor()]}var Fg=gD;function xD(r){let e={x:w(r,"x","sign")};return I.runKernel(Cn,e)}var _g=T({sign_:xD});function yD(r){let e={x:w(r,"x","sin","float32")};return I.runKernel("Sin",e)}var Dg=T({sin_:yD});function bD(r){let e={x:w(r,"x","sinh")};return I.runKernel(wn,e)}var Og=T({sinh_:bD});function vD(r,t,e){let o=w(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),St(o,[t],[e])}var Pg=T({slice1d_:vD});function wD(r,t,e){let o=w(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var Lg=T({slice2d_:wD});function CD(r,t,e){let o=w(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var Mg=T({slice3d_:CD});function SD(r,t,e){let o=w(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var Bg=T({slice4d_:SD});function TD(r,t=-1){let e=w(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return I.runKernel(Na,o,n)}var Vg=T({softmax_:TD});function ND(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return I.runKernel("FFT",t)}var si=T({fft_:ND});function ID(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return I.runKernel(Ws,t)}var zn=T({ifft_:ID});function kD(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=P(r,[e,t]);o=zn(n)}else{let n=[e,2*(t-1)],s=P(Ur(r),[e,t]),a=P(yo(r),[e,t]),i=Oe(St(s,[0,1],[e,t-2]),1),c=q(Oe(St(a,[0,1],[e,t-2]),1),st(-1)),l=Pt([s,i],1),u=Pt([a,c],1),p=P(ke(l,u),[n[0],n[1]]);o=zn(p)}if(o=Ur(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=P(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Vl=T({irfft_:kD});function ED(r,t,e=0){let n={x:w(r,"x","split")},s={numOrSizeSplits:t,axis:e};return I.runKernel(Ta,n,s)}var jr=T({split_:ED});function $D(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(g=>0),h=r.shape.map(g=>g);h[r.shape.length-1]=t,n=St(r,d,h),e=t}else if(t!=null&&t>e){let d=r.shape.map(h=>h);d[r.shape.length-1]=t-e,n=Pt([r,Je(d)],r.shape.length-1),e=t}else n=r;let s=ee(n),a=P(ke(n,s),[o,e]),i=si(a),c=Math.floor(e/2)+1,l=Ur(i),u=yo(i),p=jr(l,[c,e-c],l.shape.length-1),m=jr(u,[c,e-c],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=c,P(ke(p[0],m[0]),f)}var ai=T({rfft_:$D});function RD(r,t){let e=w(r,"a","squaredDifference"),o=w(t,"b","squaredDifference");[e,o]=gt(e,o),Et(e.shape,o.shape);let n={a:e,b:o},s={};return I.runKernel(In,n,s)}var zl=T({squaredDifference_:RD});function AD(r,t){let e=w(r,"x","squeeze","string_or_numeric");return P(e,Jf(e.shape,t).newShape)}var Ue=T({squeeze_:AD});function FD(r,t=0){let e=go(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return I.runKernel(sa,o,n)}var Se=T({stack_:FD});function _D(r,t=0){let o={x:w(r,"x","step")},n={alpha:t};return I.runKernel(En,o,n)}var Wl=T({step_:_D});function DD(r,t,e,o,n=0,s=0,a=0,i=0,c=0){let u={x:w(r,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};return I.runKernel(Aa,u,p)}var zg=T({stridedSlice_:DD});function OD(r){let e={x:w(r,"x","tan","float32")};return I.runKernel("Tan",e)}var Wg=T({tan_:OD});function ge(r,t){Qe(r);let e=he(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ee(r,null,e,t)}function No(r,t,e){if(Qe(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=he(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ee(r,t,o,e)}function Gg(r,t,e){if(Qe(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=he(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ee(r,t,o,e)}function Ug(r,t,e){if(Qe(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=he(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ee(r,t,o,e)}function Hg(r,t,e){if(Qe(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=he(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Ee(r,t,o,e)}function PD(r,t=1,e=!0){let o=w(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,c]=I.runKernel(La,s,a);return{values:i,indices:c}}var Kg=T({topk_:PD});function LD(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new ni(t,e,o,!0,n),a=rt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var qg=T({truncatedNormal_:LD});function MD(r,t=0){let e=w(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=I.runKernel(Ba,o,n);return{values:s,indices:a}}var Xg=T({unique_:MD});function BD(r,t,e){let o=w(r,"x","unsortedSegmentSum"),n=w(t,"segmentIds","unsortedSegmentSum","int32");E(co(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return I.runKernel(za,s,a)}var jg=T({unsortedSegmentSum_:BD});function VD(r,t=0){let e=w(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return I.runKernel(Va,o,n)}var He=T({unstack_:VD});function Yg(r,t){return oc(r,t,"right")}function Qg(r,t=!0,e,o){return I.makeVariable(r,t,e,o)}function tp(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=rt(r,"int32"),n=rt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function zD(r){let t=w(r,"condition","whereAsync","bool"),e=await t.data(),o=tp(t.shape,e);return r!==t&&t.dispose(),o}var Gl=zD;async function WD(r,t,e){let o=w(r,"tensor","boolMask"),n=w(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Lt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let h=s;h<s+a;h++)c*=i[h];let l=i.slice(0,s).concat([c],i.slice(s+a)),u=P(o,l),p=P(n,[-1]),m=await Gl(p),f=Ue(m,[1]),d=wl(u,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),u.dispose(),p.dispose(),m.dispose(),d}var j0=WD;function GD(r,t,e,o,n=!0){let s=w(r,"v","movingAverage"),a=w(t,"x","movingAverage"),i=w(e,"decay","movingAverage");yd(s,a),E(Le(s.shape,a.shape),()=>"Shape mismatch in v and x");let c=st(1),l=ct(c,i),u=q(ct(a,s),l);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let p=w(o,"step","movingAverage");u=yt(u,ct(c,Kr(i,p)))}return et(s,u)}var Y0=T({movingAverage_:GD});function UD(r,t,e){let o=w(r,"indices","scatterND","int32"),n=w(t,"updates","scatterND");Wu(n,o,e);let s={indices:o,updates:n},a={shape:e};return I.runKernel(ya,s,a)}var Q0=T({scatterND_:UD});function Z0(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function KD(r,t,e,o=0){let n=w(r,"sparseIndices","sparseToDense","int32"),s=w(t,"sparseValues","sparseToDense","string_or_numeric"),a=w(o,"defaultValue","sparseToDense",s.dtype);Z0(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},c={outputShape:e};return I.runKernel(Ra,i,c)}var J0=T({sparseToDense_:KD});function qD(r,t){let e=w(t,"indices","gatherND","int32"),n={params:w(r,"x","gatherND","string_or_numeric"),indices:e};return I.runKernel(zs,n)}var tv=T({gatherND_:qD});function ev(r,t){if(t==null)return r.shape.slice();if(Le(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function XD(r,t,e,o){let n=w(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof kt?n.clone():n;let s=ev(n,e),a=1-t,i=yt(vl(et(Ll(s,0,1,"float32",o),a)),a);return q(n,i)}var rv=T({dropout_:XD});function ep(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function nc(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return ge(n,"float32")}async function jD(r,t,e=1){let o=w(r,"predictions","inTopK"),n=w(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Lt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[c,l]=[a.length/s,s],u=td("bool",c);for(let p=0;p<c;p++){let m=p*l,f=a.subarray(m,m+l),d=[];for(let h=0;h<f.length;h++)d.push({value:f[h],index:h});d.sort((h,g)=>g.value-h.value),u[p]=0;for(let h=0;h<e;h++)if(d[h].index===i[p]){u[p]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),pe(u,n.shape,"bool")}var ov=jD;var rp={};Nt(rp,{conv2d:()=>sv,depthwiseConv2d:()=>cv,matMul:()=>lv});function YD(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?i.shape[3]:i.shape[1],u=s==="NHWC"?c.shape[3]:c.shape[1];E(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),E(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),Jt("conv2dDerFilter",n,a);let p={x:i,dy:c},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return I.runKernel(xs,p,m)}var nv=T({conv2DBackpropFilter_:YD});function ii(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return q(r,Wl(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function ci(r,t){let e=t,o=zu(r.shape,t.shape);return o.length>0&&(e=$t(e,o)),P(e,r.shape)}function li(r,t,e,o){if(t==="linear")return r;if(t==="relu")return To(r);if(t==="elu")return yl(r);if(t==="relu6")return Ml(r);if(t==="prelu")return Ol(r,e);if(t==="leakyrelu")return Sl(r,o);if(t==="sigmoid")return Ge(r);throw new Error(`Unknown fused activation ${t}.`)}var ui=(r,t)=>!(r>0)||t==="linear";function QD({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(c=c||"linear",ui(I.state.gradientDepth,c)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=wo(r,t,e,o,n,s,a);return i!=null&&($=et($,i)),li($,c,l,u)}let p=w(r,"x","conv2d","float32"),m=w(t,"filter","conv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Jt("fused conv2d",o,a);let h=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),E(we(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=ti(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=w(i,"bias","fused conv2d"),[x]=gt(x,p),n==="NHWC"?Et(g.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let b;if(l!=null){let $=l.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${g.outChannels}).`);else if($.length===3)try{Et($,g.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(A)}b=w(l,"prelu weights","fused conv2d")}let C=($,R)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[A,F,_,O]=R,L=ii($,_,c);E(Ja(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let M=Ku(F.shape,L,A,e,o),V=nv(F,L,A.shape,e,o),B=[M,V];if(O!=null){let W=ci(O,L);B.push(W)}return B},S={x:f,filter:m,bias:x,preluActivationWeights:b},k={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:u};return i==null?Ce((R,A,F)=>{let _=I.runKernel(Rn,S,k);return F([A,R,_]),d&&(_=P(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:C}})(f,m):Ce((R,A,F,_)=>{let O=I.runKernel(Rn,S,k);return _([A,R,O,F]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:C}})(f,m,x)}var sv=T({fusedConv2d_:QD});function ZD(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:i,dy:c},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return I.runKernel(Es,l,u)}var av=T({depthwiseConv2dNativeBackpropFilter_:ZD});function JD(r,t,e,o,n,s=[1,1],a){let i=t,c=!1;t.rank===3&&(c=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:i,filter:e},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},p=I.runKernel($s,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var iv=T({depthwiseConv2dNativeBackpropInput_:JD});function tO({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(ui(I.state.gradientDepth,c)===!1){let k=ei(r,t,e,o,n,s,a);return i!=null&&(k=et(k,i)),li(k,c,l,u)}let p=w(r,"x","depthwiseConv2d","float32"),m=w(t,"filter","depthwiseConv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(we(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Jt("fused depthwiseConv2d",o,a);let h=ti(f.shape,m.shape,e,s,o,a,!0),g;i!=null&&(g=w(i,"bias","fused conv2d"),[g]=gt(g,p),Et(h.outShape,g.shape));let x;l!=null&&(x=w(l,"prelu weights","fused depthwiseConv2d"));let b=(k,$)=>{E(Ja(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[R,A,F,_]=$,O=ii(k,F,c),L=iv(A.shape,O,R,e,o,s,a),M=av(A,O,R.shape,e,o,s,a);if(_!=null){let V=ci(g,O);return[L,M,V]}return[L,M]},C={x:f,filter:m,bias:g,preluActivationWeights:x},S={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:u};return i==null?Ce(($,R,A)=>{let F=I.runKernel(An,C,S);return A([R,$,F]),d&&(F=P(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:b}})(f,m):Ce(($,R,A,F)=>{let _=I.runKernel(An,C,S);return F([R,$,_,A]),d&&(_=P(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:b}})(f,m,g)}var cv=T({fusedDepthwiseConv2d_:tO});function eO({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(ui(I.state.gradientDepth,s)===!1){let O=vt(r,t,e,o);return n!=null&&(O=et(O,n)),li(O,s,a,i)}let c=w(r,"a","fused matMul"),l=w(t,"b","fused matMul");[c,l]=gt(c,l);let u=e?c.shape[c.rank-2]:c.shape[c.rank-1],p=o?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?c.shape[c.rank-1]:c.shape[c.rank-2],f=o?l.shape[l.rank-2]:l.shape[l.rank-1],d=c.shape.slice(0,-2),h=l.shape.slice(0,-2),g=Ct(d),x=Ct(h);E(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${c.shape} and ${l.shape} and transposeA=${e} and transposeB=${o} must match.`);let C=Et(c.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),S=e?P(c,[g,u,m]):P(c,[g,m,u]),k=o?P(l,[x,f,p]):P(l,[x,p,f]),$;n!=null&&($=w(n,"bias","fused matMul"),[$]=gt($,c),Et(C,$.shape));let R;a!=null&&(R=w(a,"prelu weights","fused matMul"));let A=(O,L)=>{let[M,V,B,W]=L,U=ii(P(O,B.shape),B,s),z,H;if(!e&&!o?(z=vt(U,V,!1,!0),H=vt(M,U,!0,!1)):!e&&o?(z=vt(U,V,!1,!1),H=vt(U,M,!0,!1)):e&&!o?(z=vt(V,U,!1,!0),H=vt(M,U,!1,!1)):(z=vt(V,U,!0,!0),H=vt(U,M,!0,!0)),n!=null){let X=ci(W,U);return[z,H,X]}else return[z,H]},F={a:S,b:k,bias:$,preluActivationWeights:R},_={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?Ce((L,M,V)=>{let B=I.runKernel($n,F,_);return V([L,M,B]),{value:P(B,C),gradFunc:A}})(S,k):Ce((L,M,V,B)=>{let W=I.runKernel($n,F,_);return B([L,M,W,V]),{value:P(W,C),gradFunc:A}})(S,k,$)}var lv=T({fusedMatMul_:eO});function rO(r){return nc(r,.54,.46)}var uv=T({hammingWindow_:rO});function oO(r){return nc(r,.5,.5)}var op=T({hannWindow_:oO});function nO(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(St(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,c=Pt([St(r,s,t-i),kr([i],n)]);a.push(c),s+=e}return a.length===0?No([],[0,t]):P(Pt(a),[a.length,t])}var np=T({frame_:nO});function sO(r,t,e,o,n=op){o==null&&(o=ep(t));let s=np(r,t,e),a=q(s,n(t));return ai(a,o)}var pv=T({stft_:sO});function aO(r,t,e,o,n="bilinear",s=0){let a=w(r,"image","cropAndResize"),i=w(t,"boxes","cropAndResize","float32"),c=w(e,"boxInd","cropAndResize","int32"),l=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${i.shape}.`),E(c.rank===1&&c.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:a,boxes:i,boxInd:c},p={method:n,extrapolationValue:s,cropSize:o};return I.runKernel(Ts,u,p)}var mv=T({cropAndResize_:aO});function iO(r){let t=w(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return I.runKernel(Ms,e,{})}var fv=T({flipLeftRight_:iO});function cO(r){let t=w(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,So(t,n)}var dv=T({grayscaleToRGB_:cO});function lO(r,t,e=0,o=.5){let n=w(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return I.runKernel(Ga,s,a)}var hv=T({rotateWithOffset_:lO});function ur(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function uO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppression","float32"),a=w(t,"scores","nonMaxSuppression","float32"),i=ur(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return I.runKernel(ta,{boxes:s,scores:a},c)}var gv=T({nonMaxSuppression_:uO});function xv(r,t,e){let o=pO(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function pO(r,t,e){return fO(r,t,e||mO)}function mO(r,t){return r>t?1:r<t?-1:0}function fO(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function sp(r,t,e,o,n){return Zg(r,t,e,o,n,0)}function ap(r,t,e,o,n,s){return Zg(r,t,e,o,n,0,!1,s,!0)}function ip(r,t,e,o,n,s){return Zg(r,t,e,o,n,s,!0)}function Zg(r,t,e,o,n,s,a=!1,i=!1,c=!1){let l=[];for(let g=0;g<t.length;g++)t[g]>n&&l.push({score:t[g],boxIndex:g,suppressBeginIndex:0});l.sort(yv);let u=s>0?-.5/s:0,p=[],m=[];for(;p.length<e&&l.length>0;){let g=l.pop(),{score:x,boxIndex:b,suppressBeginIndex:C}=g;if(x<n)break;let S=!1;for(let k=p.length-1;k>=C;--k){let $=dO(r,b,p[k]);if($>=o){S=!0;break}if(g.score=g.score*hO(o,u,$),g.score<=n)break}g.suppressBeginIndex=p.length,S||(g.score===x?(p.push(b),m.push(g.score)):g.score>n&&xv(l,g,yv))}let f=p.length,d=e-f;i&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let h={selectedIndices:p};return a&&(h.selectedScores=m),c&&(h.validOutputs=f),h}function dO(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),c=Math.max(o[1],o[3]),l=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(c-a),d=(p-l)*(m-u);if(f<=0||d<=0)return 0;let h=Math.max(s,l),g=Math.max(a,u),x=Math.min(i,p),b=Math.min(c,m),C=Math.max(x-h,0)*Math.max(b-g,0);return C/(f+d-C)}function hO(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function yv(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function gO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppressionAsync"),a=w(t,"scores","nonMaxSuppressionAsync"),i=ur(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c=await Promise.all([s.data(),a.data()]),l=c[0],u=c[1],{selectedIndices:p}=sp(l,u,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),ge(p,"int32")}var bv=gO;function xO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppression"),i=w(t,"scores","nonMaxSuppression"),c=ur(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l={boxes:a,scores:i},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=I.runKernel(ra,l,u);return{selectedIndices:p[0],selectedScores:p[1]}}var vv=T({nonMaxSuppressionWithScore_:xO});async function yO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppressionAsync"),i=w(t,"scores","nonMaxSuppressionAsync"),c=ur(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l=await Promise.all([a.data(),i.data()]),u=l[0],p=l[1],{selectedIndices:m,selectedScores:f}=ip(u,p,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ge(m,"int32"),selectedScores:ge(f)}}var wv=yO;function bO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppression"),i=w(t,"scores","nonMaxSuppression"),c=ur(a,i,e,o,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:l,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=I.runKernel(ea,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var Cv=T({nonMaxSuppressionPadded_:bO});async function vO(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppressionAsync"),i=w(t,"scores","nonMaxSuppressionAsync"),c=ur(a,i,e,o,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:h}=ap(m,f,l,u,p,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ge(d,"int32"),validOutputs:st(h,"int32")}}var Sv=vO;function wO(r,t,e=!1,o=!1){let n=w(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},l=I.runKernel(ga,i,c);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Tv=T({resizeBilinear_:wO});function CO(r,t,e=!1,o=!1){let n=w(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},l=I.runKernel(ha,i,c);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Nv=T({resizeNearestNeighbor_:CO});function SO(r,t="binary",e=!1,o=.5){let n=w(r,"image","threshold"),s=.2989,a=.587,i=.114,c=n.shape[0]*n.shape[1],l=q(ge([o]),255),u,p,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,m]=jr(n,[1,1,1],-1);let g=q(u,s),x=q(p,a),b=q(m,i);f=et(et(g,x),b)}else f=r;if(t==="otsu"){let g=xl(ht(Bl(f),"int32"),pe([]),256);l=TO(g,c)}let d=e?ri(f,l):qr(f,l);return ht(q(d,255),"int32")}function TO(r,t){let e=ge([-1]),o=ge([0]),n=ge([0]),s,a,i,c,l,u;for(let p=0;p<r.size-1;p++){s=St(r,0,p+1),a=St(r,p+1),l=yt($t(s),t),u=yt($t(a),t);let m=$t(q(s,lr(0,s.size)));i=yt(m,$t(s));let f=kr(a.shape,s.size),d=et(lr(0,a.size),f),h=q(a,d);c=yt($t(h),$t(a));let g=ct(i,c),x=ct(i,c),b=q(l,u);n=q(q(b,g),x);let C=qr(n,o);o=cr(C,n,o),e=cr(C,ge([p]),e)}return e}var Iv=T({threshold_:SO});function NO(r,t,e="nearest",o="constant",n=0,s){let a=w(r,"image","transform","float32"),i=w(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let c={image:a,transforms:i},l={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return I.runKernel(Ma,c,l)}var kv=T({transform_:NO});function IO(r,t,e){E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=w(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=P(lr(0,s,1,"int32"),[-1,1]),c=lr(0,a,1,"int32"),l=ct(i,c),u=Bn(ri(l,st(+t,"int32")),Cl(l,st(-e,"int32"))),p=Je([s,a],o.dtype);return P(Se(He(P(o,[-1,s,a])).map(m=>cr(u,m,p))),n)}var Ev=T({bandPart_:IO});function kO(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=jr(r,r.shape[0],0).map(n=>Ue(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(I.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=q($t(q(e[a],s)),e[a]);s=ct(s,i)}return yt(s,Mn(s,"euclidean"))}));return t?Se(e,0):e}var $v=T({gramSchmidt_:kO});function EO(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return Rv(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((c,l)=>c*l),o=He(P(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(c=>{let[l,u]=Rv(c,t);n.push(l),s.push(u)});let a=P(Se(n,0),r.shape),i=P(Se(s,0),r.shape);return[a,i]}}function Rv(r,t=!1){return I.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=bl(e),s=Fe(r),a=No([[1]],[1,1]),i=Fe(a),c=e>=o?o:e;for(let l=0;l<c;++l){let u=s,p=i,m=n;[i,s,n]=I.tidy(()=>{let f=St(s,[l,l],[e-l,1]),d=Mn(f),h=St(s,[l,l],[1,1]),g=cr(qr(h,0),No([[-1]]),No([[1]])),x=ct(h,q(g,d)),b=yt(f,x);b.shape[0]===1?i=Fe(a):i=Pt([a,St(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let C=ve(yt(vt(g,x),d)),S=St(s,[l,0],[e-l,o]),k=q(C,i),$=Ya(i);if(l===0)s=ct(S,vt(k,vt($,S)));else{let F=ct(S,vt(k,vt($,S)));s=Pt([St(s,[0,0],[l,o]),F],0)}let R=Ya(k),A=St(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=ct(A,vt(vt(A,i),R));else{let F=ct(A,vt(vt(A,i),R));n=Pt([St(n,[0,0],[e,l]),F],1)}return[i,s,n]}),Zt([u,p,m])}return!t&&e>o&&(n=St(n,[0,0],[e,o]),s=St(s,[0,0],[o,o])),[n,s]})}var Av=T({qr_:EO});var Kt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Kt||(Kt={}));function $O(r,t,e=Kt.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=w(t,"weights","computeWeightedLoss"));let s=n==null?o:q(o,n);if(e===Kt.NONE)return s;if(e===Kt.SUM)return $t(s);if(e===Kt.MEAN){if(n==null)return Vn(s);{let a=o.size/n.size,i=yt($t(s),$t(n));return a>1?yt(i,st(a)):i}}if(e===Kt.SUM_BY_NONZERO_WEIGHTS){if(n==null)return yt($t(s),st(o.size));{let a=q(n,$r(o.shape)),i=ht($t(Fl(a,st(0))),"float32");return yt($t(s),i)}}throw Error(`Unknown reduction: ${e}`)}var xe=T({computeWeightedLoss_:$O});function RO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","absoluteDifference"),s=w(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=w(e,"weights","absoluteDifference")),Lt(n.shape,s.shape,"Error in absoluteDifference: ");let i=ce(ct(n,s));return xe(i,a,o)}var Fv=T({absoluteDifference_:RO});function AO(r,t,e,o,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","cosineDistance"),a=w(t,"predictions","cosineDistance"),i=null;o!=null&&(i=w(o,"weights","cosineDistance")),Lt(s.shape,a.shape,"Error in cosineDistance: ");let c=st(1),l=ct(c,$t(q(s,a),e,!0));return xe(l,i,n)}var _v=T({cosineDistance_:AO});function FO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","hingeLoss"),s=w(t,"predictions","hingeLoss"),a=null;e!=null&&(a=w(e,"weights","hingeLoss")),Lt(n.shape,s.shape,"Error in hingeLoss: ");let i=st(1);n=ct(q(st(2),n),i);let c=To(ct(i,q(n,s)));return xe(c,a,o)}var Dv=T({hingeLoss_:FO});function _O(r,t,e,o=1,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","huberLoss"),a=w(t,"predictions","huberLoss"),i=null;e!=null&&(i=w(e,"weights","huberLoss")),Lt(s.shape,a.shape,"Error in huberLoss: ");let c=st(o),l=ce(ct(a,s)),u=Al(l,c),p=ct(l,u),m=et(q(st(.5),le(u)),q(c,p));return xe(m,i,n)}var Ov=T({huberLoss_:_O});function DO(r,t,e,o=1e-7,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","logLoss"),a=w(t,"predictions","logLoss"),i=null;e!=null&&(i=w(e,"weights","logLoss")),Lt(s.shape,a.shape,"Error in logLoss: ");let c=st(1),l=st(o),u=ve(q(s,Xr(et(a,l)))),p=q(ct(c,s),Xr(et(ct(c,a),l))),m=ct(u,p);return xe(m,i,n)}var Pv=T({logLoss_:DO});function OO(r,t,e,o=Kt.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","meanSquaredError"),s=w(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=w(e,"weights","meanSquaredError")),Lt(n.shape,s.shape,"Error in meanSquaredError: ");let i=zl(n,s);return xe(i,a,o)}var Lv=T({meanSquaredError_:OO});function PO(r,t){let e=w(r,"labels","sigmoidCrossEntropyWithLogits"),o=w(t,"logits","sigmoidCrossEntropyWithLogits");Lt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=To(o),s=q(o,e),a=Tl(Ze(ve(ce(o))));return et(ct(n,s),a)}function LO(r,t,e,o=0,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"multiClassLabels","sigmoidCrossEntropy"),a=w(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=w(e,"weights","sigmoidCrossEntropy")),Lt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let l=st(o),u=st(1),p=st(.5);s=et(q(s,ct(u,l)),q(p,l))}let c=PO(s,a);return xe(c,i,n)}var Mv=T({sigmoidCrossEntropy_:LO});function MO(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return Ce((n,s,a)=>{let c=Il(s,[e],!0),l=ct(ht(s,"float32"),c);a([n,l]);let u=ve(q(l,n));return{value:$t(u,[e]),gradFunc:(f,d)=>{let[h,g]=d,x=Co(f.shape,[e]);return[q(P(f,x),ct(ht(h,"float32"),Ze(g))),q(P(f,x),ct(Ze(g),ht(h,"float32")))]}}})(r,t)}function BO(r,t,e,o=0,n=Kt.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"onehotLabels","softmaxCrossEntropy"),a=w(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=w(e,"weights","softmaxCrossEntropy")),Lt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let l=st(o),u=st(1),p=st(s.shape[1]);s=et(q(s,ct(u,l)),yt(l,p))}let c=MO(s,a);return xe(c,i,n)}var Bv=T({softmaxCrossEntropy_:BO});function VO(r,t,e,o){let n=w(r,"indices","sparseFillEmptyRows","int32"),s=w(t,"values","sparseFillEmptyRows"),a=w(e,"denseShape","sparseFillEmptyRows","int32"),i=w(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let c={indices:n,values:s,denseShape:a,defaultValue:i},l=I.runKernel(Ia,c);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var Vv=T({sparseFillEmptyRows_:VO});function zO(r,t,e){let o=w(r,"inputIndices","sparseReshape","int32"),n=w(t,"inputShape","sparseReshape","int32"),s=w(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=I.runKernel(ka,a);return{outputIndices:i[0],outputShape:i[1]}}var zv=T({sparseReshape_:zO});function WO(r,t,e){let o=w(r,"data","sparseSegmentMean"),n=w(t,"indices","sparseSegmentMean","int32"),s=w(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return I.runKernel(Ea,a)}var Wv=T({sparseSegmentMean_:WO});function GO(r,t,e){let o=w(r,"data","sparseSegmentSum"),n=w(t,"indices","sparseSegmentSum","int32"),s=w(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return I.runKernel($a,a)}var Gv=T({sparseSegmentSum_:GO});function UO(r,t,e,o,n,s,a,i){let c=w(r,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);let l=w(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let u={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},p={data:c,dataSplits:l},m=I.runKernel(Fa,p,u);return{nGrams:m[0],nGramsSplits:m[1]}}var Uv=T({stringNGrams_:UO});function HO(r,t,e=!0){let o=w(r,"input","stringSplit","string"),n=w(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=I.runKernel(_a,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var Hv=T({stringSplit_:HO});function KO(r,t){let e=w(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return I.runKernel(Da,n,o)}var Kv=T({stringToHashBucketFast_:KO});var qv={fft:si,ifft:zn,rfft:ai,irfft:Vl},Xv={hammingWindow:uv,hannWindow:op,frame:np,stft:pv},sc={flipLeftRight:fv,grayscaleToRGB:dv,resizeNearestNeighbor:Nv,resizeBilinear:Tv,rotateWithOffset:hv,cropAndResize:mv,nonMaxSuppression:gv,nonMaxSuppressionAsync:bv,nonMaxSuppressionWithScore:vv,nonMaxSuppressionWithScoreAsync:wv,nonMaxSuppressionPadded:Cv,nonMaxSuppressionPaddedAsync:Sv,threshold:Iv,transform:kv},jv={bandPart:Ev,gramSchmidt:$v,qr:Av},Yv={absoluteDifference:Fv,computeWeightedLoss:xe,cosineDistance:_v,hingeLoss:Dv,huberLoss:Ov,logLoss:Pv,meanSquaredError:Lv,sigmoidCrossEntropy:Mv,softmaxCrossEntropy:Bv},Qv={sparseFillEmptyRows:Vv,sparseReshape:zv,sparseSegmentMean:Wv,sparseSegmentSum:Gv},Zv={stringNGrams:Uv,stringSplit:Hv,stringToHashBucketFast:Kv};var Te=class extends ml{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return Zt(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return qu(t,e)}dispose(){this.iterations_!=null&&Zt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:st(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Te,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Wn=class extends Te{constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=I.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=I.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:it(()=>ee(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:it(()=>ee(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let c=this.accumulatedGrads[n].variable,l=this.accumulatedUpdates[n].variable;it(()=>{let u=et(q(c,this.rho),q(le(i),1-this.rho)),p=q(yt($e(et(l,this.epsilon)),$e(et(c,this.epsilon))),i),m=et(q(l,this.rho),q(le(p),1-this.rho));c.assign(u),l.assign(m);let f=et(q(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Zt(this.accumulatedGrads.map(t=>t.variable)),Zt(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};Wn.className="Adadelta";_e(Wn);var Gn=class extends Te{constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=I.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:it(()=>kr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;it(()=>{let c=et(i,le(a));i.assign(c);let l=et(q(yt(a,$e(et(c,I.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Zt(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};Gn.className="Adagrad";_e(Gn);var Un=class extends Te{constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],it(()=>{this.accBeta1=st(e).variable(),this.accBeta2=st(o).variable()}),n==null&&(this.epsilon=I.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);it(()=>{let o=ct(1,this.accBeta1),n=ct(1,this.accBeta2);e.forEach((s,a)=>{let i=I.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:it(()=>ee(i).variable(c))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:it(()=>ee(i).variable(c))});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[a].variable,p=this.accumulatedSecondMoment[a].variable,m=et(q(u,this.beta1),q(l,1-this.beta1)),f=et(q(p,this.beta2),q(le(l),1-this.beta2)),d=yt(m,o),h=yt(f,n);u.assign(m),p.assign(f);let g=et(q(yt(d,et($e(h),this.epsilon)),-this.learningRate),i);i.assign(g)}),this.accBeta1.assign(q(this.accBeta1,this.beta1)),this.accBeta2.assign(q(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Zt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Zt(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),it(()=>{this.accBeta1.assign(Kr(this.beta1,this.iterations_+1)),this.accBeta2.assign(Kr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};Un.className="Adam";_e(Un);var Hn=class extends Te{constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],it(()=>{this.iteration=st(0).variable(),this.accBeta1=st(e).variable()}),n==null&&(this.epsilon=I.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);it(()=>{let o=ct(1,this.accBeta1),n=yt(-this.learningRate,et(q(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=I.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ee(i).variable(c)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:ee(i).variable(c)});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[a].variable,p=this.accumulatedWeightedInfNorm[a].variable,m=et(q(u,this.beta1),q(l,1-this.beta1)),f=q(p,this.beta2),d=ce(l),h=Rl(f,d);u.assign(m),p.assign(h);let g=et(q(yt(n,o),yt(m,et(h,this.epsilon))),i);i.assign(g)}),this.iteration.assign(et(this.iteration,1)),this.accBeta1.assign(q(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Zt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Zt(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};Hn.className="Adamax";_e(Hn);var Yr=class extends Te{constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=I.registeredVariables[o];it(()=>{let i=et(q(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=We(st(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};Yr.className="SGD";_e(Yr);var Kn=class extends Yr{constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=st(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=I.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:it(()=>ee(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&it(()=>{let c,l=et(q(this.m,a),i);this.useNesterov?c=et(q(this.c,et(i,q(l,this.m))),s):c=et(q(this.c,l),s),a.assign(l),s.assign(c)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Zt(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};Kn.className="Momentum";_e(Kn);var qn=class extends Te{constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=I.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=I.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:it(()=>ee(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:it(()=>ee(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:it(()=>ee(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let c=this.accumulatedMeanSquares[n].variable,l=this.accumulatedMoments[n].variable;it(()=>{let u=et(q(c,this.decay),q(le(i),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,m=et(q(p,this.decay),q(i,1-this.decay)),f=yt(q(i,this.learningRate),$e(ct(u,et(le(m),this.epsilon)))),d=et(q(l,this.momentum),f);c.assign(u),p.assign(m),l.assign(d);let h=ct(s,d);s.assign(h)}else{let p=et(q(c,this.decay),q(le(i),1-this.decay)),m=et(q(l,this.momentum),yt(q(i,this.learningRate),$e(et(p,this.epsilon))));c.assign(p),l.assign(m);let f=ct(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Zt(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Zt(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Zt(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};qn.className="RMSProp";_e(qn);var pr=class{static sgd(t){return new Yr(t)}static momentum(t,e,o=!1){return new Kn(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new qn(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new Un(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new Wn(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new Hn(t,e,o,n,s)}static adagrad(t,e=.1){return new Gn(t,e)}};var qO={sgd:pr.sgd,momentum:pr.momentum,adadelta:pr.adadelta,adagrad:pr.adagrad,rmsprop:pr.rmsprop,adamax:pr.adamax,adam:pr.adam};var XO=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function cp(){return new Promise(r=>XO(()=>r()))}var N={};Nt(N,{ERF_A1:()=>pP,ERF_A2:()=>mP,ERF_A3:()=>fP,ERF_A4:()=>dP,ERF_A5:()=>hP,ERF_P:()=>uP,PARALLELIZE_THRESHOLD:()=>lp,RowPartitionType:()=>Qr,SELU_SCALE:()=>lP,SELU_SCALEALPHA:()=>cP,applyActivation:()=>li,assertAndGetBroadcastShape:()=>Et,assertAxesAreInnerMostDims:()=>_F,assertParamsConsistent:()=>jO,assignToTypedArray:()=>wP,axesAreInnerMostDims:()=>Mh,calculateShapes:()=>u0,checkEinsumDimSizes:()=>kP,checkPadOnDimRoundingMode:()=>Jt,combineLocations:()=>k0,combineRaggedTensorToTensorShapes:()=>QO,complexWithEvenIndex:()=>yP,complexWithOddIndex:()=>bP,computeConv2DInfo:()=>ti,computeConv3DInfo:()=>S0,computeDefaultPad:()=>lh,computeDilation2DInfo:()=>DA,computeOptimalWindowSize:()=>eP,computeOutAndReduceShapes:()=>FF,computeOutShape:()=>YO,computePool2DInfo:()=>ch,computePool3DInfo:()=>OA,convertConv2DDataFormat:()=>T0,decodeEinsumEquation:()=>NP,eitherStridesOrDilationsAreOne:()=>we,expandShapeToKeepDim:()=>Co,exponent:()=>SP,exponents:()=>CP,fromStringArrayToUint8:()=>XP,fromUint8ToStringArray:()=>qP,getAxesPermutation:()=>DF,getBroadcastDims:()=>i0,getComplexWithIndex:()=>vP,getEinsumComputePath:()=>EP,getEinsumPermutation:()=>IP,getFusedBiasGradient:()=>ci,getFusedDyActivation:()=>ii,getImageCenter:()=>rP,getInnerMostAxes:()=>PF,getPermuted:()=>nP,getRaggedRank:()=>JO,getReductionAxes:()=>zu,getReshaped:()=>oP,getReshapedPermuted:()=>sP,getRowPartitionTypesHelper:()=>ZO,getSliceBeginCoords:()=>aP,getSliceSize:()=>iP,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>FP,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>_P,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>DP,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>LP,getSparseReshapeInputOutputMismatchErrorMessage:()=>BP,getSparseReshapeInputOutputMultipleErrorMessage:()=>MP,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>OP,getSparseReshapeNegativeOutputDimErrorMessage:()=>PP,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>GP,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>VP,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>zP,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>WP,getUndoAxesPermutation:()=>OF,isIdentityPermutation:()=>$P,log:()=>I2,mergeRealAndImagArrays:()=>gP,prepareAndValidate:()=>l0,prepareSplitSize:()=>AP,segment_util:()=>tx,shouldFuse:()=>ui,slice_util:()=>ne,splitRealAndImagArrays:()=>xP,tupleValuesAreOne:()=>Ja,upcastType:()=>Yt,validateDefaultValueShape:()=>tP,validateInput:()=>Wu,validateUpdateShape:()=>Gd,warn:()=>Br});function jO(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function YO(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Qr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Qr||(Qr={}));function QO(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function ZO(r){let t={FIRST_DIM_SIZE:Qr.FIRST_DIM_SIZE,VALUE_ROWIDS:Qr.VALUE_ROWIDS,ROW_LENGTHS:Qr.ROW_LENGTHS,ROW_SPLITS:Qr.ROW_SPLITS,ROW_LIMITS:Qr.ROW_LIMITS,ROW_STARTS:Qr.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function JO(r){return r.length===0?0:r[0]===Qr.FIRST_DIM_SIZE?r.length-1:r.length}function tP(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var lp=30;function eP(r){return r<=lp?r:Ei(r,Math.floor(Math.sqrt(r)))}function rP(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function oP(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function nP(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function sP(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function aP(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function iP(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var cP=1.7580993408473768,lP=1.0507009873554805;var uP=.3275911,pP=.254829592,mP=-.284496736,fP=1.421413741,dP=-1.453152027,hP=1.061405429;function gP(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function xP(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function yP(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function bP(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function vP(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function wP(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function CP(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function SP(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var Jg="->",TP=/->/g,Jv=",",tw="...";function NP(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(TP,"").length)/Jg.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Jg}").`);let[o,n]=r.split(Jg);E(o.indexOf(tw)===-1,()=>`The ellipsis notation ("${tw}") is not supported yet.`);let s=o.split(Jv),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==Jv&&i.push(f)}let c=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);c[m]=[];for(let f=0;f<s[m].length;++f)c[m].push(i.indexOf(s[m][f]))}let l=i.length,u=n.length,p=[];for(let m=u;m<l;++m)p.push(m);return{allDims:i,summedDims:p,idDims:c}}function IP(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function kP(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function EP(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],c=RP(t,i);for(let l of c)s.indexOf(l)===-1&&(o[a].push(l),s.push(l))}return{path:e,steps:o}}function $P(r){return r.every((t,e)=>t===e)}function RP(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function AP(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,c)=>c>0?i+c:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function FP(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function _P(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function DP(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function OP(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function PP(r,t){return`size ${r} must be non-negative, not ${t}`}function LP(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function MP(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function BP(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function VP(){return"segment ids must be >= 0"}function zP(){return"segment ids are not increasing"}function WP(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function GP(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var tx={};Nt(tx,{collectGatherOpShapeInfo:()=>KP,computeOutShape:()=>HP,segOpComputeOptimalWindowSize:()=>UP});function UP(r,t){let e=!1,o;for(r<=lp?(o=r,e=!0):o=Ei(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=Ei(r,o+1);return o}function HP(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function KP(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let a=r.shape[e],i=[],c=1,l=1,u=1;for(let p=0;p<o;++p)i.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<e;p++)i.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<n;p++)i.push(t.shape[p]);for(let p=e+1;p<s;p++)i.push(r.shape[p]),u*=r.shape[p];return{batchSize:c,sliceSize:u,outerSize:l,dimSize:a,outputShape:i}}function qP(r){try{return r.map(t=>Ki(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function XP(r){return r.map(t=>_n(t))}var me={};Nt(me,{nonMaxSuppressionV3Impl:()=>sp,nonMaxSuppressionV4Impl:()=>ap,nonMaxSuppressionV5Impl:()=>ip,whereImpl:()=>tp});var mi={},up={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function ew(r,t){mi[r]=t}function Ke(r,t){if(!(r in mi)||t!=null){let o=YP(r,t);if(o!==null)mi[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=mi[r];return e==null||e.isContextLost()?(delete mi[r],Ke(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),mi[r])}function jP(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function YP(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??jP(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete mi[r]},!1),D().getBool("SOFTWARE_WEBGL_ENABLED")&&(up.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",up)||e.getContext("experimental-webgl",up):e.getContext("webgl2",up)}var Xn;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Xn||(Xn={}));var ye;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(ye||(ye={}));var fe;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(fe||(fe={}));function fi(r,t){return[t,r]}function rw(r,t){return r*t}function Ul(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function Zr(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function ow(r,t){let[e,o]=Zr(r,t);return e*o*4}function Hl(r,t){let e=r,o,n,s,a,i,c,l,u,p,m;return D().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,l=4,u=1,p=e.HALF_FLOAT,m=e.FLOAT,c=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,l=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,c=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:c,downloadUnpackNumChannels:l,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:m}}function at(r,t){let e=t();return D().getBool("DEBUG")&&QP(r),e}function QP(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+tL(r,t))}var ZP=596e-10,JP=65504;function nw(r){return!!(D().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||ZP<Math.abs(r)&&Math.abs(r)<JP)}function tL(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Kl(r,t){return Io(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function sw(r,t){let e=Io(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(at(r,()=>r.shaderSource(e,t)),at(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function aw(r,t){let e=Io(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(at(r,()=>r.shaderSource(e,t)),at(r,()=>r.compileShader(e)),D().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw sx(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var eL=/ERROR: [0-9]+:([0-9]+):/g;function sx(r,t){let e=eL.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((p,m)=>y.rightPad((m+1).toString(),s)+p),i=0;for(let p=0;p<a.length;p++)i=Math.max(a[p].length,i);let c=a.slice(0,o-1),l=a.slice(o-1,o),u=a.slice(o);console.log(c.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(l[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function iw(r){return Io(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function cw(r,t){if(at(r,()=>r.linkProgram(t)),!D().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function mp(r,t){if(at(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function lw(r,t){let e=Io(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),at(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function uw(r,t){let e=Io(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return at(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),at(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function pw(r){return Io(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function mw(r,t){let e=D().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function fw(r){return Io(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function ax(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),at(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),at(r,()=>r.enableVertexAttribArray(i)),!0)}function rL(r,t,e){nL(r,e),at(r,()=>r.activeTexture(r.TEXTURE0+e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function dw(r,t,e){return Io(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function hw(r,t,e){return r.getUniformLocation(t,e)}function gw(r,t,e,o){at(r,()=>rL(r,t,o)),at(r,()=>r.uniform1i(e,o))}function fp(r,t,e){at(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),at(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function ix(r,t){at(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),at(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function ql(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+oL(r,t))}function oL(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Io(r,t,e){let o=at(r,()=>t());if(o==null)throw new Error(e);return o}function nL(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function jn(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function Yn(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function dp(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[jn(r),...Yn(r)]),t}function xw(r,t=!1){let e=D().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=D().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&D().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,c)=>c>=r.length-2?y.nearestLargerEven(r[c]):r[c]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=jn(r),c=2,l=2;r.length&&([c,l]=Yn(r)),n=i*(c/2)*(l/2),s=y.sizeToSquarishShape(n).map(u=>u*2)}else s=y.sizeToSquarishShape(n);return s}function pp(r){return r%2===0}function di(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||pp(e)&&pp(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&pp(r[0])&&pp(t[0])}var rx,ox;function yw(r){if(rx==null){let t=Ke(r);rx=t.getParameter(t.MAX_TEXTURE_SIZE)}return rx}function bw(r){if(ox==null){let t=Ke(r);ox=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,ox)}function vw(r){if(r===0)return 0;let t,e=Ke(r);return tr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:tr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function tr(r,t){return r.getExtension(t)!=null}function cx(r){try{if(Ke(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function ww(r){if(r===0)return!1;let t=Ke(r);if(r===1){if(!tr(t,"OES_texture_float"))return!1}else if(!tr(t,"EXT_color_buffer_float"))return!1;return nx(t)}function Cw(r){if(r===0)return!1;let t=Ke(r);if(r===1){if(!tr(t,"OES_texture_float")||!tr(t,"WEBGL_color_buffer_float"))return!1}else{if(tr(t,"EXT_color_buffer_float"))return nx(t);let o="EXT_color_buffer_half_float";if(tr(t,o)){let n=t.getExtension(o);return sL(t,n)}return!1}return nx(t)}function nx(r){let t=Hl(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function sL(r,t){let e=Hl(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function Sw(r){return r!==2?!1:Ke(r).fenceSync!=null}function Jr(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var ut=D();ut.registerFlag("HAS_WEBGL",()=>ut.getNumber("WEBGL_VERSION")>0);ut.registerFlag("WEBGL_VERSION",()=>cx(2)?2:cx(1)?1:0);ut.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);ut.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>ut.get("WEBGL_VERSION")===2);ut.registerFlag("WEBGL_CPU_FORWARD",()=>!0);ut.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);ut.registerFlag("WEBGL_PACK",()=>ut.getBool("HAS_WEBGL"));ut.registerFlag("WEBGL_PACK_NORMALIZATION",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_CLIP",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_PACK_REDUCE",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_LAZILY_UNPACK",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_CONV_IM2COL",()=>ut.getBool("WEBGL_PACK"));ut.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>yw(ut.getNumber("WEBGL_VERSION")));ut.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>bw(ut.getNumber("WEBGL_VERSION")));ut.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=ut.getNumber("WEBGL_VERSION");return r===0?0:vw(r)});ut.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>ut.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!ho.isMobile());ut.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>ww(ut.getNumber("WEBGL_VERSION")));ut.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>ut.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:ut.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));ut.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>Cw(ut.getNumber("WEBGL_VERSION")));ut.registerFlag("WEBGL_FENCE_API_ENABLED",()=>Sw(ut.getNumber("WEBGL_VERSION")));ut.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>ut.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);ut.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});ut.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>ho.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});ut.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);ut.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);ut.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);ut.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);ut.registerFlag("WEBGL_EXP_CONV",()=>!1);ut.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>ut.getBool("IS_TEST"));ut.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);ut.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);ut.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function zt(){let r,t,e,o,n,s,a,i,c,l;return D().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=D().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",c="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:c,defineRound:l}}function Ar(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function hi(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function aL(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function Tw(r,t,e="index"){let o=r.map((s,a)=>a),n=aL(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,c=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${c};`}).join("")}function ac(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function ic(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var gp=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:Nw}=N;function Iw(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:h}=xp(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>iL(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=zt(),c=uL(i),l,u,p=fL(i);return t.isPacked?(l=cL(t.logicalShape,a,e.enableShapeUniforms),u=mL(i)):(l=lL(t.logicalShape,a,e.enableShapeUniforms),u=pL(i)),e.packedInputs&&(p+=xL),[p,c,u,n,l,s,e.userCode].join(`
`)}function lc(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return $L(r,t);case 1:return AL(r,t);case 2:return _L(r,t);case 3:return OL(r,t);case 4:return LL(r,t);case 5:return ML(r);case 6:return BL(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function kw(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return EL(r);case 1:return RL(r,t);case 2:return FL(r,t);case 3:return DL(r,t);default:return PL(r,t)}}function iL(r,t,e=!1,o){let n="";e?n+=kw(r,o):n+=lc(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=VL(r,t):n+=zL(r,t)),n}function cL(r,t,e){switch(r.length){case 0:return Ew();case 1:return yL(r,t,e);case 2:return IL(r,t,e);case 3:return vL(r,t,e);default:return CL(r,t,e)}}function lL(r,t,e){switch(r.length){case 0:return Ew();case 1:return bL(r,t,e);case 2:return kL(r,t,e);case 3:return wL(r,t,e);case 4:return SL(r,t,e);case 5:return TL(r,t);case 6:return NL(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function uL(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function pL(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function mL(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function fL(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${dL}
    ${hL}
    ${gL}
  `}var dL=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,hL=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,gL=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,xL=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function Ew(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function yL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function bL(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function vL(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function wL(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${hi(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Ar(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function CL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",c="b, r, c";for(let l=2;l<r.length-1;l++)a*=r[r.length-l-1],i=`
      int b${l} = index / ${a};
      index -= b${l} * ${a};
    `+i,c=`b${l}, `+c;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${c});
    }
  `}function SL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${hi(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Ar(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function TL(r,t){let e=Ar(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function NL(r,t){let e=Ar(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function IL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function kL(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function gi(r){return`offset${r}`}function EL(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=zt();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function $L(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=gi(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,c]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${c}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function RL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=zt();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function AL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${uc(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=gi(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function FL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],c=zt();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${c.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${c.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${l[0]}, ${l[1]}, row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `}function _L(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),c=a;if(c.length<e.length){let m=pc(r,c),f=["row","col"];return`
      ${lc(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${mc(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${uc(r)}
      }
    `;let l=s[0],u=s[1],p=gi(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${l}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function DL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=pc(r,m),h=["b","row","col"];return`
        ${kw(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${mc(h,f)});
        }
      `}let i=zt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let c=a[0],l=a[1],u=Math.ceil(e[2]/2),p=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${l}, ${p}, ${u}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function OL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:c}=y.squeezeShape(e),l=i;if(l.length<e.length){let h=pc(r,l),g=["row","col","depth"];return`
        ${lc(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${mc(g,c)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${uc(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],m=u[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=gi(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function PL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=zt();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,c=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],l=c[0],u=c[1],p=Math.ceil(s[a-1]/2),m=p*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let h=2;h<a-1;h++)f=`int b${h}, `+f,m*=s[a-h-1],d=`b${h} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function LL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:c,keptDims:l}=y.squeezeShape(e);if(c.length<e.length){let b=pc(r,c),C=["row","col","depth","depth2"];return`
      ${lc(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${mc(C,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${uc(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=gi(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function ML(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:c,keptDims:l}=y.squeezeShape(t);if(c.length<t.length){let h=pc(r,c),g=["row","col","depth","depth2","depth3"];return`
      ${lc(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${mc(g,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${uc(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1];if(f===i&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=gi(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function BL(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let g=pc(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${lc(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${mc(x,s)});
      }
    `}let a=t[5],i=t[4]*a,c=t[3]*i,l=t[2]*c,u=t[1]*l;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${l}, ${c}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${uc(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${c}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=gi(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${l} + depth * ${c} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${h};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function uc(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function VL(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=Nw(r.shapeInfo.logicalShape,t.logicalShape),c=dt(a),l=a-s,u,p=["x","y","z","w","u","v"];s===0?u="":a<2&&i.length>=1?u="coords = 0;":u=i.map(b=>`coords.${p[b+l]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,C)=>`coords.${p[C+l]}`).join(", ");let f="return outputValue;",h=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,C=s-1;i.indexOf(b)>-1&&i.indexOf(C)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(C)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${c} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function zL(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,c=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===c&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=dt(c),u=Nw(r.shapeInfo.logicalShape,t.logicalShape),p=c-i,m,f=["x","y","z","w","u","v"];i===0?m="":c<2&&u.length>=1?m="coords = 0;":m=u.map(h=>`coords.${f[h+p]} = 0;`).join(`
`);let d="";return c<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${f[g+p]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function dt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function xp(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,c=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:c,uniformShape:c?i:t,keptDims:n}}function pc(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function mc(r,t){return t.map(e=>r[e]).join(", ")}function Rw(r,t,e,o){let n=e.map((u,p)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=Iw(n,a,t),c=aw(r.gl,i),l=r.createProgram(c);return D().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:c,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:c,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a},lx(r,t,l))}function lx(r,t,e){let o={},n={},s={},a=[],i,c,l,u=null,p=null;p=r.getUniformLocation(e,"NAN",!1),D().getNumber("WEBGL_VERSION")===1&&(u=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),l=r.getUniformLocation(e,"outShapeStrides",m),c=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:u,nanLoc:p,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:l,outTexShapeLocation:c}}function $w(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,c=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,c))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${c} must match`)})}function Aw(r,t,e,o,n){t.program.enableShapeUniforms||($w(t.inShapeInfos,e),$w([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),D().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((c,l)=>{let u=t.program.variableNames[l],p=t.uniformLocations[u],m=t.uniformLocations[`offset${u}`],f=t.inShapesLocations[`${u}Shape`],d=t.inTexShapesLocations[`${u}TexShape`];if(f){let{uniformShape:h}=xp(t.program.packedInputs,c.shape,c.texData.texShape);switch(h.length){case 1:r.gl.uniform1iv(f,new Int32Array(h));break;case 2:r.gl.uniform2iv(f,new Int32Array(h));break;case 3:r.gl.uniform3iv(f,new Int32Array(h));break;case 4:r.gl.uniform4iv(f,new Int32Array(h));break;default:break}}if(d&&r.gl.uniform2i(d,c.texData.texShape[0],c.texData.texShape[1]),p!=null){if(c.isUniform){if(y.sizeFromShape(c.shape)<2)r.gl.uniform1f(p,c.uniformValues[0]);else{let h=c.uniformValues;h instanceof Float32Array||(h=new Float32Array(h)),r.gl.uniform1fv(p,h)}return}c.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,p,l)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let c=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(c));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(c));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(c));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((c,l)=>{let u=t.customUniformLocations[l],p=n[l];if(c.type==="float")r.gl.uniform1fv(u,p);else if(c.type==="vec2")r.gl.uniform2fv(u,p);else if(c.type==="vec3")r.gl.uniform3fv(u,p);else if(c.type==="vec4")r.gl.uniform4fv(u,p);else if(c.type==="int")r.gl.uniform1iv(u,p);else if(c.type==="ivec2")r.gl.uniform2iv(u,p);else if(c.type==="ivec3")r.gl.uniform3iv(u,p);else if(c.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}),r.executeProgram()}function Fw(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let c=a.texData.texShape,{useSqueezeShape:l,uniformShape:u,keptDims:p}=xp(r.packedInputs,a.shape,c),m="",f="",d="";if(u.length===1&&r.packedInputs){let k=[Math.ceil(c[0]/2),Math.ceil(c[1]/2)];m=`${k[0]>1}_${k[1]>1}`}else if(u.length===2&&!r.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let k=y.computeStrides(u);d=`${k[0]===c[1]}_${k[k.length-1]===c[1]}`}let h=a.shape.length,g=u.length===2&&y.arraysEqual(a.shape,c),x=y.sizeFromShape(a.shape)===1,b=N.getBroadcastDims(a.shape,e.shape),C=!r.packedInputs&&h===e.shape.length&&y.arraysEqual(c,e.texData.texShape),S=r.packedInputs||u.length>2?"":`${c[0]>1}_${c[1]>1}`;o+=`${h}_${C}_${l?p:""}_${u.length}_${x}_${b}_${g}_${m}_${f}_${d}_${S}_${i}`}else{let c=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${c}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${D().getNumber("WEBGL_VERSION")}`,s}function _t(r){return D().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var yp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Xn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?hi(["r","c","d"],t):Ar(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var bp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Xn.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?hi(["r","c","d"],t):Ar(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var vp=class{constructor(t){this.variableNames=["A"],this.outTexUsage=ye.DOWNLOAD;let e=zt();this.outputShape=t,this.userCode=`
      ${gp}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var wp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=ye.DOWNLOAD;let e=zt();this.outputShape=t,this.userCode=`
      ${gp}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var Cp=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?ic():ac(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var Sp=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=zt();this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let c=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${c}] = values[0];
            } else if (offset == 1) {
              result[${c}] = values[1];
            } else if (offset == 2) {
              result[${c}] = values[2];
            } else {
              result[${c}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?ic():ac(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function _w(r){let t=zt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return sw(r,e)}function Dw(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return lw(r,t)}function Ow(r){let t=new Uint16Array([0,1,2,2,1,3]);return uw(r,t)}function Xl(r,t,e,o,n,s){mw(t,e);let a=pw(r),i=r.TEXTURE_2D;return at(r,()=>r.bindTexture(i,a)),at(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),at(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),at(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),at(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),D().getNumber("WEBGL_VERSION")===1?at(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):at(r,()=>r.texStorage2D(i,1,o,t,e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function ux(r){return r.internalFormatFloat}function Pw(r,t,e,o){let[n,s]=fi(t,e);return Xl(r,n,s,ux(o),o.textureFormatFloat,r.FLOAT)}function px(r){return r.internalFormatHalfFloat}function Lw(r,t,e,o){let[n,s]=fi(t,e);return Xl(r,n,s,px(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function mx(r){return r.downloadTextureFormat}function Mw(r,t,e,o){let[n,s]=fi(t,e);return Xl(r,n,s,mx(o),r.RGBA,r.UNSIGNED_BYTE)}function fx(r){return r.internalFormatPackedFloat}function Bw(r,t,e,o){let[n,s]=Zr(t,e);return Xl(r,n,s,fx(o),r.RGBA,r.FLOAT)}function dx(r){return r.internalFormatPackedHalfFloat}function Vw(r,t,e,o){let[n,s]=Zr(t,e);return Xl(r,n,s,dx(o),r.RGBA,o.textureTypeHalfFloat)}function zw(r,t,e){return at(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),ax(r,t,"clipSpacePos",e,3,20,0)&&ax(r,t,"uv",e,2,20,12)}function Ww(r,t,e,o,n,s){at(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,c;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,c=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,c=s.internalFormatPackedFloat),a.set(n),D().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,c,e,o,0,r.RGBA,i,a)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Gw(r,t,e){at(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?D().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):D().getNumber("WEBGL_VERSION")===2?at(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):at(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),at(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Uw(r,t,e,o){let n=r.createBuffer();at(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return at(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),at(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),at(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function Hw(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function Kw(r,t,e,o){let[n,s]=fi(t,e),a=4,i=new Uint8Array(rw(t*e,a));return at(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function qw(r,t,e,o,n,s,a,i){let c=r,l=new Float32Array(ow(s,a));return c.bindBuffer(c.PIXEL_PACK_BUFFER,t),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,l),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),l}function Xw(r,t,e){let o=new Float32Array(t*e*4);return at(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var fc=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=D().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,ew(e,t)):this.gl=Ke(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),D().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Kl(this.gl,s),tr(this.gl,a))this.textureHalfFloatExtension=Kl(this.gl,a);else if(D().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),tr(this.gl,n))this.colorBufferHalfFloatExtension=Kl(this.gl,n);else if(D().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",tr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(tr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=Dw(this.gl),this.indexBuffer=Ow(this.gl),this.framebuffer=fw(this.gl),this.textureConfig=Hl(this.gl,this.textureHalfFloatExtension)}get debug(){return D().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;at(t,()=>t.finish()),at(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),at(t,()=>t.deleteFramebuffer(this.framebuffer)),at(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),at(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),at(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),Pw(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),Lw(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),Mw(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),Gw(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),Ww(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),Vw(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),Bw(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(ix(this.gl,this.framebuffer),this.outputTexture=null),at(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>Kw(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return qw(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return Hw(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=Uw(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(D().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>Xw(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=_w(e));let o=iw(e);return at(e,()=>e.attachShader(o,this.vertexShader)),at(e,()=>e.attachShader(o,t)),cw(e,o),this.debug&&mp(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=zw(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&at(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&mp(this.gl,this.program),at(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?dw(this.gl,t,e):hw(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),at(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),gw(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Zr(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&mp(this.gl,this.program),ql(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),at(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),at(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Kl(this.gl,D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=HL(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in D().platform&&(o=D().platform.setTimeoutCustom.bind(D().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),fp(this.gl,t,this.framebuffer),this.debug&&ql(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(fp(this.gl,this.outputTexture,this.framebuffer),this.debug&&ql(this.gl)):ix(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;fp(n,t,this.framebuffer),this.debug&&ql(n),this.outputTexture=t,at(n,()=>n.viewport(0,0,e,o)),at(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),at(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function HL(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var Wx={};Nt(Wx,{addImpl:()=>xx,bincountImpl:()=>gc,bincountReduceImpl:()=>Tp,castImpl:()=>gx,ceilImpl:()=>yx,concatImpl:()=>Np,equalImpl:()=>bx,expImpl:()=>wx,expm1Impl:()=>Sx,floorImpl:()=>Tx,gatherNdImpl:()=>Ip,gatherV2Impl:()=>kp,greaterEqualImpl:()=>Ix,greaterImpl:()=>Nx,lessEqualImpl:()=>Ex,lessImpl:()=>kx,linSpaceImpl:()=>Ep,logImpl:()=>$x,maxImpl:()=>$p,maximumImpl:()=>Rx,minimumImpl:()=>Ax,multiplyImpl:()=>jl,negImpl:()=>Fx,notEqualImpl:()=>_x,prodImpl:()=>Dx,raggedGatherImpl:()=>Rp,raggedTensorToTensorImpl:()=>Ap,rangeImpl:()=>Fp,rsqrtImpl:()=>Px,scatterImpl:()=>ko,sigmoidImpl:()=>CC,simpleAbsImpl:()=>hx,sliceImpl:()=>Mx,sparseFillEmptyRowsImpl:()=>_p,sparseReshapeImpl:()=>Dp,sparseSegmentReductionImpl:()=>yc,sqrtImpl:()=>NC,squaredDifferenceImpl:()=>Bx,stridedSliceImpl:()=>Op,stringNGramsImpl:()=>Pp,stringSplitImpl:()=>Lp,stringToHashBucketFastImpl:()=>Mp,subImpl:()=>zx,tileImpl:()=>Bp,topKImpl:()=>Vp,transposeImpl:()=>xc,uniqueImpl:()=>zp});function G(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function hx(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var KL=r=>{let{x:t}=r.inputs,e=r.backend;G(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=hx(n),e.makeOutput(o,t.shape,t.dtype)},jw={kernelName:"Abs",backendName:"cpu",kernelFunc:KL};function wt(r){return(t,e,o,n,s)=>{let a=N.assertAndGetBroadcastShape(t,e),i=a.length,c=y.computeStrides(a),l=y.sizeFromShape(a),u=y.getTypedArrayFromDType(s,l),p=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),h=N.getBroadcastDims(t,a),g=N.getBroadcastDims(e,a);if(h.length+g.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let b=y.indexToLoc(x,i,c),C=b.slice(-p);h.forEach(R=>C[R]=0);let S=y.locToIndex(C,p,f),k=b.slice(-m);g.forEach(R=>k[R]=0);let $=y.locToIndex(k,m,d);u[x]=r(o[S],n[$])}return[u,a]}}function se(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),c=e.data.get(i.dataId);return c.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var Yw={kernelName:fs,backendName:"cpu",kernelFunc:se};function dc(r,t,e="float32"){if(e==="complex64"){let n=dc(r,t,"float32"),s=dc(r,t,"float32");return se({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function be(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var Qw={kernelName:po,backendName:"cpu",kernelFunc:be};function mr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var Zw={kernelName:fa,backendName:"cpu",kernelFunc:mr};function gx(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=wt((i,c)=>i!==c?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function fr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return be({inputs:{x:n},backend:e});let u=dc(e,n.shape,n.dtype),p=fr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=se({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let u=mr({inputs:{input:n},backend:e}),p=fr({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!y.hasEncodingLoss(n.dtype,s)){let u=be({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,c,l]=gx(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,l)}var Jw={kernelName:uo,backendName:"cpu",kernelFunc:fr};function It(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;G([a,i],r);let l=c.data.get(a.dataId).values,u=c.data.get(i.dataId).values,p=a.dtype==="string"?N.fromUint8ToStringArray(l):l,m=a.dtype==="string"?N.fromUint8ToStringArray(u):u,f=o||a.dtype,[d,h]=t(a.shape,i.shape,p,m,f);return c.makeTensorInfo(h,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let l=fr({inputs:{x:a},backend:c,attrs:{dtype:"complex64"}}),u=c.data.get(l.dataId),p=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=c.data.get(p.dataId).values,d=c.data.get(m.dataId).values,h=fr({inputs:{x:i},backend:c,attrs:{dtype:"complex64"}}),g=c.data.get(h.dataId),x=g.complexTensorInfos.real,b=g.complexTensorInfos.imag,C=c.data.get(x.dataId).values,S=c.data.get(b.dataId).values,[k,$,R]=e(a.shape,i.shape,f,d,C,S),A=c.makeTensorInfo(R,"float32",k),F=c.makeTensorInfo(R,"float32",$),_=se({inputs:{real:A,imag:F},backend:c});return c.disposeIntermediateTensorInfo(l),c.disposeIntermediateTensorInfo(h),c.disposeIntermediateTensorInfo(A),c.disposeIntermediateTensorInfo(F),_}else{let l=c.data.get(a.dataId).values,u=c.data.get(i.dataId).values,p=o||a.dtype,[m,f]=t(a.shape,i.shape,l,u,p);return c.makeTensorInfo(f,p,m)}}}function hc(r){return(t,e,o,n,s,a)=>{let i=N.assertAndGetBroadcastShape(t,e),c=y.sizeFromShape(i),l=i.length,u=y.computeStrides(i),p=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c),f=N.getBroadcastDims(t,i),d=N.getBroadcastDims(e,i),h=N.mergeRealAndImagArrays(o,n),g=N.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),C=e.length,S=y.computeStrides(e);if(f.length+d.length===0)for(let k=0;k<p.length;k++){let $=k%h.length,R=k%g.length,A=r(h[$*2],h[$*2+1],g[R*2],g[R*2+1]);p[k]=A.real,m[k]=A.imag}else for(let k=0;k<p.length;k++){let $=y.indexToLoc(k,l,u),R=$.slice(-x);f.forEach(L=>R[L]=0);let A=y.locToIndex(R,x,b),F=$.slice(-C);d.forEach(L=>F[L]=0);let _=y.locToIndex(F,C,S),O=r(h[A*2],h[A*2+1],g[_*2],g[_*2+1]);p[k]=O.real,m[k]=O.imag}return[p,m,i]}}var xx=wt(((r,t)=>r+t)),qL=hc(((r,t,e,o)=>({real:r+e,imag:t+o}))),to=It("Add",xx,qL),tC={kernelName:"Add",backendName:"cpu",kernelFunc:to};function gc(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let c=r[i];if(c<0)throw new Error("Input x must be non-negative!");c>=n||(s>0?a[c]+=t[i]:a[c]+=1)}return a}function Tp(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=rt([n,e],t.dtype);for(let i=0;i<n;i++)for(let c=0;c<s;c++){let l=r.get(i,c);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(o?a.set(1,i,l):t.size>0?a.set(a.get(i,l)+t.get(i,c),i,l):a.set(a.get(i,l)+1,i,l))}return a}function Re(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function pt(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(G(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,c=i.data.get(a.dataId).values,l=y.sizeFromShape(a.shape),u=e||a.dtype,p=y.getArrayFromDType(u,l);for(let m=0;m<l;++m)p[m]=t(c[m],n);return i.makeTensorInfo(a.shape,u,p)}}function dr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(G(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,c=i.data.get(a.dataId).values,l=e||a.dtype,u=t(c,l,n);return i.makeTensorInfo(a.shape,l,u)}}var yx=Re(r=>Math.ceil(r)),XL=dr(Ho,yx),eC={kernelName:Ho,backendName:"cpu",kernelFunc:XL};function Np(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?N.fromUint8ToStringArray(a.vals):a.vals,c=0;for(let l=0;l<a.shape[0];++l){let u=l*t[1]+s;for(let p=0;p<a.shape[1];++p)n[u+p]=i[c++]}s+=a.shape[1]})}return n}var bx=wt((r,t)=>r===t?1:0),vx=It(jo,bx,null,"bool"),rC={kernelName:jo,backendName:"cpu",kernelFunc:vx};var wx=Re(r=>Math.exp(r)),Cx=dr("Exp",wx,"float32"),oC={kernelName:"Exp",backendName:"cpu",kernelFunc:Cx};var Sx=Re(r=>Math.expm1(r)),jL=dr(Yo,Sx),nC={kernelName:Yo,backendName:"cpu",kernelFunc:jL};var Tx=Re(r=>Math.floor(r)),YL=dr(Qo,Tx),sC={kernelName:Qo,backendName:"cpu",kernelFunc:YL};function Ip(r,t,e,o,n,s,a,i,c){let l=rt([o,s],e);for(let u=0;u<o;u++){let p=[],m=0;for(let f=0;f<n;f++){let d=r[u*n+f];m+=d*a[f],p.push(d)}if(m<0||m>=c/s)throw new Error(`Invalid indices: ${p} does not index into ${i}`);for(let f=0;f<s;f++)l.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}function kp(r,t,e){let o=rt(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],c=a[2],l=t.locToIndex([i,c]);a[2]=t.values[l];let u=r.locToIndex(a);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var Nx=wt((r,t)=>r>t?1:0),QL=It(Jo,Nx,null,"bool"),aC={kernelName:Jo,backendName:"cpu",kernelFunc:QL};var Ix=wt((r,t)=>r>=t?1:0),ZL=It(tn,Ix,null,"bool"),iC={kernelName:tn,backendName:"cpu",kernelFunc:ZL};var kx=wt((r,t)=>r<t?1:0),JL=It(nn,kx,null,"bool"),cC={kernelName:nn,backendName:"cpu",kernelFunc:JL};var Ex=wt((r,t)=>r<=t?1:0),t3=It(sn,Ex,null,"bool"),lC={kernelName:sn,backendName:"cpu",kernelFunc:t3};function Ep(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var $x=Re(r=>Math.log(r)),e3=dr("Log",$x),uC={kernelName:"Log",backendName:"cpu",kernelFunc:e3};function $p(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let c=0;c<t;++c){let l=r[a+c];(Number.isNaN(l)||l>i)&&(i=l)}n[s]=i}return n}var Rx=wt(((r,t)=>Math.max(r,t))),r3=It(pn,Rx),pC={kernelName:pn,backendName:"cpu",kernelFunc:r3};var Ax=wt(((r,t)=>Math.min(r,t))),o3=It(mn,Ax),mC={kernelName:mn,backendName:"cpu",kernelFunc:o3};var jl=wt(((r,t)=>r*t)),n3=hc(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),xi=It(fn,jl,n3),fC={kernelName:fn,backendName:"cpu",kernelFunc:xi};function Fx(r,t,e){let o=y.createScalarValue(-1,e);return jl([],t,o,r,e)}function s3(r){let{inputs:t,backend:e}=r,{x:o}=t;G(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=Fx(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var dC={kernelName:"Neg",backendName:"cpu",kernelFunc:s3};var _x=wt(((r,t)=>r!==t?1:0)),a3=It(dn,_x,null,"bool"),hC={kernelName:dn,backendName:"cpu",kernelFunc:a3};function xc(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),c=y.computeStrides(n),l=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let u=0;u<a;++u){let p=y.indexToLoc(u,s,i),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[o[d]];let f=y.locToIndex(m,s,c);l[f]=r[u]}return l}function Wt(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;G(n,"transpose");let a=n.shape.length,i=new Array(a);for(let p=0;p<i.length;p++)i[p]=n.shape[s[p]];let c=o.data.get(n.dataId).values,l=xc(c,n.shape,n.dtype,s,i);return{dataId:o.write(l,i,n.dtype),shape:i,dtype:n.dtype}}var gC={kernelName:fo,backendName:"cpu",kernelFunc:Wt};function Dx(r,t,e,o){let[n,s]=N.computeOutAndReduceShapes(r,o),a=Yt(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),c=y.sizeFromShape(s);for(let l=0;l<i.length;++l){let u=l*c,p=1;for(let m=0;m<c;++m)p*=e[u+m];i[l]=p}return{outVals:i,outShape:n,outDtype:a}}function i3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;G(n,"prod");let i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=N.getAxesPermutation(c,i),u=c,p=n,m=[];l!=null&&(p=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(p),u=N.getInnerMostAxes(u.length,i));let f=e.data.get(p.dataId).values,{outVals:d,outShape:h,outDtype:g}=Dx(p.shape,p.dtype,f,u),x=h;return a&&(x=N.expandShapeToKeepDim(h,c)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,g,d)}var xC={kernelName:la,backendName:"cpu",kernelFunc:i3};function c3(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function l3(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function u3(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);l3(e,o);let c=1;for(let l=0;l<t.length-1;++l){c*=t[l];let u=t[l+1];for(let p=1;p<c+1;++p)i[l].push(p*u)}for(let l=0;l<r.length;++l){let u=r[l],p=r[l]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let h=i[d],g=h[h.length-1]-f[u];for(let x=u;x<p;++x)i[d].push(f[x+1]+g)}u=f[u],p=f[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:i,valueSlices:n,numValues:s}}function p3(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function yC(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function m3(r,t,e,o,n,s){let a=yC(t,2)[1],i=yC(s,2)[1],c=0;for(let l of e)for(let u=l[0];u<l[1];++u){for(let p=0;p<o;++p)n[c*i+p]=r[u*a+p];++c}}function f3(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,c=i===0?0:i/t[0];return m3(r,t,o,c,a,s),[a,s]}function Rp(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let c=t[0][0]-1;if(c3(s,a,c),o.length===0)throw new Error("params.rank must be nonzero");let l=o[0],{outSplits:u,valueSlices:p,numValues:m}=u3(s,a,r,l),f=p3(u),d=f3(e,o,n,p,m);return[f,d[0],d[1]]}var hr=N.RowPartitionType,Ox=class r{constructor(t,e,o,n,s,a,i,c,l,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=c,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=N.getRowPartitionTypesHelper(u),this.raggedRank=N.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===hr.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===hr.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case hr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case hr.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${hr[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return vC(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;N.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=N.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let c=t[i+1]-t[i],l=Math.min(n,c),u=e[i];u===-1&&(l=0);for(let p=0;p<l;++p)a.push(u),u+=o;for(let p=0;p<c-l;++p)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,c=t[0];if(c>=e.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${e.length}`);let l=e[c];a.push(l);for(let u=1;u<s;++u){let p=t[u];if(p===c)l>=0&&(++i,i<n?l+=o:l=-1);else{if(i=0,c=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);l=e[p]}a.push(l)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case hr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case hr.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${hr[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case hr.FIRST_DIM_SIZE:return t[0];case hr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case hr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${hr[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let c=n.length-2;c>=0;--c)n[c]=n[c+1]*o[c+1];let s=vC(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let c=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let l=1;l<=this.raggedRank;++l)c=this.calculateOutputIndex(l-1,c,n[l],o[l]);this.setOutput(this.raggedRank,c,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let c=y.sizeFromShape(i),l=e.length,u=this.defaultValue;if(u.length!==c&&u.length!==1){let d=this.defaultValueShape;it(()=>{let h=P(u,d);u=vo(h,i).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=l;++d){let h=d<l?e[d]:-1;if(h===f){++f;continue}if(m<f){let g=s.subarray(p*c),x=a.subarray(m*c),b=(f-m)*c;bC(x,g,b)}if(d>=l){let g=o.length;h=Math.floor(g/c)}if(h>f)if(this.defaultValue.length===1)a.subarray(f*c,h*c).fill(this.defaultValue[0]),f=h;else for(;h>f;){let g=a.slice(f*c);bC(g,u,c),++f}h<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function bC(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function vC(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Ap(r,t,e,o,n,s,a,i,c,l){return new Ox(r,t,e,o,n,s,a,i,c,l).compute()}function Fp(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),c=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),c[0]=r;for(let l=1;l<c.length;l++)c[l]=c[l-1]+e;return c}var Px=Re(r=>1/Math.sqrt(r)),d3=dr(bn,Px),wC={kernelName:bn,backendName:"cpu",kernelFunc:d3};function ko(r,t,e,o,n,s,a,i,c,l){let u=[o/n,n],p=r.values,m=t.values;if(o===0)return rt(e,t.dtype);let f=rt(u,t.dtype);typeof c=="string"||typeof c=="number"?f.values.fill(c):typeof c=="boolean"&&f.values.fill(+c);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<a;x++){let b=p[d*a+x];h.push(b),g+=b*i[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)l?f.values[g*n+x]+=m[d*n+x]:f.values[g*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var CC=Re(r=>1/(1+Math.exp(-r))),Lx=pt(Sn,r=>1/(1+Math.exp(-r))),SC={kernelName:Sn,backendName:"cpu",kernelFunc:Lx};function Mx(r,t,e,o,n){let s=ne.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let p=ne.computeFlatOffset(t,i);return n==="string"?r.slice(p,p+a):r.subarray(p,p+a)}let c=n==="string"?N.fromUint8ToStringArray(r):r,l=rt(o,n,c),u=rt(e,n);for(let p=0;p<u.size;++p){let m=u.indexToLoc(p),f=m.map((d,h)=>d+t[h]);u.set(l.get(...f),...m)}return n==="string"?N.fromStringArrayToUint8(u.values):u.values}function gr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;G(n,"slice");let[i,c]=ne.parseSliceParams(n,s,a);ne.assertParamsValid(n,i,c);let l=e.data.get(n.dataId).values,u=Mx(l,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,u)}var TC={kernelName:wa,backendName:"cpu",kernelFunc:gr};function _p(r,t,e,o,n,s,a){let i=t[0],c=s[0],l=new Array(c),u=new Array(i),p=t[1];if(c===0){if(i!==0)throw new Error(N.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let g=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[g,[0,p],x,l,u]}let m=!0,f=0,d=new Array(c).fill(0);for(let g=0;g<i;++g){let x=r[g*p];if(x<0)throw new Error(N.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=c)throw new Error(N.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,c));++d[x],m=m&&x>=f,f=x}let h=!0;for(let g=0;g<c;++g){let x=d[g]===0;l[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&m){let g=r,x=o;for(let b=0;b<i;++b)u[b]=b;return[g,[i,p],x,l,u]}else{let g=d[c-1],x=y.getArrayFromDType(e,g*p),b=y.getArrayFromDType(n,g),C=new Array(c).fill(0);for(let S=0;S<i;++S){let k=r[S*p],$=C[k],R=(k===0?0:d[k-1])+$;C[k]++;for(let A=0;A<p;++A)x[R*p+A]=r[S*p+A];b[R]=o[S],u[S]=R}for(let S=0;S<c;++S)if(C[S]===0){let $=S===0?0:d[S-1];x[$*p+0]=S;for(let R=1;R<p;++R)x[$*p+R]=0;b[$]=a}return[x,[g,p],b,l,u]}}function Dp(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,c=[],l=1,u=-1;for(let g=0;g<i;++g){let x=n[g];if(x===-1){if(u!==-1)throw new Error(N.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,g));u=g,c.push(1)}else{if(x<0)throw new Error(N.getSparseReshapeNegativeOutputDimErrorMessage(g,x));l*=x,c.push(x)}}if(u!==-1){if(l<=0)throw new Error(N.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/l);if(l*g!==s)throw new Error(N.getSparseReshapeInputOutputMultipleErrorMessage(o,c));c[u]=g}if(y.sizeFromShape(c)!==s)throw new Error(N.getSparseReshapeInputOutputMismatchErrorMessage(o,c));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let g=m-2;g>=0;--g)f[g]=f[g+1]*o[g+1]}let d=[];if(i>0){d[i-1]=1;for(let g=i-2;g>=0;--g)d[g]=d[g+1]*c[g+1]}let h=y.getArrayFromDType(e,a*i);for(let g=0;g<a;++g){let x=0;for(let b=0;b<m;++b)x+=r[g*m+b]*f[b];for(let b=0;b<i;++b)h[g*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[h,[a,i],c]}function yc(r,t,e,o,n,s=!1,a=0){let i=o.length,c=[t[0],r.length/t[0]],l=c[1],p=i>0?n[i-1]+1:0;if(p<0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((C,S)=>C*S,1),d=y.getArrayFromDType(e,f);if(i===0)return p>0&&d.fill(a),[d,m];if(p<=0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,b=n[h];for(;;){let C=0;if(g<i){if(C=n[g],b===C){++g;continue}if(b>=C)throw new Error(N.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=p)throw new Error(N.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,p));b>x&&d.fill(a,x*l,b*l);for(let S=h;S<g;++S){let k=o[S];if(k<0||k>=c[0])throw new Error(N.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(S,o[S],c[0]));for(let $=0;$<l;$++)d[b*l+$]+=r[k*l+$]}if(s)for(let S=0;S<l;S++)d[b*l+S]/=g-h;if(h=g,++g,x=b+1,b=C,g>i)break}return x<p&&d.fill(a,x*l,p*l),[d,m]}var NC=Re(r=>Math.sqrt(r)),h3=pt(Nn,r=>Math.sqrt(r)),IC={kernelName:Nn,backendName:"cpu",kernelFunc:h3};var Bx=wt(((r,t)=>{let e=r-t;return e*e})),g3=It(In,Bx),kC={kernelName:In,backendName:"cpu",kernelFunc:g3};function Op(r,t,e,o){let n=rt(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let c=0;c<i.length;c++)i[c]=a[c]*e[c]+o[c];n.set(t.get(...i),...a)}return n}var Vx=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let c=this.getPadWidth(a),l=Math.max(0,c-i),u=Math.max(0,c-(s-(i+1))),p=a-(l+u),m=e+(l>0?0:i-c),f=0;f+=l*this.leftPad.length;for(let b=0;b<p;++b)f+=t[m+b].length;f+=u*this.rightPad.length;let d=l+u+p-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let h=o[n+i],g=0,x=b=>b.forEach(C=>h[g++]=C);for(let b=0;b<l;++b)x(this.leftPad),x(this.separator);for(let b=0;b<p-1;++b)x(t[m+b]),x(this.separator);if(p>0){x(t[m+p-1]);for(let b=0;b<u;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<u-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let c=e[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let l=1;l<n;++l){let u=e[l]>=c;if(u=u&&e[l]<=o,!u)throw new Error(`Invalid split value ${e[l]}, must be in [${c}, ${o}]`);c=e[l]}if(c!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${c}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let c=new Array(o);for(let l=0;l<=s;++l)a[l]=0;return[c,a]}a[0]=0;for(let c=1;c<=s;++c){let l=e[c]-e[c-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(l,p)}),this.preserveShort&&l>0&&u===0&&(u=1),a[c]=a[c-1]+u}let i=new Array(a[s]);for(let c=0;c<s;++c){let l=e[c],u=a[c];if(this.nGramWidths.forEach(p=>{let m=e[c+1]-e[c],f=this.getNumNGrams(m,p);this.createNGrams(t,l,i,u,f,p),u+=f}),this.preserveShort&&u===a[c]){let p=e[c+1]-e[c];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,l,i,u,1,m)}}return[i,a]}};function Pp(r,t,e,o,n,s,a,i){return new Vx(e,o,n,s,a,i).compute(r,t)}function x3(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function Lp(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;x3(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let c=y.getArrayFromDType("int32",s*2),l=new Array(s),u=[o,a],p=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)c[p*2]=m,c[p*2+1]=f,l[p]=n[p],++p;return[c,l,u]}function Mp(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var zx=wt(((r,t)=>r-t)),y3=hc(((r,t,e,o)=>({real:r-e,imag:t-o}))),Yl=It("Sub",zx,y3),EC={kernelName:"Sub",backendName:"cpu",kernelFunc:Yl};function Bp(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=rt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let c=0;c<a.length;c++)a[c]=s[c]%r.shape[c];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var Ql=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function $C(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,c=t-e+1,l=Math.log(i),u=.5*Math.exp(2*l/3),p=.5*Math.sqrt(l*u*(i-u)/i)*Math.sign(c-i/2),m=Math.max(e,Math.floor(t-c*u/i+p)),f=Math.min(o,Math.floor(t+(i-c)*u/i+p));$C(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),Ql(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;Ql(r[s],n)<0;)s=s+1;for(;Ql(r[a],n)>0;)a=a-1}Ql(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Vp(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],c=y.getTypedArrayFromDType(e,a*o),l=y.getTypedArrayFromDType("int32",a*o);for(let p=0;p<a;p++){let m=p*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,C)=>d[C]={value:b,index:C}),o<d.length&&($C(d,o),d=d.slice(0,o)),n&&d.sort(Ql);let h=p*o,g=c.subarray(h,h+o),x=l.subarray(h,h+o);for(let b=0;b<o;b++)g[b]=d[b].value,x[b]=d[b].index}let u=t.slice();return u[u.length-1]=o,[rt(u,e,c),rt(u,"int32",l)]}function zp(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),c=new Rt(s,o,r),l=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(u)h=r[d].toString();else{let g=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)g.push(c.get(x,d,b));h=g.join(",")}if(a[h]!==void 0)i[d]=a[h];else{let g=Object.keys(a).length;a[h]=g,i[d]=g,l.push(d)}}let p=s.slice();p[1]=Object.keys(a).length;let m=new Rt(p,o);l.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(c.get(g,d,x),g,h,x)});let f=e.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:RC,bincountImpl:Wp,bincountReduceImpl:AC,castImpl:FC,ceilImpl:_C,concatImpl:DC,equalImpl:OC,expImpl:PC,expm1Impl:LC,floorImpl:MC,gatherNdImpl:BC,gatherV2Impl:VC,greaterImpl:zC,greaterEqualImpl:WC,lessImpl:GC,lessEqualImpl:UC,linSpaceImpl:HC,logImpl:KC,maxImpl:qC,maximumImpl:XC,minimumImpl:jC,multiplyImpl:YC,negImpl:QC,notEqualImpl:ZC,prodImpl:JC,raggedGatherImpl:t1,raggedTensorToTensorImpl:e1,rangeImpl:r1,rsqrtImpl:o1,scatterImpl:n1,sigmoidImpl:s1,simpleAbsImpl:Gp,sliceImpl:a1,sparseFillEmptyRowsImpl:i1,sparseReshapeImpl:c1,sparseSegmentReductionImpl:Up,sqrtImpl:l1,stridedSliceImpl:u1,stringNGramsImpl:p1,stringSplitImpl:m1,stringToHashBucketFastImpl:f1,subImpl:d1,tileImpl:h1,topKImpl:g1,transposeImpl:yi,uniqueImpl:x1}=Wx;function Gx(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function Xt(r,t){return t===1?[r]:Gx(r,t)}function y1(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Hp=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=_t(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=Xt("rc",this.rank),o=dt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var bc=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${b3(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?ic():ac(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function b3(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?Tw(["r","c","d"],"inputShape"):Ar(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Kp=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=v1(e,o),s=w1(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=b1(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let c=this.freeTextures[s].shift();return this.usedTextures[s].push(c),c}let i;return n===fe.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===fe.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===fe.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===fe.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===fe.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=v1(o,n),a=w1(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=b1(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),c=D().get("WEBGL_DELETE_TEXTURE_THRESHOLD");c!==-1&&this._numBytesAllocated>c?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let l=this.usedTextures[a],u=l.indexOf(t);if(u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l.splice(u,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function v3(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function b1(r,t,e,o,n){let s=w3(t,o),a;if(n){let[c,l]=Zr(r[0],r[1]);a=c*l}else{let[c,l]=fi(r[0],r[1]);a=c*l}let i=v3(e,s);return a*i}function w3(r,t){switch(r){case fe.PACKED_2X2_FLOAT32:return fx(t);case fe.PACKED_2X2_FLOAT16:return dx(t);case fe.UNPACKED_FLOAT32:return ux(t);case fe.UNPACKED_FLOAT16:return px(t);case fe.PACKED_4X1_UNSIGNED_BYTE:return mx(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function C3(r){return D().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?fe.PACKED_2X2_FLOAT32:fe.UNPACKED_FLOAT32:r?fe.PACKED_2X2_FLOAT16:fe.UNPACKED_FLOAT16}function v1(r,t){if(r===ye.UPLOAD)return fe.PACKED_2X2_FLOAT32;if(r===ye.RENDER||r==null)return C3(t);if(r===ye.DOWNLOAD||r===ye.PIXELS)return fe.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function w1(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Ne=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},re="if (isnan(x)) return x;",C1="return x;",Ux="return abs(x);";var S1="return (x >= 0.0) ? x : (exp(x) - 1.0);",T1=re+`
  return (x < 0.0) ? 0.0 : x;
`,N1=re+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,bi="return x;",I1="return 1.0 / (1.0 + exp(-1.0 * x));";var E1="return x;",$1=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,R1=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,A1=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,F1="return 1.0 / (1.0 + exp(-1.0 * x));",er=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var qp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let e=t.length,o=Xt("rc",e),n=dt(e),s=y1(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var T3=me.whereImpl,N3=1e-7,I3=1e-4,Xp={};function k3(r){return r in Xp||(Xp[r]={}),Xp[r]}var E3=D().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),$3=600;function R3(){return D().global.screen==null?1024:D().global.screen.height*D().global.screen.width*window.devicePixelRatio*$3/1024/1024}var Zl=class r extends Pr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!D().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof fc)e=t;else{let o=Ke(D().getNumber("WEBGL_VERSION"),t);e=new fc(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Ke(D().getNumber("WEBGL_VERSION"));e=new fc(o),this.binaryCache=k3(D().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Kp(this.gpgpu),this.numMBBeforeWarning=R3(),this.texData=new Po(this,ze())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((D().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||D().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:ye.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(D().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:ye.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:c}=e;if(a!=null){let m;c?m=new er(i,bi):m=new Ne(i,bi);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let l=this.activeTimers!=null,u;l&&(u=y.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=N.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=y.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:c}=e;if(s!=null){let d;c?d=new er(n,bi):d=new Ne(n,bi);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(D().getBool("DEBUG")&&!D().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&D().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,u;if(a!=="complex64"&&D().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);l=this.gpgpu.createBufferFromTexture(d.texture.texture,...Ul(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),h=d[0],g=d[1];p=N.mergeRealAndImagArrays(h,g)}else if(l==null)p=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(l,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),l!=null){let d=this.gpgpu.gl;at(d,()=>d.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&ze().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:c,texture:l}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;c?f=new er(s,bi):f=new Ne(s,bi);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=ze().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return rt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return rt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!nw(o))throw D().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(D().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Ul(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=D().getBool("WEBGL_PACK")&&n===!0,i=a?dp(e):e,c=a?new wp(i):new vp(i),l=this.runWebGLProgram(c,[{shape:i,dtype:o,dataId:t}],"float32"),u=this.texData.get(l.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),p}timerAvailable(){return D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(c=>c.query)).filter(c=>c!=null),a=y.flatten(this.activeTimers.map(c=>c.name)).filter(c=>c!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let c=await Promise.all(s);i.kernelMs=y.sum(c),i.getExtraProfileInfo=()=>c.map((l,u)=>({name:a[u],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(D().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),c=i&&i.origDataId||t,l=this.dataRefCount.get(c);l>1?this.dataRefCount.set(c,l-1):(this.dataRefCount.delete(c),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=E3){return D().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){N.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return T3(t.shape,e)}packedUnaryOp(t,e,o){let n=new er(t.shape,e),s=this.compileAndRun(n,[t],o);return ze().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Gp(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(D().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,Ux,t.dtype);let e=new Ne(t.shape,Ux),o=this.compileAndRun(e,[t]);return ze().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new qp(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Hp(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[jn(t.shape),...Yn(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[jn(e),...Yn(e)],a=new bc(s,o),i=!0,c=[o],l=this.runWebGLProgram(a,[n],t.dtype,c,i);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=dp(s),c;n?c=new bp(i):c=new yp(i);let l=!0,u=[e??Ul(i)],p=this.runWebGLProgram(c,[{shape:i,dtype:a,dataId:t}],a,u,l,e);return{dtype:a,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),c=this.texData.get(i.dataId);if(t.packedOutput&&(c.isPacked=!0),t.outPackingScheme===Xn.DENSE){let x=a??Ul(t.outputShape);c.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(c.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return c.values=y.getTypedArrayFromDType(i.dtype,0),i;let l=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=D().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),l.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!di(b.shape,x.shape)){let C=x,S=x.shape;x.shape=b.shape,x=this.packedReshape(x,S),l.push(x),b=this.texData.get(x.dataId),C.shape=S}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let p={shape:i.shape,texData:c,isUniform:!1},m=Fw(t,u,p),f=this.getAndSaveBinary(m,()=>Rw(this.gpgpu,t,u,p)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),D().get("ENGINE_COMPILE_ONLY")||Aw(this.gpgpu,f,u,p,n),l.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=D().get("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=y.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!D().getBool("WEBGL_LAZILY_UNPACK")&&c.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(D().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=it(()=>{if(!D().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=D().getBool("DEBUG");D().set("DEBUG",!1);let e=this.abs(st(1e-8)).dataSync()[0];if(D().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?N3:I3}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:c}=e;if(a!=null)return;let l=this.activeTimers!=null,u;l&&(u=y.now());let p=e.texShape;if(p==null&&(p=xw(o,c),e.texShape=p),s!=null){let m=dp(o),f,d=p[1],h=p[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(c||!g)&&([d,h]=Zr(p[0],p[1])),c?f=new Sp(m,g):f=new Cp(m,g);let x=g?[h,d]:p,b=this.makeTensorInfo(x,n),C=this.texData.get(b.dataId);g?C.usage=ye.PIXELS:C.usage=ye.UPLOAD,C.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,h,s);let S=[[h,d]],$=this.runWebGLProgram(f,[b],n,S,!0),R=this.texData.get($.dataId);e.texShape=R.texShape,e.isPacked=R.isPacked,e.usage=R.usage,D().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=R.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),l&&(this.uploadWaitMs+=y.now()-u)}else{let m=this.acquireTexture(p,i,n,c);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=A3(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await cp(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(sx(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:c,outShapeStridesLocation:l,outTexShapeLocation:u}=lx(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=c,t.outShapeStridesLocation=l,t.outTexShapeLocation=u}}};Zl.nextDataId=0;function A3(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}ho.isBrowser()&&ll("webgl",()=>new Zl,2);var vc=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var rr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=_t(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var eo=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var xr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=N.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=_t(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${dt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let c=Xt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function jt(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var _1={kernelName:po,backendName:"webgl",kernelFunc:jt};function Pe(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=jt({inputs:{x:o},backend:e}),c=jt({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:c},s}var D1={kernelName:fs,backendName:"webgl",kernelFunc:Pe};var Hx="return (a < 0.) ? b * a : a;",Kx=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function F3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=D().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new xr(Kx,n.shape,a.shape):new rr(Hx,n.shape,a.shape),c=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),c}var O1={kernelName:Us,backendName:"webgl",kernelFunc:F3};var qx="return (a < 0.) ? b * a : a;",Xx=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function _3(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=D().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new xr(Xx,o.shape,n.shape):new rr(qx,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var P1={kernelName:ca,backendName:"webgl",kernelFunc:_3};var yr="if (isnan(x)) return x;";function nt({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,c=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let p=i.texData.get(a.dataId),m=e(p.values,c);return i.makeTensorInfo(a.shape,c,m)}let l=D().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return l?u=new er(a.shape,t):u=new Ne(a.shape,r),i.runWebGLProgram(u,[a],c)}}function At({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:c,b:l}=a,u=i;if(o&&c.dtype==="complex64"){let d=u.texData.get(c.dataId),h=u.texData.get(l.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(C=>{let[S,k]=C,$={dataId:S.dataId,dtype:S.dtype,shape:c.shape},R={dataId:k.dataId,dtype:k.dtype,shape:l.shape},A=new rr(r,c.shape,l.shape);return u.runWebGLProgram(A,[$,R],Yt(S.dtype,k.dtype))}),b=Pe({inputs:{real:g,imag:x},backend:u});return u.disposeIntermediateTensorInfo(g),u.disposeIntermediateTensorInfo(x),b}let p=s||Yt(c.dtype,l.dtype);if((c.dtype==="string"||l.dtype==="string"||u.shouldExecuteOnCPU([c,l]))&&n!=null){let d=u.texData.get(c.dataId).values,h=u.texData.get(l.dataId).values,g=c.dtype==="string"?N.fromUint8ToStringArray(d):d,x=c.dtype==="string"?N.fromUint8ToStringArray(h):h,[b,C]=n(c.shape,l.shape,g,x,p),S=u.makeTensorInfo(C,p),k=u.texData.get(S.dataId);return k.values=b,S}let m=D().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new xr(t,c.shape,l.shape,e):f=new rr(r,c.shape,l.shape),u.runWebGLProgram(f,[c,l],p)}}function Eo(r,t=!1){if(r==="linear")return t?E1:C1;if(r==="relu")return t?R1:T1;if(r==="elu")return t?$1:S1;if(r==="relu6")return t?A1:N1;if(r==="prelu")return t?Xx:qx;if(r==="leakyrelu")return t?Kx:Hx;if(r==="sigmoid")return t?F1:I1;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var wc=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,c=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=_t(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";i&&(c?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:g=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),c&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let C="rc.x",S="rc.x";t[0]<e[0]?C=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(S=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${p}; i++) {
          int batchA = ${C};
          int batchB = ${S};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var jx={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Jl=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var L1="return a * b;";function tu(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=N.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),l=new Jl(jx.REAL,o.shape,n.shape),u=new Jl(jx.IMAG,o.shape,n.shape),p=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:c.complexTensorInfos.real.dataId,dtype:c.complexTensorInfos.real.dtype,shape:n.shape},{dataId:c.complexTensorInfos.imag.dataId,dtype:c.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=Pe({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),[l,u]=YC(o.shape,n.shape,i.values,c.values,s),p=e.makeTensorInfo(u,s),m=e.texData.get(p.dataId);return m.values=l,p}let a;return D().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new xr(L1,o.shape,n.shape):a=new rr(L1,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var M1={kernelName:fn,backendName:"webgl",kernelFunc:tu};function B1(r,t,e){let o=[jn(r.shape),...Yn(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[jn(t),...Yn(t)],a=new bc(s,o),i=!0,c=[o],l=e.runWebGLProgram(a,[n],r.dtype,c,i);return{dataId:l.dataId,shape:t,dtype:l.dtype}}function K(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),c=y.inferFromImplicitShape(s,i),l=y.sizeFromShape(c);y.assert(i===l,()=>`The new shape (${c}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let u=a.texData.get(n.dataId);return u.isPacked&&!di(n.shape,c)&&!(u.texture!==null&&di(u.shape,c))?B1(n,c,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:c,dtype:n.dtype})}var V1={kernelName:da,backendName:"webgl",kernelFunc:K};var eu=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,c=o%4,l="sumValue += dot(values, ones);";if(e!=null){let p=1/e;l=`sumValue += dot(values * ${y.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}};var jp=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",c="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",c="min"):e==="max"&&(i="-1.0 / 1e-20",c="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let u=Math.floor(o/4)*4,p=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${c}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${c}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function O3(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=N.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function qe(r,t,e,o){let n=O3(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:c,outSize:l}=n[a],u,p;e==="mean"?u=a===0?new eu({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l},i):new eu({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l}):u=new jp({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l},e),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var Yp=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=dt(this.rank),s=P3(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function P3(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Qp=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=dt(this.rank),s=Gx("rc",this.rank),a=new Array(this.rank);for(let u=0;u<e.length;u++)a[e[u]]=s[u];let i=`vec2(${a.slice(-2).join()})`,c=`++${s[this.rank-1]} < ${o[this.rank-1]}`,l=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${c}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${l};
        if(${c}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}};function Qn(r,t,e){let o=D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Qp(r.shape,t):new Yp(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function z1(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,c=N.getAxesPermutation(i,s),l=c!=null,u=r;l&&(u=Qn(r,c,o),i=N.getInnerMostAxes(i.length,s)),N.assertAxesAreInnerMostDims("sum",i,s);let[p,m]=N.computeOutAndReduceShapes(u.shape,i),f=p;e&&(f=N.expandShapeToKeepDim(p,a));let d=y.sizeFromShape(m),g=y.sizeFromShape(r.shape)/d,x=K({inputs:{x:u},attrs:{shape:[g,d]},backend:o}),b=Dn(r.dtype),C=qe(x,b,"sum",o),S=K({inputs:{x:C},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(C),l&&o.disposeIntermediateTensorInfo(u),S}function vi(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return z1(n,s,a,e)}var W1={kernelName:"Sum",backendName:"webgl",kernelFunc:vi};function Mt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,c=new Array(i);for(let u=0;u<c.length;u++)c[u]=n.shape[s[u]];let l;if(a.shouldExecuteOnCPU([n])){let p=a.texData.get(n.dataId).values,m=yi(p,n.shape,n.dtype,s,c);l=a.makeTensorInfo(c,n.dtype);let f=a.texData.get(l.dataId);f.values=m}else l=Qn(n,s,a);return l}var G1={kernelName:fo,backendName:"webgl",kernelFunc:Mt};var Yx=1e3;function wi({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:c=null}){let l=r.shape.length,u=t.shape.length,p=e?r.shape[l-2]:r.shape[l-1],m=o?t.shape[u-1]:t.shape[u-2],f=e?r.shape[l-1]:r.shape[l-2],d=o?t.shape[u-2]:t.shape[u-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=y.sizeFromShape(h),b=y.sizeFromShape(g),S=Ir.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let k=e?[x,p,f]:[x,f,p],$=o?[b,d,m]:[b,m,d],R=K({inputs:{x:r},backend:n,attrs:{shape:k}}),A=K({inputs:{x:t},backend:n,attrs:{shape:$}}),F=[R,A],_=Math.max(x,b),O=e?R.shape[1]:R.shape[2],L=s!=null,M=a!=null,V=c==="leakyrelu",B=c!=null?Eo(c,!0):null,W=L||M||V||B!=null,U;if((f===1||d===1)&&O>Yx&&W===!1){let H=R,X=A;e&&(H=Mt({inputs:{x:R},backend:n,attrs:{perm:[0,2,1]}}),F.push(H)),o&&(X=Mt({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),F.push(X));let j=d!==1,Q=d===1,Y=H;j&&(Y=K({inputs:{x:H},backend:n,attrs:{shape:[_,O,1]}}),F.push(Y));let tt=d===1?2:1,Z=X;Q&&(Z=K({inputs:{x:X},backend:n,attrs:{shape:[_,1,O]}}),F.push(Z));let ot=tu({inputs:{a:Y,b:Z},backend:n});U=vi({inputs:{x:ot},backend:n,attrs:{axis:tt,keepDims:!0}}),F.push(ot)}else{let H=Yt(r.dtype,t.dtype),X=new wc(k,$,[_,f,d],e,o,L,B,M,V),j=[R,A];if(s!=null&&j.push(s),M&&j.push(a),V){let Q=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));j.push(Q),F.push(Q)}U=n.runWebGLProgram(X,j,H)}let z=K({inputs:{x:U},backend:n,attrs:{shape:S}});F.push(U);for(let H of F)n.disposeIntermediateTensorInfo(H);return z}function L3(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=o;return wi({a:n,b:s,transposeA:c,transposeB:l,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:p,activation:u})}var U1={kernelName:$n,backendName:"webgl",kernelFunc:L3};var H1="return abs(x);";function M3(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=Gp(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return D().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new er(o.shape,H1):n=new Ne(o.shape,H1),e.runWebGLProgram(n,[o],o.dtype)}var K1={kernelName:"Abs",backendName:"webgl",kernelFunc:M3};var B3=re+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,V3=nt({opSnippet:B3}),q1={kernelName:Mo,backendName:"webgl",kernelFunc:V3};var z3=re+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,W3=nt({opSnippet:z3}),X1={kernelName:Bo,backendName:"webgl",kernelFunc:W3};var j1="return a + b;",G3=At({opSnippet:j1,packedOpSnippet:j1,supportsComplex:!0,cpuKernelImpl:RC}),Y1={kernelName:"Add",backendName:"webgl",kernelFunc:G3};var Zp=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Jp=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function tm(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return jt({inputs:{x:o[0]},backend:e});if(o.length>D().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let c=Math.floor(o.length/2),l=tm({inputs:o.slice(0,c),backend:e}),u=tm({inputs:o.slice(c),backend:e});return tm({inputs:[l,u],backend:e})}let n=o.map(c=>c.dtype).reduce((c,l)=>Yt(c,l)),s=o.map(c=>c.shape),i=D().getBool("WEBGL_PACK")?new Jp(o[0].shape,s):new Zp(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var Q1={kernelName:ns,backendName:"webgl",kernelFunc:tm};function U3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=N.getAxesPermutation(l,i),p=n;u!=null&&(p=Mt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("all",l,i);let[m,f]=N.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=qe(h,h.dtype,"all",e),x;if(a){let b=N.expandShapeToKeepDim(m,c);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var Z1={kernelName:"All",backendName:"webgl",kernelFunc:U3};function H3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=N.getAxesPermutation(l,i),p=n;u!=null&&(p=Mt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("any",l,i);let[m,f]=N.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=qe(h,h.dtype,"any",e),x;if(a){let b=N.expandShapeToKeepDim(m,c);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var J1={kernelName:"Any",backendName:"webgl",kernelFunc:H3};var em=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",c=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${c};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var rm=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,c=i.length,l=dt(c),u=Xt("coords",c),p,m;if(a===1){m=c+1;let A=dt(m);p=`
        ${A} sourceLocR = ${A}(${u.join()}, 0);
        ++${u[c-1]};
        ${A} sourceLocG = ${A}(${u.join()}, 0);
        ++${u[c-2]};
        ${A} sourceLocA = ${A}(${u.join()}, 0);
        --${u[c-1]};
        ${A} sourceLocB = ${A}(${u.join()}, 0);
        --${u[c-2]};`}else m=c,p=`
        ${l} sourceLocR = coords;
        ++${u[c-1]};
        ${l} sourceLocG = coords;
        ++${u[c-2]};
        ${l} sourceLocA = coords;
        --${u[c-1]};
        ${l} sourceLocB = coords;
        --${u[c-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],h=f.map(A=>"int "+A),g=Xt("sourceLocR",m-1).concat("inIdx.r"),x=Xt("sourceLocG",m-1).concat("inIdx.g"),b=Xt("sourceLocB",m-1).concat("inIdx.b"),C=Xt("sourceLocA",m-1).concat("inIdx.a"),S=o==="max"?"greaterThan":"lessThan",k=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${C.join()})));`,$=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${C.join()}) : 0.)`,R=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${R}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${u[c-1]} < ${i[c-1]-1};
        bool hasNextRow = ${u[c-2]} < ${i[c-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${k}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${S}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function tS(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=N.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},c=new em(i,e,o==null),l=[t];o!=null&&l.push(o);let u=r.runWebGLProgram(c,l,"int32");if(u.shape[1]===1)return u;let p=tS(r,t,e,u);return r.disposeIntermediateTensorInfo(u),p}function eS(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=N.computeOptimalWindowSize(s),i=new rm(n,a,e,o==null),c=o==null?[t]:[t,o],l=r.runWebGLProgram(i,c,"int32");if(l.shape.length===t.shape.length){let u=eS(r,t,e,l);return r.disposeIntermediateTensorInfo(l),u}return l}function om(r,t,e,o){let n=[e];if(N.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!D().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,c=t;i&&(c=r.unpackTensor(t),s.push(c));let[l,u]=N.computeOutAndReduceShapes(c.shape,n),p=y.sizeFromShape(u),m=K({inputs:{x:c},backend:r,attrs:{shape:[-1,p]}});s.push(m);let f=tS(r,m,o);s.push(f);let d=K({inputs:{x:f},backend:r,attrs:{shape:l}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return eS(r,t,o)}function K3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=Mt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=N.getInnerMostAxes(a.length,c.shape.length)),N.assertAxesAreInnerMostDims("argMax",[a[0]],c.shape.length);let u=om(e,c,a[0],"max");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var rS={kernelName:ss,backendName:"webgl",kernelFunc:K3};function q3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=Mt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=N.getInnerMostAxes(a.length,c.shape.length)),N.assertAxesAreInnerMostDims("argMin",[a[0]],c.shape.length);let u=om(e,c,a[0],"min");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var oS={kernelName:as,backendName:"webgl",kernelFunc:q3};var X3=re+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,j3=nt({opSnippet:X3}),nS={kernelName:Vo,backendName:"webgl",kernelFunc:j3};var Y3=re+"return log(x + sqrt(x * x + 1.0));",Q3=nt({opSnippet:Y3}),sS={kernelName:zo,backendName:"webgl",kernelFunc:Q3};var Z3=re+`
  return atan(x);
`,J3=nt({opSnippet:Z3}),aS={kernelName:Wo,backendName:"webgl",kernelFunc:J3};var tM=vc+`
  return atan(a, b);
`,eM=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+eo+`
  return result;
`,rM=At({opSnippet:tM,packedOpSnippet:eM}),iS={kernelName:Uo,backendName:"webgl",kernelFunc:rM};var oM=re+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,nM=nt({opSnippet:oM}),cS={kernelName:Go,backendName:"webgl",kernelFunc:nM};var Fr=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,c=t.strideWidth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(h||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${c});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let C="max",S=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(S="avgValue / count");let k=Math.floor(a/4)*4,$=a%4,R=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${C}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${c});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${k}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${R}
          }

          int xC = xCCorner + ${k};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${R}
          }
        }
        setOutput(${S});
      }
    `}},Zn=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,c=t.strideHeight,l=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let C=e==="avg",S="0.0";if(C||(S="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${c}, ${l});
        const ivec3 pads = ivec3(${g}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let k="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / count");let R=Math.floor(a/4)*4,A=a%4,F=`
      if (${C}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${k}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${c}, ${l});
      const ivec3 pads = ivec3(${g}, ${x}, ${b});
      const float initializationValue = ${S};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${S});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${R}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${R};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${F}
            }
          }
          setOutput(${$});
        }
      }
    `}};function sM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Jr(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=N.computePool2DInfo(n.shape,s,a,l,i,c);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return jt({inputs:{x:n},backend:e});let p=new Fr(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var lS={kernelName:is,backendName:"webgl",kernelFunc:sM};function aM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o,u=[1,1,1],p=N.computePool3DInfo(n.shape,s,a,u,i,c,l),m=new Zn(p,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var uS={kernelName:cs,backendName:"webgl",kernelFunc:aM};var nm=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterHeight,l=t.effectiveFilterWidth,u=c-1-t.padInfo.top,p=l-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${c};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},sm=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=p-1-t.padInfo.front,h=m-1-t.padInfo.top,g=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function iM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:l,dimRoundingMode:u}=o,p=[1,1,1],m=N.computePool3DInfo(a.shape,i,c,p,l,u),f=new sm(m);return e.runWebGLProgram(f,[n],a.dtype)}var pS={kernelName:Wc,backendName:"webgl",kernelFunc:iM};function cM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;Jr([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:l}=o,u=N.computePool2DInfo(a.shape,i,c,1,l),p=new nm(u);return e.runWebGLProgram(p,[n],a.dtype)}var mS={kernelName:zc,backendName:"webgl",kernelFunc:cM};function lM(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return wi({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var fS={kernelName:ls,backendName:"webgl",kernelFunc:lM};var am=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="1.0";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${c};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var im=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="vec4(1.0)";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${c};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var uM=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:c}=e;c==null&&(c=.001);let l=[o,n,s],u=null;a!=null&&(u=a.shape,l.push(a));let p=null;i!=null&&(p=i.shape,l.push(i));let m=D().getBool("WEBGL_PACK_NORMALIZATION")?new im(o.shape,n.shape,s.shape,u,p,c):new am(o.shape,n.shape,s.shape,u,p,c);return t.runWebGLProgram(m,l,l[0].dtype)},dS={kernelName:Bs,backendName:"webgl",kernelFunc:uM};var cm=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=dt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=pM(this.rank),n,s=t.map((a,i)=>`sourceLoc.${Qx[i]} = start[${i}] + coords.${Qx[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Qx=["x","y","z","w","u","v"];function pM(r){if(r===1)return"sourceLoc";if(r<=6)return Qx.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var lm=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=dt(this.rank),o=Xt("coords",this.rank),n=Xt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,c=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${c}
        setOutput(result);
      }
    `}};function mM(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=ne.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let c=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,c+1),s}function _r(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,c]=ne.parseSliceParams(n,s,a);if(ne.assertParamsValid(n,i,c),y.sizeFromShape(c)===0)return e.makeTensorInfo(c,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),m=a1(p.values,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),u=ne.isSliceContinous(n.shape,i,c);if(l||!u){let p=D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new lm(c):new cm(c),m=[i];return e.runWebGLProgram(p,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),mM(n,i,c,e)}var hS={kernelName:wa,backendName:"webgl",kernelFunc:_r};var fM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,C)=>b*C),c=N.getReshaped(n.shape,s,i),l=N.getPermuted(c.length,s.length),u=N.getReshapedPermuted(n.shape,s,i),p=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(u,a,s.length),f=[],d=K({inputs:{x:n},backend:e,attrs:{shape:c}}),h=Mt({inputs:{x:d},backend:e,attrs:{perm:l}}),g=K({inputs:{x:h},backend:e,attrs:{shape:u}}),x=_r({inputs:{x:g},backend:e,attrs:{begin:p,size:m}});return f.push(d),f.push(h),f.push(g),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},gS={kernelName:us,backendName:"webgl",kernelFunc:fM};function dM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),c=e.readSync(s.dataId),l=Wp(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var xS={kernelName:ps,backendName:"webgl",kernelFunc:dM};function hM(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var yS={kernelName:ms,backendName:"webgl",kernelFunc:hM};var gM="return float(a != b);",Zx=At({opSnippet:gM,cpuKernelImpl:ZC,dtype:"bool"}),bS={kernelName:dn,backendName:"webgl",kernelFunc:Zx};function $o(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return jt({inputs:{x:n.complexTensorInfos.real},backend:e})}var vS={kernelName:fa,backendName:"webgl",kernelFunc:$o};var xM="return float(int(x));";function wS(r,t){let e=new Ne(r.shape,xM),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Jx(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return jt({inputs:{x:n},backend:e});let a=Je(n.shape),i=Jx({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),c=Pe({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),c}if(n.dtype==="complex64"){let a=$o({inputs:{input:n},backend:e}),i=Jx({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=jt({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,c,l]=FC(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,l)}if(s==="int32")return wS(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),c=Zx({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),c}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var CS={kernelName:uo,backendName:"webgl",kernelFunc:Jx};var SS="return ceil(x);",yM=nt({opSnippet:SS,packedOpSnippet:SS,cpuKernelImpl:_C}),TS={kernelName:Ho,backendName:"webgl",kernelFunc:yM};var um=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var pm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function bM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;D().getBool("WEBGL_PACK_CLIP")?i=new pm(n.shape):i=new um(n.shape);let c=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,c)}var NS={kernelName:Ko,backendName:"webgl",kernelFunc:bM};var mm=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function IS(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function vM(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new mm(o.shape),a=[IS(o,n.complexTensorInfos.real),IS(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var kS={kernelName:ds,backendName:"webgl",kernelFunc:vM};var fm=class{constructor(t){this.outputShape=[],this.outputShape=N.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var hm=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=N.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=dt(n),a=Xt("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let c=new Array(t.length-1);c[0]=t[0][e];for(let h=1;h<c.length;h++)c[h]=c[h-1]+t[h][e];let l=i[e],u=i.slice(-2),p=i.join(),m=`if (${l} < ${c[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let h=1;h<c.length;h++){let g=c[h-1];m+=`
        if (${l} < ${c[h]}  && ${l} >= ${c[h-1]}) {
          return getChannel(
            getT${h}(${dm(i,l,g)}),
            vec2(${dm(u,l,g)}));
        }`}let f=c.length,d=c[c.length-1];m+=`
        return getChannel(
          getT${f}(${dm(i,l,d)}),
          vec2(${dm(u,l,d)}));`,this.userCode=`
      float getValue(${i.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function dm(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function Ci(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return jt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var ES={kernelName:Gs,backendName:"webgl",kernelFunc:Ci};function Cc(r,t,e){let o=r[0].dtype;if(o==="complex64"){let p=r.map(g=>$o({inputs:{input:g},backend:e})),m=r.map(g=>Ci({inputs:{input:g},backend:e})),f=Cc(p,t,e),d=Cc(m,t,e),h=Pe({inputs:{real:f,imag:d},backend:e});return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),m.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let p=r.map(b=>{let S=[-1,y.sizeFromShape(b.shape.slice(t))];return K({inputs:{x:b},backend:e,attrs:{shape:S}})}),m=p.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=N.computeOutShape(p.map(b=>b.shape),1),d=p[0].shape[0]===1,h=DC(m,f,o,d),g=N.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(g,o,h);return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=D().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let p=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);p.push(Cc(d,t,e))}let m=Cc(p,t,e);for(let f of p)e.disposeIntermediateTensorInfo(f);return m}if(D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let p=new hm(r.map(m=>m.shape),t);return e.runWebGLProgram(p,r,o)}let{tensors2D:a,outShape:i}=wM(r,t,e),c=new fm(a.map(p=>p.shape)),l=e.runWebGLProgram(c,a,o);a.forEach(p=>e.disposeIntermediateTensorInfo(p));let u=K({inputs:{x:l},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(l),u}function wM(r,t,e){let o=N.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>K({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function ty(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(l=>l.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(l=>l.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(l=>y.sizeFromShape(l.shape)>0);return c.length===1?jt({inputs:{x:c[0]},backend:e}):Cc(c,s,e)}var $S={kernelName:hs,backendName:"webgl",kernelFunc:ty};var Sc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,c=t.strideHeight,l=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,b=g?2:3,C=g?3:1,S="",k="";o&&(n?S=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?S=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:S=`
          float activation(float x) {
            ${o}
          }
        `,k="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${S}

      const ivec2 strides = ivec2(${c}, ${l});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${C}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${k}
        setOutput(result);
      }
    `}},gm=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${c};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Tc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,c=t.dilationWidth,l=t.filterHeight,u=t.filterWidth,p=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<u;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<u;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(p+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*c};
           `,i===1){if(x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,c===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let b=a%2===0?y.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,c>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var xm=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=_t(this.outputShape.length);let{dataFormat:o}=e,n=zt(),s=o==="channelsLast",a=s?1:2,i=s?2:3,c=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)l+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${c}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}};function ym(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function bm({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let c=r.shape,l=o.texData.get(r.dataId),u=e.inChannels,p=c[0]*c[1]*c[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let S=ym(s.shape,f);S!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:S}}),x.push(s))}if(n!=null){let S=ym(n.shape,f);S!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:S}}),x.push(n))}if(!((p===1||m===1)&&u>Yx)&&l.isPacked&&f&&l.texture!=null&&c[2]%2!==0&&y.arraysEqual(l.shape.slice(-3),c.slice(-3))){let S=c[0]*c[1]*(c[2]+1),k={dataId:r.dataId,shape:[1,S,e.inChannels],dtype:r.dtype},$=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,y.assert(di(l.shape,k.shape),()=>`packed reshape ${l.shape} to ${k.shape} isn't free`);let R=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(R);let A=wi({a:k,b:R,backend:o,transposeA:d,transposeB:h,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),F=o.texData.get(A.dataId);y.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=$,F.shape=e.outShape,g=jt({inputs:{x:A},backend:o}),g.shape=e.outShape,x.push(A)}else{let S=e.outHeight*e.outWidth,k=K({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,S,e.inChannels]:[e.batchSize,e.inChannels,S]}}),$=K({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),R=wi({a:f?k:$,b:f?$:k,transposeA:!f,transposeB:h,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});g=K({inputs:{x:R},backend:o,attrs:{shape:e.outShape}}),x.push(k),x.push($),x.push(R)}for(let S of x)o.disposeIntermediateTensorInfo(S);return g}function vm({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:c,filterHeight:l,inChannels:u,outWidth:p,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",h=c*l*u,g=m*p,x=[e.batchSize,h,g],b=!0,C=!1,S=[];if(s!=null){let z=ym(s.shape,d);z!=null&&(s=K({inputs:{x:s},backend:o,attrs:{shape:z}}),S.push(s))}if(n!=null){let z=ym(n.shape,d);z!=null&&(n=K({inputs:{x:n},backend:o,attrs:{shape:z}}),S.push(n))}let k=K({inputs:{x:t},backend:o,attrs:{shape:[1,h,y.sizeFromShape(t.shape)/h]}});S.push(k);let $=new xm(x,e),R=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],A=o.runWebGLProgram($,[r],"float32",R),F=K({inputs:{x:A},backend:o,attrs:{shape:x}});S.push(A),S.push(F);let _=n!=null,O=s!=null,L=i==="leakyrelu",M=i?Eo(i,!0):null,V=new wc(d?F.shape:k.shape,d?k.shape:F.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],b,C,_,M,O,L),B=d?[F,k]:[k,F];if(n&&B.push(n),O&&B.push(s),L){let z=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));B.push(z),S.push(z)}let W=o.runWebGLProgram(V,B,"float32"),U=K({inputs:{x:W},backend:o,attrs:{shape:e.outShape}});S.push(W);for(let z of S)o.disposeIntermediateTensorInfo(z);return U}function CM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:l,dimRoundingMode:u}=o,p=N.convertConv2DDataFormat(c),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,u,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=bm({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&p==="channelsLast"&&D().getBool("WEBGL_EXP_CONV")){let h=new Tc(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(h,[n,s],"float32",g)}else if(D().getBool("WEBGL_CONV_IM2COL"))f=vm({x:n,filter:s,convInfo:m,backend:e});else{let h=new Sc(m);f=e.runWebGLProgram(h,[n,s],"float32")}let d=K({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var RS={kernelName:gs,backendName:"webgl",kernelFunc:CM};var wm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Cm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,c=o-1-t.padInfo.left,l=a?1:2,u=a?2:3,p=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Sm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Tm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=e-1-t.padInfo.front,l=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${l}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function SM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:l,filterShape:u}=o,p=N.convertConv2DDataFormat(c),m=N.computeConv2DInfo(n.shape,u,a,1,i,l,!1,p),f=new wm(m);return e.runWebGLProgram(f,[n,s],"float32")}var AS={kernelName:xs,backendName:"webgl",kernelFunc:SM};function TM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:l,dimRoundingMode:u}=o,p=N.convertConv2DDataFormat(l),m=N.computeConv2DInfo(a,s.shape,i,1,c,u,!1,p),f=new Cm(m);return e.runWebGLProgram(f,[n,s],"float32")}var FS={kernelName:ys,backendName:"webgl",kernelFunc:TM};function NM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,l=N.computeConv3DInfo(n.shape,s.shape,a,c,i),u=new gm(l);return e.runWebGLProgram(u,[n,s],"float32")}var _S={kernelName:bs,backendName:"webgl",kernelFunc:NM};function IM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o,l=N.computeConv3DInfo(n.shape,c,a,1,i),u=new Sm(l);return e.runWebGLProgram(u,[n,s],"float32")}var DS={kernelName:Gc,backendName:"webgl",kernelFunc:IM};function kM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o,l=N.computeConv3DInfo(c,s.shape,i,1,a),u=new Tm(l);return e.runWebGLProgram(u,[n,s],"float32")}var OS={kernelName:vs,backendName:"webgl",kernelFunc:kM};var EM=yr+`
  return cos(x);
`,$M=nt({opSnippet:EM}),PS={kernelName:"Cos",backendName:"webgl",kernelFunc:$M};var RM=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,AM=nt({opSnippet:RM}),LS={kernelName:qo,backendName:"webgl",kernelFunc:AM};var Nm=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,c,l]=t,[u]=e,[p,m]=o;this.outputShape=[u,p,m,l];let f=n==="bilinear"?1:0,[d,h]=[`${i-1}.0`,`${c-1}.0`],[g,x,b]=p>1?[`${(i-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[C,S,k]=m>1?[`${(c-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${C});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${S};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${k};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var FM=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:l}=o,u=new Nm(n.shape,s.shape,i,c,l);return e.runWebGLProgram(u,[n,s,a],"float32")},MS={kernelName:Ts,backendName:"webgl",kernelFunc:FM};var Si;(function(r){r.Prod="*",r.Sum="+"})(Si||(Si={}));var ru=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===Si.Prod?"1.0":"0.0",i=o?a:`getX(${BS(s,"coords",this.op)})`,c=this.outputShape[this.outputShape.length-1],l="",u="";o?(l=n?`end != ${c-1}`:"end != 0",u=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${c}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${dt(s)} coords = getOutputCoords();
        int end = ${VS(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${u};
          ${VS(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${BS(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function BS(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function VS(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Im(r,t,e,o,n,s){let a=t.shape.length,i=N.getAxesPermutation([o],a),c=t;i!=null&&(c=Mt({inputs:{x:t},backend:e,attrs:{perm:i}}));let l=N.getInnerMostAxes(1,a)[0];if(l!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=c.shape[l],p=jt({inputs:{x:c},backend:e});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new ru(r,c.shape,!1,s),d=[[m]],h=p;p=e.runWebGLProgram(f,[p],p.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let m=new ru(r,c.shape,n,s),f=p;p=e.runWebGLProgram(m,[p],p.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=N.getUndoAxesPermutation(i),f=Mt({inputs:{x:p},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(c),f}return p}function _M(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Im(Si.Prod,n,e,s,a,i)}var zS={kernelName:Cs,backendName:"webgl",kernelFunc:_M};function DM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Im(Si.Sum,n,e,s,a,i)}var WS={kernelName:Ss,backendName:"webgl",kernelFunc:DM};function OM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=Wp(c,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=AC(c,l,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var GS={kernelName:Ns,backendName:"webgl",kernelFunc:OM};var km=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function PM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],c=a==="NHWC"?n.shape[1]:n.shape[2],l=a==="NHWC"?n.shape[2]:n.shape[3],u=a==="NHWC"?n.shape[3]:n.shape[1],p=c*s,m=l*s,f=u/(s*s),d=a==="NHWC"?[i,p,m,f]:[i,f,p,m],h=new km(d,s,a);return e.runWebGLProgram(h,[n],n.dtype)}var US={kernelName:Is,backendName:"webgl",kernelFunc:PM};var Nc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,c=t.outChannels/t.inChannels,l="",u="";o&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:l=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${c};
        int q = d2 - d1 * ${c};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var Ic=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=_t(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,c=t.strideWidth,l=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*l};
          `,c===1){if(b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,l===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<p)){let C=i%2===0?y.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${C};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):C===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${C};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<p&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<p&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<p&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function LM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:l}=o,u=c;u==null&&(u=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let p=N.computeConv2DInfo(n.shape,s.shape,a,u,i,l,!0),m;D().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new Ic(p):m=new Nc(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var HS={kernelName:ks,backendName:"webgl",kernelFunc:LM};var Em=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},$m=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,c=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${c}; dm++) {
              int d2 = d1 * ${c} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function MM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,filterShape:u}=o,p=N.computeConv2DInfo(n.shape,u,a,i,c,l,!0),m=new Em(p);return e.runWebGLProgram(m,[n,s],"float32")}var KS={kernelName:Es,backendName:"webgl",kernelFunc:MM};function BM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,inputShape:u}=o,p=N.computeConv2DInfo(u,s.shape,a,i,c,l,!0),m=new $m(p);return e.runWebGLProgram(m,[n,s],"float32")}var qS={kernelName:$s,backendName:"webgl",kernelFunc:BM};var Rm=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function VM(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=K({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new Rm(s),c=e.runWebGLProgram(i,[a],a.dtype),l=K({inputs:{x:c},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),l}var XS={kernelName:Rs,backendName:"webgl",kernelFunc:VM};var Am=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:c,dilationHeight:l,dilationWidth:u}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${c}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function zM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,l=N.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",c),u,p=new Am(l);u=e.runWebGLProgram(p,[n,s],"float32");let m=K({inputs:{x:u},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(u),m}var jS={kernelName:As,backendName:"webgl",kernelFunc:zM};function WM(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,c,s);let{path:l,steps:u}=N.getEinsumComputePath(i,c),p=u.length,m=null,f=a.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,c[g]),C;N.isIdentityPermutation(x)?C=s[g]:(C=Mt({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(C));let S=C.shape.slice();for(let k=0;k<b.length;++k)S.splice(b[k],0,1);y.arraysEqual(C.shape,S)||(C=K({inputs:{x:C},backend:e,attrs:{shape:S}}),d.push(C)),m===null?m=C:(m=tu({inputs:{a:C,b:m},backend:e}),d.push(m))}h<p-1&&(l[h]>=0&&(m=vi({inputs:{x:m},backend:e,attrs:{axis:l[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var YS={kernelName:Fs,backendName:"webgl",kernelFunc:WM};var GM="return (x >= 0.0) ? x : (exp(x) - 1.0);",UM=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,HM=nt({opSnippet:GM,packedOpSnippet:UM}),QS={kernelName:"Elu",backendName:"webgl",kernelFunc:HM};var KM="return (b >= 1.0) ? a : a * (b + 1.0);",qM=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,XM=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=D().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new xr(qM,o.shape,n.shape):new rr(KM,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},ZS={kernelName:Uc,backendName:"webgl",kernelFunc:XM};var jM=`
  return vec4(equal(a, b));
`,YM="return float(a == b);",QM=At({opSnippet:YM,packedOpSnippet:jM,dtype:"bool",cpuKernelImpl:OC}),JS={kernelName:jo,backendName:"webgl",kernelFunc:QM};var ZM=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${N.ERF_P};
  float a1 = ${N.ERF_A1};
  float a2 = ${N.ERF_A2};
  float a3 = ${N.ERF_A3};
  float a4 = ${N.ERF_A4};
  float a5 = ${N.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,JM=nt({opSnippet:ZM}),tT={kernelName:"Erf",backendName:"webgl",kernelFunc:JM};var tB=yr+`
  return exp(x);
`,eB=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,ey=nt({opSnippet:tB,packedOpSnippet:eB,cpuKernelImpl:PC,dtype:"float32"}),eT={kernelName:"Exp",backendName:"webgl",kernelFunc:ey};function Fm(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),c=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+n+1),i.splice(c,0,1),K({inputs:{x:s},backend:o,attrs:{shape:i}})}var rT={kernelName:Ps,backendName:"webgl",kernelFunc:Fm};var oT="return exp(x) - 1.0;",rB=nt({opSnippet:oT,packedOpSnippet:oT,cpuKernelImpl:LC}),nT={kernelName:Yo,backendName:"webgl",kernelFunc:rB};var ou=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function _m(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=K({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),c=i.shape,l=new ou("real",c,t),u=new ou("imag",c,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:c},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:c}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=Pe({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let h=K({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),h}function oB(r){let{inputs:t,backend:e}=r,{input:o}=t;return _m(o,!1,e)}var sT={kernelName:"FFT",backendName:"webgl",kernelFunc:oB};var Dm=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Ro(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new Dm(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var aT={kernelName:Ls,backendName:"webgl",kernelFunc:Ro};var Om=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var iT={kernelName:Ms,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Om(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var cT="return floor(x);",nB=nt({opSnippet:cT,packedOpSnippet:cT,cpuKernelImpl:MC}),lT={kernelName:Qo,backendName:"webgl",kernelFunc:nB};var sB=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,aB=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,iB=At({opSnippet:sB,packedOpSnippet:aB,dtype:"int32"}),uT={kernelName:Zo,backendName:"webgl",kernelFunc:iB};var Pm=class{constructor(t){this.variableNames=["A"];let e=zt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Lm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=zt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var pT={kernelName:Bi,backendName:"webgl",kernelFunc:cB},kc,ry=D().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function cB(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[c,l]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[l,c],p=[l,c,s];if(i||a){let h=D().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(kc==null||h!==ry)&&(ry=h,kc=document.createElement("canvas").getContext("2d",{willReadFrequently:ry})),kc.canvas.width=c,kc.canvas.height=l,kc.drawImage(n,0,0,c,l),n=kc.canvas}let m=e.makeTensorInfo(u,"int32");e.texData.get(m.dataId).usage=ye.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=D().getBool("WEBGL_PACK")?new Lm(p):new Pm(p),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function lB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=N.convertConv2DDataFormat(u),g=N.computeConv2DInfo(n.shape,s.shape,c,p,l,m,!1,h),x,b=[],C=a!=null,S=i!=null,k=f==="leakyrelu",$=()=>{let A=[n,s],F=(_,O)=>{if(O==="NCHW"&&_.shape.length===1&&_.shape[0]!==1){let L=K({inputs:{x:_},backend:e,attrs:{shape:[_.shape[0],1,1]}});return b.push(L),L}return _};if(C&&A.push(F(a,u)),S&&A.push(F(i,u)),k){let _=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));A.push(_),b.push(_)}return A};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=bm({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&D().getBool("WEBGL_EXP_CONV")){let A=f?Eo(f,!0):null,F=new Tc(g,C,A,S,k),_=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],O=$();x=e.runWebGLProgram(F,O,"float32",_)}else if(D().getBool("WEBGL_CONV_IM2COL"))x=vm({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let A=f?Eo(f,!1):null,F=new Sc(g,C,A,S,k),_=$();x=e.runWebGLProgram(F,_,"float32")}let R=K({inputs:{x},backend:e,attrs:{shape:g.outShape}});return b.push(x),b.forEach(A=>e.disposeIntermediateTensorInfo(A)),R}var mT={kernelName:Rn,backendName:"webgl",kernelFunc:lB};function uB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dilations:u,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=o,d=[],h=u;h==null&&(h=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(c,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${h}'`);let g=N.computeConv2DInfo(n.shape,s.shape,c,h,l,p,!0),x=D().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,b=m?Eo(m,x):null,C=[n,s],S=a!=null,k=i!=null,$=m==="leakyrelu";if(S&&C.push(a),k&&C.push(i),$){let _=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));C.push(_),d.push(_)}let R;x?R=new Ic(g,S,b,k,$):R=new Nc(g,S,b,k,$);let A=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],F=e.runWebGLProgram(R,C,"float32",A);return d.forEach(_=>e.disposeIntermediateTensorInfo(_)),F}var fT={kernelName:An,backendName:"webgl",kernelFunc:uB};var Mm=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=dt(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function pB(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[c,l,u,p]=N.prepareAndValidate(o,n),m=K({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),f=K({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),C=BC(x,b,o.dtype,l,a,u,p,o.shape,i);return e.makeTensorInfo(c,o.dtype,C.values)}let d=new Mm(a,p,[l,u],o.shape),h=e.runWebGLProgram(d,[f,m],f.dtype),g=K({inputs:{x:h},backend:e,attrs:{shape:c}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}var dT={kernelName:zs,backendName:"webgl",kernelFunc:pB};var Bm=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=dt(this.rank),n=mB(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function mB(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function oy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,c=y.parseAxisParam(a,n.shape)[0];if(D().get("DEBUG")){let b=e.readSync(s.dataId),C=n.shape[c];for(let S=0;S<b.length;++S){let k=b[S];y.assert(k<=C-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${C-1}]`)}}let l=N.segment_util.collectGatherOpShapeInfo(n,s,c,i),u=y.sizeFromShape(s.shape),p=[],m=K({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=K({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,u/l.batchSize]}});p.push(m),p.push(f);let d=[l.batchSize,l.outerSize,u/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),C=e.bufferSync(m),S=VC(C,b,d);return p.forEach(k=>e.disposeIntermediateTensorInfo(k)),e.makeTensorInfo(l.outputShape,S.dtype,S.values)}let h=new Bm(m.shape,d),g=e.runWebGLProgram(h,[m,f],m.dtype);p.push(g);let x=K({inputs:{x:g},backend:e,attrs:{shape:l.outputShape}});return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var hT={kernelName:Vs,backendName:"webgl",kernelFunc:oy};var fB="return float(a > b);",dB=`
  return vec4(greaterThan(a, b));
`,hB=At({opSnippet:fB,packedOpSnippet:dB,cpuKernelImpl:zC,dtype:"bool"}),gT={kernelName:Jo,backendName:"webgl",kernelFunc:hB};var gB="return float(a >= b);",xB=`
  return vec4(greaterThanEqual(a, b));
`,yB=At({opSnippet:gB,packedOpSnippet:xB,dtype:"bool",cpuKernelImpl:WC}),xT={kernelName:tn,backendName:"webgl",kernelFunc:yB};function bB(r){let{inputs:t,backend:e}=r,{input:o}=t;return _m(o,!0,e)}var yT={kernelName:Ws,backendName:"webgl",kernelFunc:bB};var vB="return float(!isnan(x) && !isinf(x));",wB=nt({opSnippet:vB,dtype:"bool"}),bT={kernelName:en,backendName:"webgl",kernelFunc:wB};var CB="return float(isinf(x));",SB=nt({opSnippet:CB,dtype:"bool"}),vT={kernelName:rn,backendName:"webgl",kernelFunc:SB};var TB="return float(isnan(x));",NB=nt({opSnippet:TB,dtype:"bool"}),wT={kernelName:on,backendName:"webgl",kernelFunc:NB};var IB="return float(a < b);",kB=`
  return vec4(lessThan(a, b));
`,EB=At({opSnippet:IB,packedOpSnippet:kB,cpuKernelImpl:GC,dtype:"bool"}),CT={kernelName:nn,backendName:"webgl",kernelFunc:EB};var $B="return float(a <= b);",RB=`
  return vec4(lessThanEqual(a, b));
`,AB=At({opSnippet:$B,packedOpSnippet:RB,cpuKernelImpl:UC,dtype:"bool"}),ST={kernelName:sn,backendName:"webgl",kernelFunc:AB};function FB(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=HC(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var TT={kernelName:Hs,backendName:"webgl",kernelFunc:FB};var _B=yr+`
  return x < 0.0 ? 0./0. : log(x);
`,DB=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,OB=nt({opSnippet:_B,packedOpSnippet:DB,cpuKernelImpl:KC}),NT={kernelName:"Log",backendName:"webgl",kernelFunc:OB};var PB=yr+`
  return log(1.0 + x);
`,LB=nt({opSnippet:PB}),IT={kernelName:an,backendName:"webgl",kernelFunc:LB};var MB="return float(a >= 1.0 && b >= 1.0);",BB=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,VB=At({opSnippet:MB,packedOpSnippet:BB,dtype:"bool"}),kT={kernelName:cn,backendName:"webgl",kernelFunc:VB};var zB="return float(!(x >= 1.0));",WB=nt({opSnippet:zB}),ET={kernelName:ln,backendName:"webgl",kernelFunc:WB};var GB="return float(a >= 1.0 || b >= 1.0);",UB=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,HB=At({opSnippet:GB,packedOpSnippet:UB,dtype:"bool"}),$T={kernelName:un,backendName:"webgl",kernelFunc:HB};var Vm=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let c,l=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${c};
        setOutput(val);
      }
    `}};var zm=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let c,l=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${c};
        setOutput(result);
      }
    `}};var KB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o,l=D().getBool("WEBGL_PACK_NORMALIZATION")?new zm(n.shape,s,a,i,c):new Vm(n.shape,s,a,i,c);return e.runWebGLProgram(l,[n],n.dtype)},RT={kernelName:"LRN",backendName:"webgl",kernelFunc:KB};var Wm=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var qB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:l,beta:u}=o,p=new Wm(n.shape,i,c,l,u);return e.runWebGLProgram(p,[n,s,a],n.dtype)},AT={kernelName:Hc,backendName:"webgl",kernelFunc:qB};function FT(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=qe(i,r.dtype,"max",o),l=K({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),l}function ny(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=N.getAxesPermutation(l,i),p=u!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let C=e.texData.get(f.dataId).values,S=new Array(i);for(let R=0;R<S.length;R++)S[R]=n.shape[u[R]];let k=yi(C,n.shape,n.dtype,u,S);f=e.makeTensorInfo(S,n.dtype);let $=e.texData.get(f.dataId);$.values=k}else f=Qn(n,u,e);l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("max",l,i);let[d,h]=N.computeOutAndReduceShapes(f.shape,l),g=d;a&&(g=N.expandShapeToKeepDim(d,c));let x;if(m){let C=e.texData.get(f.dataId).values,S=qC(C,y.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let k=e.texData.get(x.dataId);k.values=S}else x=FT(f,h,g,e);return p&&e.disposeIntermediateTensorInfo(f),x}var _T={kernelName:"Max",backendName:"webgl",kernelFunc:ny};var XB=vc+`
  return max(a, b);
`,jB=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+eo+`
  return result;
`,YB=At({opSnippet:XB,packedOpSnippet:jB,cpuKernelImpl:XC}),DT={kernelName:pn,backendName:"webgl",kernelFunc:YB};function QB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Jr(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=N.computePool2DInfo(n.shape,s,a,l,i,c);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return jt({inputs:{x:n},backend:e});let p=new Fr(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var OT={kernelName:qs,backendName:"webgl",kernelFunc:QB};function ZB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:c,dimRoundingMode:l}=o,u=[1,1,1],p=N.computePool3DInfo(n.shape,s,a,u,i,l,c),m=new Zn(p,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var PT={kernelName:Xs,backendName:"webgl",kernelFunc:ZB};var Gm=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,c=a-1-t.padInfo.left,l=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Um=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterDepth,l=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=c-1-t.padInfo.front,m=l-1-t.padInfo.top,f=u-1-t.padInfo.left,d=c*l*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function JB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:l,dimRoundingMode:u}=o,p=[1,1,1],m=N.computePool3DInfo(a.shape,i,c,p,l,u),f=new Zn(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),h=new Um(m),g=e.runWebGLProgram(h,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),g}var LT={kernelName:qc,backendName:"webgl",kernelFunc:JB};function tV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;Jr([s,a],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=o,m=N.computePool2DInfo(i.shape,c,l,1,u,p),f=!0,d=new Fr(m,"max",f),h=e.runWebGLProgram(d,[i],i.dtype),g=new Gm(m),x=e.runWebGLProgram(g,[n,h],i.dtype);return e.disposeIntermediateTensorInfo(h),x}var MT={kernelName:Kc,backendName:"webgl",kernelFunc:tV};function BT(r,t,e,o){let n=new Fr(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Fr(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var VT={kernelName:js,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let l=[1,1];y.assert(N.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let u=N.computePool2DInfo(o.shape,n,s,l,a),[p,m]=BT(o,i,u,c);return[p,m]}};function zT(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=K({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=qe(i,"float32","mean",o),l=K({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),l}var WT={kernelName:Ys,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,c=y.parseAxisParam(s,o.shape),l=c,u=N.getAxesPermutation(l,i),p=u!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(p){if(m){let S=a.texData.get(d.dataId).values,k=new Array(i);for(let A=0;A<k.length;A++)k[A]=o.shape[u[A]];let $=yi(S,o.shape,o.dtype,u,k);d=a.makeTensorInfo(k,o.dtype);let R=a.texData.get(d.dataId);R.values=$}else d=Qn(o,u,a);f.push(d),l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("sum",l,i);let[h,g]=N.computeOutAndReduceShapes(d.shape,l),x=h;n&&(x=N.expandShapeToKeepDim(h,c));let b=zT(d,g,x,a);for(let C of f)a.disposeIntermediateTensorInfo(C);return b}};function eV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=N.getAxesPermutation(l,i),p=n;u!=null&&(p=Mt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=N.getInnerMostAxes(l.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",l,i);let[m,f]=N.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),h=K({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=qe(h,h.dtype,"min",e),x;if(a){let b=N.expandShapeToKeepDim(m,c);x=K({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=K({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var GT={kernelName:"Min",backendName:"webgl",kernelFunc:eV};var rV=vc+`
  return min(a, b);
`,oV=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+eo+`
  return result;
`,nV=At({opSnippet:rV,packedOpSnippet:oV,cpuKernelImpl:jC}),UT={kernelName:mn,backendName:"webgl",kernelFunc:nV};var Hm=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=dt(n),a=e.map(u=>u[0]).join(","),i=e.map((u,p)=>u[0]+t[p]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}};var Km=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=dt(n),a=e.map(d=>d[0]).join(","),i=e.map((d,h)=>d[0]+t[h]).join(","),c=Xt("rc",n),l=Xt("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
        rc = outputLoc;
        ${c[n-2]} += 1;
        if(${c[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${l.join()}), ${p});
          ${c[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${l.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var sV=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Km(o.shape,n,s):new Hm(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},HT={kernelName:Qs,backendName:"webgl",kernelFunc:sV};var aV=`if (b == 0.0) return NAN;
  return mod(a, b);`,iV=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+eo+`
  return result;
`,cV=At({opSnippet:aV,packedOpSnippet:iV}),KT={kernelName:"Mod",backendName:"webgl",kernelFunc:cV};var qm=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var lV=`
if (a == b) {
  return 1.0;
};
return a / b;`,uV=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,sy=At({opSnippet:lV,packedOpSnippet:uV,checkOutOfBounds:!0}),qT={kernelName:Xo,backendName:"webgl",kernelFunc:sy};var XT="return a - b;",ay=At({opSnippet:XT,packedOpSnippet:XT,supportsComplex:!0,cpuKernelImpl:d1}),jT={kernelName:"Sub",backendName:"webgl",kernelFunc:ay};function iy(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=ny({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),c=N.expandShapeToKeepDim(i.shape,a),l=K({inputs:{x:i},backend:e,attrs:{shape:c}}),u=ay({inputs:{a:n,b:l},backend:e}),p=ey({inputs:{x:u},backend:e}),m=vi({inputs:{x:p},backend:e,attrs:{axis:a,keepDims:!1}}),f=K({inputs:{x:m},backend:e,attrs:{shape:c}}),d=sy({inputs:{a:p,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var YT={kernelName:Na,backendName:"webgl",kernelFunc:iy};function pV(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,c=i?n:iy({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=c.shape[0],u=c.shape[1],p=new qm(l,u,s),m=[[a]],f=e.runWebGLProgram(p,[c],"int32",m);return i||e.disposeIntermediateTensorInfo(c),f}var QT={kernelName:Js,backendName:"webgl",kernelFunc:pV};var mV=re+`
  return -x;
`,fV=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function dV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=QC(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return D().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new er(o.shape,fV):n=new Ne(o.shape,mV),e.runWebGLProgram(n,[o],o.dtype)}var ZT={kernelName:"Neg",backendName:"webgl",kernelFunc:dV};var hV=me.nonMaxSuppressionV3Impl;function gV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o,l=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=hV(l,u,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var JT={kernelName:ta,backendName:"webgl",kernelFunc:gV};var xV=me.nonMaxSuppressionV4Impl;function yV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:l}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=xV(u,p,a,i,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var tN={kernelName:ea,backendName:"webgl",kernelFunc:yV};var bV=me.nonMaxSuppressionV5Impl;function vV(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:l}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),m=a,f=i,d=c,h=l,{selectedIndices:g,selectedScores:x}=bV(u,p,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var eN={kernelName:ra,backendName:"webgl",kernelFunc:vV};var Xm=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var wV=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o,l=y.sizeFromShape(n.shape),u=new Xm(l,a,i,c),p=K({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let f=[...n.shape,a],d=K({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},rN={kernelName:na,backendName:"webgl",kernelFunc:wV};function nu(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=$o({inputs:{input:o},backend:e}),s=nu({inputs:{x:n},backend:e}),a=Ci({inputs:{input:o},backend:e}),i=nu({inputs:{x:a},backend:e}),c=Pe({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Ro({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var oN={kernelName:Wa,backendName:"webgl",kernelFunc:nu};function nN(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=$o({inputs:{input:o},backend:e}),s=nN({inputs:{x:n},backend:e}),a=Ci({inputs:{input:o},backend:e}),i=nu({inputs:{x:a},backend:e}),c=Pe({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Ro({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var sN={kernelName:oa,backendName:"webgl",kernelFunc:nN};function CV(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Fm({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(u=>{let p=Fm({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(p),p}),l=ty({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var aN={kernelName:sa,backendName:"webgl",kernelFunc:CV};var jm=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,u)=>l[0]+t[u]+l[1]);let n=t.length,s=dt(n),a=e.map(l=>l[0]).join(","),i=e.map((l,u)=>l[0]+t[u]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${c}));
        }
      }
    `}};var Ym=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=dt(n),a=e.map(h=>h[0]).join(","),i=e.map((h,g)=>h[0]+t[g]).join(","),c=Xt("rc",n),l=Xt("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${c[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${c[n-2]} += 1;
       if(${c[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${c[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${m[h]}
        if (${f}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${l.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var cy=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let l=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return Ro({backend:e,attrs:{shape:l,value:a,dtype:n.dtype}})}let i=D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ym(n.shape,s,a):new jm(n.shape,s,a),c=[[a]];return e.runWebGLProgram(i,[n],n.dtype,c)},iN={kernelName:aa,backendName:"webgl",kernelFunc:cy};var SV=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,TV=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+eo+`
  return result;
`,NV=At({opSnippet:SV,packedOpSnippet:TV}),cN={kernelName:"Pow",backendName:"webgl",kernelFunc:NV};function IV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=[],l=y.parseAxisParam(s,n.shape),u=l,p=N.getAxesPermutation(u,i),m=n;p!=null&&(m=Mt({inputs:{x:n},backend:e,attrs:{perm:p}}),u=N.getInnerMostAxes(u.length,i),c.push(m)),N.assertAxesAreInnerMostDims("prod",u,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=JC(m.shape,m.dtype,d,u);f=e.makeTensorInfo(g,x,h)}else{let[d,h]=N.computeOutAndReduceShapes(m.shape,u),g=y.sizeFromShape(h),x=K({inputs:{x:m},backend:e,attrs:{shape:[-1,g]}}),b=Dn(n.dtype),C=qe(x,b,"prod",e);f=K({inputs:{x:C},backend:e,attrs:{shape:d}}),c.push(x),c.push(C)}if(a){c.push(f);let d=N.expandShapeToKeepDim(f.shape,l);f=K({inputs:{x:f},backend:e,attrs:{shape:d}})}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var lN={kernelName:la,backendName:"webgl",kernelFunc:IV};function kV(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.readSync(x.dataId)),l=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(a.dataId),[m,f,d]=t1(c,l,u,s.shape,s.dtype,p,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var uN={kernelName:ua,backendName:"webgl",kernelFunc:kV};function EV(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,l=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(a.dataId),m=i.map(g=>e.readSync(g.dataId)),f=i.map(g=>g.shape),[d,h]=e1(l,n.shape,u,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,h)}var pN={kernelName:pa,backendName:"webgl",kernelFunc:EV};var ly=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=r1(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},mN={kernelName:ma,backendName:"webgl",kernelFunc:ly};var $V="return 1.0 / x;",RV=nt({opSnippet:$V}),fN={kernelName:hn,backendName:"webgl",kernelFunc:RV};var AV=re+`
  return (x < 0.0) ? 0.0 : x;
`,FV=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,_V=nt({opSnippet:AV,packedOpSnippet:FV}),dN={kernelName:gn,backendName:"webgl",kernelFunc:_V};var DV=re+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,OV=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,PV=nt({opSnippet:DV,packedOpSnippet:OV}),hN={kernelName:xn,backendName:"webgl",kernelFunc:PV};var Qm=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Zm=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function LV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,l]=i,u=D().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Zm(n.shape,c,l,s,a):new Qm(n.shape,c,l,s,a);return e.runWebGLProgram(u,[n],"float32")}var gN={kernelName:ga,backendName:"webgl",kernelFunc:LV};var Jm=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function MV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Jm(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var xN={kernelName:jc,backendName:"webgl",kernelFunc:MV};var tf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var ef=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function BV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,l]=i,u=D().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new ef(n.shape,c,l,s,a):new tf(n.shape,c,l,s,a);return e.runWebGLProgram(u,[n],n.dtype)}var yN={kernelName:ha,backendName:"webgl",kernelFunc:BV};var rf=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${c[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${c[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function VV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new rf(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var bN={kernelName:Xc,backendName:"webgl",kernelFunc:VV};var of=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,c)=>n(c)).join(","),a=dt(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var nf=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=Xt("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=dt(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${c(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${a}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function c(d){return m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let h=t.map((b,C)=>f(C,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function f(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function zV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return jt({inputs:{x:n},backend:e});let c=D().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new nf(n.shape,i):new of(n.shape,i);return e.runWebGLProgram(c,[n],n.dtype)}var vN={kernelName:xa,backendName:"webgl",kernelFunc:zV};var sf=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var wN={kernelName:Ga,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=new sf(o.shape,s),[l,u]=N.getImageCenter(a,o.shape[1],o.shape[2]),p=[[l,u,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(c,[o],o.dtype,p)}};var WV=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,GV=nt({opSnippet:WV}),CN={kernelName:yn,backendName:"webgl",kernelFunc:GV};var UV="return inversesqrt(x);",HV=nt({opSnippet:UV,cpuKernelImpl:o1}),SN={kernelName:bn,backendName:"webgl",kernelFunc:HV};var Ec=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let c=dt(s.length),l=dt(a.length),u="";o===1?u="i":o===2&&(u="i, j");let p=`getIndices(${u})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${p});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function KV(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=N.calculateShapes(s,n,a),m=[p/l,l];if(p===0)return e.makeTensorInfo(a,n.dtype);let f=K({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),d=K({inputs:{x:s},backend:e,attrs:{shape:[c,l]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g=new Ec(c,i,f.shape.length,d.shape.length,u,m),x=e.runWebGLProgram(g,[d,f,h],d.dtype),b=K({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),b}var TN={kernelName:ya,backendName:"webgl",kernelFunc:KV};var af=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=D().getNumber("WEBGL_VERSION")===2?s:a,c=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${c} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function qV(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new af(n.shape[0],n.shape[1],s.shape[1],a),c=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",c)}var NN={kernelName:ba,backendName:"webgl",kernelFunc:qV};var cf=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],c=[],l=[];for(let u=0;u<e.length;u++)l.push(`${i[u]}`),u<t&&c.push(`${i[u]}`);n=c.join(),s=l.join()}let a=dt(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function XV(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new cf(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Yt(n.dtype,s.dtype))}var IN={kernelName:va,backendName:"webgl",kernelFunc:XV};var jV=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${N.SELU_SCALEALPHA};
  float scale = ${N.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,YV=nt({opSnippet:jV}),kN={kernelName:vn,backendName:"webgl",kernelFunc:YV};var QV=yr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,ZV=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,JV=nt({opSnippet:QV,packedOpSnippet:ZV,cpuKernelImpl:s1}),EN={kernelName:Sn,backendName:"webgl",kernelFunc:JV};var t4=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,e4=nt({opSnippet:t4}),$N={kernelName:Cn,backendName:"webgl",kernelFunc:e4};var r4=yr+`
  return sin(x);
`,o4=nt({opSnippet:r4}),RN={kernelName:"Sin",backendName:"webgl",kernelFunc:o4};var n4=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,s4=nt({opSnippet:n4}),AN={kernelName:wn,backendName:"webgl",kernelFunc:s4};var a4=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,i4=nt({opSnippet:a4}),FN={kernelName:Tn,backendName:"webgl",kernelFunc:i4};var c4=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),c=[[0,0]];c.push(...a);for(let x=1+s.length;x<n.shape.length;++x)c.push([0,0]);let l=[],u=cy({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),p=N.getReshaped(u.shape,s,i,!1),m=N.getPermuted(p.length,s.length,!1),f=N.getReshapedPermuted(u.shape,s,i,!1),d=K({inputs:{x:u},backend:e,attrs:{shape:p}}),h=Mt({inputs:{x:d},backend:e,attrs:{perm:m}}),g=K({inputs:{x:h},backend:e,attrs:{shape:f}});return l.push(u),l.push(d),l.push(h),l.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},_N={kernelName:Sa,backendName:"webgl",kernelFunc:c4};function l4(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=e.readSync(a.dataId)[0],[p,m,f,d,h]=i1(i,o.shape,o.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var DN={kernelName:Ia,backendName:"webgl",kernelFunc:l4};function u4(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),c=Array.from(e.readSync(s.dataId)),[l,u,p]=c1(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(u,o.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var ON={kernelName:ka,backendName:"webgl",kernelFunc:u4};function p4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=Up(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(u,o.dtype,l)}var PN={kernelName:Ea,backendName:"webgl",kernelFunc:p4};function m4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=Up(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(u,o.dtype,l)}var LN={kernelName:$a,backendName:"webgl",kernelFunc:m4};function f4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=N.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),C=y.decodeString(e.readSync(a.dataId)[0]),S=n1(x,b,i,m,u,l,c,p,C,f);return e.makeTensorInfo(i,S.dtype,S.values)}let d=new Ec(l,c,n.shape.length,s.shape.length,p,[m,1],f),h=e.runWebGLProgram(d,[s,n,a],s.dtype),g=K({inputs:{x:h},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(h),g}var MN={kernelName:Ra,backendName:"webgl",kernelFunc:f4};function d4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=N.prepareSplitSize(n,s,i),l=n.shape.length,u=new Array(l).fill(0),p=n.shape.slice();return c.map(m=>{let f=[...p];f[i]=m;let d=_r({inputs:{x:n},backend:e,attrs:{begin:u,size:f}});return u[i]+=m,d})}var BN={kernelName:Ta,backendName:"webgl",kernelFunc:d4};var VN="return sqrt(x);",h4=nt({opSnippet:VN,packedOpSnippet:VN,cpuKernelImpl:l1}),zN={kernelName:Nn,backendName:"webgl",kernelFunc:h4};var g4="return x * x;",x4=nt({opSnippet:g4}),WN={kernelName:Yc,backendName:"webgl",kernelFunc:x4};var GN="return (a - b) * (a - b);",y4=At({opSnippet:GN,packedOpSnippet:GN}),UN={kernelName:In,backendName:"webgl",kernelFunc:y4};function b4({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=re+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Ne(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var HN={kernelName:En,backendName:"webgl",kernelFunc:b4};var lf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=dt(o.length),a=dt(o.length),i="";if(n===1)i="coords * strides + begin";else{let c=0;i=o.map((l,u)=>(c++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${c-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function v4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:C,strides:S}=ne.sliceInfo(n.shape,s,a,i,c,l,u,p,m),k;if(h)k=K({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let R=ne.computeOutShape(b,C,S),A=_r({inputs:{x:n},backend:e,attrs:{begin:b,size:R}});k=K({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else if(e.shouldExecuteOnCPU([n])){let A=e.readSync(n.dataId),F=rt(n.shape,n.dtype,A),_=u1(f,F,S,b);k=e.makeTensorInfo(d,n.dtype,_.values)}else{let A=new lf(b,S,f);k=e.runWebGLProgram(A,[n],n.dtype)}let $=K({inputs:{x:k},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(k),$}var KN={kernelName:Aa,backendName:"webgl",kernelFunc:v4};function w4(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:l}=o,{data:u,dataSplits:p}=t,m=e.readSync(u.dataId),f=e.readSync(p.dataId),[d,h]=p1(m,f,n,s,a,i,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var qN={kernelName:Fa,backendName:"webgl",kernelFunc:w4};function C4(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[l,u,p]=m1(i,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var XN={kernelName:_a,backendName:"webgl",kernelFunc:C4};function S4(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=f1(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var jN={kernelName:Da,backendName:"webgl",kernelFunc:S4};var T4="return tan(x);",N4=nt({opSnippet:T4}),YN={kernelName:"Tan",backendName:"webgl",kernelFunc:N4};var I4=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,k4=nt({opSnippet:I4}),QN={kernelName:kn,backendName:"webgl",kernelFunc:k4};var uf=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=dt(this.rank),s=E4(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function E4(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function uy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let c=e.readSync(n.dataId),l=n.dtype==="string"?c.map(m=>y.decodeString(m)):c,u=rt(n.shape,n.dtype,l),p=h1(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let a=new uf(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var ZN={kernelName:mo,backendName:"webgl",kernelFunc:uy};var pf=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},mf=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Ti(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function JN(r){let t=1;for(;t<r;)t*=2;return t}function $4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=D().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),c=D().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,u=l[l.length-1];if(e.shouldExecuteOnCPU([n])||u<i||s>c){let _=e.readSync(n.dataId),[O,L]=g1(_,l,n.dtype,s,a);return[e.makeTensorInfo(O.shape,O.dtype,O.values),e.makeTensorInfo(L.shape,L.dtype,L.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(u===1)return[n,Ro({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?e.unpackTensor(n):n,h=y.sizeFromShape(l)/u,g=K({inputs:{x:f},attrs:{shape:[h,u]},backend:e});m&&Ti(e,f);let x=JN(s),b=JN(u),C=null,S=()=>C===null?[g,g]:[g,C],k=(_,O,L)=>{let M=S(),V=new pf(L),W=[[u],[C===null?1:0],[Number.NEGATIVE_INFINITY],[_],[O]],U=C;C=e.runWebGLProgram(V,M,"int32",W),Ti(e,U)};for(let _=1;_<x;_*=2){let O=_*2;for(let L=_;L>=1;L/=2)k(O,L,[h,b])}for(let _=b;_>x;_/=2){let O=S(),L=new mf([h,_/2]),V=[[u],[C===null?1:0],[x]],B=C;C=e.runWebGLProgram(L,O,"int32",V),Ti(e,B);let W=x/2,U=W*2;for(let z=W;z>=1;z/=2)k(U,z,C.shape)}let $=C;C=_r({inputs:{x:C},backend:e,attrs:{begin:0,size:[h,s]}}),Ti(e,$);let R=oy({inputs:{x:g,indices:C},backend:e,attrs:{axis:1,batchDims:1}});Ti(e,g);let A=l.slice(0,-1);A.push(s),$=C,C=K({inputs:{x:C},attrs:{shape:A},backend:e}),Ti(e,$);let F=R;return R=K({inputs:{x:R},attrs:{shape:A},backend:e}),Ti(e,F),[R,C]}var tI={kernelName:La,backendName:"webgl",kernelFunc:$4};var ff=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,c;switch(n){case"constant":c=1;break;case"reflect":c=2;break;case"wrap":c=3;break;case"nearest":c=4;break;default:c=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${c} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function R4(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:l}=o,[u,p,m,f]=n.shape,[d,h]=l??[p,m],g=[u,d,h,f],x=new ff(p,m,a,i,c,g);return e.runWebGLProgram(x,[n,s],"float32")}var eI={kernelName:Ma,backendName:"webgl",kernelFunc:R4};function A4(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Jr(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:c,indices:l}=x1(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var rI={kernelName:Ba,backendName:"webgl",kernelFunc:A4};function F4(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,c=n.shape[s],l=new Array(i-1),u=0;for(let h=0;h<i;h++)h!==s&&(l[u++]=a.shape[h]);let p=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(c);for(let h=0;h<d.length;h++){m[s]=h;let g=_r({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=K({inputs:{x:g},backend:e,attrs:{shape:l}});d[h]=x,p.push(g)}return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var oI={kernelName:Va,backendName:"webgl",kernelFunc:F4};var df=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let c="0.0",l="sumValue",u=Math.floor(o/4)*4,p=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${c};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function _4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,c=[],l=0,u=N.getAxesPermutation([l],i),p=n;u!=null&&(p=Mt({inputs:{x:n},backend:e,attrs:{perm:u}}),c.push(p),l=N.getInnerMostAxes(1,i)[0]);let m=N.segment_util.computeOutShape(p.shape,l,a),f=y.sizeFromShape([p.shape[l]]),d=K({inputs:{x:p},backend:e,attrs:{shape:[-1,f]}});c.push(d);let h=Dn(n.dtype),g=(S,k,$,R,A)=>{let F=S.shape[0],_=S.shape[1],O=N.segment_util.segOpComputeOptimalWindowSize(_,A),L={windowSize:O,inSize:_,batchSize:F,numSegments:A},M=new df(L,k),V=e.compileAndRun(M,[S,$],R);if(c.push(V),V.shape[1]===A)return V;let B=ly({backend:e,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),W=uy({inputs:{x:B},backend:e,attrs:{reps:[_/O]}});return c.push(B),c.push(W),g(V,k,W,R,A)},x=g(d,"unsortedSegmentSum",s,h,a),b=K({inputs:{x},backend:e,attrs:{shape:m}}),C=b;if(u!=null){c.push(b);let S=N.getUndoAxesPermutation(u);C=Mt({inputs:{x:C},backend:e,attrs:{perm:S}})}return c.forEach(S=>e.disposeIntermediateTensorInfo(S)),C}var nI={kernelName:za,backendName:"webgl",kernelFunc:_4};var D4=[U1,K1,q1,X1,Y1,Q1,Z1,J1,rS,oS,nS,sS,aS,iS,cS,lS,uS,pS,mS,fS,dS,gS,xS,yS,CS,TS,NS,D1,kS,$S,RS,AS,FS,_S,DS,OS,PS,LS,MS,zS,WS,GS,US,HS,KS,qS,XS,jS,YS,QS,ZS,JS,tT,eT,rT,nT,sT,aT,iT,lT,uT,pT,mT,fT,dT,hT,gT,xT,_1,yT,ES,bT,vT,wT,O1,CT,ST,TT,NT,IT,kT,ET,$T,RT,AT,_T,DT,OT,PT,LT,MT,VT,WT,GT,UT,HT,KT,QT,M1,ZT,JT,tN,eN,bS,rN,sN,aN,iN,cN,P1,lN,uN,pN,mN,vS,qT,fN,dN,hN,V1,gN,xN,yN,bN,vN,wN,CN,SN,TN,NN,IN,kN,EN,$N,RN,AN,hS,YT,FN,_N,DN,ON,PN,LN,MN,BN,zN,WN,UN,HN,KN,qN,XN,jN,jT,W1,YN,QN,ZN,tI,eI,G1,rI,oI,nI,oN];for(let r of D4)Wi(r);var O4=me.whereImpl,su=class r extends Pr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Po(this,ze())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,D().get("IS_NODE")&&N.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return N.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return rt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return rt(t.shape,t.dtype,e)}makeOutput(t,e,o){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){G([t],"where");let e=this.readSync(t.dataId);return O4(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};su.nextDataId=0;ll("cpu",()=>new su,1);var py=pt("Elu",r=>r>=0?r:Math.exp(r)-1),sI={kernelName:"Elu",backendName:"cpu",kernelFunc:py};function my(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;G([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,c=y.getTypedArrayFromDType("float32",a);for(let l=0;l<i.length;l++)c[l]=i[l]<0?s*i[l]:i[l];return e.makeTensorInfo(n.shape,"float32",c)}var aI={kernelName:Us,backendName:"cpu",kernelFunc:my};var P4=wt((r,t)=>r<0?t*r:r);function fy(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;G([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,c]=P4(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(c,"float32",i)}var iI={kernelName:ca,backendName:"cpu",kernelFunc:fy};var dy=pt(gn,r=>Math.max(0,r)),cI={kernelName:gn,backendName:"cpu",kernelFunc:dy};var hy=pt(xn,r=>Math.min(Math.max(0,r),6)),lI={kernelName:xn,backendName:"cpu",kernelFunc:hy};function Ni(r,t,e,o,n){if(e==="linear")return be({inputs:{x:t},backend:r});if(e==="relu")return dy({inputs:{x:t},backend:r});if(e==="elu")return py({inputs:{x:t},backend:r});if(e==="relu6")return hy({inputs:{x:t},backend:r});if(e==="prelu")return fy({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return my({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Lx({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function xt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),c=y.sizeFromShape(i);y.assert(a===c,()=>`The new shape (${i}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let u=l.complexTensorInfos.real,p=l.complexTensorInfos.imag;u.shape=i,p.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var uI={kernelName:da,backendName:"cpu",kernelFunc:xt};function gy(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;G([n,s],"matMul");let c=n.shape.length,l=s.shape.length,u=a?n.shape[c-2]:n.shape[c-1],p=i?s.shape[l-1]:s.shape[l-2],m=a?n.shape[c-1]:n.shape[c-2],f=i?s.shape[l-2]:s.shape[l-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),C=Ir.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let S=a?[g,u,m]:[g,m,u],k=i?[x,f,p]:[x,p,f],$=xt({inputs:{x:n},backend:e,attrs:{shape:S}}),R=xt({inputs:{x:s},backend:e,attrs:{shape:k}}),A=a?$.shape[1]:$.shape[2],F=a?$.shape[2]:$.shape[1],_=i?R.shape[1]:R.shape[2],O=Math.max(g,x),L=e.data.get($.dataId).values,M=e.data.get(R.dataId).values,V=y.computeStrides($.shape),B=y.computeStrides(R.shape),[W,U,z]=a?[V[0],1,V[1]]:[V[0],V[1],1],[H,X,j]=i?[1,B[1],B[0]]:[B[1],1,B[0]],Q=F*_,Y=rt([O,F,_],$.dtype),tt=Y.values,Z=e.blockSize;for(let ot=0;ot<O;ot++)for(let lt=0;lt<F;lt+=Z)for(let mt=0;mt<_;mt+=Z)for(let ft=0;ft<A;ft+=Z){let bt=Math.min(lt+Z,F),Tt=Math.min(mt+Z,_),Dt=Math.min(ft+Z,A);for(let Bt=lt;Bt<bt;Bt++)for(let Gt=mt;Gt<Tt;Gt++){let qt=0;for(let Ot=ft;Ot<Dt;Ot++){let Qt=Math.min(ot,g-1)*W,te=Math.min(ot,x-1)*j,ao=L[Qt+Bt*U+Ot*z],de=M[Ot*H+Gt*X+te];qt+=ao*de}tt[ot*Q+(Bt*_+Gt)]+=qt}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(R),e.makeTensorInfo(C,Y.dtype,Y.values)}var pI={kernelName:ls,backendName:"cpu",kernelFunc:gy};function L4(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=o,m,f,d,h=[];m=gy({inputs:{a:n,b:s},attrs:{transposeA:c,transposeB:l},backend:e}),a&&(f=to({inputs:{a:m,b:a},backend:e}),h.push(m),m=f),u&&(d=Ni(e,m,u,i,p),h.push(m),m=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return m}var mI={kernelName:$n,backendName:"cpu",kernelFunc:L4};var M4=pt(Mo,r=>Math.acos(r)),fI={kernelName:Mo,backendName:"cpu",kernelFunc:M4};var B4=pt(Bo,r=>Math.acosh(r)),dI={kernelName:Bo,backendName:"cpu",kernelFunc:B4};function V4(r){let{inputs:t,backend:e}=r,o=t;G(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=rt(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let c=n[i];for(let l=0;l<a.length;l++)a[l]+=c[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var hI={kernelName:ns,backendName:"cpu",kernelFunc:V4};function z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;G(n,"all");let i=y.parseAxisParam(s,n.shape),c=i,l=N.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=N.getInnerMostAxes(c.length,n.shape.length)),N.assertAxesAreInnerMostDims("all",c,u.shape.length);let[p,m]=N.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,C=h[b];for(let S=0;S<f;++S){let k=h[b+S];C=C&&k}d[x]=C}l!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(a){let x=N.expandShapeToKeepDim(p,i),b=xt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var gI={kernelName:"All",backendName:"cpu",kernelFunc:z4};function W4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;G(n,"any");let i=y.parseAxisParam(s,n.shape),c=i,l=N.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=N.getInnerMostAxes(c.length,n.shape.length)),N.assertAxesAreInnerMostDims("any",c,u.shape.length);let[p,m]=N.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,C=h[b];for(let S=0;S<f;++S){let k=h[b+S];C=C||k}d[x]=C}l!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(a){let x=N.expandShapeToKeepDim(p,i),b=xt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var xI={kernelName:"Any",backendName:"cpu",kernelFunc:W4};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;G(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=Wt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=N.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMax",a,c.shape.length);let[u,p]=N.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),h=e.data.get(c.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],C=0;for(let S=0;S<d;++S){let k=h[x+S];k>b&&(b=k,C=S)}f[g]=C}return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",f)}var yI={kernelName:ss,backendName:"cpu",kernelFunc:G4};function U4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;G(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=Wt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=N.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMin",a,c.shape.length);let[u,p]=N.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),h=e.data.get(c.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],C=0;for(let S=0;S<d;++S){let k=h[x+S];k<b&&(b=k,C=S)}f[g]=C}return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",f)}var bI={kernelName:as,backendName:"cpu",kernelFunc:U4};var H4=pt(Vo,r=>Math.asin(r)),vI={kernelName:Vo,backendName:"cpu",kernelFunc:H4};var K4=pt(zo,r=>Math.asinh(r)),wI={kernelName:zo,backendName:"cpu",kernelFunc:K4};var q4=pt(Wo,r=>Math.atan(r)),CI={kernelName:Wo,backendName:"cpu",kernelFunc:q4};var X4=wt((r,t)=>Math.atan2(r,t)),j4=It(Uo,X4),SI={kernelName:Uo,backendName:"cpu",kernelFunc:j4};var Y4=pt(Go,r=>Math.atanh(r)),TI={kernelName:Go,backendName:"cpu",kernelFunc:Y4};function $c(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,c=n.dilationHeight,l=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=rt(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],C=n.outShape[3];for(let S=0;S<n.batchSize;++S){let k=S*x,$=S*o[0];for(let R=0;R<n.inChannels;++R)for(let A=0;A<n.outHeight;++A){let F=A*a-m,_=Math.max(0,F),O=Math.min(n.inHeight,u+F),L=k+A*b;for(let M=0;M<n.outWidth;++M){let V=M*i-f,B=Math.max(0,V),W=Math.min(n.inWidth,p+V),U=d,z=0,H=0;for(let j=_;j<O;j+=c){let Q=$+j*o[1];for(let Y=B;Y<W;Y+=l){let tt=Q+Y*o[2],Z=r[tt+R];s==="max"&&Z>U?U=Z:s==="avg"&&(z+=Z,H++)}if(isNaN(U))break}let X=L+M*C+R;g[X]=s==="avg"?z/H:U}}}return h}function hf(r,t,e,o,n=!1,s=!1){let a=rt(o.outShape,"int32"),i=o.strideHeight,c=o.strideWidth,l=o.dilationHeight,u=o.dilationWidth,p=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,h=rt(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let C=b*i-f,S=C;for(;S<0;)S+=l;let k=Math.min(o.inHeight,p+C);for(let $=0;$<o.outWidth;++$){let R=$*c-d,A=R;for(;A<0;)A+=u;let F=Math.min(o.inWidth,m+R),_=Number.NEGATIVE_INFINITY,O=-1;for(let L=S;L<k;L+=l){let M=L-C;for(let V=A;V<F;V+=u){let B=V-R,W=h.get(g,L,V,x);W>_&&(_=W,n?O=s?((g*o.inHeight+L)*o.inWidth+V)*o.inChannels+x:(L*o.inWidth+V)*o.inChannels+x:O=M*m+B)}}a.set(O,g,b,$,x)}}return a}function gf(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,c=n.strideWidth,l=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,C=rt(n.outShape,e),S=C.values,k=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],R=n.outShape[3]*n.outShape[4],A=n.outShape[4];for(let F=0;F<n.batchSize;++F){let _=F*k,O=F*o[0];for(let L=0;L<n.inChannels;++L)for(let M=0;M<n.outDepth;++M){let V=M*a-h,B=V;for(;B<0;)B+=l;let W=Math.min(n.inDepth,m+V),U=_+M*$;for(let z=0;z<n.outHeight;++z){let H=z*i-g,X=H;for(;X<0;)X+=u;let j=Math.min(n.inHeight,f+H),Q=U+z*R;for(let Y=0;Y<n.outWidth;++Y){let tt=Y*c-x,Z=tt;for(;Z<0;)Z+=p;let ot=Math.min(n.inWidth,d+tt),lt=Q+Y*A,mt=b,ft=0,bt=0;for(let Dt=B;Dt<W;Dt+=l){let Bt=O+Dt*o[1];for(let Gt=X;Gt<j;Gt+=u){let qt=Bt+Gt*o[2];for(let Ot=Z;Ot<ot;Ot+=p){let Qt=qt+Ot*o[3],te=r[Qt+L];if(s==="max"&&te>mt?mt=te:s==="avg"&&(ft+=te,bt++),isNaN(mt))break}if(isNaN(mt))break}if(isNaN(mt))break}let Tt=lt+L;S[Tt]=s==="avg"?ft/bt:mt}}}}return C}function NI(r,t){let e=rt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let b=x*o-m,C=b;for(;C<0;)C+=a;let S=Math.min(t.inDepth,l+b);for(let k=0;k<t.outHeight;++k){let $=k*n-f,R=$;for(;R<0;)R+=i;let A=Math.min(t.inHeight,u+$);for(let F=0;F<t.outWidth;++F){let _=F*s-d,O=_;for(;O<0;)O+=c;let L=Math.min(t.inWidth,p+_),M=Number.NEGATIVE_INFINITY,V=-1;for(let B=C;B<S;B+=a){let W=B-b;for(let U=R;U<A;U+=i){let z=U-$;for(let H=O;H<L;H+=c){let X=H-_,j=r.get(h,B,U,H,g);j>=M&&(M=j,V=W*u*p+z*u+X)}}}e.set(V,h,x,k,F,g)}}}return e}function Q4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;G(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=N.computePool2DInfo(n.shape,s,a,l,i,c),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=be({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=$c(m,n.shape,n.dtype,f,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var II={kernelName:is,backendName:"cpu",kernelFunc:Q4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o;G(n,"avgPool3d");let u=N.computePool3DInfo(n.shape,s,a,1,i,c,l),p=e.data.get(n.dataId).values,m=gf(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var kI={kernelName:cs,backendName:"cpu",kernelFunc:Z4};function J4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:l}=o;G([n,s],"avgPool3DGrad");let u=N.computePool3DInfo(s.shape,a,i,1,c,l),p=u.strideDepth,m=u.strideHeight,f=u.strideWidth,d=u.filterDepth,h=u.filterHeight,g=u.filterWidth,x=u.dilationDepth,b=u.dilationHeight,C=u.dilationWidth,S=u.effectiveFilterDepth,k=u.effectiveFilterHeight,$=u.effectiveFilterWidth,R=S-1-u.padInfo.front,A=$-1-u.padInfo.left,F=k-1-u.padInfo.top,_=rt(s.shape,"float32"),O=1/(d*h*g),L=e.bufferSync(n);for(let M=0;M<u.batchSize;++M)for(let V=0;V<u.inChannels;++V)for(let B=0;B<u.inDepth;++B)for(let W=0;W<u.inHeight;++W)for(let U=0;U<u.inWidth;++U){let z=B-R,H=W-F,X=U-A,j=0;for(let Q=0;Q<S;Q+=x){let Y=(z+Q)/p;if(!(Y<0||Y>=u.outDepth||Math.floor(Y)!==Y))for(let tt=0;tt<k;tt+=b){let Z=(H+tt)/m;if(!(Z<0||Z>=u.outHeight||Math.floor(Z)!==Z))for(let ot=0;ot<$;ot+=C){let lt=(X+ot)/f;if(lt<0||lt>=u.outWidth||Math.floor(lt)!==lt)continue;let mt=L.get(M,Y,Z,lt,V);j+=mt}}}_.set(j*O,M,B,W,U,V)}return e.makeTensorInfo(_.shape,_.dtype,_.values)}var EI={kernelName:Wc,backendName:"cpu",kernelFunc:J4};function tz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;G([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:l}=o,u=N.computePool2DInfo(a.shape,i,c,1,l),p=u.strideHeight,m=u.strideWidth,f=u.filterHeight,d=u.filterWidth,h=u.dilationHeight,g=u.dilationWidth,x=u.effectiveFilterHeight,b=u.effectiveFilterWidth,C=b-1-u.padInfo.left,S=x-1-u.padInfo.top,k=rt(a.shape,"float32"),$=1/(f*d),R=e.data.get(n.dataId).values,A=rt(n.shape,"float32",R);for(let F=0;F<u.batchSize;++F)for(let _=0;_<u.inChannels;++_)for(let O=0;O<u.inHeight;++O)for(let L=0;L<u.inWidth;++L){let M=O-S,V=L-C,B=0;for(let W=0;W<x;W+=h){let U=(M+W)/p;if(!(U<0||U>=u.outHeight||Math.floor(U)!==U))for(let z=0;z<b;z+=g){let H=(V+z)/m;if(H<0||H>=u.outWidth||Math.floor(H)!==H)continue;let X=A.get(F,U,H,_);B+=X}}k.set(B*$,F,O,L,_)}return e.makeTensorInfo(k.shape,k.dtype,k.values)}var $I={kernelName:zc,backendName:"cpu",kernelFunc:tz};function ez(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:c}=t;y.assert(i.shape.length===c.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),G([n,i,c,s,a],"batchNorm");let{varianceEpsilon:l}=o;l==null&&(l=.001);let u=e.data.get(n.dataId).values,p=e.data.get(i.dataId).values,m=e.data.get(c.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),h=new Float32Array(u.length),g=d.length,x=f.length,b=m.length,C=p.length,S=0,k=0,$=0,R=0;for(let A=0;A<u.length;++A)h[A]=d[S++]+(u[A]-p[k++])*f[$++]/Math.sqrt(m[R++]+l),S>=g&&(S=0),k>=C&&(k=0),$>=x&&($=0),R>=b&&(R=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var RI={kernelName:Bs,backendName:"cpu",kernelFunc:ez};function rz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;G([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),c=N.getReshaped(n.shape,s,i),l=N.getPermuted(c.length,s.length),u=N.getReshapedPermuted(n.shape,s,i),p=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(u,a,s.length),f=xt({inputs:{x:n},backend:e,attrs:{shape:c}}),d=Wt({inputs:{x:f},backend:e,attrs:{perm:l}}),h=xt({inputs:{x:d},backend:e,attrs:{shape:u}}),g=gr({inputs:{x:h},backend:e,attrs:{begin:p,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var AI={kernelName:us,backendName:"cpu",kernelFunc:rz};function oz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=gc(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var FI={kernelName:ps,backendName:"cpu",kernelFunc:oz};function nz(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var _I={kernelName:ms,backendName:"cpu",kernelFunc:nz};var sz=pt(Ko,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),DI={kernelName:Ko,backendName:"cpu",kernelFunc:sz};var az=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values;for(let l=0;l<i.length;l++){let u=i[l],p=c[l];o[l]=Math.hypot(u,p)}return e.makeOutput(o,t.shape,"float32")},OI={kernelName:ds,backendName:"cpu",kernelFunc:az};function ro(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var PI={kernelName:Gs,backendName:"cpu",kernelFunc:ro};function Jn(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(h=>h.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(h=>h.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(h=>y.sizeFromShape(h.shape)>0);if(c.length===1)return be({inputs:{x:c[0]},backend:e});if(c[0].dtype==="complex64"){let h=c.map(S=>mr({inputs:{input:S},backend:e})),g=c.map(S=>ro({inputs:{input:S},backend:e})),x=Jn({inputs:h,backend:e,attrs:{axis:s}}),b=Jn({inputs:g,backend:e,attrs:{axis:s}}),C=se({inputs:{real:x,imag:b},backend:e});return h.forEach(S=>e.disposeIntermediateTensorInfo(S)),g.forEach(S=>e.disposeIntermediateTensorInfo(S)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),C}let l=c.map(h=>{let x=[-1,y.sizeFromShape(h.shape.slice(s))];return xt({inputs:{x:h},backend:e,attrs:{shape:x}})}),u=l.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));i=N.computeOutShape(l.map(h=>h.shape),1);let p=l[0].shape[0]===1,m=Np(u,i,t[0].dtype,p),f=N.computeOutShape(c.map(h=>h.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var LI={kernelName:hs,backendName:"cpu",kernelFunc:Jn};function xy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:l,dimRoundingMode:u}=o;G([n,s],"conv2d");let p=N.convertConv2DDataFormat(c),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,u,!1,p),f=m.filterHeight,d=m.filterWidth,h=m.dilationHeight,g=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,C=m.dataFormat==="channelsLast",S=new Rt(m.outShape,n.dtype),k=y.computeStrides(n.shape),$=y.computeStrides(s.shape),R=k[0],A=C?k[1]:k[2],F=C?k[2]:1,_=C?1:k[1],O=S.strides[0],L=C?S.strides[1]:S.strides[2],M=C?S.strides[2]:1,V=C?1:S.strides[1],B=e.data.get(n.dataId).values,W=e.data.get(s.dataId).values,U=S.values;for(let z=0;z<m.batchSize;++z){let H=z*R,X=z*O;for(let j=0;j<m.outHeight;++j){let Q=X+j*L,Y=j*m.strideHeight-b;for(let tt=0;tt<f;++tt){let Z=Y+tt*h;if(Z<0||Z>=m.inHeight)continue;let ot=tt*$[0],lt=H+Z*A;for(let mt=0;mt<m.outWidth;++mt){let ft=Q+mt*M,bt=mt*m.strideWidth-x;for(let Tt=0;Tt<d;++Tt){let Dt=bt+Tt*g;if(Dt<0||Dt>=m.inWidth)continue;let Bt=ot+Tt*$[1],Gt=lt+Dt*F,qt=Bt;for(let Ot=0;Ot<m.inChannels;++Ot){let Qt=B[Gt+Ot*_];for(let te=0;te<m.outChannels;++te)U[ft+te*V]+=Qt*W[qt+te];qt+=m.outChannels}}}}}}return e.makeTensorInfo(S.shape,S.dtype,U)}var MI={kernelName:gs,backendName:"cpu",kernelFunc:xy};function iz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:l,filterShape:u}=o;G([n,s],"conv2dBackpropFilter");let p=N.convertConv2DDataFormat(c),m=N.computeConv2DInfo(n.shape,u,a,1,i,l,!1,p),{strideHeight:f,strideWidth:d,filterHeight:h,filterWidth:g}=m,x=m.dataFormat==="channelsLast",b=new Rt(m.filterShape,"float32"),C=m.padInfo.left,S=m.padInfo.top,k=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,R=new Rt(n.shape,n.dtype,k),A=new Rt(s.shape,s.dtype,$);for(let F=0;F<h;++F){let _=Math.max(0,Math.ceil((S-F)/f)),O=Math.min(m.outHeight,(m.inHeight+S-F)/f);for(let L=0;L<g;++L){let M=Math.max(0,Math.ceil((C-L)/d)),V=Math.min(m.outWidth,(m.inWidth+C-L)/d);for(let B=0;B<m.inChannels;++B)for(let W=0;W<m.outChannels;++W){let U=0;for(let z=0;z<m.batchSize;++z)for(let H=_;H<O;++H){let X=F+H*f-S;for(let j=M;j<V;++j){let Q=L+j*d-C;x?U+=R.get(z,X,Q,B)*A.get(z,H,j,W):U+=R.get(z,B,X,Q)*A.get(z,W,H,j)}}b.set(U,F,L,B,W)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var BI={kernelName:xs,backendName:"cpu",kernelFunc:iz};function cz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:l,dimRoundingMode:u}=o;G([n,s],"conv2dBackpropInput");let p=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=N.convertConv2DDataFormat(l),d=N.computeConv2DInfo(a,s.shape,i,1,c,u,!1,f),h=new Rt(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[C,S,k]=p,{batchSize:$,filterHeight:R,filterWidth:A,inChannels:F,inHeight:_,inWidth:O,outChannels:L,outHeight:M,outWidth:V,strideHeight:B,strideWidth:W}=d;f=d.dataFormat;let U=R-1-d.padInfo.top,z=A-1-d.padInfo.left,H=f==="channelsLast",X=h.strides[0],j=H?h.strides[1]:h.strides[2],Q=H?h.strides[2]:1,Y=H?1:h.strides[1],tt=m[0],Z=H?m[1]:m[2],ot=H?m[2]:1,lt=H?1:m[1];for(let mt=0;mt<$;++mt)for(let ft=0;ft<F;++ft)for(let bt=0;bt<_;++bt){let Tt=bt-U,Dt=Math.max(0,Math.ceil(Tt/B)),Bt=Math.min(M,(R+Tt)/B);for(let Gt=0;Gt<O;++Gt){let qt=Gt-z,Ot=Math.max(0,Math.ceil(qt/W)),Qt=Math.min(V,(A+qt)/W),te=0;for(let de=Dt;de<Bt;++de){let Fo=de*B-Tt;for(let je=Ot;je<Qt;++je){let ts=je*W-qt,vr=tt*mt+Z*de+ot*je,io=C*(R-1-Fo)+S*(A-1-ts)+k*ft;for(let _o=0;_o<L;++_o){let Do=x[vr+lt*_o],Oo=b[io+_o];te+=Do*Oo}}}let ao=X*mt+j*bt+Q*Gt+Y*ft;g[ao]=te}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var VI={kernelName:ys,backendName:"cpu",kernelFunc:cz};function lz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o;G([n,s],"conv3d");let l=N.computeConv3DInfo(n.shape,s.shape,a,c,i),{filterDepth:u,filterHeight:p,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:h,padInfo:g}=l,x=g.front,b=g.left,C=g.top,S=new Rt(l.outShape,n.dtype),k=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,R=S.values,A=y.computeStrides(n.shape),F=y.computeStrides(s.shape);for(let _=0;_<l.batchSize;++_){let O=_*A[0],L=_*S.strides[0];for(let M=0;M<l.outDepth;++M){let V=L+M*S.strides[1],B=M*l.strideDepth-x;for(let W=0;W<u;++W){let U=B+W*f;if(U<0||U>=l.inDepth)continue;let z=W*F[0],H=O+U*A[1];for(let X=0;X<l.outHeight;++X){let j=V+X*S.strides[2],Q=X*l.strideHeight-C;for(let Y=0;Y<p;++Y){let tt=Q+Y*d;if(tt<0||tt>=l.inHeight)continue;let Z=z+Y*F[1],ot=H+tt*A[2];for(let lt=0;lt<l.outWidth;++lt){let mt=j+lt*l.outChannels,ft=lt*l.strideWidth-b;for(let bt=0;bt<m;++bt){let Tt=ft+bt*h;if(Tt<0||Tt>=l.inWidth)continue;let Dt=Z+bt*F[2],Bt=ot+Tt*l.inChannels,Gt=Dt;for(let qt=0;qt<l.inChannels;++qt){let Ot=k[Bt+qt];for(let Qt=0;Qt<l.outChannels;++Qt)R[mt+Qt]+=Ot*$[Gt+Qt];Gt+=l.outChannels}}}}}}}}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var zI={kernelName:bs,backendName:"cpu",kernelFunc:lz};function uz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o;G([n,s],"conv3dBackpropFilterV2");let l=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=N.computeConv3DInfo(n.shape,c,a,1,i),m=p.strideDepth,f=p.strideHeight,d=p.strideWidth,h=p.filterDepth,g=p.filterHeight,x=p.filterWidth,b=new Rt(p.filterShape,"float32"),C=b.values,[S,k,$,R]=b.strides,A=e.data.get(s.dataId).values,[F,_,O,L]=u,M=e.data.get(n.dataId).values,[V,B,W,U]=l,z=p.padInfo.front,H=p.padInfo.left,X=p.padInfo.top;for(let j=0;j<h;++j){let Q=Math.max(0,Math.ceil((z-j)/m)),Y=Math.min(p.outDepth,(p.inDepth+z-j)/m),tt=j*S;for(let Z=0;Z<g;++Z){let ot=Math.max(0,Math.ceil((X-Z)/f)),lt=Math.min(p.outHeight,(p.inHeight+X-Z)/f),mt=Z*k+tt;for(let ft=0;ft<x;++ft){let bt=Math.max(0,Math.ceil((H-ft)/d)),Tt=Math.min(p.outWidth,(p.inWidth+H-ft)/d),Dt=ft*$+mt;for(let Bt=0;Bt<p.inChannels;++Bt){let Gt=Bt*R+Dt;for(let qt=0;qt<p.outChannels;++qt){let Ot=0;for(let Qt=0;Qt<p.batchSize;++Qt){let te=Qt*V,ao=Qt*F;for(let de=Q;de<Y;++de){let je=(j+de*m-z)*B+te,ts=de*_+ao;for(let vr=ot;vr<lt;++vr){let _o=(Z+vr*f-X)*W+je,Do=vr*O+ts;for(let Oo=bt;Oo<Tt;++Oo){let jf=(ft+Oo*d-H)*U+_o,Yf=Oo*L+Do;Ot+=M[jf+Bt]*A[Yf+qt]}}}}C[Gt+qt]=Ot}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var WI={kernelName:Gc,backendName:"cpu",kernelFunc:uz};function pz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o;G([n],"conv3dBackpropInputV2");let l=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=N.computeConv3DInfo(c,s.shape,i,1,a),m=new Rt(p.inShape,"float32"),f=m.values,[d,h,g,x]=m.strides,b=e.data.get(n.dataId).values,[C,S,k,$]=l,R=e.data.get(s.dataId).values,[A,F,_,O]=u,{batchSize:L,filterDepth:M,filterHeight:V,filterWidth:B,inChannels:W,inDepth:U,inHeight:z,inWidth:H,outChannels:X,outDepth:j,outHeight:Q,outWidth:Y,strideDepth:tt,strideHeight:Z,strideWidth:ot}=p,lt=M-1-p.padInfo.front,mt=V-1-p.padInfo.top,ft=B-1-p.padInfo.left;for(let bt=0;bt<L;++bt)for(let Tt=0;Tt<W;++Tt)for(let Dt=0;Dt<U;++Dt){let Bt=Dt-lt,Gt=Math.max(0,Math.ceil(Bt/tt)),qt=Math.min(j,(M+Bt)/tt);for(let Ot=0;Ot<z;++Ot){let Qt=Ot-mt,te=Math.max(0,Math.ceil(Qt/Z)),ao=Math.min(Q,(V+Qt)/Z);for(let de=0;de<H;++de){let Fo=de-ft,je=Math.max(0,Math.ceil(Fo/ot)),ts=Math.min(Y,(B+Fo)/ot),vr=0;for(let io=Gt;io<qt;++io){let _o=io*tt-Bt;for(let Do=te;Do<ao;++Do){let Oo=Do*Z-Qt;for(let Pc=je;Pc<ts;++Pc){let jf=Pc*ot-Fo,Yf=C*bt+S*io+k*Do+$*Pc,H$=A*(M-1-_o)+F*(V-1-Oo)+_*(B-1-jf)+O*Tt;for(let xu=0;xu<X;++xu){let K$=b[Yf+xu],q$=R[H$+xu];vr+=K$*q$}}}}f[d*bt+h*Dt+g*Ot+x*de+Tt]=vr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var GI={kernelName:vs,backendName:"cpu",kernelFunc:pz};var mz=pt("Cos",r=>Math.cos(r)),UI={kernelName:"Cos",backendName:"cpu",kernelFunc:mz};var fz=pt(qo,r=>Math.cosh(r)),HI={kernelName:qo,backendName:"cpu",kernelFunc:fz};function dz(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:l}=o,[u,p,m,f]=n.shape,d=s.shape[0],[h,g]=i,x=rt([d,h,g,f],"float32"),b=e.data.get(s.dataId).values,C=e.data.get(a.dataId).values,S=e.data.get(n.dataId).values,k=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let R=0;R<d;R++){let A=R*4,F=b[A],_=b[A+1],O=b[A+2],L=b[A+3],M=C[R];if(M>=u)continue;let V=h>1?(O-F)*(p-1)/(h-1):0,B=g>1?(L-_)*(m-1)/(g-1):0;for(let W=0;W<h;W++){let U=h>1?F*(p-1)+W*V:.5*(F+O)*(p-1);if(U<0||U>p-1){for(let z=0;z<g;z++)for(let H=0;H<f;H++){let X=H+z*$[2]+W*$[1]+R*$[0];x.values[X]=l}continue}if(c==="bilinear"){let z=Math.floor(U),H=Math.ceil(U),X=U-z;for(let j=0;j<g;j++){let Q=g>1?_*(m-1)+j*B:.5*(_+L)*(m-1);if(Q<0||Q>m-1){for(let ot=0;ot<f;ot++){let lt=ot+j*$[2]+W*$[1]+R*$[0];x.values[lt]=l}continue}let Y=Math.floor(Q),tt=Math.ceil(Q),Z=Q-Y;for(let ot=0;ot<f;ot++){let lt=ot+Y*k[2]+z*k[1]+M*k[0],mt=S[lt];lt=ot+tt*k[2]+z*k[1]+M*k[0];let ft=S[lt];lt=ot+Y*k[2]+H*k[1]+M*k[0];let bt=S[lt];lt=ot+tt*k[2]+H*k[1]+M*k[0];let Tt=S[lt],Dt=mt+(ft-mt)*Z,Bt=bt+(Tt-bt)*Z;lt=ot+j*$[2]+W*$[1]+R*$[0],x.values[lt]=Dt+(Bt-Dt)*X}}}else for(let z=0;z<g;++z){let H=g>1?_*(m-1)+z*B:.5*(_+L)*(m-1);if(H<0||H>m-1){for(let Q=0;Q<f;Q++){let Y=Q+z*$[2]+W*$[1]+R*$[0];x.values[Y]=l}continue}let X=Math.round(H),j=Math.round(U);for(let Q=0;Q<f;Q++){let Y=Q+X*k[2]+j*k[1]+M*k[0],tt=Q+z*$[2]+W*$[1]+R*$[0];x.values[tt]=S[Y]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var KI={kernelName:Ts,backendName:"cpu",kernelFunc:dz};function hz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;G(n,"cumprod");let c=N.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=Wt({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=N.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=Yt(l.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let C=h(x,b);if(b===0)m[C]=a?1:f[C];else{let S=h(x,b-1);m[C]=a?f[S]*m[S]:f[C]*m[S]}}let g=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=N.getUndoAxesPermutation(c),b=Wt({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(l),b}return g}var qI={kernelName:Cs,backendName:"cpu",kernelFunc:hz};function gz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;G(n,"cumsum");let c=N.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=Wt({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=N.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=Yt(l.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let C=h(x,b);if(b===0)m[C]=a?0:f[C];else{let S=h(x,b-1);m[C]=a?f[S]+m[S]:f[C]+m[S]}}let g=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=N.getUndoAxesPermutation(c),b=Wt({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(l),b}return g}var XI={kernelName:Ss,backendName:"cpu",kernelFunc:gz};function xz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=gc(c,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=Tp(c,l,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var jI={kernelName:Ns,backendName:"cpu",kernelFunc:xz};function yz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],c=n.shape[1],l=n.shape[2],u=n.shape[3],p=c*s,m=l*s,f=u/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(i*p*m*f),g=0;for(let x=0;x<i;++x)for(let b=0;b<p;++b){let C=Math.floor(b/s),S=b%s;for(let k=0;k<m;++k){let $=Math.floor(k/s),R=k%s,A=(S*s+R)*f;for(let F=0;F<f;++F){let O=F+A+u*($+l*(C+c*x));h[g++]=d[O]}}}return e.makeTensorInfo([i,p,m,f],n.dtype,h)}var YI={kernelName:Is,backendName:"cpu",kernelFunc:yz};function yy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:l}=o;G([n,s],"depthwiseConv2DNative");let u=y.computeStrides(n.shape),p=y.computeStrides(s.shape),m=c;m==null&&(m=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=N.computeConv2DInfo(n.shape,s.shape,a,m,i,l,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:b}=f,C=b.left,S=b.top,k=f.outChannels/f.inChannels,$=new Rt(f.outShape,n.dtype),R=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=$.values;for(let _=0;_<f.batchSize;++_){let O=_*u[0],L=_*$.strides[0];for(let M=0;M<f.outHeight;++M){let V=L+M*$.strides[1],B=M*f.strideHeight-S;for(let W=0;W<d;++W){let U=B+W*g;if(U<0||U>=f.inHeight)continue;let z=W*p[0],H=O+U*u[1];for(let X=0;X<f.outWidth;++X){let j=V+X*$.strides[2],Q=X*f.strideWidth-C;for(let Y=0;Y<h;++Y){let tt=Q+Y*x;if(tt<0||tt>=f.inWidth)continue;let Z=z+Y*p[1],ot=H+tt*f.inChannels,lt=j,mt=Z;for(let ft=0;ft<f.inChannels;++ft){let bt=R[ot+ft];for(let Tt=0;Tt<k;++Tt)F[lt+Tt]+=bt*A[mt+Tt];lt+=k,mt+=k}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var QI={kernelName:ks,backendName:"cpu",kernelFunc:yy};function bz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,filterShape:u}=o;G([n,s],"depthwiseConv2dNativeBackpropFilter");let p=N.computeConv2DInfo(n.shape,u,a,i,c,l,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:h}=p,g=new Rt(p.filterShape,"float32"),x=p.padInfo.left,b=p.padInfo.top,C=p.outChannels/p.inChannels,S=e.data.get(n.dataId).values,k=new Rt(n.shape,n.dtype,S),$=e.data.get(s.dataId).values,R=new Rt(s.shape,s.dtype,$);for(let A=0;A<d;++A){let F=Math.max(0,Math.ceil((b-A)/m)),_=Math.min(p.outHeight,(p.inHeight+b-A)/m);for(let O=0;O<h;++O){let L=Math.max(0,Math.ceil((x-O)/f)),M=Math.min(p.outWidth,(p.inWidth+x-O)/f);for(let V=0;V<p.outChannels;++V){let B=Math.trunc(V/C),W=V%C,U=0;for(let z=0;z<p.batchSize;++z)for(let H=F;H<_;++H){let X=A+H*m-b;for(let j=L;j<M;++j){let Q=O+j*f-x;U+=k.get(z,X,Q,B)*R.get(z,H,j,V)}}g.set(U,A,O,B,W)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var ZI={kernelName:Es,backendName:"cpu",kernelFunc:bz};function vz(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,inputShape:u}=o;G([n,s],"depthwiseConv2DNativeBackpropInput");let p=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=N.computeConv2DInfo(u,s.shape,a,i,c,l,!0),d=new Rt(f.inShape,"float32"),h=d.values,[g,x,b]=d.strides,C=e.data.get(n.dataId).values,[S,k,$]=p,R=e.data.get(s.dataId).values,[A,F,_]=m,{batchSize:O,filterHeight:L,filterWidth:M,inChannels:V,inHeight:B,inWidth:W,outChannels:U,outHeight:z,outWidth:H,strideHeight:X,strideWidth:j}=f,Q=L-1-f.padInfo.top,Y=M-1-f.padInfo.left,tt=U/V;for(let Z=0;Z<O;++Z)for(let ot=0;ot<V;++ot)for(let lt=0;lt<B;++lt){let mt=lt-Q,ft=Math.max(0,Math.ceil(mt/X)),bt=Math.min(z,(L+mt)/X);for(let Tt=0;Tt<W;++Tt){let Dt=Tt-Y,Bt=Math.max(0,Math.ceil(Dt/j)),Gt=Math.min(H,(M+Dt)/j),qt=0;for(let Ot=ft;Ot<bt;++Ot){let Qt=Ot*X-mt;for(let te=Bt;te<Gt;++te){let ao=te*j-Dt,de=S*Z+k*Ot+$*te,Fo=A*(L-1-Qt)+F*(M-1-ao)+_*ot;for(let je=0;je<tt;++je){let ts=ot*tt+je,vr=C[de+ts],io=R[Fo+je];qt+=vr*io}}}h[g*Z+x*lt+b*Tt+ot]=qt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var JI={kernelName:$s,backendName:"cpu",kernelFunc:vz};function wz(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=rt([n,n],o.dtype),i=a.values;for(let l=0;l<s.length;l++)i[l*n+l]=s[l];let c=[...o.shape,...o.shape];return e.makeTensorInfo(c,a.dtype,a.values)}var tk={kernelName:Rs,backendName:"cpu",kernelFunc:wz};var ek={kernelName:As,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,c=t,l=c.data.get(o.dataId).values,u=o.shape.length,p=c.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:b,padInfo:C,strideHeight:S,strideWidth:k,filterHeight:$,filterWidth:R,dilationHeight:A,dilationWidth:F,outShape:_}=N.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),O=y.sizeFromShape(_),L=_.length,M=y.getArrayFromDType(o.dtype,O);for(let B=0;B<f;++B)for(let W=0;W<x;++W){let U=W*S-C.top;for(let z=0;z<b;++z){let H=z*k-C.left;for(let X=0;X<g;++X){let j=Number.MIN_SAFE_INTEGER;for(let Y=0;Y<$;++Y){let tt=U+Y*A;if(tt>=0&&tt<d)for(let Z=0;Z<R;++Z){let ot=H+Z*F;if(ot>=0&&ot<h){let lt=y.locToIndex([B,tt,ot,X],u,y.computeStrides(o.shape)),mt=y.locToIndex([Y,Z,X],m,y.computeStrides(n.shape)),ft=l[lt]+p[mt];ft>j&&(j=ft)}}}let Q=y.locToIndex([B,W,z,X],L,y.computeStrides(_));M[Q]=j}}}return{dataId:c.write(y.toTypedArray(M,o.dtype),_,o.dtype),shape:_,dtype:o.dtype}}};var rk={kernelName:Cu,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,l=t,u=y.toNestedArray(o.shape,l.data.get(o.dataId).values),p=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:C,strideWidth:S,filterHeight:k,filterWidth:$,dilationHeight:R,dilationWidth:A,outShape:F}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===F.length,()=>`Error in ${Cu}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let _=y.toNestedArray(F,l.data.get(s.dataId).values),O=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let M=0;M<m;++M)for(let V=0;V<g;++V){let B=V*C-b.top;for(let W=0;W<x;++W){let U=W*S-b.left;for(let z=0;z<h;++z){let H=Number.MIN_SAFE_INTEGER,X=0,j=0;for(let Q=0;Q<k;++Q){let Y=B+Q*R;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=U+tt*A;if(Z>=0&&Z<d){let ot=u[M][Y][Z][z]+p[Q][tt][z];ot>H&&(H=ot,X=Q,j=tt)}}}O[X][j][z]+=_[M][V][W][z]}}}return{dataId:l.write(y.toTypedArray(O,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var ok={kernelName:wu,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,l=t,u=y.toNestedArray(o.shape,l.data.get(o.dataId).values),p=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:C,strideWidth:S,filterHeight:k,filterWidth:$,dilationHeight:R,dilationWidth:A,outShape:F}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===F.length,()=>`Error in ${wu}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let _=y.toNestedArray(F,l.data.get(s.dataId).values),O=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let M=0;M<m;++M)for(let V=0;V<g;++V){let B=V*C-b.top;for(let W=0;W<x;++W){let U=W*S-b.left;for(let z=0;z<h;++z){let H=Number.MIN_SAFE_INTEGER,X=B<0?0:B,j=U<0?0:U;for(let Q=0;Q<k;++Q){let Y=B+Q*R;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=U+tt*A;if(Z>=0&&Z<d){let ot=u[M][Y][Z][z]+p[Q][tt][z];ot>H&&(H=ot,X=Y,j=Z)}}}O[M][X][j][z]+=_[M][V][W][z]}}}return{dataId:l.write(y.toTypedArray(O,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function Ao(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;G(n,"sum");let i;n.dtype==="bool"?i=fr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=be({inputs:{x:n},backend:e});let c=i.shape.length,l=y.parseAxisParam(s,i.shape),u=N.getAxesPermutation(l,c),p=l,m=i;u!=null&&(m=Wt({inputs:{x:i},backend:e,attrs:{perm:u}}),p=N.getInnerMostAxes(p.length,c)),N.assertAxesAreInnerMostDims("sum",p,m.shape.length);let[f,d]=N.computeOutAndReduceShapes(m.shape,p),h=N.upcastType(m.dtype,"int32"),g=dc(e,f,h),x=y.sizeFromShape(d),b=e.data.get(g.dataId).values,C=e.data.get(m.dataId).values;for(let S=0;S<b.length;++S){let k=S*x,$=0;for(let R=0;R<x;++R)$+=C[k+R];b[S]=$}if(a){let S=N.expandShapeToKeepDim(g.shape,l),k=g;g=xt({inputs:{x:g},backend:e,attrs:{shape:S}}),e.disposeIntermediateTensorInfo(k)}return e.disposeIntermediateTensorInfo(i),u!=null&&e.disposeIntermediateTensorInfo(m),g}var nk={kernelName:"Sum",backendName:"cpu",kernelFunc:Ao};function Cz(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,c,s);let{path:l,steps:u}=N.getEinsumComputePath(i,c),p=u.length,m=null,f=a.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,c[g]),C;N.isIdentityPermutation(x)?C=s[g]:(C=Wt({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(C));let S=C.shape.slice();for(let k=0;k<b.length;++k)S.splice(b[k],0,1);y.arraysEqual(C.shape,S)||(C=xt({inputs:{x:C},backend:e,attrs:{shape:S}}),d.push(C)),m===null?m=C:(m=xi({inputs:{a:C,b:m},backend:e}),d.push(m))}h<p-1&&(l[h]>=0&&(m=Ao({inputs:{x:m},backend:e,attrs:{axis:l[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var sk={kernelName:Fs,backendName:"cpu",kernelFunc:Cz};function Sz(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;G([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let c=0;c<a.length;++c){let l=a[c];l>=1?s[c]=i[c]:s[c]=i[c]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var ak={kernelName:Uc,backendName:"cpu",kernelFunc:Sz};var Tz=N.ERF_P,Nz=N.ERF_A1,Iz=N.ERF_A2,kz=N.ERF_A3,Ez=N.ERF_A4,$z=N.ERF_A5,Rz=pt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+Tz*e);return t*(1-(((($z*o+Ez)*o+kz)*o+Iz)*o+Nz)*o*Math.exp(-e*e))}),ik={kernelName:"Erf",backendName:"cpu",kernelFunc:Rz};function Rc(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),c=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+s+1),i.splice(c,0,1),xt({inputs:{x:n},backend:e,attrs:{shape:i}})}var ck={kernelName:Ps,backendName:"cpu",kernelFunc:Rc};var Az=wt((r,t)=>r/t),au=It(Xo,Az),iu={kernelName:Xo,backendName:"cpu",kernelFunc:au};function xf(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,c=a.complexTensorInfos.imag,l=[n,s],u=y.sizeFromShape(l),p=y.getTypedArrayFromDType("float32",u),m=y.getTypedArrayFromDType("float32",u);for(let g=0;g<n;g++){let x=gr({inputs:{x:i},backend:e,attrs:{begin:[g,0],size:[1,s]}}),b=gr({inputs:{x:c},backend:e,attrs:{begin:[g,0],size:[1,s]}}),C=se({inputs:{real:x,imag:b},backend:e}),{real:S,imag:k}=Fz(C,t,e),$=N.mergeRealAndImagArrays(S,k);for(let R=0;R<s;R++){let A=N.getComplexWithIndex($,R);p[g*s+R]=A.real,m[g*s+R]=A.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(C)}let f=e.makeTensorInfo(l,"float32",p),d=e.makeTensorInfo(l,"float32",m),h=se({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}function Fz(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(_z(o)){let i=by(s,a,o,t,e),c=[r.shape[0],r.shape[1]];if(t){let l=e.makeTensorInfo(c,"float32",i.real),u=e.makeTensorInfo(c,"float32",i.imag),p=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=be({inputs:{x:p},backend:e}),f=iu.kernelFunc({inputs:{a:l,b:p},backend:e}),d=iu.kernelFunc({inputs:{a:u,b:m},backend:e}),h=e.data.get(f.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return i}else{let i=N.mergeRealAndImagArrays(s,a),c=Dz(i,o,t);return N.splitRealAndImagArrays(c)}}function _z(r){return(r&r-1)===0}function by(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=N.mergeRealAndImagArrays(r,t),a=e/2,i=N.complexWithEvenIndex(s),c=i.real,l=i.imag,u=[c.length],p=n.makeTensorInfo(u,"float32",c),m=n.makeTensorInfo(u,"float32",l),f=se({inputs:{real:p,imag:m},backend:n}),d=N.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],b=n.makeTensorInfo(x,"float32",h),C=n.makeTensorInfo(x,"float32",g),S=se({inputs:{real:b,imag:C},backend:n}),k=by(c,l,a,o,n),$=k.real,R=k.imag,A=[$.length],F=n.makeTensorInfo(A,"float32",$),_=n.makeTensorInfo(A,"float32",R),O=se({inputs:{real:F,imag:_},backend:n}),L=by(h,g,a,o,n),M=L.real,V=L.imag,B=[M.length],W=n.makeTensorInfo(B,"float32",M),U=n.makeTensorInfo(B,"float32",V),z=se({inputs:{real:W,imag:U},backend:n}),H=N.exponents(e,o),X=[H.real.length],j=n.makeTensorInfo(X,"float32",H.real),Q=n.makeTensorInfo(X,"float32",H.imag),Y=se({inputs:{real:j,imag:Q},backend:n}),tt=xi({inputs:{a:Y,b:z},backend:n}),Z=to({inputs:{a:O,b:tt},backend:n}),ot=Yl({inputs:{a:O,b:tt},backend:n}),lt=mr({inputs:{input:Z},backend:n}),mt=mr({inputs:{input:ot},backend:n}),ft=ro({inputs:{input:Z},backend:n}),bt=ro({inputs:{input:ot},backend:n}),Tt=Jn({inputs:[lt,mt],backend:n,attrs:{axis:0}}),Dt=Jn({inputs:[ft,bt],backend:n,attrs:{axis:0}}),Bt=n.data.get(Tt.dataId).values,Gt=n.data.get(Dt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(F),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(W),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(z),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(ot),n.disposeIntermediateTensorInfo(lt),n.disposeIntermediateTensorInfo(ft),n.disposeIntermediateTensorInfo(mt),n.disposeIntermediateTensorInfo(bt),n.disposeIntermediateTensorInfo(Tt),n.disposeIntermediateTensorInfo(Dt),{real:Bt,imag:Gt}}function Dz(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let c=N.exponent(n*i,t,e),l=N.getComplexWithIndex(r,i);s+=l.real*c.real-l.imag*c.imag,a+=l.real*c.imag+l.imag*c.real}e&&(s/=t,a/=t),N.assignToTypedArray(o,s,a,n)}return o}function Oz(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=xt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=xf(i,!1,e),l=xt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),l}var lk={kernelName:"FFT",backendName:"cpu",kernelFunc:Oz};function cu(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return Pz(i,n,a),t.makeTensorInfo(o,a,i)}var uk={kernelName:Ls,backendName:"cpu",kernelFunc:cu};function Pz(r,t,e){r.fill(t)}var pk={kernelName:Ms,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,c,l]=o.shape,u=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*c*i*l;for(let d=0;d<i;d++){let h=d*(c*l);for(let g=0;g<c;g++){let x=g*l;for(let b=0;b<l;b++){let C=Math.round(c-g-1),S=f+h+x+b,k=u[S];if(C>=0&&C<c){let $=C*l,R=f+h+$+b;k=u[R]}s[S]=k}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var Lz=wt((r,t)=>Math.floor(r/t)),Mz=It(Zo,Lz,null,"int32"),mk={kernelName:Zo,backendName:"cpu",kernelFunc:Mz};function Bz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=xy({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(a){let g=h;if(u==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=xt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=to({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=to({inputs:{a:h,b:a},backend:e});e.disposeIntermediateTensorInfo(g)}if(f){let g=h;if(u==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=xt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=Ni(e,h,f,x,d),e.disposeIntermediateTensorInfo(x)}else h=Ni(e,h,f,i,d);e.disposeIntermediateTensorInfo(g)}return h}var fk={kernelName:Rn,backendName:"cpu",kernelFunc:Bz};function Vz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=yy({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(a){let g=h;h=to({inputs:{a:h,b:a},backend:e}),e.disposeIntermediateTensorInfo(g)}if(f){let g=h;h=Ni(e,h,f,i,d),e.disposeIntermediateTensorInfo(g)}return h}var dk={kernelName:An,backendName:"cpu",kernelFunc:Vz};function zz(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[c,l,u,p]=N.prepareAndValidate(o,n);if(l===0)return e.makeTensorInfo(c,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=Ip(m,f,o.dtype,l,i,u,p,o.shape,s);return e.makeTensorInfo(c,o.dtype,d.values)}var hk={kernelName:zs,backendName:"cpu",kernelFunc:zz};function Wz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;G([n,s],"gatherV2");let c=y.parseAxisParam(a,n.shape)[0],l=e.data.get(s.dataId).values,u=n.shape[c];for(let S=0;S<l.length;++S){let k=l[S];y.assert(k<=u-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${u-1}]`)}let p=i;i==null&&(p=0);let m=y.sizeFromShape(s.shape),f=N.segment_util.collectGatherOpShapeInfo(n,s,c,p),d=xt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),h=xt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),g=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(h),b=e.bufferSync(d),C=kp(b,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(f.outputShape,C.dtype,C.values)}var gk={kernelName:Vs,backendName:"cpu",kernelFunc:Wz};function Gz(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=xt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=xf(i,!0,e),l=xt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),l}var xk={kernelName:Ws,backendName:"cpu",kernelFunc:Gz};var Uz=pt(en,r=>Number.isFinite(r)?1:0,"bool"),yk={kernelName:en,backendName:"cpu",kernelFunc:Uz};var Hz=pt(rn,r=>Math.abs(r)===1/0?1:0,"bool"),bk={kernelName:rn,backendName:"cpu",kernelFunc:Hz};var Kz=pt(on,r=>Number.isNaN(r)?1:0,"bool"),vk={kernelName:on,backendName:"cpu",kernelFunc:Kz};function qz(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Ep(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var wk={kernelName:Hs,backendName:"cpu",kernelFunc:qz};var Xz=pt(an,r=>Math.log1p(r)),Ck={kernelName:an,backendName:"cpu",kernelFunc:Xz};var jz=wt((r,t)=>r&&t),Yz=It(cn,jz,null,"bool"),Sk={kernelName:cn,backendName:"cpu",kernelFunc:Yz};var Qz=pt(ln,r=>r?0:1,"bool"),Tk={kernelName:ln,backendName:"cpu",kernelFunc:Qz};var Zz=wt((r,t)=>r||t),Jz=It(un,Zz,null,"bool"),Nk={kernelName:un,backendName:"cpu",kernelFunc:Jz};function tW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o;G(n,"LRN");let l=n.shape[3],u=l-1,p=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(h){let g=h%l,x=h-g+Math.max(0,g-s),b=h-g+Math.min(g+s,u),C=0;for(;x<=b;x++){let S=p[x];C+=S*S}return C}for(let h=0;h<m;h++){let g=d(h),x=p[h]*Math.pow(a+i*g,-c);f[h]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var Ik={kernelName:"LRN",backendName:"cpu",kernelFunc:tW};function eW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:l,beta:u}=o;G(a,"LRNGrad");let p=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(p),x=p;for(let b=0;b<x;b++){let C=b%m,S=b-C+Math.max(0,C-i),k=b-C+Math.min(m,C+i+1),$=0;for(let R=S;R<k;R++)$+=Math.pow(d[R],2);$=l*$+c;for(let R=S;R<k;R++){let A=-2*l*u*d[R]*h[b]/$;b===R&&(A+=Math.pow($,-u)),A*=f[b],g[R]+=A}}return e.makeTensorInfo(a.shape,n.dtype,g)}var kk={kernelName:Hc,backendName:"cpu",kernelFunc:eW};function vy(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,c=n.shape,l=c.length,u=y.parseAxisParam(s,c),p=u,m=N.getAxesPermutation(p,l),f=i.data.get(n.dataId).values;if(m!=null){let S=new Array(l);for(let k=0;k<S.length;k++)S[k]=c[m[k]];f=xc(f,c,n.dtype,m,S),p=N.getInnerMostAxes(p.length,l),c=S}G(n,"max"),N.assertAxesAreInnerMostDims("max",p,l);let[d,h]=N.computeOutAndReduceShapes(c,p),g=y.sizeFromShape(h),x=$p(f,g,d,n.dtype),b=i.write(x,d,n.dtype),C=d;return a&&(C=N.expandShapeToKeepDim(d,u)),{dataId:b,shape:C,dtype:n.dtype}}var Ek={kernelName:"Max",backendName:"cpu",kernelFunc:vy};function rW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;G(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=N.computePool2DInfo(n.shape,s,a,l,i,c),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=be({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=$c(m,n.shape,n.dtype,f,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var $k={kernelName:qs,backendName:"cpu",kernelFunc:rW};function oW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o;G(n,"maxPool3d");let u=N.computePool3DInfo(n.shape,s,a,1,i,c,l),p=e.data.get(n.dataId).values,m=gf(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var Rk={kernelName:Xs,backendName:"cpu",kernelFunc:oW};function nW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:l}=o;G([n,s],"maxPool3DGrad");let u=N.computePool3DInfo(s.shape,a,i,1,c,l),p=e.bufferSync(s),m=NI(p,u),f=u.strideDepth,d=u.strideHeight,h=u.strideWidth,g=u.dilationDepth,x=u.dilationHeight,b=u.dilationWidth,C=u.effectiveFilterDepth,S=u.effectiveFilterHeight,k=u.effectiveFilterWidth,$=C-1-u.padInfo.front,R=k-1-u.padInfo.left,A=S-1-u.padInfo.top,F=rt(s.shape,"float32"),_=e.bufferSync(n);for(let O=0;O<u.batchSize;++O)for(let L=0;L<u.inChannels;++L)for(let M=0;M<u.inDepth;++M)for(let V=0;V<u.inHeight;++V)for(let B=0;B<u.inWidth;++B){let W=M-$,U=V-A,z=B-R,H=0;for(let X=0;X<C;X+=g){let j=(W+X)/f;if(!(j<0||j>=u.outDepth||Math.floor(j)!==j))for(let Q=0;Q<S;Q+=x){let Y=(U+Q)/d;if(!(Y<0||Y>=u.outHeight||Math.floor(Y)!==Y))for(let tt=0;tt<k;tt+=b){let Z=(z+tt)/h;if(Z<0||Z>=u.outWidth||Math.floor(Z)!==Z)continue;let ot=C*S*k-1-m.get(O,j,Y,Z,L),lt=X*S*k+Q*k+tt,mt=ot===lt?1:0;if(mt===0)continue;let ft=_.get(O,j,Y,Z,L);H+=ft*mt}}}F.set(H,O,M,V,B,L)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var Ak={kernelName:qc,backendName:"cpu",kernelFunc:nW};function sW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;G([s,a],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=o,m=N.computePool2DInfo(i.shape,c,l,1,u,p),f=e.data.get(i.dataId).values,d=rt(m.outShape,i.dtype,hf(f,i.shape,i.dtype,m).values),h=m.strideHeight,g=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,C=m.effectiveFilterHeight,S=m.effectiveFilterWidth,k=S-1-m.padInfo.left,$=C-1-m.padInfo.top,R=rt(i.shape,"float32"),A=e.data.get(n.dataId).values,F=rt(n.shape,"float32",A);for(let _=0;_<m.batchSize;++_)for(let O=0;O<m.inChannels;++O)for(let L=0;L<m.inHeight;++L)for(let M=0;M<m.inWidth;++M){let V=L-$,B=M-k,W=0;for(let U=0;U<C;U+=x){let z=(V+U)/h;if(!(z<0||z>=m.outHeight||Math.floor(z)!==z))for(let H=0;H<S;H+=b){let X=(B+H)/g;if(X<0||X>=m.outWidth||Math.floor(X)!==X)continue;let j=C*S-1-d.get(_,z,X,O),Q=U*S+H,Y=j===Q?1:0;if(Y===0)continue;let tt=F.get(_,z,X,O);W+=tt*Y}}R.set(W,_,L,M,O)}return e.makeTensorInfo(R.shape,R.dtype,R.values)}var Fk={kernelName:Kc,backendName:"cpu",kernelFunc:sW};function _k(r,t,e,o,n){let s=y.computeStrides(t),a=$c(r,t,e,s,n,"max"),i=hf(r,t,e,n,!0,o);return[a.values,i.values]}var Dk={kernelName:js,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;G(o,"MaxPoolWithArgmax");let l=c.data.get(o.dataId).values,u=N.computePool2DInfo(o.shape,n,s,[1,1],a),[p,m]=_k(l,o.shape,o.dtype,i,u),f=c.write(p,u.outShape,o.dtype),d=c.write(m,u.outShape,o.dtype);return[{dataId:f,shape:u.outShape,dtype:o.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};function aW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),l=N.computeOutAndReduceShapes(n.shape,i)[1],u=y.sizeFromShape(l),p=[],m=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(m);let f=fr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(f);let d=au({inputs:{a:f,b:m},backend:e});p.push(d);let h=Ao({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var Ok={kernelName:Ys,backendName:"cpu",kernelFunc:aW};function iW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;G(n,"min");let i=y.parseAxisParam(s,n.shape),c=i,l=N.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Wt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=N.getInnerMostAxes(c.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",c,u.shape.length);let[p,m]=N.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,C=h[b];for(let S=0;S<f;++S){let k=h[b+S];(Number.isNaN(k)||k<C)&&(C=k)}d[x]=C}l!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(a){let x=N.expandShapeToKeepDim(p,i),b=xt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var Pk={kernelName:"Min",backendName:"cpu",kernelFunc:iW};function cW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;G(n,"mirrorPad");let i=s.map((C,S)=>C[0]+n.shape[S]+C[1]),c=s.map(C=>C[0]),l=s.map((C,S)=>C[0]+n.shape[S]),u=a==="reflect"?0:1,p=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),h=i.length,g=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let C=0;C<d;C++){let S=y.indexToLoc(C,h,g);for(let $=0;$<h;$++)S[$]<c[$]?S[$]=c[$]*2-S[$]-u:S[$]>=l[$]&&(S[$]=(l[$]-1)*2-S[$]+u);S=S.map(($,R)=>$-c[R]);let k=y.locToIndex(S,m,f);x[C]=p[k]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var Lk={kernelName:Qs,backendName:"cpu",kernelFunc:cW};var lW=wt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),uW=It("Mod",lW),Mk={kernelName:"Mod",backendName:"cpu",kernelFunc:uW};var Vk=Zf(wg());function wy(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let c=y.parseAxisParam([i],n.shape),l=vy({inputs:{x:n},backend:e,attrs:{reductionIndices:c,keepDims:!1}}),u=N.expandShapeToKeepDim(l.shape,c),p=xt({inputs:{x:l},backend:e,attrs:{shape:u}}),m=Yl({inputs:{a:n,b:p},backend:e}),f=Cx({inputs:{x:m},backend:e}),d=Ao({inputs:{x:f},backend:e,attrs:{axis:c,keepDims:!1}}),h=xt({inputs:{x:d},backend:e,attrs:{shape:u}}),g=au({inputs:{a:f,b:h},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var Bk={kernelName:Na,backendName:"cpu",kernelFunc:wy};function pW(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;G(n,"multinomial");let c=i?n:wy({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=c.shape[0],u=c.shape[1],p=e.data.get(c.dataId).values,m=[l,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<l;++d){let h=d*u,g=new Float32Array(u-1);g[0]=p[h];for(let C=1;C<g.length;++C)g[C]=g[C-1]+p[h+C];let x=Vk.alea(a.toString()),b=d*s;for(let C=0;C<s;++C){let S=x();f[b+C]=g.length;for(let k=0;k<g.length;k++)if(S<g[k]){f[b+C]=k;break}}}return i||e.disposeIntermediateTensorInfo(c),e.makeTensorInfo(m,"int32",f)}var zk={kernelName:Js,backendName:"cpu",kernelFunc:pW};var mW=me.nonMaxSuppressionV3Impl;function fW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o;G(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=mW(l,u,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var Wk={kernelName:ta,backendName:"cpu",kernelFunc:fW};var dW=me.nonMaxSuppressionV4Impl;function hW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:l}=o;G(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=dW(u,p,a,i,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Gk={kernelName:ea,backendName:"cpu",kernelFunc:hW};var gW=me.nonMaxSuppressionV5Impl;function xW(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:l}=o;G(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,m=a,f=i,d=c,h=l,{selectedIndices:g,selectedScores:x}=gW(u,p,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Uk={kernelName:ra,backendName:"cpu",kernelFunc:xW};function yW(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o;G(n,"oneHot");let l=y.sizeFromShape(n.shape),u=new Float32Array(l*a);u.fill(c);let p=e.data.get(n.dataId).values;for(let m=0;m<l;++m)p[m]>=0&&p[m]<a&&(u[m*a+p[m]]=i);return e.makeTensorInfo([...n.shape,a],s,u)}var Hk={kernelName:na,backendName:"cpu",kernelFunc:yW};function lu(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=mr({inputs:{input:o},backend:e}),s=lu({inputs:{x:n},backend:e}),a=ro({inputs:{input:o},backend:e}),i=lu({inputs:{x:a},backend:e}),c=se({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return cu({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var Kk={kernelName:Wa,backendName:"cpu",kernelFunc:lu};function qk(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=mr({inputs:{input:o},backend:e}),s=qk({inputs:{x:n},backend:e}),a=ro({inputs:{input:o},backend:e}),i=lu({inputs:{x:a},backend:e}),c=se({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return cu({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var Xk={kernelName:oa,backendName:"cpu",kernelFunc:qk};function Cy(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Rc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(u=>{let p=Rc({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(p),p}),l=Jn({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var jk={kernelName:sa,backendName:"cpu",kernelFunc:Cy};function bW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;G(n,"pad");let i=s.map((b,C)=>b[0]+n.shape[C]+b[1]),c=s.map(b=>b[0]),l=e.data.get(n.dataId).values,u=y.sizeFromShape(n.shape),p=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,h=y.computeStrides(i),g=y.getTypedArrayFromDType(n.dtype,f);a!==0&&g.fill(a);for(let b=0;b<u;b++){let S=y.indexToLoc(b,p,m).map(($,R)=>$+c[R]),k=y.locToIndex(S,d,h);g[k]=l[b]}return{dataId:e.write(g,i,n.dtype),shape:i,dtype:n.dtype}}var yf={kernelName:aa,backendName:"cpu",kernelFunc:bW};var vW=wt((r,t)=>Math.pow(r,t)),wW=It("Pow",vW),Yk={kernelName:"Pow",backendName:"cpu",kernelFunc:wW};function CW(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.data.get(x.dataId).values),l=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,[m,f,d]=Rp(c,l,u,s.shape,s.dtype,p,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var Qk={kernelName:ua,backendName:"cpu",kernelFunc:CW};function SW(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,m=i.map(g=>e.data.get(g.dataId).values),f=i.map(g=>g.shape),[d,h]=Ap(l,n.shape,u,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,h)}var Zk={kernelName:pa,backendName:"cpu",kernelFunc:SW};function TW(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=Fp(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var Jk={kernelName:ma,backendName:"cpu",kernelFunc:TW};var NW=pt(hn,r=>1/r),tE={kernelName:hn,backendName:"cpu",kernelFunc:NW};function IW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;G(n,"resizeBilinear");let c=y.computeStrides(n.shape),[l,u]=i,[p,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(y.sizeFromShape([p,l,u,d])),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],b=[s&&l>1?l-1:l,s&&u>1?u-1:u],C=0,S=x[0]/b[0],k=x[1]/b[1];for(let $=0;$<p;$++)for(let R=0;R<l;R++){let A;a?A=S*(R+.5)-.5:A=S*R;let F=Math.max(0,Math.floor(A)),_=A-F,O=Math.min(m-1,Math.ceil(A)),L=$*c[0]+F*c[1],M=$*c[0]+O*c[1];for(let V=0;V<u;V++){let B;a?B=k*(V+.5)-.5:B=k*V;let W=Math.max(0,Math.floor(B)),U=B-W,z=Math.min(f-1,Math.ceil(B)),H=L+W*c[2],X=M+W*c[2],j=L+z*c[2],Q=M+z*c[2];for(let Y=0;Y<d;Y++){let tt=h[H+Y],Z=h[X+Y],ot=h[j+Y],lt=h[Q+Y],mt=tt+(ot-tt)*U,ft=Z+(lt-Z)*U,bt=mt+(ft-mt)*_;g[C++]=bt}}}return e.makeTensorInfo([p,l,u,d],"float32",g)}var eE={kernelName:ga,backendName:"cpu",kernelFunc:IW};function kW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;G([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[c,l,u,p]=n.shape,[,m,f]=s.shape,d=new Float32Array(c*l*u*p),h=[a&&m>1?l-1:l,a&&f>1?u-1:u],g=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=h[0]/g[0],b=h[1]/g[1],C=e.data.get(s.dataId).values,S=0;for(let k=0;k<c;k++){let $=k*i[0];for(let R=0;R<m;R++){let A=R*x,F=Math.floor(A),_=Math.min(Math.ceil(A),l-1),O=$+F*i[1],L=$+_*i[1],M=A-F,V=1-M;for(let B=0;B<f;B++){let W=B*b,U=Math.floor(W),z=Math.min(Math.ceil(W),u-1),H=W-U,X=1-H,j=O+U*i[2],Q=O+z*i[2],Y=L+U*i[2],tt=L+z*i[2],Z=V*X,ot=V*H,lt=M*X,mt=M*H;for(let ft=0;ft<p;ft++){let bt=C[S++];d[j+ft]+=bt*Z,d[Q+ft]+=bt*ot,d[Y+ft]+=bt*lt,d[tt+ft]+=bt*mt}}}}return e.makeTensorInfo([c,u,l,p],"float32",d)}var rE={kernelName:jc,backendName:"cpu",kernelFunc:kW};function EW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;G(n,"resizeNearestNeighbor");let c=y.computeStrides(n.shape),[l,u]=i,[p,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(p*l*u*d),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],b=[s&&l>1?l-1:l,s&&u>1?u-1:u],C=x[0]/b[0],S=x[1]/b[1],k=0;for(let $=0;$<p;$++){let R=$*c[0];for(let A=0;A<l;A++){let F=a?C*(A+.5):C*A,_=Math.min(m-1,s?Math.round(F):Math.floor(F));a&&(_=Math.max(0,_));let O=R+_*c[1];for(let L=0;L<u;L++){let M=a?S*(L+.5):S*L,V=Math.min(f-1,s?Math.round(M):Math.floor(M));a&&(V=Math.max(0,V));let B=O+V*c[2];for(let W=0;W<d;W++){let U=h[B+W];g[k++]=U}}}}return e.makeTensorInfo([p,l,u,d],n.dtype,g)}var oE={kernelName:ha,backendName:"cpu",kernelFunc:EW};function $W(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;G([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),c=y.computeStrides(s.shape),[l,u,p,m]=n.shape,[,f,d]=s.shape,h=new Float32Array(l*u*p*m),g=e.data.get(s.dataId).values,x=[a&&f>1?u-1:u,a&&d>1?p-1:p],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],C=x[0]/b[0],S=x[1]/b[1],k=1/C,$=1/S,R=Math.ceil(k)*2+2,A=Math.ceil($)*2+2;for(let F=0;F<l;F++){let _=F*i[0];for(let O=0;O<u;O++){let L=_+O*i[1],M=Math.floor(O*k),V=Math.floor(M-R/2);for(let B=0;B<p;B++){let W=L+B*i[2],U=Math.floor(B*$),z=Math.floor(U-A/2);for(let H=0;H<m;H++){let X=0;for(let j=0;j<R;j++){let Q=j+V;if(Q<0||Q>=f)continue;let Y=_+Q*c[1],tt=Q*C,Z=Math.min(u-1,a?Math.round(tt):Math.floor(tt));if(O===Z)for(let ot=0;ot<A;ot++){let lt=ot+z;if(lt<0||lt>=d)continue;let mt=Y+lt*c[2],ft=lt*S,bt=Math.min(p-1,a?Math.round(ft):Math.floor(ft));B===bt&&(X+=g[mt+H])}}h[W+H]=X}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var nE={kernelName:Xc,backendName:"cpu",kernelFunc:$W};function RW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;G(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return be({inputs:{x:n},backend:e});let c=new Rt(n.shape,n.dtype),l=e.bufferSync(n);for(let u=0;u<c.size;u++){let p=c.indexToLoc(u),m=p.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),c.set(l.get(...m),...p)}return e.makeTensorInfo(c.shape,c.dtype,c.values)}var sE={kernelName:xa,backendName:"cpu",kernelFunc:RW};var aE={kernelName:Ga,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[l,u,p,m]=o.shape,[f,d]=N.getImageCenter(a,u,p),h=255,g=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let S=0;S<l;S++){let k=S*p*u*m;for(let $=0;$<u;$++){let R=$*(p*m);for(let A=0;A<p;A++){let F=A*m;for(let _=0;_<m;_++){let O=[l,$,A,_],L=O[2],M=O[1],V=(L-f)*x-(M-d)*g,B=(L-f)*g+(M-d)*x;V=Math.round(V+f),B=Math.round(B+d);let W=s;if(typeof s!="number"&&(_===3?W=h:W=s[_]),V>=0&&V<p&&B>=0&&B<u){let z=B*(p*m),H=V*m,X=k+z+H+_;W=b[X]}let U=k+R+F+_;c[U]=W}}}}return{dataId:i.write(c,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var AW=pt(yn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),iE={kernelName:yn,backendName:"cpu",kernelFunc:AW};function FW(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=N.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),h=ko(f,d,a,p,l,c,i,u,0,m);return e.makeTensorInfo(a,h.dtype,h.values)}var cE={kernelName:ya,backendName:"cpu",kernelFunc:FW};function _W(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function DW(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function lE(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let c=r.slice(i*o,(i+1)*o),l=i*n;for(let u=0;u<n;++u)a[l+u]=s==="left"?_W(c,t[u+l]):DW(c,t[u+l])}return a}function OW(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=lE(i,c,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",l)}var uE={kernelName:ba,backendName:"cpu",kernelFunc:OW};function PW(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;G([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=Yt(n.dtype,s.dtype),p=y.makeZerosTypedArray(y.sizeFromShape(n.shape),u),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let h=0;h<f;h++)i[d]===1?p[m++]=c[d]:p[m++]=l[d];return e.makeTensorInfo(n.shape,u,p)}var pE={kernelName:va,backendName:"cpu",kernelFunc:PW};var LW=N.SELU_SCALEALPHA,MW=N.SELU_SCALE,BW=pt(vn,r=>r>=0?MW*r:LW*(Math.exp(r)-1)),mE={kernelName:vn,backendName:"cpu",kernelFunc:BW};var VW=pt(Cn,r=>r<0?-1:r>0?1:0),fE={kernelName:Cn,backendName:"cpu",kernelFunc:VW};var zW=pt("Sin",r=>Math.sin(r)),dE={kernelName:"Sin",backendName:"cpu",kernelFunc:zW};var WW=pt(wn,r=>Math.sinh(r)),hE={kernelName:wn,backendName:"cpu",kernelFunc:WW};var GW=11920928955078125e-23,gE=Math.log(GW)+2,UW=pt(Tn,r=>{let t=r>-gE,e=r<gE,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),xE={kernelName:Tn,backendName:"cpu",kernelFunc:UW};function HW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;G([n],"spaceToBatchND");let i=y.sizeFromShape(s),c=[[0,0]];c.push(...a);for(let $=1+s.length;$<n.shape.length;++$)c.push([0,0]);let l=yf.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),u=N.getReshaped(l.shape,s,i,!1),p=N.getPermuted(u.length,s.length,!1),m=N.getReshapedPermuted(l.shape,s,i,!1),h=xt({inputs:{x:l},backend:e,attrs:{shape:u}}),b=Wt({inputs:{x:h},backend:e,attrs:{perm:p}}),k=xt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(b),k}var yE={kernelName:Sa,backendName:"cpu",kernelFunc:HW};function KW(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values[0],[p,m,f,d,h]=_p(i,o.shape,o.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var bE={kernelName:Ia,backendName:"cpu",kernelFunc:KW};function qW(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,c=Array.from(e.data.get(s.dataId).values),[l,u,p]=Dp(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(u,o.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var vE={kernelName:ka,backendName:"cpu",kernelFunc:qW};function XW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=yc(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(u,o.dtype,l)}var wE={kernelName:Ea,backendName:"cpu",kernelFunc:XW};function jW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=yc(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(u,o.dtype,l)}var CE={kernelName:$a,backendName:"cpu",kernelFunc:jW};function YW(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=N.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];h=ko(d,g,i,m,u,l,c,p,x,f);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=ko(d,g,i,m,u,l,c,p,x,f);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=ko(d,g,i,m,u,l,c,p,x,f);break}case"string":{let g=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);h=ko(d,g,i,m,u,l,c,p,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,h.dtype,h.values)}var SE={kernelName:Ra,backendName:"cpu",kernelFunc:YW};function QW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=N.prepareSplitSize(n,s,i),l=new Array(n.shape.length).fill(0),u=n.shape.slice();return c.map(p=>{let m=[...u];m[i]=p;let f=gr({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[i]+=p,f})}var TE={kernelName:Ta,backendName:"cpu",kernelFunc:QW};var NE={kernelName:Yc,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;G(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let c=n[i];s[i]=c*c}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var ZW=pt(En,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),IE={kernelName:En,backendName:"cpu",kernelFunc:ZW};function JW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o;G(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:C,strides:S}=ne.sliceInfo(n.shape,s,a,i,c,l,u,p,m),k;if(h)k=xt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=ne.computeOutShape(b,C,S),R=gr({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});k=xt({inputs:{x:R},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(R)}else{let $=e.bufferSync(n),R=Op(f,$,S,b);k=e.makeTensorInfo(d,R.dtype,R.values)}return k}var kE={kernelName:Aa,backendName:"cpu",kernelFunc:JW};function tG(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:l}=o,{data:u,dataSplits:p}=t,m=e.data.get(u.dataId).values,f=e.data.get(p.dataId).values,[d,h]=Pp(m,f,n,s,a,i,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var EE={kernelName:Fa,backendName:"cpu",kernelFunc:tG};function eG(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[l,u,p]=Lp(i,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var $E={kernelName:_a,backendName:"cpu",kernelFunc:eG};function rG(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=Mp(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var RE={kernelName:Da,backendName:"cpu",kernelFunc:rG};var oG=pt("Tan",r=>Math.tan(r)),AE={kernelName:"Tan",backendName:"cpu",kernelFunc:oG};var nG=pt(kn,r=>Math.tanh(r)),FE={kernelName:kn,backendName:"cpu",kernelFunc:nG};function sG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;G(n,"tile");let a=Bp(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var _E={kernelName:mo,backendName:"cpu",kernelFunc:sG};function aG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;G(n,"topk");let i=e.data.get(n.dataId).values,[c,l]=Vp(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(c.shape,c.dtype,c.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var DE={kernelName:La,backendName:"cpu",kernelFunc:aG};function iG(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:l}=e,[u,p,m,f]=n.shape,[d,h]=l??[p,m],g=[u,d,h,f],x=y.computeStrides(n.shape),b=x[0],C=x[1],S=x[2],k=y.computeStrides(g),$=k[0],R=k[1],A=k[2],F=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(g));F.fill(c);let _=o.data.get(n.dataId).values,O=o.data.get(s.dataId).values;for(let M=0;M<u;++M){let V=s.shape[0]===1?O:O.subarray(M*8,M*8+8);for(let B=0;B<d;++B)for(let W=0;W<h;++W)for(let U=0;U<f;++U){let z,H=V[6]*W+V[7]*B+1;if(H===0)continue;let X=(V[0]*W+V[1]*B+V[2])/H,j=(V[3]*W+V[4]*B+V[5])/H,Q=OE(X,m,i),Y=OE(j,p,i);switch(a){case"nearest":z=mG(_,p,m,b,C,S,M,Y,Q,U,c);break;case"bilinear":z=fG(_,p,m,b,C,S,M,Y,Q,U,c);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let tt=M*$+B*R+W*A+U;F[tt]=z}return o.makeTensorInfo(g,n.dtype,F)}return{dataId:o.write(F,g,n.dtype),shape:n.shape,dtype:n.dtype}}var PE={kernelName:Ma,backendName:"cpu",kernelFunc:iG};function OE(r,t,e){switch(e){case"reflect":return cG(r,t);case"wrap":return lG(r,t);case"nearest":return pG(r,t);default:return uG(r,t)}}function cG(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function lG(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function uG(r,t){return r}function pG(r,t){return y.clamp(0,r,t-1)}function uu(r,t,e,o,n,s,a,i,c,l,u){let p=a*o+i*n+c*s+l;return 0<=i&&i<t&&0<=c&&c<e?r[p]:u}function mG(r,t,e,o,n,s,a,i,c,l,u){let p=Math.round(i),m=Math.round(c);return uu(r,t,e,o,n,s,a,p,m,l,u)}function fG(r,t,e,o,n,s,a,i,c,l,u){let p=Math.floor(i),m=Math.floor(c),f=p+1,d=m+1,h=(d-c)*uu(r,t,e,o,n,s,a,p,m,l,u)+(c-m)*uu(r,t,e,o,n,s,a,p,d,l,u),g=(d-c)*uu(r,t,e,o,n,s,a,f,m,l,u)+(c-m)*uu(r,t,e,o,n,s,a,f,d,l,u);return(f-i)*h+(i-p)*g}function dG(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;G(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:c,indices:l}=zp(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var LE={kernelName:Ba,backendName:"cpu",kernelFunc:dG};function hG(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],c=new Array(a-1),l=0;for(let f=0;f<a;f++)f!==s&&(c[l++]=n.shape[f]);let u=new Array(a).fill(0),p=n.shape.slice();p[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){u[s]=f;let d=gr({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});m[f]=xt({inputs:{x:d},backend:e,attrs:{shape:c}}),e.disposeIntermediateTensorInfo(d)}return m}var ME={kernelName:Va,backendName:"cpu",kernelFunc:hG};function gG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;G(n,"unsortedSegmentSum");let i=n.shape.length,c=s.shape.length,l=[],u=[],p=i-c,m=s;for(let d=0;d<p;++d){let h=Rc({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=h,u.push(h)}for(let d=0;d<a;++d){let h=y.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=vx({inputs:{a:g,b:m},backend:e}),b=fr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),C=xi({inputs:{a:b,b:n},backend:e}),S=Ao({inputs:{x:C},backend:e,attrs:{axis:0,keepDims:!1}});l.push(S),u.push(g),u.push(x),u.push(b),u.push(C),u.push(S)}let f=Cy({inputs:l,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var BE={kernelName:za,backendName:"cpu",kernelFunc:gG};var xG=[mI,jw,fI,dI,tC,hI,gI,xI,yI,bI,vI,wI,CI,SI,TI,II,kI,EI,$I,pI,RI,AI,FI,_I,Jw,eC,DI,Yw,OI,LI,MI,BI,VI,zI,WI,GI,UI,HI,KI,qI,XI,jI,YI,QI,ZI,JI,tk,ek,rk,ok,sk,sI,ak,rC,ik,oC,ck,nC,lk,uk,pk,sC,mk,fk,dk,hk,gk,aC,iC,Qw,xk,PI,yk,bk,vk,aI,cC,lC,wk,uC,Ck,Sk,Tk,Nk,Ik,kk,Ek,pC,$k,Rk,Ak,Fk,Dk,Ok,Pk,mC,Lk,Mk,zk,fC,dC,Wk,Gk,Uk,hC,Hk,Xk,jk,yf,Yk,iI,xC,Qk,Zk,Jk,Zw,iu,tE,cI,lI,uI,eE,rE,oE,nE,sE,aE,iE,wC,cE,uE,pE,mE,SC,fE,dE,hE,TC,Bk,xE,yE,bE,vE,wE,CE,SE,TE,IC,NE,kC,IE,kE,EE,$E,RE,EC,nk,AE,FE,_E,DE,PE,gC,LE,ME,BE,Kk];for(let r of xG)Wi(r);var yG=D();yG.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var or;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(or||(or={}));var VE;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(VE||(VE={}));var vG={};function bf(r){return vG[r]}function v(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,c=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return ae(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,c).map(m=>ae(m,e,o,n));let l=ae(t.inputNames.slice(i)[0],e,o,n),u=l.dataSync();return s.type==="number"?u[0]:y.toNestedArray(l.shape,u)}let a=t.attrParams[r];return a&&a.value}function ae(r,t,e,o){let[n,s]=Ae(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[vf(n,i)]);return a!==void 0?t[vf(n,a)][s]:void 0}function zE(r,t,e){return t[vf(r,e.currentContextId)]}function br(r,t){let[e,o,n]=Ae(r);return[vf(e,t&&t.currentContextId),o,n]}function vf(r,t){return t?`${r}-${t}`:r}function Ae(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function pu(r,t,e){let o=v("pad",r,t,e);if(o==="explicit"){o=v("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function Dr(r){return r.kept?r:Fe(r)}var Sy={};Nt(Sy,{json:()=>wG});var wG=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Ty={};Nt(Ty,{json:()=>CG});var CG=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Ny={};Nt(Ny,{json:()=>SG});var SG=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Iy={};Nt(Iy,{json:()=>TG});var TG=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var ky={};Nt(ky,{json:()=>NG});var NG=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Ey={};Nt(Ey,{json:()=>IG});var IG=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var $y={};Nt($y,{json:()=>kG});var kG=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Ry={};Nt(Ry,{json:()=>EG});var EG=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Ay={};Nt(Ay,{json:()=>$G});var $G=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var Fy={};Nt(Fy,{json:()=>RG});var RG=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var _y={};Nt(_y,{json:()=>AG});var AG=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Dy={};Nt(Dy,{json:()=>FG});var FG=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var Oy={};Nt(Oy,{json:()=>_G});var _G=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var Py={};Nt(Py,{json:()=>DG});var DG=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var Ly={};Nt(Ly,{json:()=>OG});var OG=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var My={};Nt(My,{json:()=>PG});var PG=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var By={};Nt(By,{json:()=>LG});var LG=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var Vy={};Nt(Vy,{json:()=>MG});var MG=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var zy={};Nt(zy,{json:()=>BG});var BG=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var mu=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[Sy,Ty,Ny,Iy,ky,Ey,$y,Ry,Ay,Fy,_y,Dy,Oy,Py,Ly,My,By,Vy,zy],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((h,g)=>(h[g.name]=this.mapNode(g),g.op.startsWith("Placeholder")?n.push(h[g.name]):g.op==="Const"?s.push(h[g.name]):(g.input==null||g.input.length===0)&&a.push(h[g.name]),h),{}),c=[],l=[],u={},p={};e!=null&&(u=this.mapSignatureEntries(e.inputs),p=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(h=>{let g=i[h];g.inputNames.forEach((x,b)=>{let[C,,S]=br(x),k=i[C];if(k.outputs!=null){let $=k.outputs.indexOf(S);if($!==-1){let R=`${C}:${$}`;g.inputNames[b]=R}}g.inputs.push(k),k.children.push(g)})}),Object.keys(p).length===0?m.forEach(h=>{let g=i[h];g.children.length===0&&l.push(g)}):Object.keys(p).forEach(h=>{let[g]=br(h),x=i[g];x!=null&&(x.signatureKey=p[h],l.push(x))}),Object.keys(u).length>0?Object.keys(u).forEach(h=>{let[g]=br(h),x=i[g];x&&(x.signatureKey=u[h],c.push(x))}):c=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((h,g)=>(h[g.signature.name]=this.mapFunction(g),h),{}));let d={nodes:i,inputs:c,outputs:l,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=bf(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=wf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=wf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=Ef(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ef(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=Sf(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=Sf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=kf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=kf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=Cf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Cf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=Rf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Rf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=If(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=If(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=$f(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=$f(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=Tf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Tf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=Nf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Nf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=WE(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=WE(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((p,m)=>(p[m.name]=this.mapNode(m),m.op==="Const"&&n.push(p[m.name]),p),{}));let a=[],i=[];t.signature.inputArg.forEach(p=>{let[m]=br(p.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:Wy(p.type),type:"dtype"}},children:[]};f.signatureKey=p.name,a.push(f),s[m]=f}),Object.keys(s).forEach(p=>{let m=s[p];m.inputNames.forEach((f,d)=>{let[h,,g]=br(f),x=s[h];if(x.outputs!=null){let b=x.outputs.indexOf(g);if(b!==-1){let C=`${h}:${b}`;m.inputNames[d]=C}}m.inputs.push(x),x.children.push(m)})});let l=t.ret;t.signature.outputArg.forEach(p=>{let[m,f]=br(l[p.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let u=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:u}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function VG(r){let t=D().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function GE(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):VG(r);return t?e:e.toLowerCase()}function wf(r,t,e,o=!1){let n=r[t];return n!=null?GE(n.s,o):e}function Cf(r,t,e){let o=r[t];return o?o.b:e}function Sf(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function Wy(r){switch(typeof r=="string"&&(r=or[r]),r){case or.DT_FLOAT:case or.DT_HALF:return"float32";case or.DT_INT32:case or.DT_INT64:case or.DT_INT8:case or.DT_UINT8:return"int32";case or.DT_BOOL:return"bool";case or.DT_DOUBLE:return"float32";case or.DT_STRING:return"string";default:return null}}function WE(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function Tf(r,t,e){let o=r[t];return o&&o.type?Wy(o.type):e}function Nf(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>Wy(n)):e}function UE(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function If(r,t,e){let o=r[t];return o&&o.shape?UE(o.shape):e}function kf(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function Ef(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>GE(s,o)):e}function $f(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>UE(n)):e}function Rf(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var Af=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return ae(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return ae(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return Sf(this.node.rawAttrs,t,e);if(o.s!=null)return wf(this.node.rawAttrs,t,e);if(o.b!=null)return Cf(this.node.rawAttrs,t,e);if(o.shape!=null)return If(this.node.rawAttrs,t,e);if(o.type!=null)return Tf(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return kf(this.node.rawAttrs,t,e);if(o.list.s!=null)return Ef(this.node.rawAttrs,t,e);if(o.list.shape!=null)return $f(this.node.rawAttrs,t,e);if(o.list.b!=null)return Rf(this.node.rawAttrs,t,e);if(o.list.type!=null)return Nf(this.node.rawAttrs,t,e)}return e}};var Ft={};Nt(Ft,{OP_SCOPE_SUFFIX:()=>Ru,abs:()=>ce,acos:()=>Yd,acosh:()=>Qd,add:()=>et,addN:()=>Zd,all:()=>Jd,any:()=>th,argMax:()=>dl,argMin:()=>eh,asin:()=>rh,asinh:()=>oh,atan:()=>nh,atan2:()=>sh,atanh:()=>ah,avgPool:()=>hl,avgPool3d:()=>uh,basicLSTMCell:()=>ph,batchNorm:()=>bo,batchNorm2d:()=>mh,batchNorm3d:()=>fh,batchNorm4d:()=>dh,batchToSpaceND:()=>gl,bincount:()=>xl,booleanMaskAsync:()=>j0,broadcastArgs:()=>hh,broadcastTo:()=>vo,buffer:()=>rt,cast:()=>ht,ceil:()=>gh,clipByValue:()=>xh,clone:()=>Fe,complex:()=>ke,concat:()=>Pt,concat1d:()=>yh,concat2d:()=>bh,concat3d:()=>vh,concat4d:()=>wh,conv1d:()=>Ch,conv2d:()=>wo,conv2dTranspose:()=>Sh,conv3d:()=>Th,conv3dTranspose:()=>Nh,cos:()=>Ih,cosh:()=>kh,cosineWindow:()=>nc,cumprod:()=>Eh,cumsum:()=>$h,denseBincount:()=>Rh,depthToSpace:()=>Ah,depthwiseConv2d:()=>ei,diag:()=>Fh,dilation2d:()=>_h,div:()=>yt,divNoNan:()=>Dh,dot:()=>Oh,dropout:()=>rv,einsum:()=>Ph,elu:()=>yl,enclosingPowerOfTwo:()=>ep,equal:()=>Ln,erf:()=>Lh,euclideanNorm:()=>Bh,exp:()=>Ze,expandDims:()=>De,expm1:()=>Vh,eye:()=>bl,fft:()=>si,fill:()=>kr,floor:()=>vl,floorDiv:()=>fl,fused:()=>rp,gather:()=>wl,gatherND:()=>tv,greater:()=>qr,greaterEqual:()=>Cl,ifft:()=>zn,imag:()=>yo,image:()=>sc,inTopKAsync:()=>ov,irfft:()=>Vl,isFinite:()=>zh,isInf:()=>Wh,isNaN:()=>Gh,leakyRelu:()=>Sl,less:()=>Uh,lessEqual:()=>ri,linalg:()=>jv,linspace:()=>Hh,localResponseNormalization:()=>Kh,log:()=>Xr,log1p:()=>Tl,logSigmoid:()=>qh,logSoftmax:()=>Xh,logSumExp:()=>Il,logicalAnd:()=>Bn,logicalNot:()=>kl,logicalOr:()=>El,logicalXor:()=>jh,losses:()=>Yv,lowerBound:()=>Yh,matMul:()=>vt,max:()=>Er,maxPool:()=>$l,maxPool3d:()=>Qh,maxPoolWithArgmax:()=>Zh,maximum:()=>Rl,mean:()=>Vn,meshgrid:()=>Jh,min:()=>rc,minimum:()=>Al,mirrorPad:()=>tg,mod:()=>eg,moments:()=>rg,movingAverage:()=>Y0,mul:()=>q,multiRNNCell:()=>og,multinomial:()=>ng,neg:()=>ve,norm:()=>Mn,notEqual:()=>Fl,oneHot:()=>Pn,ones:()=>$r,onesLike:()=>sg,op:()=>T,outerProduct:()=>ag,pad:()=>Rr,pad1d:()=>ig,pad2d:()=>cg,pad3d:()=>_l,pad4d:()=>lg,pool:()=>ug,pow:()=>Kr,prelu:()=>Ol,print:()=>al,prod:()=>pg,raggedGather:()=>mg,raggedTensorToTensor:()=>fg,rand:()=>dg,randomGamma:()=>Cg,randomNormal:()=>Pl,randomStandardNormal:()=>Sg,randomUniform:()=>Ll,range:()=>lr,real:()=>Ur,reciprocal:()=>Tg,relu:()=>To,relu6:()=>Ml,reshape:()=>P,reverse:()=>Oe,reverse1d:()=>Ng,reverse2d:()=>Ig,reverse3d:()=>kg,reverse4d:()=>Eg,rfft:()=>ai,round:()=>Bl,rsqrt:()=>$g,scalar:()=>st,scatterND:()=>Q0,searchSorted:()=>oc,selu:()=>Rg,separableConv2d:()=>Ag,setdiff1dAsync:()=>Fg,sigmoid:()=>Ge,sign:()=>_g,signal:()=>Xv,sin:()=>Dg,sinh:()=>Og,slice:()=>St,slice1d:()=>Pg,slice2d:()=>Lg,slice3d:()=>Mg,slice4d:()=>Bg,softmax:()=>Vg,softplus:()=>Nl,spaceToBatchND:()=>Dl,sparse:()=>Qv,sparseToDense:()=>J0,spectral:()=>qv,split:()=>jr,sqrt:()=>$e,square:()=>le,squaredDifference:()=>zl,squeeze:()=>Ue,stack:()=>Se,step:()=>Wl,stridedSlice:()=>zg,string:()=>Zv,sub:()=>ct,sum:()=>$t,tan:()=>Wg,tanh:()=>ec,tensor:()=>pe,tensor1d:()=>ge,tensor2d:()=>No,tensor3d:()=>ul,tensor4d:()=>Gg,tensor5d:()=>Ug,tensor6d:()=>Hg,tile:()=>So,topk:()=>Kg,transpose:()=>Ya,truncatedNormal:()=>qg,unique:()=>Xg,unsortedSegmentSum:()=>jg,unstack:()=>He,upperBound:()=>Yg,variable:()=>Qg,where:()=>cr,whereAsync:()=>Gl,zeros:()=>Je,zerosLike:()=>ee});var HE=(r,t,e,o=Ft)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(v("a",r,t,e),v("b",r,t,e))];case"AddN":return[o.addN(v("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(v("a",r,t,e),v("b",r,t,e))];case"Mul":return[o.mul(v("a",r,t,e),v("b",r,t,e))];case"RealDiv":case"Div":return[o.div(v("a",r,t,e),v("b",r,t,e))];case"DivNoNan":return[o.divNoNan(v("a",r,t,e),v("b",r,t,e))];case"FloorDiv":return[o.floorDiv(v("a",r,t,e),v("b",r,t,e))];case"Sub":return[o.sub(v("a",r,t,e),v("b",r,t,e))];case"Minimum":return[o.minimum(v("a",r,t,e),v("b",r,t,e))];case"Maximum":return[o.maximum(v("a",r,t,e),v("b",r,t,e))];case"Pow":return[o.pow(v("a",r,t,e),v("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(v("a",r,t,e),v("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var KE=(r,t,e,o=Ft)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(v("x",r,t,e))];case"Acos":return[o.acos(v("x",r,t,e))];case"Acosh":return[o.acosh(v("x",r,t,e))];case"Asin":return[o.asin(v("x",r,t,e))];case"Asinh":return[o.asinh(v("x",r,t,e))];case"Atan":return[o.atan(v("x",r,t,e))];case"Atan2":return[o.atan2(v("x",r,t,e),v("y",r,t,e))];case"Atanh":return[o.atanh(v("x",r,t,e))];case"Ceil":return[o.ceil(v("x",r,t,e))];case"Complex":return[o.complex(v("real",r,t,e),v("imag",r,t,e))];case"Cos":return[o.cos(v("x",r,t,e))];case"Cosh":return[o.cosh(v("x",r,t,e))];case"Elu":return[o.elu(v("x",r,t,e))];case"Erf":return[o.erf(v("x",r,t,e))];case"Exp":return[o.exp(v("x",r,t,e))];case"Expm1":return[o.expm1(v("x",r,t,e))];case"Floor":return[o.floor(v("x",r,t,e))];case"Log":return[o.log(v("x",r,t,e))];case"Log1p":return[o.log1p(v("x",r,t,e))];case"Imag":return[o.imag(v("x",r,t,e))];case"Neg":return[o.neg(v("x",r,t,e))];case"Reciprocal":return[o.reciprocal(v("x",r,t,e))];case"Real":return[o.real(v("x",r,t,e))];case"Relu":return[o.relu(v("x",r,t,e))];case"Round":return[o.round(v("x",r,t,e))];case"Selu":return[o.selu(v("x",r,t,e))];case"Sigmoid":return[o.sigmoid(v("x",r,t,e))];case"Sin":return[o.sin(v("x",r,t,e))];case"Sign":return[o.sign(v("x",r,t,e))];case"Sinh":return[o.sinh(v("x",r,t,e))];case"Softplus":return[o.softplus(v("x",r,t,e))];case"Sqrt":return[o.sqrt(v("x",r,t,e))];case"Square":return[o.square(v("x",r,t,e))];case"Tanh":return[o.tanh(v("x",r,t,e))];case"Tan":return[o.tan(v("x",r,t,e))];case"ClipByValue":return[o.clipByValue(v("x",r,t,e),v("clipValueMin",r,t,e),v("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(v("x",r,t,e))];case"Rsqrt":return[o.rsqrt(ae(r.inputNames[0],t,e))];case"Prod":return[o.prod(v("x",r,t,e),v("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(v("x",r,t,e),v("alpha",r,t,e))];case"Prelu":return[o.prelu(v("x",r,t,e),v("alpha",r,t,e))];case"IsNan":return[o.isNaN(ae(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Xe(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function qE(r){return!(typeof r=="number"||r.some(t=>t<0))}function Ac(r,t,e){let o=Ff(r,e),n=!qE(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=Ff(s.shape,o)}),!qE(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function Ff(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var _f=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=st(0),We(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Xe(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,We(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return pe([],[0].concat(this.elementShape));let o=this.readMany(t);return Xe(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),Se(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return pe([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Xe(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),Pt(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,He(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(c=>(o+=c,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];it(()=>{e=P(e,[1,o,s]);for(let c=0;c<t.length;++c){let u=[0,c===0?0:n[c-1],0],p=[1,t[c],s];a[c]=P(St(e,u,p),this.elementShape)}return a});let i=[];for(let c=0;c<t.length;c++)i[c]=c;this.writeMany(i,a)}};var Fc=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Xe(e,s.shape,"TensorList shape mismatch: "),We(s)}),this.idTensor=st(0),this.maxNumElements=n,We(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Xe(t,this.elementShape,"TensorList shape mismatch: ");let n=Ac(this.elementShape,this.tensors,t);return it(()=>{let s=this.tensors.map(a=>P(a,n));return Se(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=Ac(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Xe(n.shape,t,"TensorList shape mismatch: "),P(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Xe(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");We(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Xe(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=Ac(this.elementShape,this.tensors,e);return P(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Xe(this.elementShape,e.shape,"TensorList shape mismatch: "),We(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Xe(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=Ac(this.elementShape,this.tensors,o);return t.length===0?pe([],[0].concat(n)):it(()=>{let s=t.map(a=>P(this.tensors[a],n));return Se(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Xe(this.elementShape,e,"TensorList shape mismatch: ");let o=Ac(this.elementShape,this.tensors,e);return this.size()===0?pe([],[0].concat(o)):it(()=>{let n=this.tensors.map(s=>P(s,o));return Pt(n,0)})}};function XE(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Xe(n,t,"TensorList shape mismatch: ");let s=He(r);return new Fc(s,t,o)}function jE(r,t,e,o){return new Fc([],r,t,o)}function YE(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new Fc([],e,r.dtype,o),a=He(r,0);return t.forEach((i,c)=>{s.setItem(i,a[c])}),s}function QE(r,t,e){let o=0,n=t.map(u=>(o+=u,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Ff(s,e),i=o===0?0:r.size/o,c=it(()=>{let u=[];r=P(r,[1,o,i]);for(let p=0;p<t.length;++p){let f=[0,p===0?0:n[p-1],0],d=[1,t[p],i];u[p]=P(St(r,f,d),a)}return r.dispose(),u}),l=new Fc([],e,r.dtype,t.length);for(let u=0;u<c.length;u++)l.setItem(u,c[u]);return l}var ZE=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=v("thenBranch",r,t,e),n=v("elseBranch",r,t,e),s=v("cond",r,t,e),a=v("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=v("body",r,t,e),n=v("cond",r,t,e),s=v("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(u=>u.id),c=await a[0].data();a.forEach(u=>{!u.kept&&i.indexOf(u.id)===-1&&u.dispose()});let l=s;for(;c[0];){let u=l;l=await e.functionMap[o].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);let p=l.map(f=>f.id);u.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);c=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()})}return l}case"LoopCond":{let o=v("pred",r,t,e);return[Dr(o)]}case"Switch":{let o=v("pred",r,t,e),n=v("data",r,t,e);return n.kept||(n=Dr(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>ae(n,t,e)!==void 0);if(o){let n=ae(o,t,e);return[Dr(n)]}return}case"Enter":{let o=v("frameName",r,t,e),n=v("tensor",r,t,e);return e.enterFrame(o),[Dr(n)]}case"Exit":{let o=v("tensor",r,t,e);return e.exitFrame(),[Dr(o)]}case"NextIteration":{let o=v("tensor",r,t,e);return e.nextIteration(),[Dr(o)]}case"TensorArrayV3":{let o=v("size",r,t,e),n=v("dtype",r,t,e),s=v("elementShape",r,t,e),a=v("dynamicSize",r,t,e),i=v("clearAfterRead",r,t,e),c=v("identicalElementShapes",r,t,e),l=v("name",r,t,e),u=new _f(l,n,o,s,c,a,i);return e.addTensorArray(u),[u.idTensor,st(1)]}case"TensorArrayWriteV3":{let o=v("tensorArrayId",r,t,e),n=v("index",r,t,e),s=v("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=v("tensorArrayId",r,t,e),n=v("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=v("tensorArrayId",r,t,e),n=v("indices",r,t,e),s=v("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=v("tensorArrayId",r,t,e),n=v("indices",r,t,e),s=v("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=v("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=v("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=v("tensorArrayId",r,t,e),n=v("tensor",r,t,e),s=v("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=v("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[st(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=v("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=v("tensorListId",r,t,e),n=v("index",r,t,e),s=v("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=v("tensorListId",r,t,e),n=v("index",r,t,e),s=v("elementShape",r,t,e),a=v("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=v("indices",r,t,e),n=v("tensor",r,t,e),s=v("elementShape",r,t,e),a=v("numElements",r,t,e),i=YE(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=v("elementShape",r,t,e),n=v("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=v(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,c=jE(o,n,a,i);return e.addTensorList(c),[c.idTensor]}case"TensorListGather":{let o=v("tensorListId",r,t,e),n=v("indices",r,t,e),s=v("elementShape",r,t,e),a=v("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=v("tensorListId",r,t,e),n=v("elementShape",r,t,e),s=v("elementDType",r,t,e),a=v("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=v("tensor",r,t,e),n=v("elementShape",r,t,e),s=v("elementDType",r,t,e),a=XE(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=v("tensorListId",r,t,e),n=e.getTensorList(o.id),s=v("dtype",r,t,e),a=v("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=v("tensorListId",r,t,e),n=v("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=v("tensorListId",r,t,e),n=v("elementShape",r,t,e),s=v("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=v("tensor",r,t,e),n=v("elementShape",r,t,e),s=v("lengths",r,t,e),a=QE(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=v("tensorListId",r,t,e),n=e.getTensorList(o.id);return[st(n.size(),"int32")]}case"TensorListResize":{let o=v("tensorListId",r,t,e),n=v("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function JE(r,t,e){let[o,n]=v("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",c=o==="fusedbatchnorm",l=v("numArgs",r,t,e);if(s){if(i&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(c)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let u=v("strides",r,t,e),p=pu(r,t,e),m=v("dataFormat",r,t,e).toUpperCase(),f=v("dilations",r,t,e),[d,h]=v("args",r,t,e);a&&(h=d,d=void 0);let g=v("leakyreluAlpha",r,t,e);return{stride:u,pad:p,dataFormat:m,dilations:f,biasArg:d,preluArg:h,activationFunc:n,leakyreluAlpha:g}}var t$=(r,t,e,o=Ft)=>{switch(r.op){case"Conv1D":{let n=v("stride",r,t,e),s=v("pad",r,t,e),a=v("dataFormat",r,t,e).toUpperCase(),i=v("dilation",r,t,e);return[o.conv1d(v("x",r,t,e),v("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=v("strides",r,t,e),s=pu(r,t,e),a=v("dataFormat",r,t,e).toUpperCase(),i=v("dilations",r,t,e);return[o.conv2d(v("x",r,t,e),v("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:p}=JE(r,t,e);return[o.fused.conv2d({x:v("x",r,t,e),filter:v("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:p})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:p}=JE(r,t,e);return[o.fused.depthwiseConv2d({x:v("x",r,t,e),filter:v("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:p})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=v("outputShape",r,t,e),s=v("strides",r,t,e),a=pu(r,t,e);return[o.conv2dTranspose(v("x",r,t,e),v("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=v("strides",r,t,e),s=pu(r,t,e),a=v("dilations",r,t,e),i=v("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(v("input",r,t,e),v("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("dataFormat",r,t,e).toUpperCase(),i=v("dilations",r,t,e);return[o.conv3d(v("x",r,t,e),v("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("kernelSize",r,t,e);return[o.avgPool(v("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("kernelSize",r,t,e);return[o.maxPool(v("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("kernelSize",r,t,e),i=v("includeBatchInIndex",r,t,e),{result:c,indexes:l}=o.maxPoolWithArgmax(v("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[c,l]}case"AvgPool3D":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("kernelSize",r,t,e);return[o.avgPool3d(v("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("kernelSize",r,t,e);return[o.maxPool3d(v("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=v("strides",r,t,e),s=v("pad",r,t,e),a=v("dilations",r,t,e),i=n[1],c=n[2],l=a[1],u=a[2];return[o.dilation2d(v("x",r,t,e),v("filter",r,t,e),[i,c],s,[l,u],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var e$=(r,t,e,o=Ft)=>{switch(r.op){case"Fill":{let n=v("shape",r,t,e),s=v("dtype",r,t,e),a=v("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=v("start",r,t,e),s=v("stop",r,t,e),a=v("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=v("logits",r,t,e),s=v("numSamples",r,t,e),a=v("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=v("indices",r,t,e),s=v("depth",r,t,e),a=v("onValue",r,t,e),i=v("offValue",r,t,e),c=v("dtype",r,t,e);return[o.oneHot(n,s,a,i,c)]}case"Ones":return[o.ones(v("shape",r,t,e),v("dtype",r,t,e))];case"OnesLike":return[o.onesLike(v("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(v("shape",r,t,e),v("dtype",r,t,e),v("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(v("shape",r,t,e),v("minval",r,t,e),v("maxval",r,t,e),v("dtype",r,t,e))];case"Range":{let n=v("start",r,t,e),s=v("stop",r,t,e),a=v("step",r,t,e);return[o.range(n,s,a,v("dtype",r,t,e))]}case"TruncatedNormal":{let n=v("shape",r,t,e),s=v("mean",r,t,e),a=v("stdDev",r,t,e),i=v("seed",r,t,e);return[o.truncatedNormal(n,s,a,v("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(v("shape",r,t,e),v("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(v("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Gy(r,t,e){let o=v("boxes",r,t,e),n=v("scores",r,t,e),s=v("maxOutputSize",r,t,e),a=v("iouThreshold",r,t,e),i=v("scoreThreshold",r,t,e),c=v("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:c}}var r$=async(r,t,e,o,n=Ft)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l,softNmsSigma:u}=Gy(r,t,e),p=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,c,l,u);return[p.selectedIndices,p.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l}=Gy(r,t,e),u=v("padToMaxOutputSize",r,t,e),p=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,c,l,u);return[p.selectedIndices,p.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l}=Gy(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,c,l)]}case"Where":{let s=n.cast(v("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(v("x",r,t,e),v("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var o$=(r,t,e,o=Ft)=>{switch(r.op){case"LowerBound":{let n=v("sortedSequence",r,t,e),s=v("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=v("x",r,t,e),s=v("k",r,t,e),a=v("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=v("sortedSequence",r,t,e),s=v("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=v("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=v("x",r,t,e),s=v("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var n$=(r,t,e,o=Ft)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=v("default",r,t,e);return[ae(r.name,t,e)||n];case"Placeholder":return[ae(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let u=v("x",r,t,e);return[Dr(u)]}case"IdentityN":return v("x",r,t,e).map(u=>Dr(u));case"Snapshot":let s=v("x",r,t,e);return[Dr(s)];case"Shape":return[o.tensor1d(v("x",r,t,e).shape,"int32")];case"ShapeN":return v("x",r,t,e).map(u=>o.tensor1d(u.shape));case"Size":return[o.scalar(v("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(v("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=v("x",r,t,e),i=v("data",r,t,e),c=v("message",r,t,e),l=v("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(c);for(let u=0;u<i.length;u++)console.log(Array.prototype.slice.call(i[u].dataSync()).slice(0,l));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Df=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=st(0),this.tensorMap=new Map,We(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return st(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),it(()=>{let n=He(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let c=o[i],l=n[i];We(l),this.tensorMap.set(c,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return it(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return Se(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var s$=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=v("keyDType",r,t,e),s=v("valueDType",r,t,e),a=new Df(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=v("tableHandle",r,t,e,o),s=v("keys",r,t,e),a=v("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=v("tableHandle",r,t,e,o),s=v("keys",r,t,e),a=v("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=v("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var a$=(r,t,e,o=Ft)=>{switch(r.op){case"ResizeBilinear":{let n=v("images",r,t,e),s=v("size",r,t,e),a=v("alignCorners",r,t,e),i=v("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=v("images",r,t,e),s=v("size",r,t,e),a=v("alignCorners",r,t,e),i=v("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=v("image",r,t,e),s=v("boxes",r,t,e),a=v("boxInd",r,t,e),i=v("cropSize",r,t,e),c=v("method",r,t,e),l=v("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,c,l)]}case"ImageProjectiveTransformV3":{let n=v("images",r,t,e),s=v("transforms",r,t,e),a=v("outputShape",r,t,e),i=v("fillValue",r,t,e),c=v("interpolation",r,t,e),l=v("fillMode",r,t,e);return[o.image.transform(n,s,c.toLowerCase(),l.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var i$=(r,t,e,o=Ft)=>{switch(r.op){case"Equal":return[o.equal(v("a",r,t,e),v("b",r,t,e))];case"NotEqual":return[o.notEqual(v("a",r,t,e),v("b",r,t,e))];case"Greater":return[o.greater(v("a",r,t,e),v("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(v("a",r,t,e),v("b",r,t,e))];case"Less":return[o.less(v("a",r,t,e),v("b",r,t,e))];case"LessEqual":return[o.lessEqual(v("a",r,t,e),v("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(v("a",r,t,e),v("b",r,t,e))];case"LogicalNot":return[o.logicalNot(v("a",r,t,e))];case"LogicalOr":return[o.logicalOr(v("a",r,t,e),v("b",r,t,e))];case"Select":case"SelectV2":return[o.where(v("condition",r,t,e),v("a",r,t,e),v("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var c$=(r,t,e,o=Ft)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(v("a",r,t,e),v("b",r,t,e),v("transposeA",r,t,e),v("transposeB",r,t,e))];case"Einsum":return[o.einsum(v("equation",r,t,e),...v("tensors",r,t,e))];case"Transpose":return[o.transpose(v("x",r,t,e),v("perm",r,t,e))];case"_FusedMatMul":let[n,s]=v("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",c=v("numArgs",r,t,e),l=v("leakyreluAlpha",r,t,e);if(a){if(i&&c!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&c!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[u,p]=v("args",r,t,e);return[o.fused.matMul({a:v("a",r,t,e),b:v("b",r,t,e),transposeA:v("transposeA",r,t,e),transposeB:v("transposeB",r,t,e),bias:u,activation:s,preluActivationWeights:p,leakyreluAlpha:l})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var l$=(r,t,e,o=Ft)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(v("x",r,t,e),v("axis",r,t,e),v("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(v("x",r,t,e),v("mean",r,t,e),v("variance",r,t,e),v("offset",r,t,e),v("scale",r,t,e),v("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(v("x",r,t,e),v("mean",r,t,e),v("variance",r,t,e),v("offset",r,t,e),v("scale",r,t,e),v("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(v("x",r,t,e),v("radius",r,t,e),v("bias",r,t,e),v("alpha",r,t,e),v("beta",r,t,e))];case"Softmax":return[o.softmax(v("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(v("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(v("sparseIndices",r,t,e),v("outputShape",r,t,e),v("sparseValues",r,t,e),v("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var u$=(r,t,e,o=Ft)=>{switch(r.op){case"Max":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.max(v("x",r,t,e),i,c)]}case"Mean":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.mean(v("x",r,t,e),i,c)]}case"Min":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.min(v("x",r,t,e),i,c)]}case"Sum":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.sum(v("x",r,t,e),i,c)]}case"All":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.all(v("x",r,t,e),i,c)]}case"Any":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.any(v("x",r,t,e),i,c)]}case"ArgMax":{let i=v("axis",r,t,e);return[o.argMax(v("x",r,t,e),i)]}case"ArgMin":{let i=v("axis",r,t,e);return[o.argMin(v("x",r,t,e),i)]}case"Prod":{let i=v("axis",r,t,e),c=v("keepDims",r,t,e);return[o.prod(v("x",r,t,e),i,c)]}case"Cumprod":{let i=v("axis",r,t,e),c=v("exclusive",r,t,e),l=v("reverse",r,t,e);return[o.cumprod(v("x",r,t,e),i,c,l)]}case"Cumsum":{let i=v("axis",r,t,e),c=v("exclusive",r,t,e),l=v("reverse",r,t,e);return[o.cumsum(v("x",r,t,e),i,c,l)]}case"Bincount":let n=v("x",r,t,e),s=v("weights",r,t,e),a=v("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=v("x",r,t,e),c=v("weights",r,t,e),l=v("size",r,t,e),u=v("binaryOutput",r,t,e);return[o.denseBincount(i,c,l,u)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var p$=(r,t,e,o=Ft)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=v("n",r,t,e),s=v("axis",r,t,e),a=v("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=v("x",r,t,e),s=v("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=v("axis",r,t,e),s=v("batchDims",r,t,e),a=v("x",r,t,e),i=v("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=v("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=v("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=v("axis",r,t,e),s=v("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=v("begin",r,t,e),s=v("size",r,t,e);return[o.slice(v("x",r,t,e),n,s)]}case"StridedSlice":{let n=v("begin",r,t,e),s=v("end",r,t,e),a=v("strides",r,t,e),i=v("beginMask",r,t,e),c=v("endMask",r,t,e),l=v("ellipsisMask",r,t,e),u=v("newAxisMask",r,t,e),p=v("shrinkAxisMask",r,t,e),m=v("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,c,l,u,p)]}case"Pack":return it(()=>{let n=v("axis",r,t,e),s=v("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,c=s.map(l=>{let u=y.arraysEqual(l.shape,a);if(!u&&!y.arraysEqual(o.squeeze(l).shape,i))throw new Error("the input tensors shape does not match");return u?l:o.reshape(l,a)});return[o.stack(c,n)]});case"Unpack":{let n=v("axis",r,t,e),s=v("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=v("reps",r,t,e);return[o.tile(v("x",r,t,e),n)]}case"Split":case"SplitV":{let n=v("axis",r,t,e),s=v("numOrSizeSplits",r,t,e),a=v("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=v("indices",r,t,e),s=v("values",r,t,e),a=v("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=v("x",r,t,e),s=v("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=v("sparseIndices",r,t,e),s=v("outputShape",r,t,e),a=v("sparseValues",r,t,e),i=v("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var m$=(r,t,e,o=Ft)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(v("indices",r,t,e),v("values",r,t,e),v("denseShape",r,t,e),v("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(v("inputIndices",r,t,e),v("inputShape",r,t,e),v("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(v("data",r,t,e),v("indices",r,t,e),v("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(v("data",r,t,e),v("indices",r,t,e),v("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var f$=(r,t,e,o=Ft)=>{switch(r.op){case"FFT":return[o.fft(v("x",r,t,e))];case"IFFT":return[o.ifft(v("x",r,t,e))];case"RFFT":return[o.rfft(v("x",r,t,e))];case"IRFFT":return[o.irfft(v("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var d$=(r,t,e,o=Ft)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(v("data",r,t,e),v("dataSplits",r,t,e),v("separator",r,t,e),v("nGramWidths",r,t,e),v("leftPad",r,t,e),v("rightPad",r,t,e),v("padWidth",r,t,e),v("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(v("input",r,t,e),v("delimiter",r,t,e),v("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(v("input",r,t,e),v("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var h$=(r,t,e,o=Ft)=>{switch(r.op){case"Cast":return[o.cast(v("x",r,t,e),v("dtype",r,t,e))];case"ExpandDims":{let n=v("axis",r,t,e);return[o.expandDims(v("x",r,t,e),n)]}case"Squeeze":{let n=v("axis",r,t,e);return[o.squeeze(v("x",r,t,e),n)]}case"Reshape":return[o.reshape(v("x",r,t,e),v("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(v("x",r,t,e),v("padding",r,t,e),v("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(v("x",r,t,e),v("padding",r,t,e),v("constantValue",r,t,e))];case"SpaceToBatchND":{let n=v("blockShape",r,t,e),s=v("paddings",r,t,e);return[o.spaceToBatchND(v("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=v("blockShape",r,t,e),s=v("crops",r,t,e);return[o.batchToSpaceND(v("x",r,t,e),n,s)]}case"DepthToSpace":{let n=v("blockSize",r,t,e),s=v("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(v("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(v("x",r,t,e),v("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(v("s0",r,t,e),v("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Uy(r,t,e,o,n=it){let s=((a,i,c)=>{switch(a.category){case"arithmetic":return n(()=>HE(a,i,c));case"basic_math":return n(()=>KE(a,i,c));case"control":return ZE(a,i,c);case"convolution":return n(()=>t$(a,i,c));case"creation":return n(()=>e$(a,i,c));case"dynamic":return r$(a,i,c);case"evaluation":return n(()=>o$(a,i,c));case"image":return n(()=>a$(a,i,c));case"graph":return n(()=>n$(a,i,c));case"logical":return n(()=>i$(a,i,c));case"matrices":return n(()=>c$(a,i,c));case"normalization":return n(()=>l$(a,i,c));case"reduction":return n(()=>u$(a,i,c));case"slice_join":return n(()=>p$(a,i,c));case"sparse":return n(()=>m$(a,i,c));case"spectral":return n(()=>f$(a,i,c));case"string":return n(()=>d$(a,i,c));case"transformation":return n(()=>h$(a,i,c));case"hash_table":return s$(a,i,c,o);case"custom":let l=bf(a.op);if(l&&l.customExecutor)return l.customExecutor(new Af(a,i,c));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var fu=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function Hy(r,t,e,o){let n=new Set,s=[],a=null,i=null,c=new Set,l=Object.keys(r).map(m=>Ae(m)[0]),u=[];o!=null&&(u=o.map(m=>Ae(m.name)[0]));let p=[...t];for(;p.length>0;){let m=p.pop();if((Ky(m)||lU(m)||uU(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&l.indexOf(m.name)===-1&&u.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{c.has(f.name)||(c.add(f.name),p.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function g$(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(u=>Ae(u)[0]).map(u=>r.nodes[u]),i=r.initNodes;a.forEach(u=>{o.has(u.name)&&s.push(u)}),r.weights.forEach(u=>{o.has(u.name)&&s.push(u)}),i?.forEach(u=>{o.has(u.name)&&s.push(u)});let c=new Set,l=[];for(;s.length>0;){let u=s.pop();c.add(u.name),t[u.name]||l.push(u),u.children.forEach(p=>{!c.has(p.name)&&o.has(p.name)&&p.inputs.every(m=>c.has(m.name))&&s.push(p)})}return l}var aU=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],iU=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],cU=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function Ky(r){return aU.indexOf(r.op)>=0}function lU(r){return iU.indexOf(r.op)>=0}function uU(r){return cU.indexOf(r.op)>=0}var du=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=Hy(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(l=>l.name),c=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${c}]. Missing the following inputs: [${n}]`)}return g$(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(p=>this.graph.nodes[Ae(p)[0]]),s=e.map(p=>Ae(p)[0]),a=s.map(p=>this.graph.nodes[p]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),c=this.compiledMap.get(i);c==null&&(c=this.compile(t,a),this.compiledMap.set(i,c));let l={},u={};return it(()=>{let p=new fu(this.weightMap,l,u,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(h=>{let[g,x]=Ae(h),b=[];b[x]=t[h],m[g]=b});let f=this.getFrozenTensorIds(m),d={};for(let h=0;h<c.length;h++){let g=c[h];if(!m[g.name]){let x=Uy(g,m,p,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${g.op}' returned a promise. Please use model.executeAsync() instead.`);m[g.name]=x,this.checkTensorForDisposal(g.name,g,m,p,f,s,d)}}return this.parent==null&&p.dispose(f),e.map(h=>ae(h,m,p))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(c=>{c!=null&&(i[c.id]=(i[c.id]||0)+e.children.length)}),e.inputs.forEach(c=>{if(c.category!=="control"){let l=zE(c.name,o,n);l?.forEach(u=>{if(u&&!u.kept&&!s.has(u.id)){let p=i[u.id];if(p===1){if(!this.keepTensorForDebug)u.dispose();else{let[m,f]=br(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=u:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=u)}delete i[u.id]}else p!=null&&i[u.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=D().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(u){console.warn(u.message)}this.resetIntermediateTensors();let a=new fu(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(u=>ae(u,this.tensorsMap,a)),c=i.map(u=>u.id),l=Object.keys(t).map(u=>t[u].id);return this.keepIds=new Set([...c,...l,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(C=>this.graph.nodes[Ae(C)[0]]),i=o.map(C=>Ae(C)[0]),c=i.map(C=>this.graph.nodes[C]);c.length===0&&(c=this._outputs);let{usedNodes:l,missingInputs:u,dynamicNode:p,syncInputs:m}=Hy(t,c,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(C=>({node:C,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(C=>{let[S,k]=Ae(C),$=[];$[k]=t[C],d[S]=$});let h={},g=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let C=this.processStack(a,f,e,d,x,g,i,h,l);await Promise.all(C)}p==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=c.filter(C=>!Ky(C)&&!ae(C.name,d,e)).map(C=>C.name);if(b.length>0){let C="";throw p!=null&&(C=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${u}]. ${C}`)}return d}processStack(t,e,o,n,s,a,i,c,l){let u=[];for(;e.length>0;){let p=e.pop();o.currentContext=p.contexts;let m="";if(p.node.op==="Enter"&&v("isConstant",p.node,n,o)&&([m]=br(p.node.name,o)),n[p.node.name]==null){let f=Uy(p.node,n,o,this._resourceManager);m||([m]=br(p.node.name,o));let d=o.currentContext;y.isPromise(f)?u.push(f.then(h=>(n[m]=h,o.currentContext=d,this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,l),h))):(n[m]=f,this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,l))}else this.processChildNodes(p.node,e,o,n,s,l)}return u}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[c]=br(i.name,o);s[c]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(l=>!!ae(l,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(l=>!!ae(l,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=Ae(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((c,l)=>a[l]===-1||a[l]===c);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=Ae(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=Ae(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Of=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var pU="?tfjs-format=file",mU="model.json",Pf=class{constructor(t,e={},o=Ji){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Of}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new du(mu.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=mu.Instance.transformGraph(t.modelInitializer);this.initializer=new du(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof kt?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof kt)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function Lf(r,t={},e=Ji){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=fU(r));let o=new Pf(r,t,e);return await o.load(),o}function fU(r){return r.endsWith("/")||(r=r+"/"),`${r}${mU}${pU}`}var Yy=function(r,t){return Yy=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,o){e.__proto__=o}||function(e,o){for(var n in o)o.hasOwnProperty(n)&&(e[n]=o[n])},Yy(r,t)};function F$(r,t){Yy(r,t);function e(){this.constructor=r}r.prototype=t===null?Object.create(t):(e.prototype=t.prototype,new e)}var oo=function(){return oo=Object.assign||function(t){for(var e,o=1,n=arguments.length;o<n;o++){e=arguments[o];for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&(t[s]=e[s])}return t},oo.apply(this,arguments)};function no(r,t,e,o){function n(s){return s instanceof e?s:new e(function(a){a(s)})}return new(e||(e=Promise))(function(s,a){function i(u){try{l(o.next(u))}catch(p){a(p)}}function c(u){try{l(o.throw(u))}catch(p){a(p)}}function l(u){u.done?s(u.value):n(u.value).then(i,c)}l((o=o.apply(r,t||[])).next())})}function so(r,t){var e={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},o,n,s,a;return a={next:i(0),throw:i(1),return:i(2)},typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function i(l){return function(u){return c([l,u])}}function c(l){if(o)throw new TypeError("Generator is already executing.");for(;e;)try{if(o=1,n&&(s=l[0]&2?n.return:l[0]?n.throw||((s=n.return)&&s.call(n),0):n.next)&&!(s=s.call(n,l[1])).done)return s;switch(n=0,s&&(l=[l[0]&2,s.value]),l[0]){case 0:case 1:s=l;break;case 4:return e.label++,{value:l[1],done:!1};case 5:e.label++,n=l[1],l=[0];continue;case 7:l=e.ops.pop(),e.trys.pop();continue;default:if(s=e.trys,!(s=s.length>0&&s[s.length-1])&&(l[0]===6||l[0]===2)){e=0;continue}if(l[0]===3&&(!s||l[1]>s[0]&&l[1]<s[3])){e.label=l[1];break}if(l[0]===6&&e.label<s[1]){e.label=s[1],s=l;break}if(s&&e.label<s[2]){e.label=s[2],e.ops.push(l);break}s[2]&&e.ops.pop(),e.trys.pop();continue}l=t.call(r,e)}catch(u){l=[6,u],n=0}finally{o=s=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function _$(r){var t=r.shape[2],e=dl(r,2),o=P(e,[-1]);return Pn(o,t)}function hU(r,t){return q(r,t)}function Mf(r,t){return it(function(){return ht(qr(r,st(t)),"int32")})}function gU(r,t){var e=t.shape,o=e[0],n=e[1],s=e[2];return it(function(){var a=_$(t),i=De(lr(0,s,1,"int32"),1),c=ht(vt(a,i),"int32"),l=P(c,[o,n]),u=et(l,st(1,"int32"));return ct(hU(u,r),st(1,"int32"))})}function xU(r){var t=r.shape,e=t[0],o=t[1],n=t[2];return it(function(){var s=_$(r),a=De(lr(0,n,1,"int32"),1),i=ht(vt(s,a),"int32");return P(i,[e,o])})}var D$=(function(){function r(t,e){this.model=t,this.outputStride=e;var o=this.model.inputs[0].shape;y.assert(o[1]===-1&&o[2]===-1,function(){return"Input shape [".concat(o[1],", ").concat(o[2],"] ")+"must both be equal to or -1"})}return r.prototype.predict=function(t){var e=this;return it(function(){var o=e.preprocessInput(ht(t,"float32")),n=De(o,0),s=e.model.predict(n),a=s.map(function(c){return Ue(c,[0])}),i=e.nameOutputResults(a);return{heatmapScores:Ge(i.heatmap),offsets:i.offsets,displacementFwd:i.displacementFwd,displacementBwd:i.displacementBwd,segmentation:i.segmentation,partHeatmaps:i.partHeatmaps,longOffsets:i.longOffsets,partOffsets:i.partOffsets}})},r.prototype.dispose=function(){this.model.dispose()},r})();var yU=(function(r){F$(t,r);function t(){return r!==null&&r.apply(this,arguments)||this}return t.prototype.preprocessInput=function(e){return it(function(){return ct(yt(e,127.5),1)})},t.prototype.nameOutputResults=function(e){var o=e[0],n=e[1],s=e[2],a=e[3],i=e[4],c=e[5],l=e[6],u=e[7];return{offsets:o,segmentation:n,partHeatmaps:s,longOffsets:a,heatmap:i,displacementFwd:c,displacementBwd:l,partOffsets:u}},t})(D$);var Xf=["nose","leftEye","rightEye","leftEar","rightEar","leftShoulder","rightShoulder","leftElbow","rightElbow","leftWrist","rightWrist","leftHip","rightHip","leftKnee","rightKnee","leftAnkle","rightAnkle"],Or=Xf.length,qf=Xf.reduce(function(r,t,e){return r[t]=e,r},{}),bU=[["leftHip","leftShoulder"],["leftElbow","leftShoulder"],["leftElbow","leftWrist"],["leftHip","leftKnee"],["leftKnee","leftAnkle"],["rightHip","rightShoulder"],["rightElbow","rightShoulder"],["rightElbow","rightWrist"],["rightHip","rightKnee"],["rightKnee","rightAnkle"],["leftShoulder","rightShoulder"],["leftHip","rightHip"]],vU=[["nose","leftEye"],["leftEye","leftEar"],["nose","rightEye"],["rightEye","rightEar"],["nose","leftShoulder"],["leftShoulder","leftElbow"],["leftElbow","leftWrist"],["leftShoulder","leftHip"],["leftHip","leftKnee"],["leftKnee","leftAnkle"],["nose","rightShoulder"],["rightShoulder","rightElbow"],["rightElbow","rightWrist"],["rightShoulder","rightHip"],["rightHip","rightKnee"],["rightKnee","rightAnkle"]];bU.map(function(r){var t=r[0],e=r[1];return[qf[t],qf[e]]});function Qy(r,t,e){var o=r[0],n=r[1],s=t[0],a=t[1],i=e.top,c=e.bottom,l=e.left,u=e.right,p=s/(i+c+o),m=a/(l+u+n);return[m,p]}function O$(r,t,e,o){return{y:o.get(r,t,e),x:o.get(r,t,e+Or)}}function P$(r,t,e){var o=r.heatmapY,n=r.heatmapX,s=r.id,a=O$(o,n,s,e),i=a.y,c=a.x;return{x:r.heatmapX*t+c,y:r.heatmapY*t+i}}function x$(r,t,e){return r<t?t:r>e?e:r}function wU(r,t,e,o){var n=e-r,s=o-t;return n*n+s*s}function y$(r,t){return{x:r.x+t.x,y:r.y+t.y}}function CU(r,t,e){e===void 0&&(e=.3);for(var o=0,n=0,s=0;s<r.length;s++)t.keypoints[s].score>e&&(n+=1,o+=Math.pow(r[s].x-t.keypoints[s].position.x,2)+Math.pow(r[s].y-t.keypoints[s].position.y,2));return n===0?o=1/0:o=o/n,o}function SU(r,t,e,o){var n=t[0],s=t[1],a=e[0],i=e[1],c=Math.round(((n+r.y+1)*i-1)/o),l=Math.round(((s+r.x+1)*a-1)/o);return{x:l,y:c}}function TU(r,t,e,o,n,s,a){for(var i=a[0],c=a[1],l=e(r),u=l.y*o+l.x,p=n[Or*(2*u)+t],m=n[Or*(2*u+1)+t],f=r.y+p,d=r.x+m,h=0;h<s;h++){f=Math.min(f,i-1),d=Math.min(d,c-1);var g=e({x:d,y:f}),x=g.y*o+g.x;p=n[Or*(2*x)+t],m=n[Or*(2*x+1)+t],f=f+p,d=d+m}return{x:d,y:f}}function L$(r,t,e,o,n,s,a,i,c,l){for(var u=n[0],p=n[1],m=s[0],f=s[1],d=i[0],h=i[1],g=[],x=function(A){return SU(A,[u,p],[m,f],c)},b=0;b<o;b++){var C=TU(r,b,x,a,t,l,[d,h]);g.push(C)}for(var S=-1,k=1/0,$=0;$<e.length;$++){var R=CU(g,e[$]);R<k&&(S=$,k=R)}return S}function M$(r,t){var e=r[0],o=r[1],n=Math.round((o-1)/t+1),s=Math.round((e-1)/t+1);return[n,s]}function NU(r,t,e,o,n,s,a,i,c,l){var u=a[0],p=a[1];l===void 0&&(l=5);for(var m=e.map(function(A){return new Uint8Array(o*n).fill(0)}),f=i.top,d=i.left,h=Qy([o,n],[u,p],i),g=h[0],x=h[1],b=M$([u,p],s)[0],C=0;C<o;C+=1)for(var S=0;S<n;S+=1){var k=C*n+S,$=r[k];if($===1){var R=L$({x:S,y:C},t,e,l,[f,d],[g,x],b,[o,n],s,c);R>=0&&(m[R][k]=1)}}return m}function IU(r,t,e,o,n,s,a,i,c,l,u){var p=i[0],m=i[1];u===void 0&&(u=5);for(var f=o.map(function(F){return new Int32Array(n*s).fill(-1)}),d=c.top,h=c.left,g=Qy([n,s],[p,m],c),x=g[0],b=g[1],C=M$([p,m],a)[0],S=0;S<n;S+=1)for(var k=0;k<s;k+=1){var $=S*s+k,R=r[$];if(R===1){var A=L$({x:k,y:S},t,o,u,[d,h],[x,b],C,[n,s],a,l);A>=0&&(f[A][$]=e[$])}}return f}function B$(r,t,e,o,n,s,a,i,c,l,u){for(var p=a[0],m=a[1],f=r.shape,d=f[0],h=f[1],g=t.shape.slice(0,2),x=g[0],b=g[1],C=P(t,[x,b,2,Or]),S=new Float32Array(u*Or*3).fill(0),k=0;k<e.length;k++)for(var $=k*Or*3,R=e[k],A=0;A<Or;A++){var F=R.keypoints[A],_=$+A*3;S[_]=F.score,S[_+1]=F.position.y,S[_+2]=F.position.x}var O=Qy([o,n],[p,m],i),L=O[0],M=O[1],V=pe(S,[u,Or,3]),B=i.top,W=i.left,U={variableNames:["segmentation","longOffsets","poses"],outputShape:[d,h],userCode:`
    int convertToPositionInOutput(int pos, int pad, float scale, int stride) {
      return round(((float(pos + pad) + 1.0) * scale - 1.0) / float(stride));
    }

    float convertToPositionInOutputFloat(
        int pos, int pad, float scale, int stride) {
      return ((float(pos + pad) + 1.0) * scale - 1.0) / float(stride);
    }

    float dist(float x1, float y1, float x2, float y2) {
      return pow(x1 - x2, 2.0) + pow(y1 - y2, 2.0);
    }

    float sampleLongOffsets(float h, float w, int d, int k) {
      float fh = fract(h);
      float fw = fract(w);
      int clH = int(ceil(h));
      int clW = int(ceil(w));
      int flH = int(floor(h));
      int flW = int(floor(w));
      float o11 = getLongOffsets(flH, flW, d, k);
      float o12 = getLongOffsets(flH, clW, d, k);
      float o21 = getLongOffsets(clH, flW, d, k);
      float o22 = getLongOffsets(clH, clW, d, k);
      float o1 = mix(o11, o12, fw);
      float o2 = mix(o21, o22, fw);
      return mix(o1, o2, fh);
    }

    int findNearestPose(int h, int w) {
      float prob = getSegmentation(h, w);
      if (prob < 1.0) {
        return -1;
      }

      // Done(Tyler): convert from output space h/w to strided space.
      float stridedH = convertToPositionInOutputFloat(
        h, `.concat(B,", ").concat(M,", ").concat(s,`);
      float stridedW = convertToPositionInOutputFloat(
        w, `).concat(W,", ").concat(L,", ").concat(s,`);

      float minDist = 1000000.0;
      int iMin = -1;
      for (int i = 0; i < `).concat(u,`; i++) {
        float curDistSum = 0.0;
        int numKpt = 0;
        for (int k = 0; k < `).concat(Or,`; k++) {
          float dy = sampleLongOffsets(stridedH, stridedW, 0, k);
          float dx = sampleLongOffsets(stridedH, stridedW, 1, k);

          float y = float(h) + dy;
          float x = float(w) + dx;

          for (int s = 0; s < `).concat(c,`; s++) {
            int yRounded = round(min(y, float(`).concat(o-1,`)));
            int xRounded = round(min(x, float(`).concat(n-1,`)));

            float yStrided = convertToPositionInOutputFloat(
              yRounded, `).concat(B,", ").concat(M,", ").concat(s,`);
            float xStrided = convertToPositionInOutputFloat(
              xRounded, `).concat(W,", ").concat(L,", ").concat(s,`);

            float dy = sampleLongOffsets(yStrided, xStrided, 0, k);
            float dx = sampleLongOffsets(yStrided, xStrided, 1, k);

            y = y + dy;
            x = x + dx;
          }

          float poseScore = getPoses(i, k, 0);
          float poseY = getPoses(i, k, 1);
          float poseX = getPoses(i, k, 2);
          if (poseScore > `).concat(l,`) {
            numKpt = numKpt + 1;
            curDistSum = curDistSum + dist(x, y, poseX, poseY);
          }
        }
        if (numKpt > 0 && curDistSum / float(numKpt) < minDist) {
          minDist = curDistSum / float(numKpt);
          iMin = i;
        }
      }
      return iMin;
    }

    void main() {
        ivec2 coords = getOutputCoords();
        int nearestPose = findNearestPose(coords[0], coords[1]);
        setOutput(float(nearestPose));
      }
  `)},z=Vd();return z.compileAndRun(U,[r,C,V])}function kU(r,t){return it(function(){return ht(Ln(r,st(t)),"int32")})}function EU(r,t,e){return it(function(){return ct(q(ht(Ln(r,st(e)),"int32"),et(t,1)),1)})}function V$(){return Bd()==="webgl"}function $U(r,t,e,o,n,s,a,i,c,l,u,p){var m=a[0],f=a[1];return c===void 0&&(c=.2),l===void 0&&(l=8),u===void 0&&(u=.3),p===void 0&&(p=10),no(this,void 0,void 0,function(){var d,h,g,x,b;return so(this,function(C){switch(C.label){case 0:return d=e.filter(function(S){return S.score>=c}),V$()?(g=it(function(){var S=B$(r,t,d,o,n,s,[m,f],i,l,u,p),k=ze().makeTensorFromDataId(S.dataId,S.shape,S.dtype);return d.map(function($,R){return kU(k,R)})}),[4,Promise.all(g.map(function(S){return S.data()}))]):[3,2];case 1:return h=C.sent(),g.forEach(function(S){return S.dispose()}),[3,5];case 2:return[4,r.data()];case 3:return x=C.sent(),[4,t.data()];case 4:b=C.sent(),h=NU(x,b,d,o,n,s,[m,f],i,l),C.label=5;case 5:return[2,h.map(function(S,k){return{data:S,pose:d[k],width:n,height:o}})]}})})}function RU(r,t,e,o,n,s,a,i,c,l,u,p,m){var f=i[0],d=i[1];return l===void 0&&(l=.2),u===void 0&&(u=8),p===void 0&&(p=.3),m===void 0&&(m=10),no(this,void 0,void 0,function(){var h,g,x,b,C,S;return so(this,function(k){switch(k.label){case 0:return h=o.filter(function($){return $.score>=l}),V$()?(x=it(function(){var $=B$(r,t,h,n,s,a,[f,d],c,u,p,m),R=ze().makeTensorFromDataId($.dataId,$.shape,$.dtype);return h.map(function(A,F){return EU(R,e,F)})}),[4,Promise.all(x.map(function($){return $.data()}))]):[3,2];case 1:return g=k.sent(),x.forEach(function($){return $.dispose()}),[3,6];case 2:return[4,r.data()];case 3:return b=k.sent(),[4,t.data()];case 4:return C=k.sent(),[4,e.data()];case 5:S=k.sent(),g=IU(b,C,S,h,n,s,a,[f,d],c,u),k.label=6;case 6:return[2,g.map(function($,R){return{pose:h[R],data:$,height:n,width:s}})]}})})}function qy(r){return Math.floor(r/2)}var AU=(function(){function r(t,e){this.priorityQueue=new Array(t),this.numberOfElements=-1,this.getElementValue=e}return r.prototype.enqueue=function(t){this.priorityQueue[++this.numberOfElements]=t,this.swim(this.numberOfElements)},r.prototype.dequeue=function(){var t=this.priorityQueue[0];return this.exchange(0,this.numberOfElements--),this.sink(0),this.priorityQueue[this.numberOfElements+1]=null,t},r.prototype.empty=function(){return this.numberOfElements===-1},r.prototype.size=function(){return this.numberOfElements+1},r.prototype.all=function(){return this.priorityQueue.slice(0,this.numberOfElements+1)},r.prototype.max=function(){return this.priorityQueue[0]},r.prototype.swim=function(t){for(;t>0&&this.less(qy(t),t);)this.exchange(t,qy(t)),t=qy(t)},r.prototype.sink=function(t){for(;2*t<=this.numberOfElements;){var e=2*t;if(e<this.numberOfElements&&this.less(e,e+1)&&e++,!this.less(t,e))break;this.exchange(t,e),t=e}},r.prototype.getValueAt=function(t){return this.getElementValue(this.priorityQueue[t])},r.prototype.less=function(t,e){return this.getValueAt(t)<this.getValueAt(e)},r.prototype.exchange=function(t,e){var o=this.priorityQueue[t];this.priorityQueue[t]=this.priorityQueue[e],this.priorityQueue[e]=o},r})();function FU(r,t,e,o,n,s){for(var a=s.shape,i=a[0],c=a[1],l=!0,u=Math.max(e-n,0),p=Math.min(e+n+1,i),m=u;m<p;++m){for(var f=Math.max(o-n,0),d=Math.min(o+n+1,c),h=f;h<d;++h)if(s.get(m,h,r)>t){l=!1;break}if(!l)break}return l}function _U(r,t,e){for(var o=e.shape,n=o[0],s=o[1],a=o[2],i=new AU(n*s*a,function(m){var f=m.score;return f}),c=0;c<n;++c)for(var l=0;l<s;++l)for(var u=0;u<a;++u){var p=e.get(c,l,u);p<r||FU(u,p,c,l,t,e)&&i.enqueue({score:p,part:{heatmapY:c,heatmapX:l,id:u}})}return i}var z$=vU.map(function(r){var t=r[0],e=r[1];return[qf[t],qf[e]]}),Xy=z$.map(function(r){var t=r[1];return t}),b$=z$.map(function(r){var t=r[0];return t});function DU(r,t,e){var o=e.shape[2]/2;return{y:e.get(t.y,t.x,r),x:e.get(t.y,t.x,o+r)}}function jy(r,t,e,o){return{y:x$(Math.round(r.y/t),0,e-1),x:x$(Math.round(r.x/t),0,o-1)}}function v$(r,t,e,o,n,s,a,i){i===void 0&&(i=2);for(var c=o.shape,l=c[0],u=c[1],p=jy(t.position,s,l,u),m=DU(r,p,a),f=y$(t.position,m),d=f,h=0;h<i;h++){var g=jy(d,s,l,u),x=O$(g.y,g.x,e,n);d=y$({x:g.x*s,y:g.y*s},{x:x.x,y:x.y})}var b=jy(d,s,l,u),C=o.get(b.y,b.x,e);return{position:d,part:Xf[e],score:C}}function OU(r,t,e,o,n,s){var a=t.shape[2],i=Xy.length,c=new Array(a),l=r.part,u=r.score,p=P$(l,o,e);c[l.id]={score:u,part:Xf[l.id],position:p};for(var m=i-1;m>=0;--m){var f=Xy[m],d=b$[m];c[f]&&!c[d]&&(c[d]=v$(m,c[f],d,t,e,o,s))}for(var m=0;m<i;++m){var f=b$[m],d=Xy[m];c[f]&&!c[d]&&(c[d]=v$(m,c[f],d,t,e,o,n))}return c}function W$(r,t,e,o){var n=e.x,s=e.y;return r.some(function(a){var i=a.keypoints,c=i[o].position;return wU(s,n,c.y,c.x)<=t})}function PU(r,t,e){var o=e.reduce(function(n,s,a){var i=s.position,c=s.score;return W$(r,t,i,a)||(n+=c),n},0);return o/=e.length}var LU=1;function Bf(r,t,e,o,n,s,a,i){a===void 0&&(a=.5),i===void 0&&(i=20);for(var c=[],l=_U(a,LU,r),u=i*i;c.length<s&&!l.empty();){var p=l.dequeue(),m=P$(p.part,n,t);if(!W$(c,u,m,p.part.id)){var f=OU(p,r,t,n,e,o),d=PU(c,u,f);c.push({keypoints:f,score:d})}}return c}var MU=[-123.15,-115.9,-103.06],BU=(function(r){F$(t,r);function t(){return r!==null&&r.apply(this,arguments)||this}return t.prototype.preprocessInput=function(e){return et(e,MU)},t.prototype.nameOutputResults=function(e){var o=e[0],n=e[1],s=e[2],a=e[3],i=e[4],c=e[5],l=e[6],u=e[7];return{offsets:i,segmentation:l,partHeatmaps:c,longOffsets:a,heatmap:s,displacementFwd:n,displacementBwd:o,partOffsets:u}},t})(D$);var w$="https://storage.googleapis.com/tfjs-models/savedmodel/bodypix/resnet50/",C$="https://storage.googleapis.com/tfjs-models/savedmodel/bodypix/mobilenet/";function VU(r,t){var e="model-stride".concat(r,".json");return t===4?w$+"float/"+e:w$+"quant".concat(t,"/")+e}function zU(r,t,e){var o={1:"100",.75:"075",.5:"050"},n="model-stride".concat(r,".json");return e===4?C$+"float/".concat(o[t],"/")+n:C$+"quant".concat(e,"/").concat(o[t],"/")+n}var _c;function WU(r){if("offsetHeight"in r&&r.offsetHeight!==0&&"offsetWidth"in r&&r.offsetWidth!==0)return[r.offsetHeight,r.offsetWidth];if(r.height!=null&&r.width!=null)return[r.height,r.width];throw new Error("HTMLImageElement must have height and width attributes set.")}function GU(r){return r.hasAttribute("height")&&r.hasAttribute("width")?[r.height,r.width]:[r.videoHeight,r.videoWidth]}function hu(r){if(typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas||typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)return WU(r);if(typeof ImageData<"u"&&r instanceof ImageData)return[r.height,r.width];if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)return GU(r);if(r instanceof kt)return[r.shape[0],r.shape[1]];throw new Error("error: Unknown input type: ".concat(r,"."))}function UU(r,t){return(r-1)%t===0}function S$(r,t){return UU(r,t)?r:Math.floor(r/t)*t+1}var gu={low:"low",medium:"medium",high:"high",full:"full"},HU=(_c={},_c[gu.low]=.25,_c[gu.medium]=.5,_c[gu.high]=.75,_c[gu.full]=1,_c),T$=.1,N$=2;function KU(r){if(typeof r=="string"){var t=HU[r];return y.assert(typeof t=="number",function(){return"string value of inputResolution must be one of ".concat(Object.values(gu).join(",")," but was ").concat(r,".")}),t}else return y.assert(typeof r=="number"&&r<=N$&&r>=T$,function(){return"inputResolution must be a string or number between ".concat(T$," and ").concat(N$,", but ")+"was ".concat(r)}),r}function Vf(r,t,e){var o=e[0],n=e[1],s=KU(r);return[S$(o*s,t),S$(n*s,t)]}function qU(r){return r instanceof kt?r:pl.fromPixels(r)}function Dc(r,t,e,o,n){var s=t[0],a=t[1],i=e[0],c=e[1],l=o[0],u=l[0],p=l[1],m=o[1],f=m[0],d=m[1];return n===void 0&&(n=!1),it(function(){var h=sc.resizeBilinear(r,[i,c],!0);return n&&(h=Ge(h)),XU(h,[s,a],[[u,p],[f,d]])})}function XU(r,t,e){var o=t[0],n=t[1],s=e[0],a=s[0],i=s[1],c=e[1],l=c[0],u=c[1];return it(function(){var p=De(r);return Ue(sc.cropAndResize(p,[[a/(o+a+i-1),l/(n+l+u-1),(a+o-1)/(o+a+i-1),(l+n-1)/(n+l+u-1)]],[0],[o,n]),[0])})}function zf(r,t){var e=t[0],o=t[1],n=hu(r),s=n[0],a=n[1],i=o/e,c=a/s,l=[0,0,0,0],u=l[0],p=l[1],m=l[2],f=l[3];c<i?(u=0,p=0,m=Math.round(.5*(i*s-a)),f=Math.round(.5*(i*s-a))):(u=Math.round(.5*(1/i*a-s)),p=Math.round(.5*(1/i*a-s)),m=0,f=0);var d=it(function(){var h=qU(r);return h=_l(h,[[u,p],[m,f],[0,0]]),sc.resizeBilinear(h,[e,o])});return{resized:d,padding:{top:u,left:m,right:f,bottom:p}}}function Wf(r){return no(this,void 0,void 0,function(){return so(this,function(t){return[2,Promise.all(r.map(function(e){return e.buffer()}))]})})}function jU(r,t,e,o,n){return o===void 0&&(o=0),n===void 0&&(n=0),{score:r.score,keypoints:r.keypoints.map(function(s){var a=s.score,i=s.part,c=s.position;return{score:a,part:i,position:{x:c.x*e+n,y:c.y*t+o}}})}}function YU(r,t,e,o,n){return o===void 0&&(o=0),n===void 0&&(n=0),e===1&&t===1&&o===0&&n===0?r:r.map(function(s){return jU(s,t,e,o,n)})}function QU(r,t){return{score:r.score,keypoints:r.keypoints.map(function(e){var o=e.score,n=e.part,s=e.position;return{score:o,part:n,position:{x:t-1-s.x,y:s.y}}})}}function ZU(r,t){return t<=0?r:r.map(function(e){return QU(e,t)})}function Gf(r,t,e,o,n){var s=t[0],a=t[1],i=e[0],c=e[1],l=(s+o.top+o.bottom)/i,u=(a+o.left+o.right)/c,p=YU(r,l,u,-o.top,-o.left);return n?ZU(p,a):p}var Oc=!0,Uf=!1,G$={architecture:"MobileNetV1",outputStride:16,quantBytes:4,multiplier:.75},I$=["MobileNetV1","ResNet50"],k$={MobileNetV1:[8,16,32],ResNet50:[32,16]},E$={MobileNetV1:[.5,.75,1],ResNet50:[1]},$$=[1,2,4];function JU(r){if(r=r||G$,r.architecture==null&&(r.architecture="MobileNetV1"),I$.indexOf(r.architecture)<0)throw new Error("Invalid architecture ".concat(r.architecture,". ")+"Should be one of ".concat(I$));if(r.outputStride==null&&(r.outputStride=16),k$[r.architecture].indexOf(r.outputStride)<0)throw new Error("Invalid outputStride ".concat(r.outputStride,". ")+"Should be one of ".concat(k$[r.architecture]," ")+"for architecture ".concat(r.architecture,"."));if(r.multiplier==null&&(r.multiplier=1),E$[r.architecture].indexOf(r.multiplier)<0)throw new Error("Invalid multiplier ".concat(r.multiplier,". ")+"Should be one of ".concat(E$[r.architecture]," ")+"for architecture ".concat(r.architecture,"."));if(r.quantBytes==null&&(r.quantBytes=4),$$.indexOf(r.quantBytes)<0)throw new Error("Invalid quantBytes ".concat(r.quantBytes,". ")+"Should be one of ".concat($$," ")+"for architecture ".concat(r.architecture,"."));return r}var Hf={flipHorizontal:!1,internalResolution:"medium",segmentationThreshold:.7,maxDetections:10,scoreThreshold:.4,nmsRadius:20},Kf={flipHorizontal:!1,internalResolution:"medium",segmentationThreshold:.7,maxDetections:10,scoreThreshold:.4,nmsRadius:20,minKeypointScore:.3,refineSteps:10};function R$(r){var t=r.segmentationThreshold,e=r.maxDetections,o=r.scoreThreshold,n=r.nmsRadius;if(t<0||t>1)throw new Error("segmentationThreshold ".concat(t,". ")+"Should be in range [0.0, 1.0]");if(e<=0)throw new Error("Invalid maxDetections ".concat(e,". ")+"Should be > 0");if(o<0||o>1)throw new Error("Invalid scoreThreshold ".concat(o,". ")+"Should be in range [0.0, 1.0]");if(n<=0)throw new Error("Invalid nmsRadius ".concat(n,"."))}function A$(r){var t=r.segmentationThreshold,e=r.maxDetections,o=r.scoreThreshold,n=r.nmsRadius,s=r.minKeypointScore,a=r.refineSteps;if(t<0||t>1)throw new Error("segmentationThreshold ".concat(t,". ")+"Should be in range [0.0, 1.0]");if(e<=0)throw new Error("Invalid maxDetections ".concat(e,". ")+"Should be > 0");if(o<0||o>1)throw new Error("Invalid scoreThreshold ".concat(o,". ")+"Should be in range [0.0, 1.0]");if(n<=0)throw new Error("Invalid nmsRadius ".concat(n,"."));if(s<0||s>1)throw new Error("Invalid minKeypointScore ".concat(s,".")+"Should be in range [0.0, 1.0]");if(a<=0||a>20)throw new Error("Invalid refineSteps ".concat(a,".")+"Should be in range [1, 20]")}var U$=(function(){function r(t){this.baseModel=t}return r.prototype.predictForPersonSegmentation=function(t){var e=this.baseModel.predict(t),o=e.segmentation,n=e.heatmapScores,s=e.offsets,a=e.displacementFwd,i=e.displacementBwd;return{segmentLogits:o,heatmapScores:n,offsets:s,displacementFwd:a,displacementBwd:i}},r.prototype.predictForPersonSegmentationAndPart=function(t){var e=this.baseModel.predict(t),o=e.segmentation,n=e.partHeatmaps,s=e.heatmapScores,a=e.offsets,i=e.displacementFwd,c=e.displacementBwd;return{segmentLogits:o,partHeatmapLogits:n,heatmapScores:s,offsets:a,displacementFwd:i,displacementBwd:c}},r.prototype.predictForMultiPersonInstanceSegmentationAndPart=function(t){var e=this.baseModel.predict(t),o=e.segmentation,n=e.longOffsets,s=e.heatmapScores,a=e.offsets,i=e.displacementFwd,c=e.displacementBwd,l=e.partHeatmaps;return{segmentLogits:o,longOffsets:n,heatmapScores:s,offsets:a,displacementFwd:i,displacementBwd:c,partHeatmaps:l}},r.prototype.segmentPersonActivation=function(t,e,o){var n=this;o===void 0&&(o=.5);var s=hu(t),a=s[0],i=s[1],c=Vf(e,this.baseModel.outputStride,[a,i]),l=zf(t,c),u=l.resized,p=l.padding,m=it(function(){var b=n.predictForPersonSegmentation(u),C=b.segmentLogits,S=b.heatmapScores,k=b.offsets,$=b.displacementFwd,R=b.displacementBwd,A=u.shape,F=A[0],_=A[1],O=Dc(C,[a,i],[F,_],[[p.top,p.bottom],[p.left,p.right]],Oc);return{segmentation:Mf(Ue(O),o),heatmapScores:S,offsets:k,displacementFwd:$,displacementBwd:R}}),f=m.segmentation,d=m.heatmapScores,h=m.offsets,g=m.displacementFwd,x=m.displacementBwd;return u.dispose(),{segmentation:f,heatmapScores:d,offsets:h,displacementFwd:g,displacementBwd:x,padding:p,internalResolutionHeightAndWidth:c}},r.prototype.segmentPerson=function(t,e){return e===void 0&&(e=Hf),no(this,void 0,void 0,function(){var o,n,s,a,i,c,l,u,p,m,f,d,h,g,x,b,C,S;return so(this,function(k){switch(k.label){case 0:return e=oo(oo({},Hf),e),R$(e),o=this.segmentPersonActivation(t,e.internalResolution,e.segmentationThreshold),n=o.segmentation,s=o.heatmapScores,a=o.offsets,i=o.displacementFwd,c=o.displacementBwd,l=o.padding,u=o.internalResolutionHeightAndWidth,p=n.shape,m=p[0],f=p[1],[4,n.data()];case 1:return d=k.sent(),n.dispose(),[4,Wf([s,a,i,c])];case 2:return h=k.sent(),g=h[0],x=h[1],b=h[2],C=h[3],S=Bf(g,x,b,C,this.baseModel.outputStride,e.maxDetections,e.scoreThreshold,e.nmsRadius),S=Gf(S,[m,f],u,l,Uf),s.dispose(),a.dispose(),i.dispose(),c.dispose(),[2,{height:m,width:f,data:d,allPoses:S}]}})})},r.prototype.segmentMultiPerson=function(t,e){return e===void 0&&(e=Kf),no(this,void 0,void 0,function(){var o,n,s,a,i,c,l,u,p,m,f,d,h,g,x,b,C,S,k,$,R,A=this;return so(this,function(F){switch(F.label){case 0:return e=oo(oo({},Kf),e),A$(e),o=hu(t),n=o[0],s=o[1],a=Vf(e.internalResolution,this.baseModel.outputStride,[n,s]),i=zf(t,a),c=i.resized,l=i.padding,u=it(function(){var _=A.predictForMultiPersonInstanceSegmentationAndPart(c),O=_.segmentLogits,L=_.longOffsets,M=_.heatmapScores,V=_.offsets,B=_.displacementFwd,W=_.displacementBwd,U=Dc(O,[n,s],a,[[l.top,l.bottom],[l.left,l.right]],Oc),z;z=L;var H=Mf(Ue(U),e.segmentationThreshold);return{segmentation:H,longOffsets:z,heatmapScoresRaw:M,offsetsRaw:V,displacementFwdRaw:B,displacementBwdRaw:W}}),p=u.segmentation,m=u.longOffsets,f=u.heatmapScoresRaw,d=u.offsetsRaw,h=u.displacementFwdRaw,g=u.displacementBwdRaw,[4,Wf([f,d,h,g])];case 1:return x=F.sent(),b=x[0],C=x[1],S=x[2],k=x[3],$=Bf(b,C,S,k,this.baseModel.outputStride,e.maxDetections,e.scoreThreshold,e.nmsRadius),$=Gf($,[n,s],a,l,Uf),[4,$U(p,m,$,n,s,this.baseModel.outputStride,a,l,e.scoreThreshold,e.refineSteps,e.minKeypointScore,e.maxDetections)];case 2:return R=F.sent(),c.dispose(),p.dispose(),m.dispose(),f.dispose(),d.dispose(),h.dispose(),g.dispose(),[2,R]}})})},r.prototype.segmentPersonPartsActivation=function(t,e,o){var n=this;o===void 0&&(o=.5);var s=hu(t),a=s[0],i=s[1],c=Vf(e,this.baseModel.outputStride,[a,i]),l=zf(t,c),u=l.resized,p=l.padding,m=it(function(){var b=n.predictForPersonSegmentationAndPart(u),C=b.segmentLogits,S=b.partHeatmapLogits,k=b.heatmapScores,$=b.offsets,R=b.displacementFwd,A=b.displacementBwd,F=u.shape,_=F[0],O=F[1],L=Dc(C,[a,i],[_,O],[[p.top,p.bottom],[p.left,p.right]],Oc),M=Dc(S,[a,i],[_,O],[[p.top,p.bottom],[p.left,p.right]],Oc),V=Mf(Ue(L),o);return{partSegmentation:gU(V,M),heatmapScores:k,offsets:$,displacementFwd:R,displacementBwd:A}}),f=m.partSegmentation,d=m.heatmapScores,h=m.offsets,g=m.displacementFwd,x=m.displacementBwd;return u.dispose(),{partSegmentation:f,heatmapScores:d,offsets:h,displacementFwd:g,displacementBwd:x,padding:p,internalResolutionHeightAndWidth:c}},r.prototype.segmentPersonParts=function(t,e){return e===void 0&&(e=Hf),no(this,void 0,void 0,function(){var o,n,s,a,i,c,l,u,p,m,f,d,h,g,x,b,C,S;return so(this,function(k){switch(k.label){case 0:return e=oo(oo({},Hf),e),R$(e),o=this.segmentPersonPartsActivation(t,e.internalResolution,e.segmentationThreshold),n=o.partSegmentation,s=o.heatmapScores,a=o.offsets,i=o.displacementFwd,c=o.displacementBwd,l=o.padding,u=o.internalResolutionHeightAndWidth,p=n.shape,m=p[0],f=p[1],[4,n.data()];case 1:return d=k.sent(),n.dispose(),[4,Wf([s,a,i,c])];case 2:return h=k.sent(),g=h[0],x=h[1],b=h[2],C=h[3],S=Bf(g,x,b,C,this.baseModel.outputStride,e.maxDetections,e.scoreThreshold,e.nmsRadius),S=Gf(S,[m,f],u,l,Uf),s.dispose(),a.dispose(),i.dispose(),c.dispose(),[2,{height:m,width:f,data:d,allPoses:S}]}})})},r.prototype.segmentMultiPersonParts=function(t,e){return e===void 0&&(e=Kf),no(this,void 0,void 0,function(){var o,n,s,a,i,c,l,u,p,m,f,d,h,g,x,b,C,S,k,$,R,A,F=this;return so(this,function(_){switch(_.label){case 0:return e=oo(oo({},Kf),e),A$(e),o=hu(t),n=o[0],s=o[1],a=Vf(e.internalResolution,this.baseModel.outputStride,[n,s]),i=zf(t,a),c=i.resized,l=i.padding,u=it(function(){var O=F.predictForMultiPersonInstanceSegmentationAndPart(c),L=O.segmentLogits,M=O.longOffsets,V=O.heatmapScores,B=O.offsets,W=O.displacementFwd,U=O.displacementBwd,z=O.partHeatmaps,H=Dc(L,[n,s],a,[[l.top,l.bottom],[l.left,l.right]],Oc),X=Dc(z,[n,s],a,[[l.top,l.bottom],[l.left,l.right]],Oc),j=M,Q=Mf(Ue(H),e.segmentationThreshold),Y=xU(X);return{segmentation:Q,longOffsets:j,heatmapScoresRaw:V,offsetsRaw:B,displacementFwdRaw:W,displacementBwdRaw:U,partSegmentation:Y}}),p=u.segmentation,m=u.longOffsets,f=u.heatmapScoresRaw,d=u.offsetsRaw,h=u.displacementFwdRaw,g=u.displacementBwdRaw,x=u.partSegmentation,[4,Wf([f,d,h,g])];case 1:return b=_.sent(),C=b[0],S=b[1],k=b[2],$=b[3],R=Bf(C,S,k,$,this.baseModel.outputStride,e.maxDetections,e.scoreThreshold,e.nmsRadius),R=Gf(R,[n,s],a,l,Uf),[4,RU(p,m,x,R,n,s,this.baseModel.outputStride,a,l,e.scoreThreshold,e.refineSteps,e.minKeypointScore,e.maxDetections)];case 2:return A=_.sent(),c.dispose(),p.dispose(),m.dispose(),f.dispose(),d.dispose(),h.dispose(),g.dispose(),x.dispose(),[2,A]}})})},r.prototype.dispose=function(){this.baseModel.dispose()},r})();function tH(r){return no(this,void 0,void 0,function(){var t,e,o,n,s,a;return so(this,function(i){switch(i.label){case 0:if(t=r.outputStride,e=r.quantBytes,o=r.multiplier,pi==null)throw new Error(`Cannot find TensorFlow.js. If you are using a <script> tag, please also include @tensorflow/tfjs on the page before using this
        model.`);return n=zU(t,o,e),[4,Lf(r.modelUrl||n)];case 1:return s=i.sent(),a=new yU(s,t),[2,new U$(a)]}})})}function eH(r){return no(this,void 0,void 0,function(){var t,e,o,n,s;return so(this,function(a){switch(a.label){case 0:if(t=r.outputStride,e=r.quantBytes,pi==null)throw new Error(`Cannot find TensorFlow.js. If you are using a <script> tag, please also include @tensorflow/tfjs on the page before using this
        model.`);return o=VU(t,e),[4,Lf(r.modelUrl||o)];case 1:return n=a.sent(),s=new BU(n,t),[2,new U$(s)]}})})}function rH(r){return r===void 0&&(r=G$),no(this,void 0,void 0,function(){return so(this,function(t){return r=JU(r),r.architecture==="ResNet50"?[2,eH(r)]:r.architecture==="MobileNetV1"?[2,tH(r)]:[2,null]})})}export{rH as load,pi as tf};
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/add_n.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/basic_lstm_cell.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/diag.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/multinomial.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/rand.js:
@tensorflow/tfjs-core/dist/ops/random_gamma.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/reverse_1d.js:
@tensorflow/tfjs-core/dist/ops/reverse_2d.js:
@tensorflow/tfjs-core/dist/ops/reverse_3d.js:
@tensorflow/tfjs-core/dist/ops/reverse_4d.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/where_async.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/loss_ops_utils.js:
@tensorflow/tfjs-core/dist/ops/losses/absolute_difference.js:
@tensorflow/tfjs-core/dist/ops/losses/huber_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/log_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/mean_squared_error.js:
@tensorflow/tfjs-core/dist/ops/losses/sigmoid_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/losses/softmax_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-cpu/dist/base.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fused_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/All.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Any.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-cpu/dist/utils/pool_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fft_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Min.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Select.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-cpu/dist/index.js:
@tensorflow/tfjs-core/dist/ops/ops_for_converter.js:
@tensorflow/tfjs-converter/dist/executor/tensor_utils.js:
@tensorflow/tfjs-converter/dist/executor/tensor_list.js:
@tensorflow/tfjs-converter/dist/executor/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/executors/hash_table_executor.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/test_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/confusion_matrix.js:
@tensorflow/tfjs-core/dist/math.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/linspace.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/max_pool_with_argmax.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/tensor5d.js:
@tensorflow/tfjs-core/dist/ops/tensor6d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/boolean_mask.js:
@tensorflow/tfjs-core/dist/ops/moving_average.js:
@tensorflow/tfjs-core/dist/ops/scatter_nd.js:
@tensorflow/tfjs-core/dist/ops/sparse_to_dense.js:
@tensorflow/tfjs-core/dist/ops/gather_nd.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer_constructors.js:
@tensorflow/tfjs-core/dist/train.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
@tensorflow/tfjs-converter/dist/operations/executors/utils.js:
@tensorflow/tfjs-converter/dist/operations/operation_mapper.js:
@tensorflow/tfjs-converter/dist/operations/executors/arithmetic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/basic_math_executor.js:
@tensorflow/tfjs-converter/dist/executor/tensor_array.js:
@tensorflow/tfjs-converter/dist/operations/executors/control_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/convolution_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/creation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/dynamic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/evaluation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/graph_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/image_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/logical_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/matrices_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/normalization_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/reduction_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/slice_join_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/spectral_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/transformation_executor.js:
@tensorflow/tfjs-converter/dist/operations/operation_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_model.js:
@tensorflow/tfjs-converter/dist/index.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/signal_ops_util.js:
@tensorflow/tfjs-core/dist/ops/in_top_k.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/ops/signal/hamming_window.js:
@tensorflow/tfjs-core/dist/ops/signal/hann_window.js:
@tensorflow/tfjs-core/dist/ops/signal/frame.js:
@tensorflow/tfjs-core/dist/ops/signal/stft.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Square.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/register.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/node_value_impl.js:
@tensorflow/tfjs-converter/dist/executor/model_analysis.js:
@tensorflow-models/body-pix/dist/body-pix.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_args.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/meshgrid.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_mean.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/string/string_n_grams.js:
@tensorflow/tfjs-core/dist/ops/string/string_split.js:
@tensorflow/tfjs-core/dist/ops/string/string_to_hash_bucket_fast.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-cpu/dist/backend_cpu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transform.js:
@tensorflow/tfjs-converter/dist/flags.js:
@tensorflow/tfjs-converter/dist/operations/executors/sparse_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/string_executor.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/setdiff1d_async.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/version.js:
@tensorflow/tfjs-converter/dist/version.js:
@tensorflow-models/body-pix/dist/body-pix.esm.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/search_sorted.js:
@tensorflow/tfjs-core/dist/ops/lower_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_gather.js:
@tensorflow/tfjs-core/dist/ops/ragged_tensor_to_tensor.js:
@tensorflow/tfjs-core/dist/ops/random_standard_normal.js:
@tensorflow/tfjs-core/dist/ops/upper_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-converter/dist/operations/op_list/arithmetic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/basic_math.js:
@tensorflow/tfjs-converter/dist/operations/op_list/control.js:
@tensorflow/tfjs-converter/dist/operations/op_list/convolution.js:
@tensorflow/tfjs-converter/dist/operations/op_list/creation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/dynamic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/evaluation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/graph.js:
@tensorflow/tfjs-converter/dist/operations/op_list/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/op_list/image.js:
@tensorflow/tfjs-converter/dist/operations/op_list/logical.js:
@tensorflow/tfjs-converter/dist/operations/op_list/matrices.js:
@tensorflow/tfjs-converter/dist/operations/op_list/normalization.js:
@tensorflow/tfjs-converter/dist/operations/op_list/reduction.js:
@tensorflow/tfjs-converter/dist/operations/op_list/slice_join.js:
@tensorflow/tfjs-converter/dist/operations/op_list/sparse.js:
@tensorflow/tfjs-converter/dist/operations/op_list/spectral.js:
@tensorflow/tfjs-converter/dist/operations/op_list/string.js:
@tensorflow/tfjs-converter/dist/operations/op_list/transformation.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Round.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Step.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-converter/dist/data/compiled_api.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)

@tensorflow-models/body-pix/dist/body-pix.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (*! *****************************************************************************
  Copyright (c) Microsoft Corporation.
  
  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted.
  
  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
  REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
  AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
  INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
  LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
  PERFORMANCE OF THIS SOFTWARE.
  ***************************************************************************** *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)

@tensorflow-models/body-pix/dist/body-pix.esm.js:
  (**
   * @license
   * Copyright 2019 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow-models/body-pix/dist/body-pix.esm.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)
*/
