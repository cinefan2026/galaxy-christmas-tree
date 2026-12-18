(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wh="170",ng=0,Hu=1,ig=2,hp=1,sg=2,bi=3,ns=0,fn=1,Nn=2,Qi=0,cr=1,Ri=2,Wu=3,Xu=4,rg=5,_s=100,og=101,ag=102,lg=103,cg=104,hg=200,ug=201,dg=202,fg=203,dc=204,fc=205,pg=206,mg=207,gg=208,_g=209,vg=210,xg=211,yg=212,Mg=213,Sg=214,pc=0,mc=1,gc=2,mr=3,_c=4,vc=5,xc=6,yc=7,up=0,bg=1,Eg=2,Li=0,wg=1,Tg=2,Ag=3,Cg=4,Pg=5,Rg=6,Lg=7,dp=300,gr=301,_r=302,Mc=303,Sc=304,ja=306,bc=1e3,wi=1001,Ec=1002,Sn=1003,Ig=1004,Wo=1005,dn=1006,bl=1007,Ti=1008,li=1009,fp=1010,pp=1011,So=1012,Th=1013,Rs=1014,ri=1015,Ur=1016,Ah=1017,Ch=1018,vr=1020,mp=35902,gp=1021,_p=1022,kn=1023,vp=1024,xp=1025,hr=1026,xr=1027,yp=1028,Ph=1029,Mp=1030,Rh=1031,Lh=1033,Ta=33776,Aa=33777,Ca=33778,Pa=33779,wc=35840,Tc=35841,Ac=35842,Cc=35843,Pc=36196,Rc=37492,Lc=37496,Ic=37808,Dc=37809,Uc=37810,Fc=37811,Nc=37812,kc=37813,Bc=37814,Oc=37815,zc=37816,Gc=37817,Vc=37818,Hc=37819,Wc=37820,Xc=37821,Ra=36492,qc=36494,Yc=36495,Sp=36283,jc=36284,$c=36285,Kc=36286,Dg=3200,Ug=3201,Fg=0,Ng=1,Zi="",an="srgb",Fr="srgb-linear",$a="linear",se="srgb",zs=7680,qu=519,kg=512,Bg=513,Og=514,bp=515,zg=516,Gg=517,Vg=518,Hg=519,Yu=35044,Wg=35048,Ai="300 es",Ci=2e3,Na=2001;class Nr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ju=1234567;const po=Math.PI/180,bo=180/Math.PI;function kr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[e&255]+je[e>>8&255]+je[e>>16&255]+je[e>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[n&63|128]+je[n>>8&255]+"-"+je[n>>16&255]+je[n>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function Ih(e,t){return(e%t+t)%t}function Xg(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function qg(e,t,n){return e!==t?(n-e)/(t-e):0}function mo(e,t,n){return(1-n)*e+n*t}function Yg(e,t,n,i){return mo(e,t,1-Math.exp(-n*i))}function jg(e,t=1){return t-Math.abs(Ih(e,t*2)-t)}function $g(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Kg(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Zg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Jg(e,t){return e+Math.random()*(t-e)}function Qg(e){return e*(.5-Math.random())}function t1(e){e!==void 0&&(ju=e);let t=ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e1(e){return e*po}function n1(e){return e*bo}function i1(e){return(e&e-1)===0&&e!==0}function s1(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function r1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function o1(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*p,l*m,a*c);break;case"YXY":e.set(l*m,a*h,l*p,a*c);break;case"ZYZ":e.set(l*p,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const bs={DEG2RAD:po,RAD2DEG:bo,generateUUID:kr,clamp:ln,euclideanModulo:Ih,mapLinear:Xg,inverseLerp:qg,lerp:mo,damp:Yg,pingpong:jg,smoothstep:$g,smootherstep:Kg,randInt:Zg,randFloat:Jg,randFloatSpread:Qg,seededRandom:t1,degToRad:e1,radToDeg:n1,isPowerOfTwo:i1,ceilPowerOfTwo:s1,floorPowerOfTwo:r1,setQuaternionFromProperEuler:o1,normalize:nn,denormalize:sr};class Gt{constructor(t=0,n=0){Gt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,n,i,s,r,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],p=i[8],v=s[0],g=s[3],f=s[6],T=s[1],M=s[4],S=s[7],C=s[2],y=s[5],w=s[8];return r[0]=o*v+a*T+l*C,r[3]=o*g+a*M+l*y,r[6]=o*f+a*S+l*w,r[1]=c*v+h*T+u*C,r[4]=c*g+h*M+u*y,r[7]=c*f+h*S+u*w,r[2]=d*v+m*T+p*C,r[5]=d*g+m*M+p*y,r[8]=d*f+m*S+p*w,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,p=n*u+i*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*n-s*l)*v,t[5]=(s*r-a*n)*v,t[6]=m*v,t[7]=(i*l-c*n)*v,t[8]=(o*n-i*r)*v,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(El.makeScale(t,n)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,n){return this.premultiply(El.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const El=new kt;function Ep(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ka(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function a1(){const e=ka("canvas");return e.style.display="block",e}const $u={};function lo(e){e in $u||($u[e]=!0,console.warn(e))}function l1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function c1(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function h1(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===se&&(e.r=Ii(e.r),e.g=Ii(e.g),e.b=Ii(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===se&&(e.r=ur(e.r),e.g=ur(e.g),e.b=ur(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Zi?$a:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Ii(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ur(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Ku=[.64,.33,.3,.6,.15,.06],Zu=[.2126,.7152,.0722],Ju=[.3127,.329],Qu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Fr]:{primaries:Ku,whitePoint:Ju,transfer:$a,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:Zu,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Ku,whitePoint:Ju,transfer:se,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:Zu,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let Gs;class u1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=ka("canvas")),Gs.width=t.width,Gs.height=t.height;const i=Gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=ka("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ii(n[i]/255)*255):n[i]=Ii(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let d1=0;class wp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function wl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?u1.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f1=0;class Xe extends Nr{constructor(t=Xe.DEFAULT_IMAGE,n=Xe.DEFAULT_MAPPING,i=wi,s=wi,r=dn,o=Ti,a=kn,l=li,c=Xe.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=kr(),this.name="",this.source=new wp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bc:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bc:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=dp;Xe.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,n=0,i=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],p=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,S=(m+1)/2,C=(f+1)/2,y=(h+d)/4,w=(u+v)/4,P=(p+g)/4;return M>S&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=w/i):S>C?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=P/r),this.set(i,s,r,n),this}let T=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(u-v)/T,this.z=(d-h)/T,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p1 extends Nr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ce(0,0,t,n),this.scissorTest=!1,this.viewport=new Ce(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Xe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new wp(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends p1{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Tp extends Xe{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class m1 extends Xe{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ro{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],m=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=m,t[n+2]=p,t[n+3]=v;return}if(u!==v||l!==d||c!==m||h!==p){let g=1-a;const f=l*d+c*m+h*p+u*v,T=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const C=Math.sqrt(M),y=Math.atan2(C,f*T);g=Math.sin(g*y)/C,a=Math.sin(a*y)/C}const S=a*T;if(l=l*g+d*S,c=c*g+m*S,h=h*g+p*S,u=u*g+v*S,g===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[n]=a*p+h*u+l*m-c*d,t[n+1]=l*p+h*d+c*u-a*m,t[n+2]=c*p+h*m+a*d-l*u,t[n+3]=h*p-a*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"YZX":this._x=d*h*u+c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u-d*m*p;break;case"XZY":this._x=d*h*u-c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){const m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*s+n*this._y,this._z=m*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,n=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ed.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new U,ed=new Ro;class Lo{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Hn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Hn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Hn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),qo.subVectors(this.max,eo),Vs.subVectors(t.a,eo),Hs.subVectors(t.b,eo),Ws.subVectors(t.c,eo),zi.subVectors(Hs,Vs),Gi.subVectors(Ws,Hs),ls.subVectors(Vs,Ws);let n=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!Al(n,Vs,Hs,Ws,qo)||(n=[1,0,0,0,1,0,0,0,1],!Al(n,Vs,Hs,Ws,qo))?!1:(Yo.crossVectors(zi,Gi),n=[Yo.x,Yo.y,Yo.z],Al(n,Vs,Hs,Ws,qo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _i=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,Xo=new Lo,Vs=new U,Hs=new U,Ws=new U,zi=new U,Gi=new U,ls=new U,eo=new U,qo=new U,Yo=new U,cs=new U;function Al(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){cs.fromArray(e,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=n.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const g1=new Lo,no=new U,Cl=new U;class Ka{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):g1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);const n=no.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(Cl)),this.expandByPoint(no.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new U,Pl=new U,jo=new U,Vi=new U,Rl=new U,$o=new U,Ll=new U;class Za{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=vi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,n),vi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Pl.copy(t).add(n).multiplyScalar(.5),jo.copy(n).sub(t).normalize(),Vi.copy(this.origin).sub(Pl);const r=t.distanceTo(n)*.5,o=-this.direction.dot(jo),a=Vi.dot(this.direction),l=-Vi.dot(jo),c=Vi.lengthSq(),h=Math.abs(1-o*o);let u,d,m,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(jo,d),m}intersectSphere(t,n){vi.subVectors(t.center,this.origin);const i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,n,i,s,r){Rl.subVectors(n,t),$o.subVectors(i,t),Ll.crossVectors(Rl,$o);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const l=a*this.direction.dot($o.crossVectors(Vi,$o));if(l<0)return null;const c=a*this.direction.dot(Rl.cross(Vi));if(c<0||l+c>o)return null;const h=-a*Vi.dot(Ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,n,i,s,r,o,a,l,c,h,u,d,m,p,v,g){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,u,d,m,p,v,g)}set(t,n,i,s,r,o,a,l,c,h,u,d,m,p,v,g){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=p,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,m=o*u,p=a*h,v=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=m+p*c,n[5]=d-v*c,n[9]=-a*l,n[2]=v-d*c,n[6]=p+m*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,p=c*h,v=c*u;n[0]=d+v*a,n[4]=p*a-m,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=m*a-p,n[6]=v+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,p=c*h,v=c*u;n[0]=d-v*a,n[4]=-o*u,n[8]=p+m*a,n[1]=m+p*a,n[5]=o*h,n[9]=v-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*h,m=o*u,p=a*h,v=a*u;n[0]=l*h,n[4]=p*c-m,n[8]=d*c+v,n[1]=l*u,n[5]=v*c+d,n[9]=m*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,m=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=v-d*u,n[8]=p*u+m,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=m*u+p,n[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,m=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+v,n[5]=o*h,n[9]=m*u-p,n[2]=p*u-m,n[6]=a*h,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_1,t,v1)}lookAt(t,n,i){const s=this.elements;return gn.subVectors(t,n),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Hi.crossVectors(i,gn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Hi.crossVectors(i,gn)),Hi.normalize(),Ko.crossVectors(gn,Hi),s[0]=Hi.x,s[4]=Ko.x,s[8]=gn.x,s[1]=Hi.y,s[5]=Ko.y,s[9]=gn.y,s[2]=Hi.z,s[6]=Ko.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],p=i[2],v=i[6],g=i[10],f=i[14],T=i[3],M=i[7],S=i[11],C=i[15],y=s[0],w=s[4],P=s[8],x=s[12],_=s[1],b=s[5],R=s[9],I=s[13],D=s[2],G=s[6],O=s[10],X=s[14],z=s[3],Q=s[7],tt=s[11],pt=s[15];return r[0]=o*y+a*_+l*D+c*z,r[4]=o*w+a*b+l*G+c*Q,r[8]=o*P+a*R+l*O+c*tt,r[12]=o*x+a*I+l*X+c*pt,r[1]=h*y+u*_+d*D+m*z,r[5]=h*w+u*b+d*G+m*Q,r[9]=h*P+u*R+d*O+m*tt,r[13]=h*x+u*I+d*X+m*pt,r[2]=p*y+v*_+g*D+f*z,r[6]=p*w+v*b+g*G+f*Q,r[10]=p*P+v*R+g*O+f*tt,r[14]=p*x+v*I+g*X+f*pt,r[3]=T*y+M*_+S*D+C*z,r[7]=T*w+M*b+S*G+C*Q,r[11]=T*P+M*R+S*O+C*tt,r[15]=T*x+M*I+S*X+C*pt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],p=t[3],v=t[7],g=t[11],f=t[15];return p*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*m-i*l*m)+v*(+n*l*m-n*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+g*(+n*c*u-n*a*m-r*o*u+i*o*m+r*a*h-i*c*h)+f*(-s*a*h-n*l*u+n*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],p=t[12],v=t[13],g=t[14],f=t[15],T=u*g*c-v*d*c+v*l*m-a*g*m-u*l*f+a*d*f,M=p*d*c-h*g*c-p*l*m+o*g*m+h*l*f-o*d*f,S=h*v*c-p*u*c+p*a*m-o*v*m-h*a*f+o*u*f,C=p*u*l-h*v*l-p*a*d+o*v*d+h*a*g-o*u*g,y=n*T+i*M+s*S+r*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return t[0]=T*w,t[1]=(v*d*r-u*g*r-v*s*m+i*g*m+u*s*f-i*d*f)*w,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*f+i*l*f)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*m-i*l*m)*w,t[4]=M*w,t[5]=(h*g*r-p*d*r+p*s*m-n*g*m-h*s*f+n*d*f)*w,t[6]=(p*l*r-o*g*r-p*s*c+n*g*c+o*s*f-n*l*f)*w,t[7]=(o*d*r-h*l*r+h*s*c-n*d*c-o*s*m+n*l*m)*w,t[8]=S*w,t[9]=(p*u*r-h*v*r-p*i*m+n*v*m+h*i*f-n*u*f)*w,t[10]=(o*v*r-p*a*r+p*i*c-n*v*c-o*i*f+n*a*f)*w,t[11]=(h*a*r-o*u*r-h*i*c+n*u*c+o*i*m-n*a*m)*w,t[12]=C*w,t[13]=(h*v*s-p*u*s+p*i*d-n*v*d-h*i*g+n*u*g)*w,t[14]=(p*a*s-o*v*s-p*i*l+n*v*l+o*i*g-n*a*g)*w,t[15]=(o*u*s-h*a*s+h*i*l-n*u*l-o*i*d+n*a*d)*w,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,p=r*u,v=o*h,g=o*u,f=a*u,T=l*c,M=l*h,S=l*u,C=i.x,y=i.y,w=i.z;return s[0]=(1-(v+f))*C,s[1]=(m+S)*C,s[2]=(p-M)*C,s[3]=0,s[4]=(m-S)*y,s[5]=(1-(d+f))*y,s[6]=(g+T)*y,s[7]=0,s[8]=(p+M)*w,s[9]=(g-T)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=Xs.set(s[0],s[1],s[2]).length();const o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,n.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Ci){const l=this.elements,c=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let m,p;if(a===Ci)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Na)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Ci){const l=this.elements,c=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*c,m=(i+s)*h;let p,v;if(a===Ci)p=(o+r)*u,v=-2*u;else if(a===Na)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Xs=new U,Wn=new Se,_1=new U(0,0,0),v1=new U(1,1,1),Hi=new U,Ko=new U,gn=new U,nd=new Se,id=new Ro;class Di{constructor(t=0,n=0,i=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let x1=0;const sd=new U,qs=new Ro,xi=new Se,Zo=new U,io=new U,y1=new U,M1=new Ro,rd=new U(1,0,0),od=new U(0,1,0),ad=new U(0,0,1),ld={type:"added"},S1={type:"removed"},Ys={type:"childadded",child:null},Il={type:"childremoved",child:null};class cn extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new U,n=new Di,i=new Ro,s=new U(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new kt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return qs.setFromAxisAngle(t,n),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,n){return qs.setFromAxisAngle(t,n),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(rd,t)}rotateY(t){return this.rotateOnAxis(od,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,n){return sd.copy(t).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(rd,t)}translateY(t){return this.translateOnAxis(od,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Zo.copy(t):Zo.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(io,Zo,this.up):xi.lookAt(Zo,io,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(xi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(S1),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,y1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,M1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new U(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new U,yi=new U,Dl=new U,Mi=new U,js=new U,$s=new U,cd=new U,Ul=new U,Fl=new U,Nl=new U,kl=new Ce,Bl=new Ce,Ol=new Ce;class $n{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Xn.subVectors(t,n),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Xn.subVectors(s,n),yi.subVectors(i,n),Dl.subVectors(t,n);const o=Xn.dot(Xn),a=Xn.dot(yi),l=Xn.dot(Dl),c=yi.dot(yi),h=yi.dot(Dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return kl.setScalar(0),Bl.setScalar(0),Ol.setScalar(0),kl.fromBufferAttribute(t,n),Bl.fromBufferAttribute(t,i),Ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(t,n,i,s){return Xn.subVectors(i,n),yi.subVectors(t,n),Xn.cross(yi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return $n.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;js.subVectors(s,i),$s.subVectors(r,i),Ul.subVectors(t,i);const l=js.dot(Ul),c=$s.dot(Ul);if(l<=0&&c<=0)return n.copy(i);Fl.subVectors(t,s);const h=js.dot(Fl),u=$s.dot(Fl);if(h>=0&&u<=h)return n.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(js,o);Nl.subVectors(t,r);const m=js.dot(Nl),p=$s.dot(Nl);if(p>=0&&m<=p)return n.copy(r);const v=m*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector($s,a);const g=h*p-m*u;if(g<=0&&u-h>=0&&m-p>=0)return cd.subVectors(r,s),a=(u-h)/(u-h+(m-p)),n.copy(s).addScaledVector(cd,a);const f=1/(g+v+d);return o=v*f,a=d*f,n.copy(i).addScaledVector(js,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function zl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class $t{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=jt.workingColorSpace){return this.r=t,this.g=n,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=jt.workingColorSpace){if(t=Ih(t,1),n=ln(n,0,1),i=ln(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=an){const i=Ap[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return jt.fromWorkingColorSpace($e.copy(this),t),Math.round(ln($e.r*255,0,255))*65536+Math.round(ln($e.g*255,0,255))*256+Math.round(ln($e.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=jt.workingColorSpace){jt.fromWorkingColorSpace($e.copy(this),n);const i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=jt.workingColorSpace){return jt.fromWorkingColorSpace($e.copy(this),n),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=an){jt.fromWorkingColorSpace($e.copy(this),t);const n=$e.r,i=$e.g,s=$e.b;return t!==an?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+n,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Wi),t.getHSL(Jo);const i=mo(Wi.h,Jo.h,n),s=mo(Wi.s,Jo.s,n),r=mo(Wi.l,Jo.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new $t;$t.NAMES=Ap;let b1=0;class Io extends Nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=kr(),this.name="",this.blending=cr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=fc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dc&&(i.blendSrc=this.blendSrc),this.blendDst!==fc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class go extends Io{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new U,Qo=new Gt;class me{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Qo.fromBufferAttribute(this,n),Qo.applyMatrix3(t),this.setXY(n,Qo.x,Qo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyMatrix3(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyMatrix4(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.applyNormalMatrix(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Re.fromBufferAttribute(this,n),Re.transformDirection(t),this.setXYZ(n,Re.x,Re.y,Re.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=sr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=sr(n,this.array)),n}setX(t,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=sr(n,this.array)),n}setY(t,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=sr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=sr(n,this.array)),n}setW(t,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=nn(n,this.array),i=nn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=nn(n,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=nn(n,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yu&&(t.usage=this.usage),t}}class Cp extends me{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class Pp extends me{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class re extends me{constructor(t,n,i){super(new Float32Array(t),n,i)}}let E1=0;const In=new Se,Gl=new cn,Ks=new U,_n=new Lo,so=new Lo,Ge=new U;class Fe extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Pp:Cp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,n,i){return In.makeTranslation(t,n,i),this.applyMatrix4(In),this}scale(t,n,i){return In.makeScale(t,n,i),this.applyMatrix4(In),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{for(let i=0,s=n.count;i<s;i++){const r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ka);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(_n.min,so.min),_n.expandByPoint(Ge),Ge.addVectors(_n.max,so.max),_n.expandByPoint(Ge)):(_n.expandByPoint(so.min),_n.expandByPoint(so.max))}_n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),Ge.add(Ks)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new U,l[P]=new U;const c=new U,h=new U,u=new U,d=new Gt,m=new Gt,p=new Gt,v=new U,g=new U;function f(P,x,_){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,x),p.fromBufferAttribute(r,_),h.sub(c),u.sub(c),m.sub(d),p.sub(d);const b=1/(m.x*p.y-p.x*m.y);isFinite(b)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-m.y).multiplyScalar(b),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(b),a[P].add(v),a[x].add(v),a[_].add(v),l[P].add(g),l[x].add(g),l[_].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,x=T.length;P<x;++P){const _=T[P],b=_.start,R=_.count;for(let I=b,D=b+R;I<D;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new U,S=new U,C=new U,y=new U;function w(P){C.fromBufferAttribute(s,P),y.copy(C);const x=a[P];M.copy(x),M.sub(C.multiplyScalar(C.dot(x))).normalize(),S.crossVectors(y,x);const b=S.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,b)}for(let P=0,x=T.length;P<x;++P){const _=T[P],b=_.start,R=_.count;for(let I=b,D=b+R;I<D;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,m=t.count;d<m;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=n.count;d<m;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ge.fromBufferAttribute(t,n),Ge.normalize(),t.setXYZ(n,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let m=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let f=0;f<h;f++)d[p++]=c[m++]}return new me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Fe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new Se,hs=new Za,ta=new Ka,ud=new U,ea=new U,na=new U,ia=new U,Vl=new U,sa=new U,dd=new U,ra=new U;class We extends cn{constructor(t=new Fe,n=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Vl.fromBufferAttribute(u,t),o?sa.addScaledVector(Vl,h):sa.addScaledVector(Vl.sub(n),h))}n.add(sa)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(ta.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ta,ud)===null||hs.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(hd.copy(r).invert(),hs.copy(t.ray).applyMatrix4(hd),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,hs)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],f=o[g.materialIndex],T=Math.max(g.start,m.start),M=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let S=T,C=M;S<C;S+=3){const y=a.getX(S),w=a.getX(S+1),P=a.getX(S+2);s=oa(this,f,t,i,c,h,u,y,w,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const p=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=p,f=v;g<f;g+=3){const T=a.getX(g),M=a.getX(g+1),S=a.getX(g+2);s=oa(this,o,t,i,c,h,u,T,M,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],f=o[g.materialIndex],T=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=T,C=M;S<C;S+=3){const y=S,w=S+1,P=S+2;s=oa(this,f,t,i,c,h,u,y,w,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const p=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=p,f=v;g<f;g+=3){const T=g,M=g+1,S=g+2;s=oa(this,o,t,i,c,h,u,T,M,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function w1(e,t,n,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;ra.copy(a),ra.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(ra);return c<n.near||c>n.far?null:{distance:c,point:ra.clone(),object:e}}function oa(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,ea),e.getVertexPosition(l,na),e.getVertexPosition(c,ia);const h=w1(e,t,n,i,ea,na,ia,dd);if(h){const u=new U;$n.getBarycoord(dd,ea,na,ia,u),s&&(h.uv=$n.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};$n.getNormal(ea,na,ia,d.normal),h.face=d,h.barycoord=u}return h}class Do extends Fe{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,m=0;p("z","y","x",-1,-1,i,n,t,o,r,0),p("z","y","x",1,-1,i,n,-t,o,r,1),p("x","z","y",1,1,t,i,n,s,o,2),p("x","z","y",1,-1,t,i,-n,s,o,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(v,g,f,T,M,S,C,y,w,P,x){const _=S/w,b=C/P,R=S/2,I=C/2,D=y/2,G=w+1,O=P+1;let X=0,z=0;const Q=new U;for(let tt=0;tt<O;tt++){const pt=tt*b-I;for(let Lt=0;Lt<G;Lt++){const Vt=Lt*_-R;Q[v]=Vt*T,Q[g]=pt*M,Q[f]=D,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[f]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Lt/w),u.push(1-tt/P),X+=1}}for(let tt=0;tt<P;tt++)for(let pt=0;pt<w;pt++){const Lt=d+pt+G*tt,Vt=d+pt+G*(tt+1),Y=d+(pt+1)+G*(tt+1),J=d+(pt+1)+G*tt;l.push(Lt,Vt,J),l.push(Vt,Y,J),z+=6}a.addGroup(m,z,x),m+=z,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function sn(e){const t={};for(let n=0;n<e.length;n++){const i=yr(e[n]);for(const s in i)t[s]=i[s]}return t}function T1(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Rp(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const A1={clone:yr,merge:sn};var C1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Io{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C1,this.fragmentShader=P1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Lp extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ci}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new U,fd=new Gt,pd=new Gt;class Mn extends Lp{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,n){return this.getViewBounds(t,fd,pd),n.subVectors(pd,fd)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(po*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Zs=-90,Js=1;class R1 extends cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Zs,Js,t,n);s.layers=this.layers,this.add(s);const r=new Mn(Zs,Js,t,n);r.layers=this.layers,this.add(r);const o=new Mn(Zs,Js,t,n);o.layers=this.layers,this.add(o);const a=new Mn(Zs,Js,t,n);a.layers=this.layers,this.add(a);const l=new Mn(Zs,Js,t,n);l.layers=this.layers,this.add(l);const c=new Mn(Zs,Js,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,m),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Ip extends Xe{constructor(t,n,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:gr,super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class L1 extends is{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ip(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:dn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Do(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Qi});r.uniforms.tEquirect.value=n;const o=new We(s,r),a=n.minFilter;return n.minFilter===Ti&&(n.minFilter=dn),new R1(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}const Hl=new U,I1=new U,D1=new kt;class $i{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=Hl.subVectors(i,n).cross(I1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Hl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||D1.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Ka,aa=new U;class Dp{constructor(t=new $i,n=new $i,i=new $i,s=new $i,r=new $i,o=new $i){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ci){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],p=s[9],v=s[10],g=s[11],f=s[12],T=s[13],M=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,g-m,S-f).normalize(),i[1].setComponents(l+r,d+c,g+m,S+f).normalize(),i[2].setComponents(l+o,d+h,g+p,S+T).normalize(),i[3].setComponents(l-o,d-h,g-p,S-T).normalize(),i[4].setComponents(l-a,d-u,g-v,S-M).normalize(),n===Ci)i[5].setComponents(l+a,d+u,g+v,S+M).normalize();else if(n===Na)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Up(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function U1(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<u.length;m++){const p=u[d],v=u[m];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,p=u.length;m<p;m++){const v=u[m];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ls extends Fe{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=n/l,m=[],p=[],v=[],g=[];for(let f=0;f<h;f++){const T=f*d-o;for(let M=0;M<c;M++){const S=M*u-r;p.push(S,-T,0),v.push(0,0,1),g.push(M/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<a;T++){const M=T+c*f,S=T+c*(f+1),C=T+1+c*(f+1),y=T+1+c*f;m.push(M,S,y),m.push(S,C,y)}this.setIndex(m),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.width,t.height,t.widthSegments,t.heightSegments)}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,j1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,s_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,o_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,D_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,W_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,v2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,x2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,S2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,E2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,C2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,H2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:F1,alphahash_pars_fragment:N1,alphamap_fragment:k1,alphamap_pars_fragment:B1,alphatest_fragment:O1,alphatest_pars_fragment:z1,aomap_fragment:G1,aomap_pars_fragment:V1,batching_pars_vertex:H1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:Y1,iridescence_fragment:j1,bumpmap_pars_fragment:$1,clipping_planes_fragment:K1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:Q1,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:l_,emissivemap_fragment:c_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:d_,envmap_fragment:f_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:__,fog_vertex:v_,fog_pars_vertex:x_,fog_fragment:y_,fog_pars_fragment:M_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:b_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:w_,lights_pars_begin:T_,lights_toon_fragment:C_,lights_toon_pars_fragment:P_,lights_phong_fragment:R_,lights_phong_pars_fragment:L_,lights_physical_fragment:I_,lights_physical_pars_fragment:D_,lights_fragment_begin:U_,lights_fragment_maps:F_,lights_fragment_end:N_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:z_,map_fragment:G_,map_pars_fragment:V_,map_particle_fragment:H_,map_particle_pars_fragment:W_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:j_,morphnormal_vertex:$_,morphtarget_pars_vertex:K_,morphtarget_vertex:Z_,normal_fragment_begin:J_,normal_fragment_maps:Q_,normal_pars_fragment:t2,normal_pars_vertex:e2,normal_vertex:n2,normalmap_pars_fragment:i2,clearcoat_normal_fragment_begin:s2,clearcoat_normal_fragment_maps:r2,clearcoat_pars_fragment:o2,iridescence_pars_fragment:a2,opaque_fragment:l2,packing:c2,premultiplied_alpha_fragment:h2,project_vertex:u2,dithering_fragment:d2,dithering_pars_fragment:f2,roughnessmap_fragment:p2,roughnessmap_pars_fragment:m2,shadowmap_pars_fragment:g2,shadowmap_pars_vertex:_2,shadowmap_vertex:v2,shadowmask_pars_fragment:x2,skinbase_vertex:y2,skinning_pars_vertex:M2,skinning_vertex:S2,skinnormal_vertex:b2,specularmap_fragment:E2,specularmap_pars_fragment:w2,tonemapping_fragment:T2,tonemapping_pars_fragment:A2,transmission_fragment:C2,transmission_pars_fragment:P2,uv_pars_fragment:R2,uv_pars_vertex:L2,uv_vertex:I2,worldpos_vertex:D2,background_vert:U2,background_frag:F2,backgroundCube_vert:N2,backgroundCube_frag:k2,cube_vert:B2,cube_frag:O2,depth_vert:z2,depth_frag:G2,distanceRGBA_vert:V2,distanceRGBA_frag:H2,equirect_vert:W2,equirect_frag:X2,linedashed_vert:q2,linedashed_frag:Y2,meshbasic_vert:j2,meshbasic_frag:$2,meshlambert_vert:K2,meshlambert_frag:Z2,meshmatcap_vert:J2,meshmatcap_frag:Q2,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:ov,meshtoon_frag:av,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv},st={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},si={basic:{uniforms:sn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:sn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:sn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:sn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:sn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:sn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:sn([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:sn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:sn([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:sn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:sn([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:sn([st.common,st.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:sn([st.lights,st.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};si.physical={uniforms:sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const la={r:0,b:0,g:0},ds=new Di,pv=new Se;function mv(e,t,n,i,s,r,o){const a=new $t(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function p(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?n:t).get(M)),M}function v(T){let M=!1;const S=p(T);S===null?f(a,l):S&&S.isColor&&(f(S,1),M=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(T,M){const S=p(M);S&&(S.isCubeTexture||S.mapping===ja)?(h===void 0&&(h=new We(new Do(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:yr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(M.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(ds)),h.material.toneMapped=jt.getTransfer(S.colorSpace)!==se,(u!==S||d!==S.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,m=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new We(new Ls(2,2),new Pe({name:"BackgroundMaterial",uniforms:yr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(S.colorSpace)!==se,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,m=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,M){T.getRGB(la,Rp(e)),i.buffers.color.setClear(la.r,la.g,la.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:v,addToRenderList:g}}function gv(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(_,b,R,I,D){let G=!1;const O=u(I,R,b);r!==O&&(r=O,c(r.object)),G=m(_,I,R,D),G&&p(_,I,R,D),D!==null&&t.update(D,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(_,b,R,I),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,b,R){const I=R.wireframe===!0;let D=i[_.id];D===void 0&&(D={},i[_.id]=D);let G=D[b.id];G===void 0&&(G={},D[b.id]=G);let O=G[I];return O===void 0&&(O=d(l()),G[I]=O),O}function d(_){const b=[],R=[],I=[];for(let D=0;D<n;D++)b[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:I,object:_,attributes:{},index:null}}function m(_,b,R,I){const D=r.attributes,G=b.attributes;let O=0;const X=R.getAttributes();for(const z in X)if(X[z].location>=0){const tt=D[z];let pt=G[z];if(pt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(_,b,R,I){const D={},G=b.attributes;let O=0;const X=R.getAttributes();for(const z in X)if(X[z].location>=0){let tt=G[z];tt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor));const pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),D[z]=pt,O++}r.attributes=D,r.attributesNum=O,r.index=I}function v(){const _=r.newAttributes;for(let b=0,R=_.length;b<R;b++)_[b]=0}function g(_){f(_,0)}function f(_,b){const R=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;R[_]=1,I[_]===0&&(e.enableVertexAttribArray(_),I[_]=1),D[_]!==b&&(e.vertexAttribDivisor(_,b),D[_]=b)}function T(){const _=r.newAttributes,b=r.enabledAttributes;for(let R=0,I=b.length;R<I;R++)b[R]!==_[R]&&(e.disableVertexAttribArray(R),b[R]=0)}function M(_,b,R,I,D,G,O){O===!0?e.vertexAttribIPointer(_,b,R,D,G):e.vertexAttribPointer(_,b,R,I,D,G)}function S(_,b,R,I){v();const D=I.attributes,G=R.getAttributes(),O=b.defaultAttributeValues;for(const X in G){const z=G[X];if(z.location>=0){let Q=D[X];if(Q===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){const tt=Q.normalized,pt=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;const Vt=Lt.buffer,Y=Lt.type,J=Lt.bytesPerElement,mt=Y===e.INT||Y===e.UNSIGNED_INT||Q.gpuType===Th;if(Q.isInterleavedBufferAttribute){const it=Q.data,At=it.stride,Pt=Q.offset;if(it.isInstancedInterleavedBuffer){for(let Ut=0;Ut<z.locationSize;Ut++)f(z.location+Ut,it.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)g(z.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let Ut=0;Ut<z.locationSize;Ut++)M(z.location+Ut,pt/z.locationSize,Y,tt,At*J,(Pt+pt/z.locationSize*Ut)*J,mt)}else{if(Q.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)f(z.location+it,Q.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let it=0;it<z.locationSize;it++)g(z.location+it);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let it=0;it<z.locationSize;it++)M(z.location+it,pt/z.locationSize,Y,tt,pt*J,pt/z.locationSize*it*J,mt)}}else if(O!==void 0){const tt=O[X];if(tt!==void 0)switch(tt.length){case 2:e.vertexAttrib2fv(z.location,tt);break;case 3:e.vertexAttrib3fv(z.location,tt);break;case 4:e.vertexAttrib4fv(z.location,tt);break;default:e.vertexAttrib1fv(z.location,tt)}}}}T()}function C(){P();for(const _ in i){const b=i[_];for(const R in b){const I=b[R];for(const D in I)h(I[D].object),delete I[D];delete b[R]}delete i[_]}}function y(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const R in b){const I=b[R];for(const D in I)h(I[D].object),delete I[D];delete b[R]}delete i[_.id]}function w(_){for(const b in i){const R=i[b];if(R[_.id]===void 0)continue;const I=R[_.id];for(const D in I)h(I[D].object),delete I[D];delete R[_.id]}}function P(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function _v(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let p=0;p<u;p++)m+=h[p];n.update(m,i,1)}function l(c,h,u,d){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==kn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ri&&!P)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:C,maxSamples:y}}function xv(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new $i,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=e.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const T=r?0:i,M=T*4;let S=f.clippingState||null;l.value=S,S=h(p,d,M,m);for(let C=0;C!==M;++C)S[C]=n[C];f.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const f=m+v*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,S=m;M!==v;++M,S+=4)o.copy(u[M]).applyMatrix4(T,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function yv(e){let t=new WeakMap;function n(o,a){return a===Mc?o.mapping=gr:a===Sc&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mc||a===Sc)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new L1(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Fp extends Lp{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ar=4,md=[.125,.215,.35,.446,.526,.582],vs=20,Wl=new Fp,gd=new $t;let Xl=null,ql=0,Yl=0,jl=!1;const ms=(1+Math.sqrt(5))/2,Qs=1/ms,_d=[new U(-ms,Qs,0),new U(ms,Qs,0),new U(-Qs,0,ms),new U(Qs,0,ms),new U(0,ms,-Qs),new U(0,ms,Qs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class vd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=jl,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===gr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ur,format:kn,colorSpace:Fr,depthBuffer:!1},s=xd(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=Sv(r,t,n)}return s}_compileMaterial(t){const n=new We(this._lodPlanes[0],t);this._renderer.compile(n,Wl)}_sceneToCubeUV(t,n,i,s){const a=new Mn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(gd),h.toneMapping=Li,h.autoClear=!1;const m=new go({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new We(new Do,m);let v=!1;const g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,v=!0):(m.color.copy(gd),v=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):T===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const M=this._cubeSize;ca(s,T*M,f>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===gr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ca(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Wl)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_d[(s-r-1)%_d.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new We(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*vs-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);const f=[];let T=0;for(let w=0;w<vs;++w){const P=w/v,x=Math.exp(-P*P/2);f.push(x),w===0?T+=x:w<g&&(T+=2*x)}for(let w=0;w<f.length;w++)f[w]=f[w]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-i;const S=this._sizeLods[s],C=3*S*(s>M-ar?s-M+ar:0),y=4*(this._cubeSize-S);ca(n,C,y,3*S,2*S),l.setRenderTarget(n),l.render(u,Wl)}}function Mv(e){const t=[],n=[],i=[];let s=e;const r=e-ar+1+md.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>e-ar?l=md[o-e+ar-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,p=6,v=3,g=2,f=1,T=new Float32Array(v*p*m),M=new Float32Array(g*p*m),S=new Float32Array(f*p*m);for(let y=0;y<m;y++){const w=y%3*2/3-1,P=y>2?0:-1,x=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];T.set(x,v*p*y),M.set(d,g*p*y);const _=[y,y,y,y,y,y];S.set(_,f*p*y)}const C=new Fe;C.setAttribute("position",new me(T,v)),C.setAttribute("uv",new me(M,g)),C.setAttribute("faceIndex",new me(S,f)),t.push(C),s>ar&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function xd(e,t,n){const i=new is(e,t,n);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Sv(e,t,n){const i=new Float32Array(vs),s=new U(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function yd(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Md(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bv(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mc||l===Sc,h=l===gr||l===_r;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new vd(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(n===null&&(n=new vd(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Ev(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let g=0,f=v.length;g<f;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],e.ARRAY_BUFFER);const m=u.morphAttributes;for(const p in m){const v=m[p];for(let g=0,f=v.length;g<f;g++)t.update(v[g],e.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,p=u.attributes.position;let v=0;if(m!==null){const T=m.array;v=m.version;for(let M=0,S=T.length;M<S;M+=3){const C=T[M+0],y=T[M+1],w=T[M+2];d.push(C,y,y,w,w,C)}}else if(p!==void 0){const T=p.array;v=p.version;for(let M=0,S=T.length/3-1;M<S;M+=3){const C=M+0,y=M+1,w=M+2;d.push(C,y,y,w,w,C)}}else return;const g=new(Ep(d)?Pp:Cp)(d,1);g.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Tv(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){e.drawElements(i,m,r,d*o),n.update(m,i,1)}function c(d,m,p){p!==0&&(e.drawElementsInstanced(i,m,r,d*o,p),n.update(m,i,p))}function h(d,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,p);let g=0;for(let f=0;f<p;f++)g+=m[f];n.update(g,i,1)}function u(d,m,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,p);let f=0;for(let T=0;T<p;T++)f+=m[T]*v[T];n.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Av(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Cv(e,t,n){const i=new WeakMap,s=new Ce;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let _=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var m=_;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let C=a.attributes.position.count*S,y=1;C>t.maxTextureSize&&(y=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const w=new Float32Array(C*y*4*u),P=new Tp(w,C,y,u);P.type=ri,P.needsUpdate=!0;const x=S*4;for(let b=0;b<u;b++){const R=f[b],I=T[b],D=M[b],G=C*y*4*b;for(let O=0;O<R.count;O++){const X=O*x;p===!0&&(s.fromBufferAttribute(R,O),w[G+X+0]=s.x,w[G+X+1]=s.y,w[G+X+2]=s.z,w[G+X+3]=0),v===!0&&(s.fromBufferAttribute(I,O),w[G+X+4]=s.x,w[G+X+5]=s.y,w[G+X+6]=s.z,w[G+X+7]=0),g===!0&&(s.fromBufferAttribute(D,O),w[G+X+8]=s.x,w[G+X+9]=s.y,w[G+X+10]=s.z,w[G+X+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Gt(C,y)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Pv(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}class Np extends Xe{constructor(t,n,i,s,r,o,a,l,c,h=hr){if(h!==hr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hr&&(i=Rs),i===void 0&&h===xr&&(i=vr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const kp=new Xe,Sd=new Np(1,1),Bp=new Tp,Op=new m1,zp=new Ip,bd=[],Ed=[],wd=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function Br(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Be(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Oe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ja(e,t){let n=Ed[t];n===void 0&&(n=new Int32Array(t),Ed[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Rv(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Lv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;e.uniform2fv(this.addr,t),Oe(n,t)}}function Iv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Be(n,t))return;e.uniform3fv(this.addr,t),Oe(n,t)}}function Dv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;e.uniform4fv(this.addr,t),Oe(n,t)}}function Uv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Be(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Oe(n,t)}else{if(Be(n,i))return;Ad.set(i),e.uniformMatrix2fv(this.addr,!1,Ad),Oe(n,i)}}function Fv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Be(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Oe(n,t)}else{if(Be(n,i))return;Td.set(i),e.uniformMatrix3fv(this.addr,!1,Td),Oe(n,i)}}function Nv(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Be(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Oe(n,t)}else{if(Be(n,i))return;wd.set(i),e.uniformMatrix4fv(this.addr,!1,wd),Oe(n,i)}}function kv(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;e.uniform2iv(this.addr,t),Oe(n,t)}}function Ov(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Be(n,t))return;e.uniform3iv(this.addr,t),Oe(n,t)}}function zv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;e.uniform4iv(this.addr,t),Oe(n,t)}}function Gv(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Be(n,t))return;e.uniform2uiv(this.addr,t),Oe(n,t)}}function Hv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Be(n,t))return;e.uniform3uiv(this.addr,t),Oe(n,t)}}function Wv(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Be(n,t))return;e.uniform4uiv(this.addr,t),Oe(n,t)}}function Xv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Sd.compareFunction=bp,r=Sd):r=kp,n.setTexture2D(t||r,s)}function qv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Op,s)}function Yv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||zp,s)}function jv(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Bp,s)}function $v(e){switch(e){case 5126:return Rv;case 35664:return Lv;case 35665:return Iv;case 35666:return Dv;case 35674:return Uv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return kv;case 35667:case 35671:return Bv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return Gv;case 36294:return Vv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return jv}}function Kv(e,t){e.uniform1fv(this.addr,t)}function Zv(e,t){const n=Br(t,this.size,2);e.uniform2fv(this.addr,n)}function Jv(e,t){const n=Br(t,this.size,3);e.uniform3fv(this.addr,n)}function Qv(e,t){const n=Br(t,this.size,4);e.uniform4fv(this.addr,n)}function t3(e,t){const n=Br(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e3(e,t){const n=Br(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n3(e,t){const n=Br(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i3(e,t){e.uniform1iv(this.addr,t)}function s3(e,t){e.uniform2iv(this.addr,t)}function r3(e,t){e.uniform3iv(this.addr,t)}function o3(e,t){e.uniform4iv(this.addr,t)}function a3(e,t){e.uniform1uiv(this.addr,t)}function l3(e,t){e.uniform2uiv(this.addr,t)}function c3(e,t){e.uniform3uiv(this.addr,t)}function h3(e,t){e.uniform4uiv(this.addr,t)}function u3(e,t,n){const i=this.cache,s=t.length,r=Ja(n,s);Be(i,r)||(e.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||kp,r[o])}function d3(e,t,n){const i=this.cache,s=t.length,r=Ja(n,s);Be(i,r)||(e.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Op,r[o])}function f3(e,t,n){const i=this.cache,s=t.length,r=Ja(n,s);Be(i,r)||(e.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||zp,r[o])}function p3(e,t,n){const i=this.cache,s=t.length,r=Ja(n,s);Be(i,r)||(e.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Bp,r[o])}function m3(e){switch(e){case 5126:return Kv;case 35664:return Zv;case 35665:return Jv;case 35666:return Qv;case 35674:return t3;case 35675:return e3;case 35676:return n3;case 5124:case 35670:return i3;case 35667:case 35671:return s3;case 35668:case 35672:return r3;case 35669:case 35673:return o3;case 5125:return a3;case 36294:return l3;case 36295:return c3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return p3}}class g3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=$v(n.type)}}class _3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=m3(n.type)}}class v3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function Cd(e,t){e.seq.push(t),e.map[t.id]=t}function x3(e,t,n){const i=e.name,s=i.length;for($l.lastIndex=0;;){const r=$l.exec(i),o=$l.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cd(n,c===void 0?new g3(a,e,t):new _3(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new v3(a),Cd(n,u)),n=u}}}class La{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);x3(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Pd(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const y3=37297;let M3=0;function S3(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Rd=new kt;function b3(e){jt._getMatrix(Rd,jt.workingColorSpace,e);const t=`mat3( ${Rd.elements.map(n=>n.toFixed(4))} )`;switch(jt.getTransfer(e)){case $a:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ld(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+S3(e.getShaderSource(t),o)}else return s}function E3(e,t){const n=b3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function w3(e,t){let n;switch(t){case wg:n="Linear";break;case Tg:n="Reinhard";break;case Ag:n="Cineon";break;case Cg:n="ACESFilmic";break;case Rg:n="AgX";break;case Lg:n="Neutral";break;case Pg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ha=new U;function T3(){jt.getLuminanceCoefficients(ha);const e=ha.x.toFixed(4),t=ha.y.toFixed(4),n=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function C3(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function P3(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function co(e){return e!==""}function Id(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(e){return e.replace(R3,I3)}const L3=new Map;function I3(e,t){let n=Ot[t];if(n===void 0){const i=L3.get(t);if(i!==void 0)n=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Zc(n)}const D3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(e){return e.replace(D3,U3)}function U3(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===sg?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function N3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case gr:case _r:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function B3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case up:t="ENVMAP_BLENDING_MULTIPLY";break;case bg:t="ENVMAP_BLENDING_MIX";break;case Eg:t="ENVMAP_BLENDING_ADD";break}return t}function O3(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function z3(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=F3(n),c=N3(n),h=k3(n),u=B3(n),d=O3(n),m=A3(n),p=C3(r),v=s.createProgram();let g,f,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(co).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(co).join(`
`),f.length>0&&(f+=`
`)):(g=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),f=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Li?"#define TONE_MAPPING":"",n.toneMapping!==Li?Ot.tonemapping_pars_fragment:"",n.toneMapping!==Li?w3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,E3("linearToOutputTexel",n.outputColorSpace),T3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(co).join(`
`)),o=Zc(o),o=Id(o,n),o=Dd(o,n),a=Zc(a),a=Id(a,n),a=Dd(a,n),o=Ud(o),a=Ud(a),n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===Ai?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ai?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=T+g+o,S=T+f+a,C=Pd(s,s.VERTEX_SHADER,M),y=Pd(s,s.FRAGMENT_SHADER,S);s.attachShader(v,C),s.attachShader(v,y),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(b){if(e.debug.checkShaderErrors){const R=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(C).trim(),D=s.getShaderInfoLog(y).trim();let G=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,C,y);else{const X=Ld(s,C,"vertex"),z=Ld(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+R+`
`+X+`
`+z)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(I===""||D==="")&&(O=!1);O&&(b.diagnostics={runnable:G,programLog:R,vertexShader:{log:I,prefix:g},fragmentShader:{log:D,prefix:f}})}s.deleteShader(C),s.deleteShader(y),P=new La(s,v),x=P3(s,v)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,y3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=M3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=y,this}let G3=0;class V3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new H3(t),n.set(t,i)),i}}class H3{constructor(t){this.id=G3++,this.code=t,this.usedTimes=0}}function W3(e,t,n,i,s,r,o){const a=new Dh,l=new V3,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,b,R,I){const D=R.fog,G=I.geometry,O=x.isMeshStandardMaterial?R.environment:null,X=(x.isMeshStandardMaterial?n:t).get(x.envMap||O),z=X&&X.mapping===ja?X.image.height:null,Q=p[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=tt!==void 0?tt.length:0;let Lt=0;G.morphAttributes.position!==void 0&&(Lt=1),G.morphAttributes.normal!==void 0&&(Lt=2),G.morphAttributes.color!==void 0&&(Lt=3);let Vt,Y,J,mt;if(Q){const ne=si[Q];Vt=ne.vertexShader,Y=ne.fragmentShader}else Vt=x.vertexShader,Y=x.fragmentShader,l.update(x),J=l.getVertexShaderID(x),mt=l.getFragmentShaderID(x);const it=e.getRenderTarget(),At=e.state.buffers.depth.getReversed(),Pt=I.isInstancedMesh===!0,Ut=I.isBatchedMesh===!0,ae=!!x.map,zt=!!x.matcap,ue=!!X,N=!!x.aoMap,Rn=!!x.lightMap,Ht=!!x.bumpMap,Wt=!!x.normalMap,Ct=!!x.displacementMap,de=!!x.emissiveMap,Tt=!!x.metalnessMap,L=!!x.roughnessMap,E=x.anisotropy>0,V=x.clearcoat>0,$=x.dispersion>0,Z=x.iridescence>0,j=x.sheen>0,St=x.transmission>0,ot=E&&!!x.anisotropyMap,ht=V&&!!x.clearcoatMap,Yt=V&&!!x.clearcoatNormalMap,et=V&&!!x.clearcoatRoughnessMap,dt=Z&&!!x.iridescenceMap,Rt=Z&&!!x.iridescenceThicknessMap,It=j&&!!x.sheenColorMap,ft=j&&!!x.sheenRoughnessMap,Xt=!!x.specularMap,Bt=!!x.specularColorMap,ce=!!x.specularIntensityMap,F=St&&!!x.transmissionMap,rt=St&&!!x.thicknessMap,q=!!x.gradientMap,K=!!x.alphaMap,ct=x.alphaTest>0,at=!!x.alphaHash,Ft=!!x.extensions;let Ee=Li;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ee=e.toneMapping);const Ye={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Vt,fragmentShader:Y,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Ut,batchingColor:Ut&&I._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&I.instanceColor!==null,instancingMorph:Pt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Fr,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:zt,envMap:ue,envMapMode:ue&&X.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:Rn,bumpMap:Ht,normalMap:Wt,displacementMap:d&&Ct,emissiveMap:de,normalMapObjectSpace:Wt&&x.normalMapType===Ng,normalMapTangentSpace:Wt&&x.normalMapType===Fg,metalnessMap:Tt,roughnessMap:L,anisotropy:E,anisotropyMap:ot,clearcoat:V,clearcoatMap:ht,clearcoatNormalMap:Yt,clearcoatRoughnessMap:et,dispersion:$,iridescence:Z,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:j,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:ce,transmission:St,transmissionMap:F,thicknessMap:rt,gradientMap:q,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:at,combine:x.combine,mapUv:ae&&v(x.map.channel),aoMapUv:N&&v(x.aoMap.channel),lightMapUv:Rn&&v(x.lightMap.channel),bumpMapUv:Ht&&v(x.bumpMap.channel),normalMapUv:Wt&&v(x.normalMap.channel),displacementMapUv:Ct&&v(x.displacementMap.channel),emissiveMapUv:de&&v(x.emissiveMap.channel),metalnessMapUv:Tt&&v(x.metalnessMap.channel),roughnessMapUv:L&&v(x.roughnessMap.channel),anisotropyMapUv:ot&&v(x.anisotropyMap.channel),clearcoatMapUv:ht&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(x.sheenRoughnessMap.channel),specularMapUv:Xt&&v(x.specularMap.channel),specularColorMapUv:Bt&&v(x.specularColorMap.channel),specularIntensityMapUv:ce&&v(x.specularIntensityMap.channel),transmissionMapUv:F&&v(x.transmissionMap.channel),thicknessMapUv:rt&&v(x.thicknessMap.channel),alphaMapUv:K&&v(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Wt||E),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(ae||K),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&b.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function f(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)_.push(b),_.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(T(_,x),M(_,x),_.push(e.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function T(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function M(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){const _=p[x.type];let b;if(_){const R=si[_];b=A1.clone(R.uniforms)}else b=x.uniforms;return b}function C(x,_){let b;for(let R=0,I=h.length;R<I;R++){const D=h[R];if(D.cacheKey===_){b=D,++b.usedTimes;break}}return b===void 0&&(b=new z3(e,_,x,r),h.push(b)),b}function y(x){if(--x.usedTimes===0){const _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function w(x){l.remove(x)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:S,acquireProgram:C,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:P}}function X3(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function q3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Nd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function kd(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,m,p,v,g){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=v,f.group=g),t++,f}function a(u,d,m,p,v,g){const f=o(u,d,m,p,v,g);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):n.push(f)}function l(u,d,m,p,v,g){const f=o(u,d,m,p,v,g);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):n.unshift(f)}function c(u,d){n.length>1&&n.sort(u||q3),i.length>1&&i.sort(d||Nd),s.length>1&&s.sort(d||Nd)}function h(){for(let u=t,d=e.length;u<d;u++){const m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Y3(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new kd,e.set(i,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function j3(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new $t};break;case"SpotLight":n={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function $3(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let K3=0;function Z3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function J3(e){const t=new j3,n=$3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new Se,o=new Se;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let m=0,p=0,v=0,g=0,f=0,T=0,M=0,S=0,C=0,y=0,w=0;c.sort(Z3);for(let x=0,_=c.length;x<_;x++){const b=c[x],R=b.color,I=b.intensity,D=b.distance,G=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=R.r*I,u+=R.g*I,d+=R.b*I;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],I);w++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,z=n.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=b.shadow.matrix,T++}i.directional[m]=O,m++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(R).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[v]=O;const X=b.shadow;if(b.map&&(i.spotLightMap[C]=b.map,C++,X.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[v]=X.matrix,b.castShadow){const z=n.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=G,S++}v++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(R).multiplyScalar(I),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[g]=O,g++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const X=b.shadow,z=n.get(b);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=b.shadow.matrix,M++}i.point[p]=O,p++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(I),O.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[f]=O,f++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==f||P.numDirectionalShadows!==T||P.numPointShadows!==M||P.numSpotShadows!==S||P.numSpotMaps!==C||P.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+C-y,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=f,P.numDirectionalShadows=T,P.numPointShadows=M,P.numSpotShadows=S,P.numSpotMaps=C,P.numLightProbes=w,i.version=K3++)}function l(c,h){let u=0,d=0,m=0,p=0,v=0;const g=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const M=c[f];if(M.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Bd(e){const t=new J3(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q3(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Bd(e),t.set(s,[a])):r>=o.length?(a=new Bd(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class tx extends Io{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ex extends Io{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sx(e,t,n){let i=new Dp;const s=new Gt,r=new Gt,o=new Ce,a=new tx({depthPacking:Ug}),l=new ex,c={},h=n.maxTextureSize,u={[ns]:fn,[fn]:ns,[Nn]:Nn},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const p=new Fe;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new We(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hp;let f=this.type;this.render=function(y,w,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const x=e.getRenderTarget(),_=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Qi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=f!==bi&&this.type===bi,D=f===bi&&this.type!==bi;for(let G=0,O=y.length;G<O;G++){const X=y[G],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||D===!0){const pt=this.type!==bi?{minFilter:Sn,magFilter:Sn}:{};z.map!==null&&z.map.dispose(),z.map=new is(s.x,s.y,pt),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const tt=z.getViewportCount();for(let pt=0;pt<tt;pt++){const Lt=z.getViewport(pt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),R.viewport(o),z.updateMatrices(X,pt),i=z.getFrustum(),S(w,P,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&T(z,P),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(x,_,b)};function T(y,w){const P=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new is(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,e.setRenderTarget(y.mapPass),e.clear(),e.renderBufferDirect(w,null,P,d,v,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,e.setRenderTarget(y.map),e.clear(),e.renderBufferDirect(w,null,P,m,v,null)}function M(y,w,P,x){let _=null;const b=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)_=b;else if(_=P.isPointLight===!0?l:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const R=_.uuid,I=w.uuid;let D=c[R];D===void 0&&(D={},c[R]=D);let G=D[I];G===void 0&&(G=_.clone(),D[I]=G,w.addEventListener("dispose",C)),_=G}if(_.visible=w.visible,_.wireframe=w.wireframe,x===bi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const R=e.properties.get(_);R.light=P}return _}function S(y,w,P,x,_){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===bi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);const I=t.update(y),D=y.material;if(Array.isArray(D)){const G=I.groups;for(let O=0,X=G.length;O<X;O++){const z=G[O],Q=D[z.materialIndex];if(Q&&Q.visible){const tt=M(y,Q,x,_);y.onBeforeShadow(e,y,w,P,I,tt,z),e.renderBufferDirect(P,null,I,tt,y,z),y.onAfterShadow(e,y,w,P,I,tt,z)}}}else if(D.visible){const G=M(y,D,x,_);y.onBeforeShadow(e,y,w,P,I,G,null),e.renderBufferDirect(P,null,I,G,y,null),y.onAfterShadow(e,y,w,P,I,G,null)}}const R=y.children;for(let I=0,D=R.length;I<D;I++)S(R[I],w,P,x,_)}function C(y){y.target.removeEventListener("dispose",C);for(const P in c){const x=c[P],_=y.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const rx={[pc]:mc,[gc]:xc,[_c]:yc,[mr]:vc,[mc]:pc,[xc]:gc,[yc]:_c,[vc]:mr};function ox(e,t){function n(){let F=!1;const rt=new Ce;let q=null;const K=new Ce(0,0,0,0);return{setMask:function(ct){q!==ct&&!F&&(e.colorMask(ct,ct,ct,ct),q=ct)},setLocked:function(ct){F=ct},setClear:function(ct,at,Ft,Ee,Ye){Ye===!0&&(ct*=Ee,at*=Ee,Ft*=Ee),rt.set(ct,at,Ft,Ee),K.equals(rt)===!1&&(e.clearColor(ct,at,Ft,Ee),K.copy(rt))},reset:function(){F=!1,q=null,K.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,q=null,K=null,ct=null;return{setReversed:function(at){if(rt!==at){const Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const Ee=ct;ct=null,this.setClear(Ee)}rt=at},getReversed:function(){return rt},setTest:function(at){at?it(e.DEPTH_TEST):At(e.DEPTH_TEST)},setMask:function(at){q!==at&&!F&&(e.depthMask(at),q=at)},setFunc:function(at){if(rt&&(at=rx[at]),K!==at){switch(at){case pc:e.depthFunc(e.NEVER);break;case mc:e.depthFunc(e.ALWAYS);break;case gc:e.depthFunc(e.LESS);break;case mr:e.depthFunc(e.LEQUAL);break;case _c:e.depthFunc(e.EQUAL);break;case vc:e.depthFunc(e.GEQUAL);break;case xc:e.depthFunc(e.GREATER);break;case yc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}K=at}},setLocked:function(at){F=at},setClear:function(at){ct!==at&&(rt&&(at=1-at),e.clearDepth(at),ct=at)},reset:function(){F=!1,q=null,K=null,ct=null,rt=!1}}}function s(){let F=!1,rt=null,q=null,K=null,ct=null,at=null,Ft=null,Ee=null,Ye=null;return{setTest:function(ne){F||(ne?it(e.STENCIL_TEST):At(e.STENCIL_TEST))},setMask:function(ne){rt!==ne&&!F&&(e.stencilMask(ne),rt=ne)},setFunc:function(ne,Gn,mi){(q!==ne||K!==Gn||ct!==mi)&&(e.stencilFunc(ne,Gn,mi),q=ne,K=Gn,ct=mi)},setOp:function(ne,Gn,mi){(at!==ne||Ft!==Gn||Ee!==mi)&&(e.stencilOp(ne,Gn,mi),at=ne,Ft=Gn,Ee=mi)},setLocked:function(ne){F=ne},setClear:function(ne){Ye!==ne&&(e.clearStencil(ne),Ye=ne)},reset:function(){F=!1,rt=null,q=null,K=null,ct=null,at=null,Ft=null,Ee=null,Ye=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,m=[],p=null,v=!1,g=null,f=null,T=null,M=null,S=null,C=null,y=null,w=new $t(0,0,0),P=0,x=!1,_=null,b=null,R=null,I=null,D=null;const G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=X>=2);let Q=null,tt={};const pt=e.getParameter(e.SCISSOR_BOX),Lt=e.getParameter(e.VIEWPORT),Vt=new Ce().fromArray(pt),Y=new Ce().fromArray(Lt);function J(F,rt,q,K){const ct=new Uint8Array(4),at=e.createTexture();e.bindTexture(F,at),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ft=0;Ft<q;Ft++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(rt,0,e.RGBA,1,1,K,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(rt+Ft,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return at}const mt={};mt[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),mt[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),mt[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(e.DEPTH_TEST),o.setFunc(mr),Ht(!1),Wt(Hu),it(e.CULL_FACE),N(Qi);function it(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Pt(F,rt){return u[F]!==rt?(e.bindFramebuffer(F,rt),u[F]=rt,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=rt),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ut(F,rt){let q=m,K=!1;if(F){q=d.get(rt),q===void 0&&(q=[],d.set(rt,q));const ct=F.textures;if(q.length!==ct.length||q[0]!==e.COLOR_ATTACHMENT0){for(let at=0,Ft=ct.length;at<Ft;at++)q[at]=e.COLOR_ATTACHMENT0+at;q.length=ct.length,K=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,K=!0);K&&e.drawBuffers(q)}function ae(F){return p!==F?(e.useProgram(F),p=F,!0):!1}const zt={[_s]:e.FUNC_ADD,[og]:e.FUNC_SUBTRACT,[ag]:e.FUNC_REVERSE_SUBTRACT};zt[lg]=e.MIN,zt[cg]=e.MAX;const ue={[hg]:e.ZERO,[ug]:e.ONE,[dg]:e.SRC_COLOR,[dc]:e.SRC_ALPHA,[vg]:e.SRC_ALPHA_SATURATE,[gg]:e.DST_COLOR,[pg]:e.DST_ALPHA,[fg]:e.ONE_MINUS_SRC_COLOR,[fc]:e.ONE_MINUS_SRC_ALPHA,[_g]:e.ONE_MINUS_DST_COLOR,[mg]:e.ONE_MINUS_DST_ALPHA,[xg]:e.CONSTANT_COLOR,[yg]:e.ONE_MINUS_CONSTANT_COLOR,[Mg]:e.CONSTANT_ALPHA,[Sg]:e.ONE_MINUS_CONSTANT_ALPHA};function N(F,rt,q,K,ct,at,Ft,Ee,Ye,ne){if(F===Qi){v===!0&&(At(e.BLEND),v=!1);return}if(v===!1&&(it(e.BLEND),v=!0),F!==rg){if(F!==g||ne!==x){if((f!==_s||S!==_s)&&(e.blendEquation(e.FUNC_ADD),f=_s,S=_s),ne)switch(F){case cr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ri:e.blendFunc(e.ONE,e.ONE);break;case Wu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xu:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ri:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Wu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xu:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,M=null,C=null,y=null,w.set(0,0,0),P=0,g=F,x=ne}return}ct=ct||rt,at=at||q,Ft=Ft||K,(rt!==f||ct!==S)&&(e.blendEquationSeparate(zt[rt],zt[ct]),f=rt,S=ct),(q!==T||K!==M||at!==C||Ft!==y)&&(e.blendFuncSeparate(ue[q],ue[K],ue[at],ue[Ft]),T=q,M=K,C=at,y=Ft),(Ee.equals(w)===!1||Ye!==P)&&(e.blendColor(Ee.r,Ee.g,Ee.b,Ye),w.copy(Ee),P=Ye),g=F,x=!1}function Rn(F,rt){F.side===Nn?At(e.CULL_FACE):it(e.CULL_FACE);let q=F.side===fn;rt&&(q=!q),Ht(q),F.blending===cr&&F.transparent===!1?N(Qi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const K=F.stencilWrite;a.setTest(K),K&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),de(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(e.SAMPLE_ALPHA_TO_COVERAGE):At(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(F){_!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),_=F)}function Wt(F){F!==ng?(it(e.CULL_FACE),F!==b&&(F===Hu?e.cullFace(e.BACK):F===ig?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):At(e.CULL_FACE),b=F}function Ct(F){F!==R&&(O&&e.lineWidth(F),R=F)}function de(F,rt,q){F?(it(e.POLYGON_OFFSET_FILL),(I!==rt||D!==q)&&(e.polygonOffset(rt,q),I=rt,D=q)):At(e.POLYGON_OFFSET_FILL)}function Tt(F){F?it(e.SCISSOR_TEST):At(e.SCISSOR_TEST)}function L(F){F===void 0&&(F=e.TEXTURE0+G-1),Q!==F&&(e.activeTexture(F),Q=F)}function E(F,rt,q){q===void 0&&(Q===null?q=e.TEXTURE0+G-1:q=Q);let K=tt[q];K===void 0&&(K={type:void 0,texture:void 0},tt[q]=K),(K.type!==F||K.texture!==rt)&&(Q!==q&&(e.activeTexture(q),Q=q),e.bindTexture(F,rt||mt[F]),K.type=F,K.texture=rt)}function V(){const F=tt[Q];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{e.compressedTexImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{e.compressedTexImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{e.texSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{e.texSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{e.texStorage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{e.texStorage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{e.texImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{e.texImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(F){Vt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Vt.copy(F))}function ft(F){Y.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Xt(F,rt){let q=c.get(rt);q===void 0&&(q=new WeakMap,c.set(rt,q));let K=q.get(F);K===void 0&&(K=e.getUniformBlockIndex(rt,F.name),q.set(F,K))}function Bt(F,rt){const K=c.get(rt).get(F);l.get(rt)!==K&&(e.uniformBlockBinding(rt,K,F.__bindingPointIndex),l.set(rt,K))}function ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Q=null,tt={},u={},d=new WeakMap,m=[],p=null,v=!1,g=null,f=null,T=null,M=null,S=null,C=null,y=null,w=new $t(0,0,0),P=0,x=!1,_=null,b=null,R=null,I=null,D=null,Vt.set(0,0,e.canvas.width,e.canvas.height),Y.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:At,bindFramebuffer:Pt,drawBuffers:Ut,useProgram:ae,setBlending:N,setMaterial:Rn,setFlipSided:Ht,setCullFace:Wt,setLineWidth:Ct,setPolygonOffset:de,setScissorTest:Tt,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:dt,texImage3D:Rt,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:Yt,texStorage3D:et,texSubImage2D:j,texSubImage3D:St,compressedTexSubImage2D:ot,compressedTexSubImage3D:ht,scissor:It,viewport:ft,reset:ce}}function Od(e,t,n,i){const s=ax(i);switch(n){case gp:return e*t;case vp:return e*t;case xp:return e*t*2;case yp:return e*t/s.components*s.byteLength;case Ph:return e*t/s.components*s.byteLength;case Mp:return e*t*2/s.components*s.byteLength;case Rh:return e*t*2/s.components*s.byteLength;case _p:return e*t*3/s.components*s.byteLength;case kn:return e*t*4/s.components*s.byteLength;case Lh:return e*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Cc:return Math.max(e,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(e,8)*Math.max(t,8)/2;case Pc:case Rc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ra:case qc:case Yc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sp:case jc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case $c:case Kc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ax(e){switch(e){case li:case fp:return{byteLength:1,components:1};case So:case pp:case Ur:return{byteLength:2,components:1};case Ah:case Ch:return{byteLength:2,components:4};case Rs:case Th:case ri:return{byteLength:4,components:1};case mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function lx(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return m?new OffscreenCanvas(L,E):ka("canvas")}function v(L,E,V){let $=1;const Z=Tt(L);if((Z.width>V||Z.height>V)&&($=V/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor($*Z.width),St=Math.floor($*Z.height);u===void 0&&(u=p(j,St));const ot=E?p(j,St):u;return ot.width=j,ot.height=St,ot.getContext("2d").drawImage(L,0,0,j,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+St+")."),ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function g(L){return L.generateMipmaps}function f(L){e.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(L,E,V,$,Z=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=E;if(E===e.RED&&(V===e.FLOAT&&(j=e.R32F),V===e.HALF_FLOAT&&(j=e.R16F),V===e.UNSIGNED_BYTE&&(j=e.R8)),E===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.R8UI),V===e.UNSIGNED_SHORT&&(j=e.R16UI),V===e.UNSIGNED_INT&&(j=e.R32UI),V===e.BYTE&&(j=e.R8I),V===e.SHORT&&(j=e.R16I),V===e.INT&&(j=e.R32I)),E===e.RG&&(V===e.FLOAT&&(j=e.RG32F),V===e.HALF_FLOAT&&(j=e.RG16F),V===e.UNSIGNED_BYTE&&(j=e.RG8)),E===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RG8UI),V===e.UNSIGNED_SHORT&&(j=e.RG16UI),V===e.UNSIGNED_INT&&(j=e.RG32UI),V===e.BYTE&&(j=e.RG8I),V===e.SHORT&&(j=e.RG16I),V===e.INT&&(j=e.RG32I)),E===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RGB8UI),V===e.UNSIGNED_SHORT&&(j=e.RGB16UI),V===e.UNSIGNED_INT&&(j=e.RGB32UI),V===e.BYTE&&(j=e.RGB8I),V===e.SHORT&&(j=e.RGB16I),V===e.INT&&(j=e.RGB32I)),E===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),V===e.UNSIGNED_INT&&(j=e.RGBA32UI),V===e.BYTE&&(j=e.RGBA8I),V===e.SHORT&&(j=e.RGBA16I),V===e.INT&&(j=e.RGBA32I)),E===e.RGB&&V===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),E===e.RGBA){const St=Z?$a:jt.getTransfer($);V===e.FLOAT&&(j=e.RGBA32F),V===e.HALF_FLOAT&&(j=e.RGBA16F),V===e.UNSIGNED_BYTE&&(j=St===se?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(L,E){let V;return L?E===null||E===Rs||E===vr?V=e.DEPTH24_STENCIL8:E===ri?V=e.DEPTH32F_STENCIL8:E===So&&(V=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Rs||E===vr?V=e.DEPTH_COMPONENT24:E===ri?V=e.DEPTH_COMPONENT32F:E===So&&(V=e.DEPTH_COMPONENT16),V}function C(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function y(L){const E=L.target;E.removeEventListener("dispose",y),P(E),E.isVideoTexture&&h.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),_(E)}function P(L){const E=i.get(L);if(E.__webglInit===void 0)return;const V=L.source,$=d.get(V);if($){const Z=$[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&x(L),Object.keys($).length===0&&d.delete(V)}i.remove(L)}function x(L){const E=i.get(L);e.deleteTexture(E.__webglTexture);const V=L.source,$=d.get(V);delete $[E.__cacheKey],o.memory.textures--}function _(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let Z=0;Z<E.__webglFramebuffer[$].length;Z++)e.deleteFramebuffer(E.__webglFramebuffer[$][Z]);else e.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)e.deleteFramebuffer(E.__webglFramebuffer[$]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let $=0,Z=V.length;$<Z;$++){const j=i.get(V[$]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(L)}let b=0;function R(){b=0}function I(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function D(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function G(L,E){const V=i.get(L);if(L.isVideoTexture&&Ct(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,L,E);return}}n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+E)}function O(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+E)}function X(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,E);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+E)}function z(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+E)}const Q={[bc]:e.REPEAT,[wi]:e.CLAMP_TO_EDGE,[Ec]:e.MIRRORED_REPEAT},tt={[Sn]:e.NEAREST,[Ig]:e.NEAREST_MIPMAP_NEAREST,[Wo]:e.NEAREST_MIPMAP_LINEAR,[dn]:e.LINEAR,[bl]:e.LINEAR_MIPMAP_NEAREST,[Ti]:e.LINEAR_MIPMAP_LINEAR},pt={[kg]:e.NEVER,[Hg]:e.ALWAYS,[Bg]:e.LESS,[bp]:e.LEQUAL,[Og]:e.EQUAL,[Vg]:e.GEQUAL,[zg]:e.GREATER,[Gg]:e.NOTEQUAL};function Lt(L,E){if(E.type===ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===dn||E.magFilter===bl||E.magFilter===Wo||E.magFilter===Ti||E.minFilter===dn||E.minFilter===bl||E.minFilter===Wo||E.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Q[E.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Q[E.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Q[E.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,tt[E.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==Wo&&E.minFilter!==Ti||E.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Vt(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",y));const $=E.source;let Z=d.get($);Z===void 0&&(Z={},d.set($,Z));const j=D(E);if(j!==L.__cacheKey){Z[j]===void 0&&(Z[j]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Z[j].usedTimes++;const St=Z[L.__cacheKey];St!==void 0&&(Z[L.__cacheKey].usedTimes--,St.usedTimes===0&&x(E)),L.__cacheKey=j,L.__webglTexture=Z[j].texture}return V}function Y(L,E,V){let $=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=e.TEXTURE_3D);const Z=Vt(L,E),j=E.source;n.bindTexture($,L.__webglTexture,e.TEXTURE0+V);const St=i.get(j);if(j.version!==St.__version||Z===!0){n.activeTexture(e.TEXTURE0+V);const ot=jt.getPrimaries(jt.workingColorSpace),ht=E.colorSpace===Zi?null:jt.getPrimaries(E.colorSpace),Yt=E.colorSpace===Zi||ot===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let et=v(E.image,!1,s.maxTextureSize);et=de(E,et);const dt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type);let It=M(E.internalFormat,dt,Rt,E.colorSpace,E.isVideoTexture);Lt($,E);let ft;const Xt=E.mipmaps,Bt=E.isVideoTexture!==!0,ce=St.__version===void 0||Z===!0,F=j.dataReady,rt=C(E,et);if(E.isDepthTexture)It=S(E.format===xr,E.type),ce&&(Bt?n.texStorage2D(e.TEXTURE_2D,1,It,et.width,et.height):n.texImage2D(e.TEXTURE_2D,0,It,et.width,et.height,0,dt,Rt,null));else if(E.isDataTexture)if(Xt.length>0){Bt&&ce&&n.texStorage2D(e.TEXTURE_2D,rt,It,Xt[0].width,Xt[0].height);for(let q=0,K=Xt.length;q<K;q++)ft=Xt[q],Bt?F&&n.texSubImage2D(e.TEXTURE_2D,q,0,0,ft.width,ft.height,dt,Rt,ft.data):n.texImage2D(e.TEXTURE_2D,q,It,ft.width,ft.height,0,dt,Rt,ft.data);E.generateMipmaps=!1}else Bt?(ce&&n.texStorage2D(e.TEXTURE_2D,rt,It,et.width,et.height),F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,et.width,et.height,dt,Rt,et.data)):n.texImage2D(e.TEXTURE_2D,0,It,et.width,et.height,0,dt,Rt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,It,Xt[0].width,Xt[0].height,et.depth);for(let q=0,K=Xt.length;q<K;q++)if(ft=Xt[q],E.format!==kn)if(dt!==null)if(Bt){if(F)if(E.layerUpdates.size>0){const ct=Od(ft.width,ft.height,E.format,E.type);for(const at of E.layerUpdates){const Ft=ft.data.subarray(at*ct/ft.data.BYTES_PER_ELEMENT,(at+1)*ct/ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,at,ft.width,ft.height,1,dt,Ft)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,ft.width,ft.height,et.depth,dt,ft.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,q,It,ft.width,ft.height,et.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?F&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,ft.width,ft.height,et.depth,dt,Rt,ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,q,It,ft.width,ft.height,et.depth,0,dt,Rt,ft.data)}else{Bt&&ce&&n.texStorage2D(e.TEXTURE_2D,rt,It,Xt[0].width,Xt[0].height);for(let q=0,K=Xt.length;q<K;q++)ft=Xt[q],E.format!==kn?dt!==null?Bt?F&&n.compressedTexSubImage2D(e.TEXTURE_2D,q,0,0,ft.width,ft.height,dt,ft.data):n.compressedTexImage2D(e.TEXTURE_2D,q,It,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&n.texSubImage2D(e.TEXTURE_2D,q,0,0,ft.width,ft.height,dt,Rt,ft.data):n.texImage2D(e.TEXTURE_2D,q,It,ft.width,ft.height,0,dt,Rt,ft.data)}else if(E.isDataArrayTexture)if(Bt){if(ce&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,It,et.width,et.height,et.depth),F)if(E.layerUpdates.size>0){const q=Od(et.width,et.height,E.format,E.type);for(const K of E.layerUpdates){const ct=et.data.subarray(K*q/et.data.BYTES_PER_ELEMENT,(K+1)*q/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,dt,Rt,ct)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,Rt,et.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,It,et.width,et.height,et.depth,0,dt,Rt,et.data);else if(E.isData3DTexture)Bt?(ce&&n.texStorage3D(e.TEXTURE_3D,rt,It,et.width,et.height,et.depth),F&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,Rt,et.data)):n.texImage3D(e.TEXTURE_3D,0,It,et.width,et.height,et.depth,0,dt,Rt,et.data);else if(E.isFramebufferTexture){if(ce)if(Bt)n.texStorage2D(e.TEXTURE_2D,rt,It,et.width,et.height);else{let q=et.width,K=et.height;for(let ct=0;ct<rt;ct++)n.texImage2D(e.TEXTURE_2D,ct,It,q,K,0,dt,Rt,null),q>>=1,K>>=1}}else if(Xt.length>0){if(Bt&&ce){const q=Tt(Xt[0]);n.texStorage2D(e.TEXTURE_2D,rt,It,q.width,q.height)}for(let q=0,K=Xt.length;q<K;q++)ft=Xt[q],Bt?F&&n.texSubImage2D(e.TEXTURE_2D,q,0,0,dt,Rt,ft):n.texImage2D(e.TEXTURE_2D,q,It,dt,Rt,ft);E.generateMipmaps=!1}else if(Bt){if(ce){const q=Tt(et);n.texStorage2D(e.TEXTURE_2D,rt,It,q.width,q.height)}F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,Rt,et)}else n.texImage2D(e.TEXTURE_2D,0,It,dt,Rt,et);g(E)&&f($),St.__version=j.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function J(L,E,V){if(E.image.length!==6)return;const $=Vt(L,E),Z=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+V);const j=i.get(Z);if(Z.version!==j.__version||$===!0){n.activeTexture(e.TEXTURE0+V);const St=jt.getPrimaries(jt.workingColorSpace),ot=E.colorSpace===Zi?null:jt.getPrimaries(E.colorSpace),ht=E.colorSpace===Zi||St===ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!Yt&&!et?dt[K]=v(E.image[K],!0,s.maxCubemapSize):dt[K]=et?E.image[K].image:E.image[K],dt[K]=de(E,dt[K]);const Rt=dt[0],It=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),Xt=M(E.internalFormat,It,ft,E.colorSpace),Bt=E.isVideoTexture!==!0,ce=j.__version===void 0||$===!0,F=Z.dataReady;let rt=C(E,Rt);Lt(e.TEXTURE_CUBE_MAP,E);let q;if(Yt){Bt&&ce&&n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Xt,Rt.width,Rt.height);for(let K=0;K<6;K++){q=dt[K].mipmaps;for(let ct=0;ct<q.length;ct++){const at=q[ct];E.format!==kn?It!==null?Bt?F&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,at.width,at.height,It,at.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Xt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,at.width,at.height,It,ft,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Xt,at.width,at.height,0,It,ft,at.data)}}}else{if(q=E.mipmaps,Bt&&ce){q.length>0&&rt++;const K=Tt(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(et){Bt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,It,ft,dt[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,dt[K].width,dt[K].height,0,It,ft,dt[K].data);for(let ct=0;ct<q.length;ct++){const Ft=q[ct].image[K].image;Bt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Ft.width,Ft.height,It,ft,Ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Xt,Ft.width,Ft.height,0,It,ft,Ft.data)}}else{Bt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,It,ft,dt[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,It,ft,dt[K]);for(let ct=0;ct<q.length;ct++){const at=q[ct];Bt?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,It,ft,at.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Xt,It,ft,at.image[K])}}}g(E)&&f(e.TEXTURE_CUBE_MAP),j.__version=Z.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function mt(L,E,V,$,Z,j){const St=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),ht=M(V.internalFormat,St,ot,V.colorSpace),Yt=i.get(E),et=i.get(V);if(et.__renderTarget=E,!Yt.__hasExternalTextures){const dt=Math.max(1,E.width>>j),Rt=Math.max(1,E.height>>j);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,j,ht,dt,Rt,E.depth,0,St,ot,null):n.texImage2D(Z,j,ht,dt,Rt,0,St,ot,null)}n.bindFramebuffer(e.FRAMEBUFFER,L),Wt(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,Z,et.__webglTexture,0,Ht(E)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,Z,et.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(L,E,V){if(e.bindRenderbuffer(e.RENDERBUFFER,L),E.depthBuffer){const $=E.depthTexture,Z=$&&$.isDepthTexture?$.type:null,j=S(E.stencilBuffer,Z),St=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=Ht(E);Wt(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot,j,E.width,E.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot,j,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,j,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,St,e.RENDERBUFFER,L)}else{const $=E.textures;for(let Z=0;Z<$.length;Z++){const j=$[Z],St=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),ht=M(j.internalFormat,St,ot,j.colorSpace),Yt=Ht(E);V&&Wt(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Yt,ht,E.width,E.height):Wt(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Yt,ht,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,ht,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function At(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const Z=$.__webglTexture,j=Ht(E);if(E.depthTexture.format===hr)Wt(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(E.depthTexture.format===xr)Wt(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Pt(L){const E=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=$}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");At(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=e.createRenderbuffer(),it(E.__webglDepthbuffer[$],L,!1);else{const Z=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,j)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),it(E.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,Z)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(L,E,V){const $=i.get(L);E!==void 0&&mt($.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Pt(L)}function ae(L){const E=L.texture,V=i.get(L),$=i.get(E);L.addEventListener("dispose",w);const Z=L.textures,j=L.isWebGLCubeRenderTarget===!0,St=Z.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=E.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let ht=0;ht<E.mipmaps.length;ht++)V.__webglFramebuffer[ot][ht]=e.createFramebuffer()}else V.__webglFramebuffer[ot]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)V.__webglFramebuffer[ot]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(St)for(let ot=0,ht=Z.length;ot<ht;ot++){const Yt=i.get(Z[ot]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&Wt(L)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ht=Z[ot];V.__webglColorRenderbuffer[ot]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const Yt=r.convert(ht.format,ht.colorSpace),et=r.convert(ht.type),dt=M(ht.internalFormat,Yt,et,ht.colorSpace,L.isXRRenderTarget===!0),Rt=Ht(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,Rt,dt,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),it(V.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(e.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)mt(V.__webglFramebuffer[ot][ht],L,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else mt(V.__webglFramebuffer[ot],L,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(E)&&f(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(St){for(let ot=0,ht=Z.length;ot<ht;ot++){const Yt=Z[ot],et=i.get(Yt);n.bindTexture(e.TEXTURE_2D,et.__webglTexture),Lt(e.TEXTURE_2D,Yt),mt(V.__webglFramebuffer,L,Yt,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,0),g(Yt)&&f(e.TEXTURE_2D)}n.unbindTexture()}else{let ot=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ot,$.__webglTexture),Lt(ot,E),E.mipmaps&&E.mipmaps.length>0)for(let ht=0;ht<E.mipmaps.length;ht++)mt(V.__webglFramebuffer[ht],L,E,e.COLOR_ATTACHMENT0,ot,ht);else mt(V.__webglFramebuffer,L,E,e.COLOR_ATTACHMENT0,ot,0);g(E)&&f(ot),n.unbindTexture()}L.depthBuffer&&Pt(L)}function zt(L){const E=L.textures;for(let V=0,$=E.length;V<$;V++){const Z=E[V];if(g(Z)){const j=T(L),St=i.get(Z).__webglTexture;n.bindTexture(j,St),f(j),n.unbindTexture()}}}const ue=[],N=[];function Rn(L){if(L.samples>0){if(Wt(L)===!1){const E=L.textures,V=L.width,$=L.height;let Z=e.COLOR_BUFFER_BIT;const j=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,St=i.get(L),ot=E.length>1;if(ot)for(let ht=0;ht<E.length;ht++)n.bindFramebuffer(e.FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,St.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),ot){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,St.__webglColorRenderbuffer[ht]);const Yt=i.get(E[ht]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Yt,0)}e.blitFramebuffer(0,0,V,$,0,0,V,$,Z,e.NEAREST),l===!0&&(ue.length=0,N.length=0,ue.push(e.COLOR_ATTACHMENT0+ht),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ue.push(j),N.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<E.length;ht++){n.bindFramebuffer(e.FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,St.__webglColorRenderbuffer[ht]);const Yt=i.get(E[ht]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,St.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,Yt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Ht(L){return Math.min(s.maxSamples,L.samples)}function Wt(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function de(L,E){const V=L.colorSpace,$=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Fr&&V!==Zi&&(jt.getTransfer(V)===se?($!==kn||Z!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Wt}function cx(e,t){function n(i,s=Zi){let r;const o=jt.getTransfer(s);if(i===li)return e.UNSIGNED_BYTE;if(i===Ah)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ch)return e.UNSIGNED_SHORT_5_5_5_1;if(i===mp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fp)return e.BYTE;if(i===pp)return e.SHORT;if(i===So)return e.UNSIGNED_SHORT;if(i===Th)return e.INT;if(i===Rs)return e.UNSIGNED_INT;if(i===ri)return e.FLOAT;if(i===Ur)return e.HALF_FLOAT;if(i===gp)return e.ALPHA;if(i===_p)return e.RGB;if(i===kn)return e.RGBA;if(i===vp)return e.LUMINANCE;if(i===xp)return e.LUMINANCE_ALPHA;if(i===hr)return e.DEPTH_COMPONENT;if(i===xr)return e.DEPTH_STENCIL;if(i===yp)return e.RED;if(i===Ph)return e.RED_INTEGER;if(i===Mp)return e.RG;if(i===Rh)return e.RG_INTEGER;if(i===Lh)return e.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ca||i===Pa)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Tc||i===Ac||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Rc||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Rc)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Dc||i===Uc||i===Fc||i===Nc||i===kc||i===Bc||i===Oc||i===zc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===qc||i===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ra)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sp||i===jc||i===$c||i===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class hx extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pi extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ux={type:"move"};class Kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=n.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Pe({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends Nr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,p=null;const v=new px,g=n.getContextAttributes();let f=null,T=null;const M=[],S=[],C=new Gt;let y=null;const w=new Mn;w.viewport=new Ce;const P=new Mn;P.viewport=new Ce;const x=[w,P],_=new hx;let b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=M[Y];return J===void 0&&(J=new Kl,M[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=M[Y];return J===void 0&&(J=new Kl,M[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=M[Y];return J===void 0&&(J=new Kl,M[Y]=J),J.getHandSpace()};function I(Y){const J=S.indexOf(Y.inputSource);if(J===-1)return;const mt=M[J];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<M.length;Y++){const J=S[Y];J!==null&&(S[Y]=null,M[Y].disconnect(J))}b=null,R=null,v.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,T=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new is(m.framebufferWidth,m.framebufferHeight,{format:kn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,mt=null,it=null;g.depth&&(it=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=g.stencil?xr:hr,mt=g.stencil?vr:Rs);const At={colorFormat:n.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new is(d.textureWidth,d.textureHeight,{format:kn,type:li,depthTexture:new Np(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let J=0;J<Y.removed.length;J++){const mt=Y.removed[J],it=S.indexOf(mt);it>=0&&(S[it]=null,M[it].disconnect(mt))}for(let J=0;J<Y.added.length;J++){const mt=Y.added[J];let it=S.indexOf(mt);if(it===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=S.length){S.push(mt),it=Pt;break}else if(S[Pt]===null){S[Pt]=mt,it=Pt;break}if(it===-1)break}const At=M[it];At&&At.connect(mt)}}const O=new U,X=new U;function z(Y,J,mt){O.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(mt.matrixWorld);const it=O.distanceTo(X),At=J.projectionMatrix.elements,Pt=mt.projectionMatrix.elements,Ut=At[14]/(At[10]-1),ae=At[14]/(At[10]+1),zt=(At[9]+1)/At[5],ue=(At[9]-1)/At[5],N=(At[8]-1)/At[0],Rn=(Pt[8]+1)/Pt[0],Ht=Ut*N,Wt=Ut*Rn,Ct=it/(-N+Rn),de=Ct*-N;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(de),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Tt=Ut+Ct,L=ae+Ct,E=Ht-de,V=Wt+(it-de),$=zt*ae/L*Tt,Z=ue*ae/L*Tt;Y.projectionMatrix.makePerspective(E,V,$,Z,Tt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,mt=Y.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),_.near=P.near=w.near=J,_.far=P.far=w.far=mt,(b!==_.near||R!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,R=_.far),w.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,_.layers.mask=w.layers.mask|P.layers.mask;const it=Y.parent,At=_.cameras;Q(_,it);for(let Pt=0;Pt<At.length;Pt++)Q(At[Pt],it);At.length===2?z(_,w,P):_.projectionMatrix.copy(w.projectionMatrix),tt(Y,_,it)};function tt(Y,J,mt){mt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let pt=null;function Lt(Y,J){if(h=J.getViewerPose(c||o),p=J,h!==null){const mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let it=!1;mt.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Pt=0;Pt<mt.length;Pt++){const Ut=mt[Pt];let ae=null;if(m!==null)ae=m.getViewport(Ut);else{const ue=u.getViewSubImage(d,Ut);ae=ue.viewport,Pt===0&&(t.setRenderTargetTextures(T,ue.colorTexture,d.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(T))}let zt=x[Pt];zt===void 0&&(zt=new Mn,zt.layers.enable(Pt),zt.viewport=new Ce,x[Pt]=zt),zt.matrix.fromArray(Ut.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Ut.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(_.matrix.copy(zt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(zt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=u.getDepthInformation(mt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let mt=0;mt<M.length;mt++){const it=S[mt],At=M[mt];it!==null&&At!==void 0&&At.update(it,J,c||o)}pt&&pt(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}const Vt=new Up;Vt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const fs=new Di,gx=new Se;function _x(e,t){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Rp(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,T,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,S)):f.isMeshMatcapMaterial?(r(g,f),p(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,T,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===fn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===fn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const T=t.get(f),M=T.envMap,S=T.envMapRotation;M&&(g.envMap.value=M,fs.copy(S),fs.x*=-1,fs.y*=-1,fs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(fs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,T,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*T,g.scale.value=M*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,T){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const T=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vx(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){const S=M.program;i.uniformBlockBinding(T,S)}function c(T,M){let S=s[T.id];S===void 0&&(p(T),S=h(T),s[T.id]=S,T.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(T,C);const y=t.render.frame;r[T.id]!==y&&(d(T),r[T.id]=y)}function h(T){const M=u();T.__bindingPointIndex=M;const S=e.createBuffer(),C=T.__size,y=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,C,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,S),S}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const M=s[T.id],S=T.uniforms,C=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let y=0,w=S.length;y<w;y++){const P=Array.isArray(S[y])?S[y]:[S[y]];for(let x=0,_=P.length;x<_;x++){const b=P[x];if(m(b,y,x,C)===!0){const R=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let D=0;for(let G=0;G<I.length;G++){const O=I[G],X=v(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,R+D,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(T,M,S,C){const y=T.value,w=M+"_"+S;if(C[w]===void 0)return typeof y=="number"||typeof y=="boolean"?C[w]=y:C[w]=y.clone(),!0;{const P=C[w];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return C[w]=y,!0}else if(P.equals(y)===!1)return P.copy(y),!0}return!1}function p(T){const M=T.uniforms;let S=0;const C=16;for(let w=0,P=M.length;w<P;w++){const x=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,b=x.length;_<b;_++){const R=x[_],I=Array.isArray(R.value)?R.value:[R.value];for(let D=0,G=I.length;D<G;D++){const O=I[D],X=v(O),z=S%C,Q=z%X.boundary,tt=z+Q;S+=Q,tt!==0&&C-tt<X.storage&&(S+=C-tt),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=X.storage}}}const y=S%C;return y>0&&(S+=C-y),T.__size=S,T.__cache={},this}function v(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function g(T){const M=T.target;M.removeEventListener("dispose",g);const S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const T in s)e.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class xx{constructor(t={}){const{canvas:n=a1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const T=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Li,this.toneMappingExposure=1;const S=this;let C=!1,y=0,w=0,P=null,x=-1,_=null;const b=new Ce,R=new Ce;let I=null;const D=new $t(0);let G=0,O=n.width,X=n.height,z=1,Q=null,tt=null;const pt=new Ce(0,0,O,X),Lt=new Ce(0,0,O,X);let Vt=!1;const Y=new Dp;let J=!1,mt=!1;const it=new Se,At=new Se,Pt=new U,Ut=new Ce,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function ue(){return P===null?z:1}let N=i;function Rn(A,k){return n.getContext(A,k)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${wh}`),n.addEventListener("webglcontextlost",K,!1),n.addEventListener("webglcontextrestored",ct,!1),n.addEventListener("webglcontextcreationerror",at,!1),N===null){const k="webgl2";if(N=Rn(k,A),N===null)throw Rn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ht,Wt,Ct,de,Tt,L,E,V,$,Z,j,St,ot,ht,Yt,et,dt,Rt,It,ft,Xt,Bt,ce,F;function rt(){Ht=new Ev(N),Ht.init(),Bt=new cx(N,Ht),Wt=new vv(N,Ht,t,Bt),Ct=new ox(N,Ht),Wt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),de=new Av(N),Tt=new X3,L=new lx(N,Ht,Ct,Tt,Wt,Bt,de),E=new yv(S),V=new bv(S),$=new U1(N),ce=new gv(N,$),Z=new wv(N,$,de,ce),j=new Pv(N,Z,$,de),It=new Cv(N,Wt,L),et=new xv(Tt),St=new W3(S,E,V,Ht,Wt,ce,et),ot=new _x(S,Tt),ht=new Y3,Yt=new Q3(Ht),Rt=new mv(S,E,V,Ct,j,m,l),dt=new sx(S,j,Wt),F=new vx(N,de,Wt,Ct),ft=new _v(N,Ht,de),Xt=new Tv(N,Ht,de),de.programs=St.programs,S.capabilities=Wt,S.extensions=Ht,S.properties=Tt,S.renderLists=ht,S.shadowMap=dt,S.state=Ct,S.info=de}rt();const q=new mx(S,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(O,X,!1))},this.getSize=function(A){return A.set(O,X)},this.setSize=function(A,k,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,X=k,n.width=Math.floor(A*z),n.height=Math.floor(k*z),H===!0&&(n.style.width=A+"px",n.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(O*z,X*z).floor()},this.setDrawingBufferSize=function(A,k,H){O=A,X=k,z=H,n.width=Math.floor(A*H),n.height=Math.floor(k*H),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(pt)},this.setViewport=function(A,k,H,W){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,k,H,W),Ct.viewport(b.copy(pt).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(Lt)},this.setScissor=function(A,k,H,W){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,k,H,W),Ct.scissor(R.copy(Lt).multiplyScalar(z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Ct.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(A=!0,k=!0,H=!0){let W=0;if(A){let B=!1;if(P!==null){const nt=P.texture.format;B=nt===Lh||nt===Rh||nt===Ph}if(B){const nt=P.texture.type,lt=nt===li||nt===Rs||nt===So||nt===vr||nt===Ah||nt===Ch,gt=Rt.getClearColor(),_t=Rt.getClearAlpha(),Dt=gt.r,Nt=gt.g,vt=gt.b;lt?(p[0]=Dt,p[1]=Nt,p[2]=vt,p[3]=_t,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=Dt,v[1]=Nt,v[2]=vt,v[3]=_t,N.clearBufferiv(N.COLOR,0,v))}else W|=N.COLOR_BUFFER_BIT}k&&(W|=N.DEPTH_BUFFER_BIT),H&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",K,!1),n.removeEventListener("webglcontextrestored",ct,!1),n.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Yt.dispose(),Tt.dispose(),E.dispose(),V.dispose(),j.dispose(),ce.dispose(),F.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",Fu),q.removeEventListener("sessionend",Nu),as.stop()};function K(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=de.autoReset,k=dt.enabled,H=dt.autoUpdate,W=dt.needsUpdate,B=dt.type;rt(),de.autoReset=A,dt.enabled=k,dt.autoUpdate=H,dt.needsUpdate=W,dt.type=B}function at(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){const k=A.target;k.removeEventListener("dispose",Ft),Ee(k)}function Ee(A){Ye(A),Tt.remove(A)}function Ye(A){const k=Tt.get(A).programs;k!==void 0&&(k.forEach(function(H){St.releaseProgram(H)}),A.isShaderMaterial&&St.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,H,W,B,nt){k===null&&(k=ae);const lt=B.isMesh&&B.matrixWorld.determinant()<0,gt=Qm(A,k,H,W,B);Ct.setMaterial(W,lt);let _t=H.index,Dt=1;if(W.wireframe===!0){if(_t=Z.getWireframeAttribute(H),_t===void 0)return;Dt=2}const Nt=H.drawRange,vt=H.attributes.position;let Zt=Nt.start*Dt,he=(Nt.start+Nt.count)*Dt;nt!==null&&(Zt=Math.max(Zt,nt.start*Dt),he=Math.min(he,(nt.start+nt.count)*Dt)),_t!==null?(Zt=Math.max(Zt,0),he=Math.min(he,_t.count)):vt!=null&&(Zt=Math.max(Zt,0),he=Math.min(he,vt.count));const fe=he-Zt;if(fe<0||fe===1/0)return;ce.setup(B,W,gt,H,_t);let hn,te=ft;if(_t!==null&&(hn=$.get(_t),te=Xt,te.setIndex(hn)),B.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*ue()),te.setMode(N.LINES)):te.setMode(N.TRIANGLES);else if(B.isLine){let bt=W.linewidth;bt===void 0&&(bt=1),Ct.setLineWidth(bt*ue()),B.isLineSegments?te.setMode(N.LINES):B.isLineLoop?te.setMode(N.LINE_LOOP):te.setMode(N.LINE_STRIP)}else B.isPoints?te.setMode(N.POINTS):B.isSprite&&te.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const bt=B._multiDrawStarts,gi=B._multiDrawCounts,ee=B._multiDrawCount,Vn=_t?$.get(_t).bytesPerElement:1,Os=Tt.get(W).currentProgram.getUniforms();for(let mn=0;mn<ee;mn++)Os.setValue(N,"_gl_DrawID",mn),te.render(bt[mn]/Vn,gi[mn])}else if(B.isInstancedMesh)te.renderInstances(Zt,fe,B.count);else if(H.isInstancedBufferGeometry){const bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,gi=Math.min(H.instanceCount,bt);te.renderInstances(Zt,fe,gi)}else te.render(Zt,fe)};function ne(A,k,H){A.transparent===!0&&A.side===Nn&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Ho(A,k,H),A.side=ns,A.needsUpdate=!0,Ho(A,k,H),A.side=Nn):Ho(A,k,H)}this.compile=function(A,k,H=null){H===null&&(H=A),f=Yt.get(H),f.init(k),M.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),A!==H&&A.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const W=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const nt=B.material;if(nt)if(Array.isArray(nt))for(let lt=0;lt<nt.length;lt++){const gt=nt[lt];ne(gt,H,B),W.add(gt)}else ne(nt,H,B),W.add(nt)}),M.pop(),f=null,W},this.compileAsync=function(A,k,H=null){const W=this.compile(A,k,H);return new Promise(B=>{function nt(){if(W.forEach(function(lt){Tt.get(lt).currentProgram.isReady()&&W.delete(lt)}),W.size===0){B(A);return}setTimeout(nt,10)}Ht.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Gn=null;function mi(A){Gn&&Gn(A)}function Fu(){as.stop()}function Nu(){as.start()}const as=new Up;as.setAnimationLoop(mi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(A){Gn=A,q.setAnimationLoop(A),A===null?as.stop():as.start()},q.addEventListener("sessionstart",Fu),q.addEventListener("sessionend",Nu),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,k,P),f=Yt.get(A,M.length),f.init(k),M.push(f),At.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(At),mt=this.localClippingEnabled,J=et.init(this.clippingPlanes,mt),g=ht.get(A,T.length),g.init(),T.push(g),q.enabled===!0&&q.isPresenting===!0){const nt=S.xr.getDepthSensingMesh();nt!==null&&Sl(nt,k,-1/0,S.sortObjects)}Sl(A,k,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(Q,tt),zt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,zt&&Rt.addToRenderList(g,A),this.info.render.frame++,J===!0&&et.beginShadows();const H=f.state.shadowsArray;dt.render(H,A,k),J===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,B=g.transmissive;if(f.setupLights(),k.isArrayCamera){const nt=k.cameras;if(B.length>0)for(let lt=0,gt=nt.length;lt<gt;lt++){const _t=nt[lt];Bu(W,B,A,_t)}zt&&Rt.render(A);for(let lt=0,gt=nt.length;lt<gt;lt++){const _t=nt[lt];ku(g,A,_t,_t.viewport)}}else B.length>0&&Bu(W,B,A,k),zt&&Rt.render(A),ku(g,A,k);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(S,A,k),ce.resetDefaultState(),x=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],J===!0&&et.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Sl(A,k,H,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){W&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(At);const lt=j.update(A),gt=A.material;gt.visible&&g.push(A,lt,gt,H,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const lt=j.update(A),gt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ut.copy(lt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(At)),Array.isArray(gt)){const _t=lt.groups;for(let Dt=0,Nt=_t.length;Dt<Nt;Dt++){const vt=_t[Dt],Zt=gt[vt.materialIndex];Zt&&Zt.visible&&g.push(A,lt,Zt,H,Ut.z,vt)}}else gt.visible&&g.push(A,lt,gt,H,Ut.z,null)}}const nt=A.children;for(let lt=0,gt=nt.length;lt<gt;lt++)Sl(nt[lt],k,H,W)}function ku(A,k,H,W){const B=A.opaque,nt=A.transmissive,lt=A.transparent;f.setupLightsView(H),J===!0&&et.setGlobalState(S.clippingPlanes,H),W&&Ct.viewport(b.copy(W)),B.length>0&&Vo(B,k,H),nt.length>0&&Vo(nt,k,H),lt.length>0&&Vo(lt,k,H),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Bu(A,k,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new is(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ur:li,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[W.id],lt=W.viewport||b;nt.setSize(lt.z,lt.w);const gt=S.getRenderTarget();S.setRenderTarget(nt),S.getClearColor(D),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),zt&&Rt.render(H);const _t=S.toneMapping;S.toneMapping=Li;const Dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),J===!0&&et.setGlobalState(S.clippingPlanes,W),Vo(A,H,W),L.updateMultisampleRenderTarget(nt),L.updateRenderTargetMipmap(nt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let vt=0,Zt=k.length;vt<Zt;vt++){const he=k[vt],fe=he.object,hn=he.geometry,te=he.material,bt=he.group;if(te.side===Nn&&fe.layers.test(W.layers)){const gi=te.side;te.side=fn,te.needsUpdate=!0,Ou(fe,H,W,hn,te,bt),te.side=gi,te.needsUpdate=!0,Nt=!0}}Nt===!0&&(L.updateMultisampleRenderTarget(nt),L.updateRenderTargetMipmap(nt))}S.setRenderTarget(gt),S.setClearColor(D,G),Dt!==void 0&&(W.viewport=Dt),S.toneMapping=_t}function Vo(A,k,H){const W=k.isScene===!0?k.overrideMaterial:null;for(let B=0,nt=A.length;B<nt;B++){const lt=A[B],gt=lt.object,_t=lt.geometry,Dt=W===null?lt.material:W,Nt=lt.group;gt.layers.test(H.layers)&&Ou(gt,k,H,_t,Dt,Nt)}}function Ou(A,k,H,W,B,nt){A.onBeforeRender(S,k,H,W,B,nt),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(S,k,H,W,A,nt),B.transparent===!0&&B.side===Nn&&B.forceSinglePass===!1?(B.side=fn,B.needsUpdate=!0,S.renderBufferDirect(H,k,W,B,A,nt),B.side=ns,B.needsUpdate=!0,S.renderBufferDirect(H,k,W,B,A,nt),B.side=Nn):S.renderBufferDirect(H,k,W,B,A,nt),A.onAfterRender(S,k,H,W,B,nt)}function Ho(A,k,H){k.isScene!==!0&&(k=ae);const W=Tt.get(A),B=f.state.lights,nt=f.state.shadowsArray,lt=B.state.version,gt=St.getParameters(A,B.state,nt,k,H),_t=St.getProgramCacheKey(gt);let Dt=W.programs;W.environment=A.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(A.isMeshStandardMaterial?V:E).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Ft),Dt=new Map,W.programs=Dt);let Nt=Dt.get(_t);if(Nt!==void 0){if(W.currentProgram===Nt&&W.lightsStateVersion===lt)return Gu(A,gt),Nt}else gt.uniforms=St.getUniforms(A),A.onBeforeCompile(gt,S),Nt=St.acquireProgram(gt,_t),Dt.set(_t,Nt),W.uniforms=gt.uniforms;const vt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(vt.clippingPlanes=et.uniform),Gu(A,gt),W.needsLights=eg(A),W.lightsStateVersion=lt,W.needsLights&&(vt.ambientLightColor.value=B.state.ambient,vt.lightProbe.value=B.state.probe,vt.directionalLights.value=B.state.directional,vt.directionalLightShadows.value=B.state.directionalShadow,vt.spotLights.value=B.state.spot,vt.spotLightShadows.value=B.state.spotShadow,vt.rectAreaLights.value=B.state.rectArea,vt.ltc_1.value=B.state.rectAreaLTC1,vt.ltc_2.value=B.state.rectAreaLTC2,vt.pointLights.value=B.state.point,vt.pointLightShadows.value=B.state.pointShadow,vt.hemisphereLights.value=B.state.hemi,vt.directionalShadowMap.value=B.state.directionalShadowMap,vt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,vt.spotShadowMap.value=B.state.spotShadowMap,vt.spotLightMatrix.value=B.state.spotLightMatrix,vt.spotLightMap.value=B.state.spotLightMap,vt.pointShadowMap.value=B.state.pointShadowMap,vt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Nt,W.uniformsList=null,Nt}function zu(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=La.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Gu(A,k){const H=Tt.get(A);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function Qm(A,k,H,W,B){k.isScene!==!0&&(k=ae),L.resetTextureUnits();const nt=k.fog,lt=W.isMeshStandardMaterial?k.environment:null,gt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fr,_t=(W.isMeshStandardMaterial?V:E).get(W.envMap||lt),Dt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),vt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,he=!!H.morphAttributes.color;let fe=Li;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(fe=S.toneMapping);const hn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,te=hn!==void 0?hn.length:0,bt=Tt.get(W),gi=f.state.lights;if(J===!0&&(mt===!0||A!==_)){const Ln=A===_&&W.id===x;et.setState(W,A,Ln)}let ee=!1;W.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==gi.state.version||bt.outputColorSpace!==gt||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==_t||W.fog===!0&&bt.fog!==nt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Dt||bt.vertexTangents!==Nt||bt.morphTargets!==vt||bt.morphNormals!==Zt||bt.morphColors!==he||bt.toneMapping!==fe||bt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,bt.__version=W.version);let Vn=bt.currentProgram;ee===!0&&(Vn=Ho(W,k,B));let Os=!1,mn=!1,Qr=!1;const pe=Vn.getUniforms(),ti=bt.uniforms;if(Ct.useProgram(Vn.program)&&(Os=!0,mn=!0,Qr=!0),W.id!==x&&(x=W.id,mn=!0),Os||_!==A){Ct.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),c1(it),h1(it),pe.setValue(N,"projectionMatrix",it)):pe.setValue(N,"projectionMatrix",A.projectionMatrix),pe.setValue(N,"viewMatrix",A.matrixWorldInverse);const Bi=pe.map.cameraPosition;Bi!==void 0&&Bi.setValue(N,Pt.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&pe.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,mn=!0,Qr=!0)}if(B.isSkinnedMesh){pe.setOptional(N,B,"bindMatrix"),pe.setOptional(N,B,"bindMatrixInverse");const Ln=B.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),pe.setValue(N,"boneTexture",Ln.boneTexture,L))}B.isBatchedMesh&&(pe.setOptional(N,B,"batchingTexture"),pe.setValue(N,"batchingTexture",B._matricesTexture,L),pe.setOptional(N,B,"batchingIdTexture"),pe.setValue(N,"batchingIdTexture",B._indirectTexture,L),pe.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&pe.setValue(N,"batchingColorTexture",B._colorsTexture,L));const to=H.morphAttributes;if((to.position!==void 0||to.normal!==void 0||to.color!==void 0)&&It.update(B,H,Vn),(mn||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,pe.setValue(N,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ti.envMap.value=_t,ti.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(ti.envMapIntensity.value=k.environmentIntensity),mn&&(pe.setValue(N,"toneMappingExposure",S.toneMappingExposure),bt.needsLights&&tg(ti,Qr),nt&&W.fog===!0&&ot.refreshFogUniforms(ti,nt),ot.refreshMaterialUniforms(ti,W,z,X,f.state.transmissionRenderTarget[A.id]),La.upload(N,zu(bt),ti,L)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(La.upload(N,zu(bt),ti,L),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(N,"center",B.center),pe.setValue(N,"modelViewMatrix",B.modelViewMatrix),pe.setValue(N,"normalMatrix",B.normalMatrix),pe.setValue(N,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ln=W.uniformsGroups;for(let Bi=0,Oi=Ln.length;Bi<Oi;Bi++){const Vu=Ln[Bi];F.update(Vu,Vn),F.bind(Vu,Vn)}}return Vn}function tg(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function eg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,k,H){Tt.get(A.texture).__webglTexture=k,Tt.get(A.depthTexture).__webglTexture=H;const W=Tt.get(A);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const H=Tt.get(A);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,H=0){P=A,y=k,w=H;let W=!0,B=null,nt=!1,lt=!1;if(A){const _t=Tt.get(A);if(_t.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(_t.__hasExternalTextures)L.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const vt=A.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&Tt.has(vt)&&(A.width!==vt.image.width||A.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(lt=!0);const Nt=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?B=Nt[k][H]:B=Nt[k],nt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?B=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[H]:B=Nt,b.copy(A.viewport),R.copy(A.scissor),I=A.scissorTest}else b.copy(pt).multiplyScalar(z).floor(),R.copy(Lt).multiplyScalar(z).floor(),I=Vt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,B)&&W&&Ct.drawBuffers(A,B),Ct.viewport(b),Ct.scissor(R),Ct.setScissorTest(I),nt){const _t=Tt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,H)}else if(lt){const _t=Tt.get(A.texture),Dt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,H||0,Dt)}x=-1},this.readRenderTargetPixels=function(A,k,H,W,B,nt,lt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){Ct.bindFramebuffer(N.FRAMEBUFFER,gt);try{const _t=A.texture,Dt=_t.format,Nt=_t.type;if(!Wt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&H>=0&&H<=A.height-B&&N.readPixels(k,H,W,B,Bt.convert(Dt),Bt.convert(Nt),nt)}finally{const _t=P!==null?Tt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(A,k,H,W,B,nt,lt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){const _t=A.texture,Dt=_t.format,Nt=_t.type;if(!Wt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-W&&H>=0&&H<=A.height-B){Ct.bindFramebuffer(N.FRAMEBUFFER,gt);const vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(k,H,W,B,Bt.convert(Dt),Bt.convert(Nt),0);const Zt=P!==null?Tt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Zt);const he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await l1(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(vt),N.deleteSync(he),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,H=0){A.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const W=Math.pow(2,-H),B=Math.floor(A.image.width*W),nt=Math.floor(A.image.height*W),lt=k!==null?k.x:0,gt=k!==null?k.y:0;L.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,lt,gt,B,nt),Ct.unbindTexture()},this.copyTextureToTexture=function(A,k,H=null,W=null,B=0){A.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1],k=arguments[2],B=arguments[3]||0,H=null);let nt,lt,gt,_t,Dt,Nt,vt,Zt,he;const fe=A.isCompressedTexture?A.mipmaps[B]:A.image;H!==null?(nt=H.max.x-H.min.x,lt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,_t=H.min.x,Dt=H.min.y,Nt=H.isBox3?H.min.z:0):(nt=fe.width,lt=fe.height,gt=fe.depth||1,_t=0,Dt=0,Nt=0),W!==null?(vt=W.x,Zt=W.y,he=W.z):(vt=0,Zt=0,he=0);const hn=Bt.convert(k.format),te=Bt.convert(k.type);let bt;k.isData3DTexture?(L.setTexture3D(k,0),bt=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),bt=N.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),bt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const gi=N.getParameter(N.UNPACK_ROW_LENGTH),ee=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Vn=N.getParameter(N.UNPACK_SKIP_PIXELS),Os=N.getParameter(N.UNPACK_SKIP_ROWS),mn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const Qr=A.isDataArrayTexture||A.isData3DTexture,pe=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const ti=Tt.get(A),to=Tt.get(k),Ln=Tt.get(ti.__renderTarget),Bi=Tt.get(to.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Oi=0;Oi<gt;Oi++)Qr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(A).__webglTexture,B,Nt+Oi),A.isDepthTexture?(pe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,B,he+Oi),N.blitFramebuffer(_t,Dt,nt,lt,vt,Zt,nt,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):pe?N.copyTexSubImage3D(bt,B,vt,Zt,he+Oi,_t,Dt,nt,lt):N.copyTexSubImage2D(bt,B,vt,Zt,he+Oi,_t,Dt,nt,lt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pe?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(bt,B,vt,Zt,he,nt,lt,gt,hn,te,fe.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,B,vt,Zt,he,nt,lt,gt,hn,fe.data):N.texSubImage3D(bt,B,vt,Zt,he,nt,lt,gt,hn,te,fe):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,vt,Zt,nt,lt,hn,te,fe.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,vt,Zt,fe.width,fe.height,hn,fe.data):N.texSubImage2D(N.TEXTURE_2D,B,vt,Zt,nt,lt,hn,te,fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,gi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Os),N.pixelStorei(N.UNPACK_SKIP_IMAGES,mn),B===0&&k.generateMipmaps&&N.generateMipmap(bt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(A,k,H=null,W=null,B=0){return A.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,A=arguments[2],k=arguments[3],B=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,H,W,B)},this.initRenderTarget=function(A){Tt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){y=0,w=0,P=null,Ct.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),n.unpackColorSpace=jt._getUnpackColorSpace()}}class Ia extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class yx extends Xe{constructor(t=null,n=1,i=1,s,r,o,a,l,c=Sn,h=Sn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mx extends Io{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zd=new Se,Jc=new Za,ua=new Ka,da=new U;class xs extends cn{constructor(t=new Fe,n=new Mx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;zd.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=d,v=m;p<v;p++){const g=c.getX(p);da.fromBufferAttribute(u,g),Gd(da,g,l,s,t,n,this)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=d,v=m;p<v;p++)da.fromBufferAttribute(u,p),Gd(da,p,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gd(e,t,n,i,s,r,o){const a=Jc.distanceSqToPoint(e);if(a<n){const l=new U;Jc.closestPointToPoint(e,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Sx extends Xe{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ba extends Fe{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],l=[],c=new U,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const m=i+u/n*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fh extends Fe{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let p=0;const v=[],g=i/2;let f=0;T(),o===!1&&(t>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(m,2));function T(){const S=new U,C=new U;let y=0;const w=(n-t)/i;for(let P=0;P<=r;P++){const x=[],_=P/r,b=_*(n-t)+t;for(let R=0;R<=s;R++){const I=R/s,D=I*l+a,G=Math.sin(D),O=Math.cos(D);C.x=b*G,C.y=-_*i+g,C.z=b*O,u.push(C.x,C.y,C.z),S.set(G,w,O).normalize(),d.push(S.x,S.y,S.z),m.push(I,1-_),x.push(p++)}v.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){const _=v[x][P],b=v[x+1][P],R=v[x+1][P+1],I=v[x][P+1];(t>0||x!==0)&&(h.push(_,b,I),y+=3),(n>0||x!==r-1)&&(h.push(b,R,I),y+=3)}c.addGroup(f,y,0),f+=y}function M(S){const C=p,y=new Gt,w=new U;let P=0;const x=S===!0?t:n,_=S===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*_,0),d.push(0,_,0),m.push(.5,.5),p++;const b=p;for(let R=0;R<=s;R++){const D=R/s*l+a,G=Math.cos(D),O=Math.sin(D);w.x=x*O,w.y=g*_,w.z=x*G,u.push(w.x,w.y,w.z),d.push(0,_,0),y.x=G*.5+.5,y.y=O*.5*_+.5,m.push(y.x,y.y),p++}for(let R=0;R<s;R++){const I=C+R,D=b+R;S===!0?h.push(D,D+1,I):h.push(D+1,D,I),P+=3}c.addGroup(f,P,S===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Vd=new Se;class Gp{constructor(t,n,i=0,s=1/0){this.ray=new Za(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Dh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,n=!0,i=[]){return Qc(t,this,i,n),i.sort(Hd),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,i,n);return i.sort(Hd),i}}function Hd(e,t){return e.distance-t.distance}function Qc(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wh);const _o={miOrange:{id:"miOrange",name:"小米橙金",swatch:"linear-gradient(135deg, #ff6900 0%, #ffd06b 100%)",accent:"#ff8a34",accentSoft:"rgba(255, 105, 0, 0.26)",palette:[[3.15,1.42,.28],[2.65,1.92,.62],[3.35,3.05,2.55],[1.85,.68,.22],[3.85,2.55,.92]],starBody:[3.75,2.15,.55],starCore:[10,8.9,6.2],skyBase:[.008,.004,.005],skyGlow:[.02,.009,.004],floorHaze:[.036,.015,.005],ribbonColor:[3.15,2.18,1.05],textColor:"#ffeed8",textShadow:"0 1px 2px #000, 0 0 8px #ff9442, 0 0 20px #ff6900",sparkColors:[[4.1,2.1,.5],[3.9,3,1.2],[4.2,3.8,3.2]]},pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},bx=["classicEmerald","miOrange","pinkGold","auroraIce","violetNebula"],fa={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},ie=Math.PI*2,Eo=4.65,Nh=(e,t,n)=>Math.max(t,Math.min(n,e)),ts=e=>{const t=Nh(e,0,1);return t*t*(3-2*t)};class Or{constructor(t){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(ie*s)}}function Is(e,t,n,i,s){const r=Math.cos(i),o=Math.sin(i),a=e*r-t*o,l=e*o+t*r,c=Math.cos(s),h=Math.sin(s),u=l*c-n*h,d=l*h+n*c;return[a,u,d]}function zr(e){return e!==4&&e!==5&&e!==12&&e!==6}function Ex(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202601),o=[];for(let d=0;d<e;d++)zr(Math.round(t[d]))&&o.push(d);const a=o.length,l=Math.floor(a*.34),c=Math.floor(a*.58),h=.36,u=.22;for(let d=0;d<a;d++){const p=o[d]*3;let v=0,g=0,f=0,T=0,M=1,S=.2;if(d<l){const P=r.rand()*2-1,x=Math.asin(Nh(P,-1,1)),_=r.between(0,ie),b=2.68,I=1+ts((Math.abs(P)-.78)/.2)*.035*Math.cos(_*6),D=r.rand()<.86?r.between(.985,1.015):r.between(.86,.985),G=Math.cos(x)*b*D*I;v=G*Math.cos(_),g=Math.sin(x)*b*.905*D,f=G*Math.sin(_);const O=.5+.5*Math.sin(x*16+Math.cos(_*2)*.45),X=Math.exp(-x*x*3.2);T=O>.62?0:O>.32?1:3,X>.72&&r.rand()<.45&&(T=2),M=(.58+O*.52+X*.34)*(D>.98?1.05:.65),S=.25+X*.35}else if(d<l+c){const P=r.rand();let x,_;if(P<.11)x=r.between(3.38,4.18),_=.05,T=3,M=r.between(.32,.62),S=.25;else if(P<.62){x=r.between(4.24,6.18),_=.065;const R=.55+.45*Math.sin((x-4.24)*19),I=.65+.35*Math.cos((x-4.24)*43);T=R>.68?2:R>.35?0:4,M=(.72+R*I*.82)*r.between(.85,1.18),S=.35}else if(P<.635)x=r.between(6.18,6.7),_=.03,T=3,M=r.between(.08,.18),S=.1;else if(P<.94){x=r.between(6.72,8.42),Math.abs(x-7.92)<.09&&(x+=x<7.92?-.11:.11),_=.055;const R=.5+.5*Math.sin((x-6.72)*16);T=R>.6?0:1,M=(.52+R*.56)*(1-ts((x-8.1)/.35)*.35),S=.28}else{const R=r.between(0,ie);x=8.82+.07*Math.sin(R*5)+r.normal(0,.035),_=.04,v=Math.cos(R)*x,g=r.normal(0,_),f=Math.sin(R)*x,T=2,M=r.between(1.05,1.55),S=.55;const[I,D,G]=Is(v,g,f,h,u);i[p]=I,i[p+1]=D+Eo,i[p+2]=G,s[p]=T,s[p+1]=M,s[p+2]=S;continue}const b=r.between(0,ie);v=Math.cos(b)*x,g=r.normal(0,_),f=Math.sin(b)*x}else{const P=(d-l-c)/Math.max(1,a-l-c);if(P<.3){const x=r.rand()*2-1,_=r.between(0,ie),b=.44*Math.pow(r.rand(),.25),R=Math.sqrt(Math.max(0,1-x*x))*b;v=9.85+R*Math.cos(_),g=.42+x*b,f=-2.2+R*Math.sin(_),T=4,M=1.42,S=.45}else if(P<.48){const x=r.rand()*2-1,_=r.between(0,ie),b=.28*Math.pow(r.rand(),.25),R=Math.sqrt(Math.max(0,1-x*x))*b;v=-9.25+R*Math.cos(_),g=-.35+x*b,f=2.6+R*Math.sin(_),T=2,M=1.55,S=.6}else{const x=Math.sqrt(r.between(30.25,272.25)),_=r.between(0,ie);v=Math.cos(_)*x,g=r.normal(0,1.45),f=Math.sin(_)*x,T=r.rand()<.5?0:1,M=r.between(.22,.58)*(1-ts((x-10)/6.5)),S=.2}}const[C,y,w]=Is(v,g,f,h,u);i[p]=C,i[p+1]=y+Eo,i[p+2]=w,s[p]=T,s[p+1]=M,s[p+2]=S}return{positions:i,colorSpecs:s}}function wx(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202602),o=[];for(let p=0;p<e;p++)zr(Math.round(t[p]))&&o.push(p);const a=o.length,l=Math.floor(a*.16),c=Math.floor(a*.5),h=Math.floor(a*.28),u=2.25,d=-.1,m=.14;for(let p=0;p<a;p++){const g=o[p]*3;let f=0,T=0,M=0,S=0,C=1,y=.25;if(p<l){const _=r.between(0,ie),b=Math.pow(r.rand(),3.2)*.28,R=u+b;f=Math.cos(_)*R,T=Math.sin(_)*R,M=r.normal(0,.11),S=2,C=r.between(1.65,2.55),y=.78}else if(p<l+c){const _=p%6,b=Math.pow(r.rand(),1.48),R=u+.3+b*7.8,I=5.6/Math.pow(R*.45,.72),D=_*ie/6,G=r.normal(0,.15+b*.48),O=D+I+G,X=.04+b*.2;f=Math.cos(O)*R,T=r.normal(0,X),M=Math.sin(O)*R;const z=Math.exp(-f*f*.24)*(M>0?1:0);T-=z*.34;const Q=M<0&&Math.abs(f)<u*.96,tt=1-b,pt=.66+.34*Math.sin(R*6.8-O*2);S=tt>.76?2:tt>.36?0:tt>.16?4:3,C=(.38+Math.pow(tt,1.35)*1.58)*pt*(Q?.06:1),y=.22+tt*.56}else if(p<l+c+h){const _=r.rand()<.58,b=_?1:-1,R=Math.pow(r.rand(),1.65),I=u+.14+R*(_?2.45:1.55),D=r.between(.05,Math.PI-.05),G=Math.sin(D);f=Math.cos(D)*I,T=b*G*I*(.98-R*.04),M=-G*(.35+R*.85)+r.normal(0,.1+R*.12);const O=(1-R)*(.52+.48*G);S=O>.64?2:O>.28?0:4,C=(.38+O*1.52)*(_?1.08:.76),y=.32+O*.5}else{const _=Math.sqrt(r.between(27.040000000000003,256)),b=r.between(0,ie);f=Math.cos(b)*_,T=r.normal(0,1.45),M=Math.sin(b)*_,Math.hypot(f,T)<u+.6&&(f=(f>=0?1:-1)*(u+1.8+r.rand()*4)),S=r.rand()<.5?0:1,C=r.between(.2,.52)*(1-ts((_-9.8)/6.2)),y=.22}const[w,P,x]=Is(f,T,M,d,m);i[g]=w,i[g+1]=P+Eo,i[g+2]=x,s[g]=S,s[g+1]=C,s[g+2]=y}return{positions:i,colorSpecs:s}}function Tx(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202603),o=[];for(let M=0;M<e;M++)zr(Math.round(t[M]))&&o.push(M);const a=o.length,l=Math.floor(a*.58),c=Math.floor(a*.14),h=Math.floor(a*.22),u=M=>{const S=Math.sin(M),C=16*S*S*S,y=13*Math.cos(M)-5*Math.cos(2*M)-2*Math.cos(3*M)-Math.cos(4*M);return[C/16,(y+2.2)/15.5]},d=1024,m=new Float64Array(d+1);let p=u(0),v=0;for(let M=1;M<=d;M++){const S=u(M/d*ie);v+=Math.hypot(S[0]-p[0],S[1]-p[1]),m[M]=v,p=S}const g=M=>{const S=M*v;let C=0,y=d;for(;C+1<y;){const x=C+y>>1;m[x]<S?C=x:y=x}const w=Math.max(1e-7,m[y]-m[C]),P=(S-m[C])/w;return u((C+P)/d*ie)},f=3.85,T=5.45;for(let M=0;M<a;M++){const C=o[M]*3;let y=0,w=0,P=0,x=1,_=1,b=.12;if(M<l){const[R,I]=g(r.rand()),D=Math.sqrt(r.rand()),G=r.rand()<.24,O=G?r.between(.92,1):D,X=r.rand()<.5?1:-1,z=Math.sqrt(Math.max(0,1-O*O)),Q=1.72*Math.pow(z,.78)*(.74+.26*Math.max(0,I+.4));y=R*O*f+r.normal(0,.032),w=I*O*f+T+r.normal(0,.032),P=X*Q*(r.rand()<.88?r.between(.94,1.04):r.between(.35,.94));const tt=ts((O-.8)/.2);x=G&&r.rand()<.55?2:r.rand()<.72?1:r.rand()<.7?3:0,r.rand()<.06&&(x=4),_=(.62+tt*.82)*r.between(.86,1.16),b=.12+tt*.36}else if(M<l+c){const I=r.rand()*ie,D=5.45+r.normal(0,.22),G=Math.cos(I)*D,O=r.normal(0,.08),X=Math.sin(I)*D,[z,Q,tt]=Is(G,O,X,.42,.24);y=z,w=Q+T-.15,P=tt,x=r.rand()<.55?2:0,_=r.between(.88,1.48),b=.48}else if(M<l+c+h){const R=M%4,I=Math.pow(r.rand(),.78),D=1.4+I*12.2,G=R*Math.PI/2+D*.36+r.normal(0,.28+I*.42);y=Math.cos(G)*D,w=.12+r.normal(0,.14)+Math.exp(-D*.22)*.35,P=Math.sin(G)*D,x=I<.45?1:I<.78?0:4,_=(.42+(1-I)*.78)*r.between(.8,1.15),b=.2}else{const R=r.between(0,ie),I=r.between(4.2,9.8);y=Math.cos(R)*I,w=r.between(1.6,9.4),P=Math.sin(R)*I,x=r.rand()<.5?2:1,_=r.between(.35,.88),b=.32}i[C]=y,i[C+1]=w,i[C+2]=P,s[C]=x,s[C+1]=_,s[C+2]=b}return{positions:i,colorSpecs:s}}function Ax(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202604),o=[];for(let p=0;p<e;p++)zr(Math.round(t[p]))&&o.push(p);const a=o.length,l=Math.floor(a*.2),c=Math.floor(a*.64),h=Math.floor(a*.08),u=.24,d=.94,m=[];for(let p=0;p<28;p++){const v=p%2,f=1.6+r.between(.18,.88)*8.4,T=v*Math.PI+Math.log(f*.85+1)*2.55+r.normal(0,.14);m.push([Math.cos(T)*f,r.normal(0,.12),Math.sin(T)*f,r.between(.24,.52)])}for(let p=0;p<a;p++){const g=o[p]*3;let f=0,T=0,M=0,S=0,C=1,y=.25;if(p<l){const _=r.rand()*2-1,b=r.between(0,ie),R=Math.pow(r.rand(),1.85)*2.35,I=Math.sqrt(Math.max(0,1-_*_))*R;f=I*Math.cos(b)*1.38,T=_*R*.52,M=I*Math.sin(b)*.85;const D=1-Nh(R/2.35,0,1);S=D>.58?2:0,C=.58+D*1.02,y=.3+D*.42}else if(p<l+c){const _=r.rand()<.7,b=_?p%2:p%2+.5,R=Math.pow(r.rand(),1.15),I=1.15+R*9.8,D=Math.log(I*.85+1)*2.55,G=r.normal(0,(_?.19:.28)+R*.26),O=b*Math.PI+D+G,X=(.36*Math.exp(-R*1.8)+.08)*(_?1:1.35);f=Math.cos(O)*I,T=r.normal(0,X),M=Math.sin(O)*I;const z=1-ts((R-.72)/.28)*.55;S=R<.25?2:_?r.rand()<.6?0:1:3,r.rand()<.08&&(S=4),C=(_?.65+(1-R)*.92:.36+(1-R)*.52)*z,y=.22+(1-R)*.35}else if(p<l+c+h){const _=m[p%m.length],b=r.rand()*2-1,R=r.between(0,ie),I=Math.pow(r.rand(),1.4)*_[3],D=Math.sqrt(Math.max(0,1-b*b))*I;f=_[0]+D*Math.cos(R),T=_[1]+b*I*.45,M=_[2]+D*Math.sin(R),S=r.rand()<.55?2:4,C=r.between(1.25,1.95),y=.55}else{const _=(p-l-c-h)/Math.max(1,a-l-c-h);if(_<.28){const b=r.rand()*2-1,R=r.between(0,ie),I=Math.pow(r.rand(),1.6)*.95,D=Math.sqrt(Math.max(0,1-b*b))*I;f=-5.6+D*Math.cos(R),T=1.35+b*I*.65,M=-4.2+D*Math.sin(R),S=2,C=1.25*(1-I/1.1),y=.5}else if(_<.48){const b=r.rand()*2-1,R=r.between(0,ie),I=Math.pow(r.rand(),1.6)*.72,D=Math.sqrt(Math.max(0,1-b*b))*I;f=6.8+D*Math.cos(R),T=-1.15+b*I*.6,M=4.6+D*Math.sin(R),S=0,C=1.05*(1-I/.85),y=.4}else{const b=Math.sqrt(r.between(9,210.25)),R=r.between(0,ie);f=Math.cos(R)*b,T=r.normal(0,1.85),M=Math.sin(R)*b,S=r.rand()<.5?1:0,C=r.between(.18,.48)*(1-ts((b-9)/5.5)),y=.2}}const[w,P,x]=Is(f,T,M,u,d);i[g]=w,i[g+1]=P+Eo,i[g+2]=x,s[g]=S,s[g+1]=C,s[g+2]=y}return{positions:i,colorSpecs:s}}function Cx(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202605),o=[];for(let p=0;p<e;p++)zr(Math.round(t[p]))&&o.push(p);const a=o.length,l=Math.floor(a*.74),c=Math.floor(a*.08),h=Math.floor(a*.12),u=p=>{const v=Math.exp(Math.cos(p))-2*Math.cos(4*p)+Math.pow(Math.sin(p/12),5),g=Math.sin(p)*v,f=Math.cos(p)*v;return[g,f,v]},d=1.32,m=4.35;for(let p=0;p<a;p++){const g=o[p]*3;let f=0,T=0,M=0,S=1,C=1,y=.25;if(p<l){const w=r.between(0,ie*6),[P,x]=u(w),_=r.rand();let b,R=!1,I=!1;if(_<.26)b=r.between(.955,1.015),I=!0;else if(_<.5){const D=Math.round(w*3.5)/3.5,[G,O]=u(D);b=.14+.86*Math.pow(r.rand(),.72);const X=G*b*d,z=O*b*d,Q=Math.abs(X);f=X+r.normal(0,.024),T=z+m+r.normal(0,.024),M=Math.pow(Q,1.2)*.18+Math.sin(z*.65)*.24+r.normal(0,.03),R=!0;const tt=ts((b-.12)/.34);S=tt>.45?2:0,C=(.42+tt*.62)*r.between(.84,1.16),y=.34+tt*.22}else b=.08+.92*Math.pow(r.rand(),.56);if(!R){const D=P*b*d,G=x*b*d,O=Math.abs(D);f=D+r.normal(0,I?.02:.045),T=G+m+r.normal(0,I?.02:.045),M=Math.pow(O,1.2)*.18+Math.sin(G*.65)*.24+r.normal(0,.045);const X=Math.hypot(O-2.65,G-1.35),z=Math.exp(-X*X*2.4);I?(S=2,C=r.between(.92,1.42),y=.54):z>.42?(S=4,C=1.05+z*.62,y=.48):(S=b>.68?1:b>.35?0:3,C=(.34+b*.64)*r.between(.82,1.15),y=.2+b*.28)}}else if(p<l+c)if((p-l)/Math.max(1,c)<.68){const P=r.between(-1,1),x=.2*Math.sqrt(Math.max(.05,1-P*P*.85)),_=r.between(0,ie);f=Math.cos(_)*x,T=m+P*1.82,M=Math.sin(_)*x+.12,S=Math.abs(P)<.35?0:2,C=r.between(.42,.78),y=.38}else{const P=r.rand()<.5?-1:1,x=r.rand();f=P*(.12+Math.pow(x,1.35)*1.08),T=m+1.72+x*1.52,M=.15+Math.sin(x*Math.PI)*.36,S=2,C=.82+x*.58,y=.52}else if(p<l+c+h){const w=Math.sqrt(r.between(1,90.25)),P=r.between(0,ie);f=Math.cos(P)*w,T=m-1.5-Math.pow(r.rand(),1.2)*3.8,M=Math.sin(P)*w*.65,S=r.rand()<.5?0:1,C=r.between(.32,.88)*(1-w/11),y=.32}else{const w=p%3,P=Math.pow(r.rand(),.8),x=1.6+P*10.5,_=w*ie/3+x*.32+r.normal(0,.38);f=Math.cos(_)*x,T=.18+r.normal(0,.12),M=Math.sin(_)*x,S=P<.5?1:0,C=(.32+(1-P)*.58)*r.between(.75,1.15),y=.25}i[g]=f,i[g+1]=T,i[g+2]=M,s[g]=S,s[g+1]=C,s[g+2]=y}return{positions:i,colorSpecs:s}}function Px(e,t,n){const i=new Float32Array(n),s=new Float32Array(e*3),r=new Or(202606),o=[];for(let v=0;v<e;v++)zr(Math.round(t[v]))&&o.push(v);const a=o.length,l=Math.floor(a*.74),c=Math.floor(a*.12),h=3,u=5,d=3.45,m=1.48,p=v=>{const g=Math.cos(u*v),f=Math.sin(u*v),T=d+m*g;return[T*Math.cos(h*v),m*f*1.18,T*Math.sin(h*v)]};for(let v=0;v<a;v++){const f=o[v]*3;let T=0,M=0,S=0,C=0,y=1,w=.3;if(v<l){const b=r.between(0,ie),[R,I,D]=p(b),[G,O,X]=p(b+.002);let z=G-R,Q=O-I,tt=X-D;const pt=Math.hypot(z,Q,tt)||1;z/=pt,Q/=pt,tt/=pt;let Lt=-tt,Vt=0,Y=z,J=Math.hypot(Lt,Vt,Y);J<.05?(Lt=0,Vt=1,Y=0,J=1):(Lt/=J,Y/=J);const mt=Q*Y-tt*Vt,it=tt*Lt-z*Y,At=z*Vt-Q*Lt,Pt=r.rand()<.38,Ut=Pt?v%6*ie/6+b*8+r.normal(0,.05):r.between(0,ie),ae=Pt?r.between(.58,.64):r.between(.18,.6),zt=Math.cos(Ut),ue=Math.sin(Ut);T=R+(Lt*zt+mt*ue)*ae,M=I+(Vt*zt+it*ue)*ae,S=D+(Y*zt+At*ue)*ae;const N=.5+.5*Math.sin(b*15+Ut*2);C=Pt?2:N>.6?0:N>.28?1:4,y=Pt?r.between(1.15,1.82):(.48+N*.72)*r.between(.85,1.15),w=Pt?.58:.25+N*.35}else if(v<l+c)if(r.rand()<.65){const b=r.rand()*2-1,R=r.between(0,ie),I=Math.pow(r.rand(),1.6)*1.12,D=Math.sqrt(Math.max(0,1-b*b))*I;T=D*Math.cos(R),M=b*I,S=D*Math.sin(R),C=2,y=.95+(1-I/1.12)*1.45,w=.65}else{const b=r.between(0,ie),R=1.65+r.normal(0,.06);T=Math.cos(b)*R,M=r.normal(0,.05),S=Math.sin(b)*R,C=4,y=r.between(1.05,1.65),w=.52}else{const b=v%2,R=r.between(0,ie),I=(b===0?6.45:7.35)+r.normal(0,.09),D=Math.cos(R)*I,G=r.normal(0,.05),O=Math.sin(R)*I,[X,z,Q]=Is(D,G,O,b===0?.32:-.42,b===0?.24:-.28);T=X,M=z,S=Q,C=b===0?0:2,y=r.between(.65,1.25),w=.42}const[P,x,_]=Is(T,M,S,.16,.46);i[f]=P,i[f+1]=x+Eo,i[f+2]=_,s[f]=C,s[f+1]=y,s[f+2]=w}return{positions:i,colorSpecs:s}}function Rx(e,t,n){return{saturn:Ex(e,t,n),blackhole:wx(e,t,n),heart:Tx(e,t,n),galaxy:Ax(e,t,n),butterfly:Cx(e,t,n),knot:Px(e,t,n)}}const on=Math.PI*2,wo=9.5,Es=.88,Lx=4.85,kh=3.72,rr=512,Zl=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],Oa=(e,t,n)=>Math.max(t,Math.min(n,e)),Ke=e=>{const t=Oa(e,0,1);return t*t*(3-2*t)};function Ix(){const e=new Float32Array(rr*Zl.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");Zl.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<rr;o++){const a=t.getPointAtLength(r*o/(rr-1)),l=(s*rr+o)*4;e[l]=a.x*.01,e[l+1]=-a.y*.01}});const n=new yx(e,rr,Zl.length,kn,ri);return n.needsUpdate=!0,n}class Jl{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(on*s)}pick(t,n){if(!n)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=n[s],i<=0)return t[s];return t[t.length-1]}}function jn(e,t=0){const n=Math.max(0,1-e),i=kh*Math.pow(n,.9),s=on*Lx*e+.35+t,r=Es+(wo-Es)*e;return[i,s,r]}function Da(e){const t=Math.max(0,1-e),n=.32+.095*Math.pow(Math.sin(e*on*2.4+.6),2);return Math.min(n*Math.sqrt(t),.72*(wo-Es)/.9*t)}const ys=1600,tr=(()=>{const e=new Float64Array(ys+1),[t,n,i]=jn(0);let s=[t*Math.cos(n),i,t*Math.sin(n)],r=0;for(let o=1;o<=ys;o++){const[a,l,c]=jn(o/ys),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),e[o]=r,s=h}return e})();function pa(e,t=0,n=1){let i=Math.max(0,Math.floor(t*ys)),s=Math.min(ys,Math.ceil(n*ys));const r=e.between(tr[i],tr[s]);for(;i+1<s;){const a=i+s>>1;tr[a]<r?i=a:s=a}const o=Math.max(1e-9,tr[s]-tr[i]);return Oa((i+(r-tr[i])/o)/ys,t,n)}const Dx=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_shapeActive;
uniform float u_shapeMorph;
uniform float u_shapeId;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aShapeFrom;
attribute vec3 aShapeTo;
attribute vec3 aShapeSpecFrom;
attribute vec3 aShapeSpecTo;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${rr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 宇宙雕塑（土星 / 黑洞 / 星河之心）<-> 星云 丝滑漩涡变形
  vec3 p = pTree;
  vec3 effectiveSpec = aColorSpec;
  float shapeWeight = 0.0;

  if (u_shapeActive > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    shapeWeight = smoothstep(0.0, 1.0, u_shapeActive);
    float sT = smoothstep(0.0, 1.0, u_shapeMorph);
    vec3 pShape = mix(aShapeFrom, aShapeTo, sT);
    vec3 sSpec = mix(aShapeSpecFrom, aShapeSpecTo, sT);

    // 雕塑间切换的银河漩涡轨迹（过渡中段粒子呈星河旋臂翻涌）
    float interSwirl = sin(sT * 3.14159265) * 1.45;
    if (interSwirl > 0.001) {
      float rad = clamp(length(pShape.xz) * 0.14, 0.15, 1.35);
      pShape.xz = rot2(pShape.xz, interSwirl * rad);
      pShape.y += interSwirl * 0.65 * sin(aPhase * 5.0);
    }

    // 6 大宇宙雕塑专属实时动态（1 土星 / 2 黑洞 / 3 星河之心 / 4 仙女座星系 / 5 星河幻蝶 / 6 量子星环）
    if (u_shapeId > 5.5) {
      // 量子星环：精密 3D 陀螺缓慢自转 + 表面流动量子光脉
      vec3 rel = pShape - vec3(0.0, 4.65, 0.0);
      rel.xz = rot2(rel.xz, u_time * 0.14);
      rel.xy = rot2(rel.xy, sin(u_time * 0.35) * 0.16);
      pShape = rel + vec3(0.0, 4.65, 0.0);
      float qWave = pow(0.5 + 0.5 * sin(atan(rel.z, rel.x) * 3.0 + rel.y * 1.4 - u_time * 2.8), 5.0);
      sSpec.y += qWave * 0.72;
    } else if (u_shapeId > 4.5) {
      // 星河幻蝶：真实 3D 优雅振翅动画 + 轻盈悬浮呼吸（脚下倒影星盘保持沉稳旋转）
      if (pShape.y > 0.95) {
        vec3 rel = pShape - vec3(0.0, 4.45, 0.0);
        float side = rel.x >= 0.0 ? 1.0 : -1.0;
        float wingDist = max(0.0, abs(rel.x) - 0.16);
        float flap = sin(u_time * 2.05) * 0.44 * smoothstep(0.0, 1.4, wingDist);
        vec2 wingXZ = rot2(vec2(abs(rel.x), rel.z), -flap);
        rel.x = side * wingXZ.x;
        rel.z = wingXZ.y;
        rel.y += sin(u_time * 2.05 - 0.6) * 0.22;
        pShape = rel + vec3(0.0, 4.45, 0.0);
      } else {
        pShape.xz = rot2(pShape.xz, u_time * 0.032);
      }
    } else if (u_shapeId > 3.5) {
      // 仙女座星系：宏大星系盘内快外慢柔和旋转
      vec3 rel = pShape - vec3(0.0, 4.65, 0.0);
      rel.xz = rot2(rel.xz, u_time * 0.048);
      pShape = rel + vec3(0.0, 4.65, 0.0);
    } else if (u_shapeId > 2.5) {
      // 星河之心：温柔心跳律动 + 优雅自转
      float beat = 1.0 + 0.022 * pow(0.5 + 0.5 * sin(u_time * 2.1), 4.0);
      vec3 rel = pShape - vec3(0.0, 5.45, 0.0);
      if (pShape.y > 1.2) {
        rel *= beat;
        rel.xz = rot2(rel.xz, u_time * 0.095);
        pShape = rel + vec3(0.0, 5.45, 0.0);
      } else {
        pShape.xz = rot2(pShape.xz, u_time * 0.035);
      }
    } else if (u_shapeId > 1.5) {
      // 卡冈图雅黑洞：吸积盘内快外慢差分旋涡（中心光子环稳健锐利）
      vec3 rel = pShape - vec3(0.0, 4.65, 0.0);
      float rr = length(rel.xz);
      float angularSpd = 0.055 + 0.22 / max(rr, 1.8);
      if (abs(rel.y) < 1.15 && rr > 2.2) {
        rel.xz = rot2(rel.xz, u_time * angularSpd);
      } else {
        rel.xz = rot2(rel.xz, u_time * 0.032);
      }
      pShape = rel + vec3(0.0, 4.65, 0.0);
    } else {
      // 流金土星：整体星环丝滑自转与微幅星尘闪耀
      vec3 rel = pShape - vec3(0.0, 4.65, 0.0);
      rel.xz = rot2(rel.xz, u_time * 0.068);
      pShape = rel + vec3(0.0, 4.65, 0.0);
    }

    p = mix(pTree, pShape, shapeWeight);
    // 树 <-> 雕塑过渡时的星河漩涡
    float enterSwirl = sin(shapeWeight * 3.14159265) * 1.55;
    if (enterSwirl > 0.001) {
      float rad = clamp(length(p.xz) * 0.15, 0.15, 1.38);
      p.xz = rot2(p.xz, enterSwirl * rad);
    }

    if (kind == 6) {
      introFade *= 1.0 - smoothstep(0.0, 0.45, shapeWeight);
    } else {
      effectiveSpec = mix(aColorSpec, sSpec, shapeWeight);
    }
  }

  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(p, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 深空天体（土星 1 / 黑洞 2 / 仙女座星系 4 / 量子星环 6）形态下淡出冬日飘雪，保持纯粹深空宇宙氛围
  bool isDeepSpaceShape = (u_shapeId < 2.5) || (u_shapeId > 3.5 && u_shapeId < 4.5) || (u_shapeId > 5.5);
  if ((kind == 5 || kind == 12) && u_shapeActive > 0.001 && isDeepSpaceShape) {
    introFade *= 1.0 - smoothstep(0.0, 0.65, u_shapeActive);
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(effectiveSpec.x, effectiveSpec.z, mix(p.y, 4.6, shapeWeight * 0.85)) * effectiveSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, max(morph * 0.65, shapeWeight * 0.78));
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, max(morph * 0.65, shapeWeight * 0.78));
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗（仅在圣诞树形态生效，不影响土星巨环与黑洞外盘）
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph) * (1.0 - shapeWeight);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,Ux=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,ho=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],Vp=5.1,za=2.15,th=.83,Hp=224,Wd=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${Vp}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${za} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${Hp}.0);
}
`,Xd=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${ho.map(([e,t])=>`vec2(${e.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${th};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${th} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${za};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,Fx=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
uniform float u_snowHide;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Es}, ${wo});
  float radius = ${kh} * (1.0 - (treeY - ${Es}) / (${wo} - ${Es}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x))) * (1.0 - u_snowHide);
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.014, 0.054) * u_pixelScale;
}
`,Nx=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  // 增加光学柔焦散景感，弱化生硬 2D 剪纸边缘，使其自然融于星河景深
  float aa = 0.85 * length(dFdx(q)) + 0.048 + 0.085 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.34, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 14.0) * 0.16 + exp(-r * r * 3.8) * 0.08;
  float mask = 1.0 - smoothstep(0.84, 1.0, r);
  vec3 frost = mix(vec3(0.84, 0.92, 1.0), u_tint, 0.38);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.82, 0.52), warm);
  vec3 light = ice * (crystal * (0.40 + 0.24 * warm) + halo) + vec3(0.20 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * 0.64 * (1.0 - 0.30 * v_defocus), 1.0);
}
`;class kx{constructor(t){this.particleCount=0,this.cosmicShapes=null,this.activeCosmicShape="saturn",this.shapeMorphProgress=1,this.group=new Pi,this.geometry=new Fe,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_shapeActive:{value:0},u_shapeMorph:{value:1},u_shapeId:{value:1},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new U(u[0],u[1],u[2]))},u_skyAtmo:{value:new U(...t.skyGlow)},u_starCore:{value:new U(...t.starCore)},u_pulseOrigin:{value:new U(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Pe({glslVersion:Ai,uniforms:this.uniforms,vertexShader:Dx,fragmentShader:Ux,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ri}),this.points=new xs(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Fe,this.starGeometry.setAttribute("position",new re([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new U(...t.starBody)},u_starCore:{value:new U(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Pe({glslVersion:Ai,uniforms:this.starUniforms,vertexShader:Wd,fragmentShader:Xd,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ri}),this.starPoints=new xs(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new U,this.starDepthPoints=new xs(this.starGeometry,new Pe({glslVersion:Ai,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Wd,fragmentShader:Xd,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const n=new Jl(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=n.between(-13.5,13.5),s[u*3+1]=n.between(-2,21.5),s[u*3+2]=n.between(-7,10.5),r[u]=n.between(.76,1.4),o[u]=n.between(0,on),a[u]=n.between(.52,.98),l[u]=(n.rand()<.5?-1:1)*n.between(.16,.4);this.bigSnowGeometry=new Fe,this.bigSnowGeometry.setAttribute("position",new me(s,3)),this.bigSnowGeometry.setAttribute("aSize",new me(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new me(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new me(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new me(l,1));const c=t.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_snowHide:{value:0},u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new U(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new Pe({glslVersion:Ai,uniforms:this.bigSnowUniforms,vertexShader:Fx,fragmentShader:Nx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ri}),this.bigSnowPoints=new xs(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,n=1.14){const i=new Jl(2026),s=new Jl(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=C=>Math.max(1,Math.round(C*t)),m=(C,y,w,P,x)=>{if(P===4||P===5||P===12)return[C,y,w];const _=Math.atan2(w,C)+x.normal(0,.65)+y*.22,b=P===0||P===13||P===14?x.between(6.5,19.5):x.between(3.2,13.8),R=x.between(-.68,.78),I=4.6+Math.sin(R)*b*.68+x.normal(0,.45),D=Math.cos(R)*b;return[D*Math.cos(_),I,D*Math.sin(_)]},p=(C,y,w,P,x,_,b,R,I=0,D=i)=>{r.push(C,y,w);const[G,O,X]=m(C,y,w,R,D);o.push(G,O,X),a.push(P,x,_),l.push(b),c.push(D.between(0,on)),h.push(R),u.push(I)},v=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],g=v.map(C=>Math.pow(C,.8)),f=g.reduce((C,y)=>C+y,0),T=()=>{let C=i.rand()*f;for(let y=0;y<v.length;y++)if(C-=g[y],C<=0)return y;return v.length-1};for(let C=0;C<d(65e3);C++){const y=v[T()],w=i.between(0,on);let P=y+.075*Math.sin(3*w+y*.8)+.04*Math.sin(7*w-y)+i.normal(0,.1+y*.016);const x=Ke((P-10.5)/6.5);P+=.1*Math.pow(Math.max(0,P-10),2);const _=i.pick([0,1,2],[.46,.34,.2]),b=i.between(.45,.95)*(1-x);p(P*Math.cos(w),i.normal(.02,.04),P*Math.sin(w),_,b,.25,i.between(.045,.095),0)}for(let C=0;C<d(48e3);C++){let y=Math.sqrt(i.between(4,275.56000000000006));const w=i.between(0,on),P=Ke((y-10.5)/6.5);y+=.1*Math.pow(Math.max(0,y-10),2);const x=i.pick([0,1,3],[.44,.32,.24]),_=i.between(.25,.72)*(1-P);p(y*Math.cos(w),i.normal(.01,.05),y*Math.sin(w),x,_,.18,i.between(.044,.096),0)}for(let C=0;C<d(24e3);C++){const y=i.int(4);let w=i.between(2.5,16);const P=y*Math.PI/2+w*.33+i.normal(0,.1),x=i.between(.28,.8)*(1-Ke((w-10.5)/6.5));w+=.1*Math.pow(Math.max(0,w-10),2);const _=y===1?1:0;p(w*Math.cos(P),i.normal(.04,.035),w*Math.sin(P),_,x,.2,i.between(.05,.102),0)}for(let C=0;C<d(4200);C++){let y=Math.sqrt(i.between(6.25,256));const w=i.between(0,on),P=1-Ke((y-10.5)/6.5);y+=.1*Math.pow(Math.max(0,y-10),2);const x=i.pick([4,0,1],[.45,.29,.26]);p(y*Math.cos(w),i.between(.03,.12),y*Math.sin(w),x,1.15*P,.2,i.between(.094,.21),7)}for(let C=0;C<d(800);C++){const y=Math.abs(i.normal(.2,.11)),w=i.between(0,on);p(y*Math.cos(w),i.normal(.4,.18),y*Math.sin(w),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}p(0,.35,0,0,.55,0,1.45,6),p(0,.39,0,0,1.05,.2,.52,6);for(let C=0;C<d(5e4);C++){const y=pa(i),[w,P,x]=jn(y),_=Da(y),R=i.between(-1,1)*_,I=-.9*kh/(wo-Es)*Math.pow(Math.max(.001,1-y),-.1),D=w+R*-.38+i.normal(0,.032*Math.sqrt(1-y)+.002),G=P+i.normal(0,.024),O=x+R*(1-I*.04)+i.normal(0,.025*Math.sqrt(1-y)+.002),X=i.pick([1,0,2],[.56,.28,.16]),z=i.between(.48,.96)*(.45+.55*Ke(y/.14));p(D*Math.cos(G),O,D*Math.sin(G),X,z,.25,i.between(.045,.095),1)}for(let C=0;C<d(18e3);C++){const y=pa(i),[w,P,x]=jn(y),_=Da(y),b=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),R=w-b*_*.38+i.normal(0,.022*Math.sqrt(1-y)+.001),I=x+b*_+i.normal(0,.017*Math.sqrt(1-y)+.001),D=i.between(.85,1.15)*(.4+.6*Ke(y/.12));p(R*Math.cos(P),I,R*Math.sin(P),2,D,.3,i.between(.048,.092),2)}for(let C=0;C<d(2e4);C++){const y=pa(i,0,.94),[w,P,x]=jn(y),_=Math.pow(i.rand(),.6),b=(.28+.42*(1-y))*_,R=w+b*.2+i.normal(0,.12*Math.sqrt(1-y)),I=P+i.normal(0,.023),D=x-b+i.normal(0,.1*Math.sqrt(1-y)),G=i.pick([1,3,0],[.45,.4,.15]);p(R*Math.cos(I),D,R*Math.sin(I),G,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let C=0;C<d(2e3);C++){const y=pa(i,.81,1),[w,P,x]=jn(y,Math.PI),_=Da(y),b=x+i.between(-.5,.5)*_,R=w+i.normal(0,.014*Math.sqrt(1-y)),I=.85*Ke((y-.81)/.075);p(R*Math.cos(P),b,R*Math.sin(P),0,I,.25,i.between(.048,.087),2)}for(let C=0;C<d(25e3);C++){const y=Math.pow(i.rand(),1.25)*.96,[w,,P]=jn(y),x=i.between(0,on),_=w*Math.sqrt(i.between(.035,1)),b=i.pick([1,3,0],[.46,.38,.16]);p(_*Math.cos(x),P,_*Math.sin(x),b,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let C=0;C<d(650);C++){const y=Math.pow(i.rand(),1.45)*.93,[w,,P]=jn(y),x=i.between(0,on),_=w*Math.sqrt(i.between(.04,.96)),b=i.pick([2,4,1,0],[.33,.31,.28,.08]),R=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);p(_*Math.cos(x),P,_*Math.sin(x),b,1.15,.2,R,11,i.between(.15,.8))}for(let C=0;C<d(160);C++){const y=Math.pow(i.rand(),1.25)*.92,[w,,P]=jn(y),x=w*i.between(.45,1.03),_=i.between(0,on),b=i.pick([2,4,0]);p(x*Math.cos(_),P,x*Math.sin(_),b,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let C=0;C<d(140);C++){const y=i.between(3.5,15),w=i.between(0,on),P=i.pick([4,0,1],[.45,.3,.25]);p(y*Math.cos(w),i.between(.05,.18),y*Math.sin(w),P,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let C=0;C<d(14e3);C++){const y=i.pick([0,2,1],[.43,.32,.25]);p(i.between(-45,45),i.between(-7,33),i.between(-45,45),y,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let C=0;C<d(3200);C++){const y=i.pick([0,2,1],[.42,.32,.26]);p(i.between(-18,18),i.between(-4,27),i.between(-18,18),y,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let C=0;C<d(65);C++){const y=i.pick([0,2,1],[.42,.32,.26]);p(i.between(-16,16),i.between(-3,20),i.between(-10,12),y,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let C=0;C<d(1e4);C++){let y=Math.sqrt(s.between(14.44,272.25));const w=s.between(0,on),P=s.between(.65,1.15)*(1-Ke((y-10.5)/6.5));y+=.1*Math.pow(Math.max(0,y-10),2);const x=s.pick([4,2,1],[.44,.3,.26]);p(y*Math.cos(w),s.between(.025,.1),y*Math.sin(w),x,P,.2,s.between(.105,.22),13,0,s)}for(let C=0;C<d(4800);C++){const y=Math.sqrt(s.between(49,484)),w=s.between(0,on),P=-Math.log(Math.max(1e-7,s.rand()))+.08,x=(1-Ke((y-10)/13))*Math.exp(-P*.13),_=s.pick([0,2,1],[.45,.3,.25]);p(y*Math.cos(w),P,y*Math.sin(w),_,x*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Oa(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=n;const M=r.length/3;this.cosmicShapes=Rx(M,h,r);const S=this.cosmicShapes[this.activeCosmicShape]||this.cosmicShapes.saturn;return this.geometry.setAttribute("position",new re(r,3)),this.geometry.setAttribute("aScatterPos",new re(o,3)),this.geometry.setAttribute("aShapeFrom",new re(new Float32Array(S.positions),3)),this.geometry.setAttribute("aShapeTo",new re(new Float32Array(S.positions),3)),this.geometry.setAttribute("aShapeSpecFrom",new re(new Float32Array(S.colorSpecs),3)),this.geometry.setAttribute("aShapeSpecTo",new re(new Float32Array(S.colorSpecs),3)),this.geometry.setAttribute("aColorSpec",new re(a,3)),this.geometry.setAttribute("aSize",new re(l,1)),this.geometry.setAttribute("aPhase",new re(c,1)),this.geometry.setAttribute("aKind",new re(h,1)),this.geometry.setAttribute("aSpeed",new re(u,1)),this.geometry.computeBoundingSphere(),this.shapeMorphProgress=1,this.uniforms.u_shapeMorph.value=1,this.particleCount}setCosmicShape(t,n=!1){if(!this.cosmicShapes||!this.cosmicShapes[t])return;const i=this.cosmicShapes[t],s=this.geometry.getAttribute("aShapeFrom"),r=this.geometry.getAttribute("aShapeTo"),o=this.geometry.getAttribute("aShapeSpecFrom"),a=this.geometry.getAttribute("aShapeSpecTo");if(!s||!r||!o||!a)return;const l=s.array,c=r.array,h=o.array,u=a.array;if(n)l.set(i.positions),c.set(i.positions),h.set(i.colorSpecs),u.set(i.colorSpecs),this.shapeMorphProgress=1;else{const m=Ke(this.shapeMorphProgress);for(let p=0;p<l.length;p++)l[p]=l[p]+(c[p]-l[p])*m,h[p]=h[p]+(u[p]-h[p])*m;c.set(i.positions),u.set(i.colorSpecs),this.shapeMorphProgress=0}s.needsUpdate=!0,r.needsUpdate=!0,o.needsUpdate=!0,a.needsUpdate=!0,this.activeCosmicShape=t;const d={saturn:1,blackhole:2,heart:3,galaxy:4,butterfly:5,knot:6};this.uniforms.u_shapeId.value=d[t]||1,this.uniforms.u_shapeMorph.value=this.shapeMorphProgress}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=Ix())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,n,i,s,r=1,o=-1,a=0,l=0){this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_shapeActive.value=l,this.shapeMorphProgress<1&&(this.shapeMorphProgress=Math.min(1,this.shapeMorphProgress+t/1.45),this.uniforms.u_shapeMorph.value=this.shapeMorphProgress),this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=n,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r;const c=1-Ke(l*2.2);this.starUniforms.u_countdownVisibility.value=(1-Ke(o/.58)*(1-Ke(s))*(1-a))*c,this.bigSnowUniforms.u_time.value=n,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r;const h=this.uniforms.u_shapeId.value,u=h<2.5||h>3.5&&h<4.5||h>5.5;this.bigSnowUniforms.u_snowHide.value=u?Ke(l*1.6):0,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,n,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(n),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,n,i,s,r,o){const a=this.starUniforms,l=Ke((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=bs.lerp(c.y,Vp,Ke(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=Oa(1.62*za*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(Hp,o)),m=za/(d*th),p=(n-c.x)*s*m,v=(i-c.y)*r*m;if(Math.abs(p)>1||Math.abs(v)>1)return 1/0;let g=!1;for(let f=0;f<ho.length;f++){const[T,M]=ho[f],[S,C]=ho[(f+1)%ho.length];M>v!=C>v&&p<T+(S-T)*(v-M)/(C-M)&&(g=!g)}return g?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const Bx=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,Ox=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class zx{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...t.ribbonColor)}},this.material=new Pe({glslVersion:Ai,uniforms:this.uniforms,vertexShader:Bx,fragmentShader:Ox,transparent:!0,depthWrite:!1,depthTest:!1,side:Nn,blending:Ri}),this.mesh=new We(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const n=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=n.length/3,c=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,m,p]=jn(u,c),v=Da(u)*(a===0?1.05:.72),g=Math.cos(m),f=Math.sin(m);for(const T of[-1,1]){const M=d-T*v*.36,S=p+T*v;n.push(M*g,S,M*f),i.push(T),s.push(u)}}for(let h=0;h<899;h++){const u=l+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Fe;return o.setAttribute("position",new re(n,3)),o.setAttribute("aEdge",new re(i,1)),o.setAttribute("aProgress",new re(s,1)),o.setIndex(r),o}update(t,n,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Si=600,Gx=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,Vx=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class Hx{constructor(){this.positions=new Float32Array(Si*3),this.velocities=new Float32Array(Si*3),this.colors=new Float32Array(Si*3),this.sizes=new Float32Array(Si),this.ages=new Float32Array(Si),this.maxAges=new Float32Array(Si),this.lives=new Float32Array(Si),this.cursor=0,this.geometry=new Fe,this.geometry.setAttribute("position",new me(this.positions,3)),this.geometry.setAttribute("aColor",new me(this.colors,3)),this.geometry.setAttribute("aSize",new me(this.sizes,1)),this.geometry.setAttribute("aLife",new me(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Pe({glslVersion:Ai,uniforms:this.uniforms,vertexShader:Gx,fragmentShader:Vx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ri}),this.points=new xs(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,n){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Si;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=n[s%n.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,n){this.uniforms.u_pixelScale.value=n;let i=!1;for(let s=0;s<Si;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Wx=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Xx=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class qx{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Fe,this.posAttr=new me(this.positions,3),this.posAttr.setUsage(Wg),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new me(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new Pe({glslVersion:Ai,uniforms:this.uniforms,vertexShader:Wx,fragmentShader:Xx,transparent:!0,depthWrite:!1,depthTest:!1,side:Nn,blending:Ri}),this.mesh=new We(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const n=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(n).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,n,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(n)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(n.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const gs=(e,t,n)=>Math.max(t,Math.min(n,e)),ma=(e,t,n)=>{const i=gs((n-e)/(t-e),0,1);return i*i*(3-2*i)},Yx=2.399963229728653,ro=Math.PI*2,er=1.2;class jx{constructor(t){this.renderer=t,this.group=new Pi,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new $t("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new cn,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new Gp,this._pointer=new Gt,this._localRay=new Za,this._inverse=new Se,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Ba(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const n=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<n.count;i++)n.setX(i,1-n.getX(i));this.sharedFrameGeom=new Ba(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Fh(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const n=new $t("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(n)}_createLuminousRingTexture(){var m,p,v;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,ro),a.arc(256,256,r-1,0,ro),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new Sx(o);return d.colorSpace=an,d.generateMipmaps=!0,d.minFilter=Ti,d.magFilter=dn,d.anisotropy=Math.min(8,((v=(p=(m=this.renderer)==null?void 0:m.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:v.call(p))||4),d}addPhoto({id:t,dataUrl:n}){var g,f,T;if(this.items.some(M=>M.id===t))return;const i=new Pi;i.scale.setScalar(.001),i.visible=!1;const s=new Xe;s.colorSpace=an,s.generateMipmaps=!0,s.minFilter=Ti,s.magFilter=dn,s.anisotropy=Math.min(8,((T=(f=(g=this.renderer)==null?void 0:g.capabilities)==null?void 0:f.getMaxAnisotropy)==null?void 0:T.call(f))||4);const r=new Image;/^https?:\/\//i.test(n)&&(r.crossOrigin="anonymous"),r.onload=()=>{const M=Math.min(r.width,r.height),S=(r.width-M)*.5,C=(r.height-M)*.5,y=Math.min(768,Math.max(256,M)),w=document.createElement("canvas");w.width=y,w.height=y;const P=w.getContext("2d",{colorSpace:"srgb"})||w.getContext("2d");P?(P.drawImage(r,S,C,M,M,0,0,y,y),s.image=w):s.image=r,s.needsUpdate=!0},r.src=n;const o=new go({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new We(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Pi,c=new go({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new We(this.sharedRimGeom,c),u=new We(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new $t("#ffffff").lerp(this.themeAccent,.15),m=new go({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Nn}),p=new We(this.sharedFrameGeom,m);l.add(h,p,u,a),i.add(l),this.group.add(i);const v=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:n,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:p,photoMesh:a,photoMat:o,frameMat:m,tex:s,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new Gt,baseScreenPos:new Gt,screenRadius:0,depth:0,phase:v*Math.PI*2,isFocused:!1,flipTime:er,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const n=this.items.findIndex(s=>s.id===t);if(n===-1)return;const[i]=this.items.splice(n,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let n=0;n<t;n++){const i=this.items[n],s=t===1?.44:.16+n/(t-1)*.62,[r,,o]=jn(s),a=r*1.15+.18,l=n*Yx+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=n/t*Math.PI*2+.4,h=6.8+n%3*1.5,u=2.2+n*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,n=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-n,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const n=this.items.find(i=>i.id===t);return n?n.isFocused?er-n.flipTime:er:0}pickAtScreenPoint(t,n,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(n,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const m=d.photoMesh.matrixWorld,p=-this._worldPos.setFromMatrixPosition(m).applyMatrix4(t.matrixWorldInverse).z;if(p<=t.near||p>=t.far)continue;const v=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(m).invert());if(Math.abs(v.direction.z)<1e-5)continue;const g=-v.origin.z/v.direction.z;if(g<=0)continue;v.at(g,this._worldPos);const f=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(m).applyMatrix4(t.matrixWorldInverse).z>o)continue;const T=d.cardGroup.scale.x,M=g*T;f<=this.photoRadius&&M<c?(l=d.id,c=M):r&&f>this.photoRadius&&f<=this.photoRadius+r*p/(a*T)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,n,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let m=u+1;m<r.length;m++){const p=r[m],v=p.screenPos.x-d.screenPos.x,g=p.screenPos.y-d.screenPos.y,f=d.screenRadius+p.screenRadius+.026,T=Math.hypot(v,g);if(T>=f)continue;const M=(f-T)*.5,S=T>1e-6?v/T*M:M,C=T>1e-6?g/T*M:0;d.screenPos.x=gs(d.screenPos.x-S,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=gs(d.screenPos.y-C,-1+d.screenRadius,1-d.screenRadius),p.screenPos.x=gs(p.screenPos.x+S,-o+p.screenRadius,o-p.screenRadius),p.screenPos.y=gs(p.screenPos.y+C,-1+p.screenRadius,1-p.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*n;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,n,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=ma(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=ma(0,1,o),u=ma(.18,.72,o),d=n*.065,m=Math.cos(d),p=Math.sin(d),v=n*.025,g=Math.cos(v),f=Math.sin(v);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const T=i.fov*Math.PI/180,M=Math.tan(T*.5);let S=0;this._sortList.length=0;const C=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*gs(Math.sqrt(14/this.items.length),.76,1);for(const y of this.items){const w=y.treeBase.x*m-y.treeBase.z*p,P=y.treeBase.x*p+y.treeBase.z*m,x=n*.65+y.phase,_=y.scatterBase.x*g-y.scatterBase.z*f+Math.cos(x*.73)*.18,b=y.scatterBase.x*f+y.scatterBase.z*g,R=y.scatterBase.y+Math.sin(x)*.2;y.targetPos.set(w+(_-w)*h,y.treeBase.y+(R-y.treeBase.y)*h,P+(b-P)*h)}u>.01&&this._spaceCards(i,h,C,M);for(const y of this.items){const w=s==="FOCUS"&&y.id===r,P=s==="SCATTER"&&y.id===l,x=w?1:C,_=w?1:(s==="FOCUS"?.16:1)*u*c,b=this._targetPos.copy(y.targetPos);if(w){const O=y.cardW*.5/(.59*M*Math.max(.55,i.aspect)),X=y.cardH*.5/(.51*M),z=gs(Math.max(O,X),1.65,5.8);b.copy(i.position).addScaledVector(this._camDir,z),y.isFocused||(y.flipTime=0,y.flipStart=y.coin.rotation.y%ro)}if(y.isFocused=w,y.flipTime<er){y.flipTime=Math.min(er,y.flipTime+t);const O=y.flipTime/er,X=(2+Math.ceil(y.flipStart/ro))*ro;y.coin.rotation.y=bs.lerp(y.flipStart,X,ma(0,1,O)),y.coin.rotation.z=.12*Math.sin(Math.PI*O)}this._lookDummy.position.copy(b),this._lookDummy.lookAt(i.position),w||this._lookDummy.rotateZ(.037*Math.sin(n*.65+y.phase));const R=1-Math.exp(-t*(w?6.2:5.5));y.cardGroup.position.lerp(b,R),y.cardGroup.quaternion.slerp(this._lookDummy.quaternion,R);const I=y.cardGroup.scale.x,D=I+(x-I)*R;y.cardGroup.scale.setScalar(D),y.currentOpacity+=(_-y.currentOpacity)*(1-Math.exp(-t*8)),_===0&&y.currentOpacity<.004&&(y.currentOpacity=0);const G=y.currentOpacity>.004;y.cardGroup.visible=G,G&&(y.photoMat.opacity=y.currentOpacity,y.metal.opacity=y.currentOpacity,y.frameMat.opacity+=(y.currentOpacity*(P?1:.88)-y.frameMat.opacity)*(1-Math.exp(-t*12)),y.sortDepth=w?-1:-this._projVec.copy(y.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(y),S=Math.max(S,y.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((y,w)=>w.sortDepth-y.sortDepth);for(let y=0;y<this._sortList.length;y++){const w=this._sortList[y],P=y*4;w.rim.renderOrder=P,w.frameMesh.renderOrder=P+1,w.back.renderOrder=P+2,w.photoMesh.renderOrder=P+3}}this.anyOpacityVisible=S>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Bh=8,Wp=36,$x=2*Bh*Math.tan(bs.degToRad(Wp/2)),eh=4.55,dr=.64,Kx=1,Xp=1.2,nh=228,ga=6,Zx=[.5,.5,.9,.82],Jx={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},Qx={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},ty=[.5,.5,.92,.9],ey={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},ny={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},iy=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function sy(e,t,n,i,s=1,r=!1){const c=e/t<Xp?r?ey:Jx:r?ny:Qx,h=r?ty:Zx,[u,d,m,p]=s===1?h:c[s][i],v=Math.min(e*m,t*p*n);return{x:e*u,y:t*d,width:v,height:v/n}}function ry(e,t,n){const i=[],s=[],r=[];for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=e[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/n,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(e[l]/255,e[l+1]/255,e[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/n,width:t,height:n}}async function oy(e){const t=new Image;/^https?:\/\//i.test(e)&&(t.crossOrigin="anonymous"),t.src=e,await t.decode();const n=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(n,i),Math.sqrt(38e3/(n*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=ry(a,r.width,r.height);return l.aspect=n/i,l.source=t,l}const ay=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${dr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${eh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Bh}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${dr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,ly=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${dr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${dr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${dr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${nh}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,cy=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,qd=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,hy=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class uy{constructor(){this.shot=null,this.stage=new Pi,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Gt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Gt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new $t}};const t=i=>new Pe({uniforms:this.uniforms,vertexShader:i,fragmentShader:cy,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new xs(new Fe,t(ay)),this.sparks=new xs(new Fe,t(ly)),this.sparks.material.blending=Ri;const n=new Float32Array(nh*ga*3);for(let i=0;i<nh;i++)for(let s=0;s<ga;s++){const r=(i*ga+s)*3;n[r]=i,n[r+1]=s/ga}this.sparks.geometry.setAttribute("position",new me(n,3)),this.backdrop=new We(new Ls(1,1),new Pe({uniforms:{u_age:this.uniforms.u_age},vertexShader:qd,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${eh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new We(new Ls(1,1),new Pe({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:qd,fragmentShader:hy,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var n;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Fe;const t=this.detail.material.uniforms.u_image;(n=t.value)==null||n.dispose(),t.value=null,this.detail.visible=!1}start(t,n){if(this.uniforms.u_motion.value=n?0:1,this.photo.geometry.setAttribute("position",new me(t.positions,3)),this.photo.geometry.setAttribute("aColor",new me(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new me(t.opacity,1)),t.source){const i=new Xe(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,n,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=eh)return this.clear(),!1;const h=sy(n,i,c.aspect,r,o,a),u=n>0?Math.max(-.75,Math.min(.75,(h.x/n-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=dr&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=$x/i,m=n/i<Xp,p=m?n/2:n/(2*o),v=m&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-n*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,n-h.x,p)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,v)*d),this.uniforms.u_sparkSize.value=bs.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=bs.smoothstep(c.age,1.52,2.02)*(1-bs.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class dy{constructor(t=()=>{},n=oy,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=n,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Ia,this.scene.visible=!1,this.camera=new Mn(Wp,1,.1,30),this.camera.position.z=Bh}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,n=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...iy[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new uy;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:n,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:n}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of n)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const n=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<n&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,n,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!n)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const m=o.slots.find(p=>!p.shot);m&&(m.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?Kx:0,o.shown++)}let h=!1;for(const[m,p]of o.slots.entries())p.update(t,i,s,r,m,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const ih="landscape-rotated";function Mr(){const e=globalThis.document;return(e==null?void 0:e.fullscreenElement)||(e==null?void 0:e.webkitFullscreenElement)||null}function qp(){const e=globalThis.document,t=e==null?void 0:e.documentElement;return!t||e.fullscreenEnabled===!1&&e.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function Yp(){if(Mr())return!0;if(!qp())return!1;const e=globalThis.document.documentElement;try{return await(typeof e.requestFullscreen=="function"?e.requestFullscreen():e.webkitRequestFullscreen()),!0}catch{return!1}}async function jp(){if(!Mr())return!0;const e=globalThis.document;try{const t=e.exitFullscreen||e.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(e),!0)}catch{return!1}}function fy(e,t,n,i=()=>{}){if(!n)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const f=r&&s.matches,T=o==="intro",M=u.contains(ih)!==f;u.toggle(ih,f),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),e.hidden=!a||l&&!T||!r&&(!o||!s.matches),e.classList.toggle("landscape-toggle-intro",T),t.hidden=!r&&!s.matches,e.textContent=t.textContent=r?"退出横屏":"横屏",M&&window.dispatchEvent(new Event("resize"))},m=f=>{a!==f&&(a=f,l=a,a||(window.clearTimeout(h),o=null),d(),i())},p=()=>{a&&(l=!l,d(),l&&i())},v=()=>{var f,T,M;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)Yp().then(S=>{var C,y,w,P,x;if(!(!S||!r)){c=!0;try{(x=(P=(w=(y=(C=globalThis.screen)==null?void 0:C.orientation)==null?void 0:y.lock)==null?void 0:w.call(y,"landscape"))==null?void 0:P.catch)==null||x.call(P,()=>{})}catch{}}});else{try{(M=(T=(f=globalThis.screen)==null?void 0:f.orientation)==null?void 0:T.unlock)==null||M.call(T)}catch{}(c||Mr())&&(c=!1,jp())}},g=()=>{Mr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g)),e.addEventListener("click",v),t.addEventListener("click",v),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:m,toggleControls:p}}function sh(){return document.body.classList.contains(ih)}function Yd(e,t,n){const i=e.getBoundingClientRect();return sh()?[n-i.top,i.right-t]:[t-i.left,n-i.top]}const en=(e,t,n)=>Math.max(t,Math.min(n,e)),jd=3.46,Ql=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,py=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,my=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,gy=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class _y{constructor(t,n={}){this.canvas=t,this.onStatus=n.onStatus||(()=>{}),this.onError=n.onError||(()=>{}),this.onSpark=n.onSpark||(()=>{}),this.onCanvasTap=n.onCanvasTap||(()=>{}),this.onIntroStart=n.onIntroStart||(()=>{}),this.onFirstFrame=n.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=n.onIntroReveal||(()=>{}),this.onIntroComplete=n.onIntroComplete||(()=>{}),this.onFocusChange=n.onFocusChange||(()=>{}),this.onReticleUpdate=n.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=n.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=n.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=n.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="high",this.themeId="classicEmerald",this.targetTheme=_o[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new U(...s)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this.mode="TREE",this.cosmicShape="tree",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Gt,this._reticleVisible=!1,this.scatterFactor=0,this.shapeActiveFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(0,9.93,0),this._raycaster=new Gp,this._ndc=new Gt,this._hitPlane=new $i,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new xx({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Li,this.renderer.outputColorSpace=an,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Ia,this.photoScene=new Ia,this.camera=new Mn(47,1,.1,180),this.treeParticles=new kx(this.targetTheme),this.ribbonMesh=new zx(this.targetTheme),this.sparkBurst=new Hx,this.shootingStars=[1.5,4,6.5].map(t=>new qx(t)),this.photoWall=new jx(this.renderer),this.photoFireworks=new dy((t,n,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,n)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Ia,this.postCamera=new Fp(-1,1,1,-1,0,1),this.extractMat=new Pe({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:Ql,fragmentShader:py,depthTest:!1,depthWrite:!1}),this.blurMat=new Pe({uniforms:{u_tex:{value:null},u_step:{value:new Gt(.002,0)}},vertexShader:Ql,fragmentShader:my,depthTest:!1,depthWrite:!1}),this.compositeMat=new Pe({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:Ql,fragmentShader:gy,depthTest:!1,depthWrite:!1}),this.quadMesh=new We(new Ls(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,n,i){return new is(t,n,{type:i?Ur:li,minFilter:dn,magFilter:dn,wrapS:wi,wrapT:wi,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,n){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,n,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,cosmicShape:this.cosmicShape,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const n=fa[t]||fa.medium;this.quality=n.id;const i=this.mobile?n.scaleMobile:n.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,n.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,cosmicShape:this.cosmicShape,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){_o[t]&&(this.themeId=t,this.targetTheme=_o[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}setCosmicShape(t){const i=["tree","saturn","blackhole","galaxy","knot","butterfly","heart"].includes(t)?t:"tree",s=this.cosmicShape!=="tree"&&this.shapeActiveFactor>.15;if(this.photoFireworks.stop(),this.cancelCountdown(),this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode="TREE",this.modeBeforeFocus="TREE",this._reticleVisible=!1,this.onReticleUpdate({visible:!1}),this.onFocusChange(null),this.cosmicShape=i,i!=="tree"){this.treeParticles.setCosmicShape(i,!s);const r=this._isPortraitPhone(),o=()=>{const a=Math.round((this.yaw-Math.PI/2)/(Math.PI*2));this.targetYaw=Math.PI/2+a*Math.PI*2};i==="saturn"?(this.targetPitch=.24,this.targetDistance=r?31:22.8):i==="blackhole"?(o(),this.targetPitch=.11,this.targetDistance=r?29.5:21.8):i==="galaxy"?(this.targetPitch=.28,this.targetDistance=r?32.5:24):i==="knot"?(this.targetPitch=.22,this.targetDistance=r?28:20.4):i==="butterfly"?(o(),this.targetPitch=.14,this.targetDistance=r?29:20.8):i==="heart"&&(o(),this.targetPitch=.08,this.targetDistance=r?27.5:19.8)}else this.targetPitch=.36,this.targetDistance=this._defaultDistance();this._emitStatus()}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.cosmicShape="tree",this.setMode("TREE");const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,n){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){n&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:jd;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,n){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?bs.smoothstep(i,3,jd):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,this.shapeActiveFactor,en(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,n,this.scatterFactor,this.introProgress,r,s,this.shapeActiveFactor),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,n,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,n,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,n,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,n){return this.resolvePhotoAtNDC(t,n,10)}focusPhoto(t,n=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=n,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,n=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:n),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,n,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const n=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=n==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,n){this._setPointerNDC(t,n),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,n){const[i,s]=Yd(this.canvas,t,n);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,n){this._ndc.set(en(t,-.95,.95),en(n,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=en(this._hitPoint.x,-8,8),this._hitPoint.y=en(this._hitPoint.y,.3,10.6),this._hitPoint.z=en(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,n){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const c=14+8*en((l-8)/48,0,1),h=(1-Math.exp(-n*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-n*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=en(c*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=en(h*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=en(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-n*4.5);this.targetDistance=en(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,n=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=n,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,n){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&n){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=n.rect,c=sh(),[h,u]=Yd(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,m=Math.max(16,parseFloat(n.fontSize)*o);r.save(),r.font=`italic ${m}px ${n.fontFamily}`,r.fillStyle=n.color,r.shadowColor=n.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const p=n.centered?s.width/2:h*o;r.textAlign=n.centered?"center":"left",r.fillText(t,p,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const n=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,n);this.lerpState.starBody.lerp(s.set(...i.starBody),n),this.lerpState.starCore.lerp(s.set(...i.starCore),n),this.lerpState.skyBase.lerp(s.set(...i.skyBase),n),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),n),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),n),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),n),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const n=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?en((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*n*s,o+l*i,l*n*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const n=!!t;this.gesturePerformanceMode!==n&&(this.gesturePerformanceMode=n,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=fa[this.quality]||fa.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(n*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const n=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!n),this.ribbonMesh.mesh.visible=!n,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!n&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const n=[...this.dragging.values()];this.lastPinchDist=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const n=this.dragging.get(t.pointerId),i=t.clientX-n[0],s=t.clientY-n[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=sh();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=en(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=en(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const n=this.pointerDownMeta;if(this.dragging.size===1&&n&&!n.moved&&performance.now()-n.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=en(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=n=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((n-this.lastTs)/1e3,.08):.016;if(this.lastTs=n,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const u=this.cosmicShape==="blackhole"||this.cosmicShape==="butterfly"?.015:this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*u}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0,o=this.cosmicShape!=="tree"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4)),this.shapeActiveFactor+=(o-this.shapeActiveFactor)*(1-Math.exp(-i*3.2));const a=this.introCompleted&&this.scatterFactor<.03&&this.shapeActiveFactor<.03;this._advanceCountdown(i,a);const l=a&&!this.fireworkCountdown;this.photoFireworks.update(i,l,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const c=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,c),this.sparkBurst.update(i,c);for(const u of this.shootingStars)u.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const h=n-this.fpsWindowStart;h>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/h),this.fpsFrames=0,this.fpsWindowStart=n,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,n,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(n=this.bloomA)==null||n.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Sr=typeof self<"u"?self:{};function $p(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Sr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function ps(){throw Error("Invalid UTF8")}function $d(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let _a,tc;const vy=typeof TextDecoder<"u";let xy;const yy=typeof TextEncoder<"u";function Kp(e){if(yy)e=(xy||(xy=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Zp(e){Sr.setTimeout((()=>{throw e}),0)}var rh,My=$p(610401301,!1),Kd=$p(748402147,!0);function Zd(){var e=Sr.navigator;return e&&(e=e.userAgent)?e:""}const Jd=Sr.navigator;function Qa(e){return Qa[" "](e),e}rh=Jd&&Jd.userAgentData||null,Qa[" "]=function(){};const Jp={};let uo=null;function Sy(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=uo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Qp();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Qp(){if(!uo){uo={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Jp[n]=i;for(let s=0;s<i.length;s++){const r=i[s];uo[r]===void 0&&(uo[r]=s)}}}}var by=typeof Uint8Array<"u",t0=!(!(My&&rh&&rh.brands.length>0)&&(Zd().indexOf("Trident")!=-1||Zd().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Qd=/[-_.]/g,Ey={"-":"+",_:"/",".":"="};function wy(e){return Ey[e]||""}function e0(e){if(!t0)return Sy(e);e=Qd.test(e)?e.replace(Qd,wy):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Oh(e){return by&&e!=null&&e instanceof Uint8Array}var br={};function Ds(){return Ty||(Ty=new ai(null,br))}function zh(e){n0(br);var t=e.g;return(t=t==null||Oh(t)?t:typeof t=="string"?e0(t):null)==null?t:e.g=t}var ai=class{h(){return new Uint8Array(zh(this)||0)}constructor(e,t){if(n0(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let Ty,Ay;function n0(e){if(e!==br)throw Error("illegal external caller")}function i0(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function oh(e){return i0(e=Error(e),"warning"),e}function Er(e,t){if(e!=null){var n=Ay??(Ay={}),i=n[e]||0;i>=t||(n[e]=i+1,i0(e=Error(),"incident"),Zp(e))}}function Gr(){return typeof BigInt=="function"}var Vr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function hi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var Cy=hi("jas",void 0,!0),tf=hi(void 0,"0di"),oo=hi(void 0,"1oa"),bn=hi(void 0,Symbol()),Py=hi(void 0,"0ub"),Ry=hi(void 0,"0ubs"),ah=hi(void 0,"0ubsb"),Ly=hi(void 0,"0actk"),wr=hi("m_m","Pa",!0),ef=hi();const s0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},r0=Object.defineProperties,xt=Vr?Cy:"Ga";var Ns;const nf=[];function Uo(e,t){Vr||xt in e||r0(e,s0),e[xt]|=t}function ze(e,t){Vr||xt in e||r0(e,s0),e[xt]=t}function Fo(e){return Uo(e,34),e}function To(e){return Uo(e,8192),e}ze(nf,7),Ns=Object.freeze(nf);var Tr={};function wn(e,t){return t===void 0?e.h!==Us&&!!(2&(0|e.v[xt])):!!(2&t)&&e.h!==Us}const Us={};function Gh(e,t){if(e!=null){if(typeof e=="string")e=e?new ai(e,br):Ds();else if(e.constructor!==ai)if(Oh(e))e=e.length?new ai(new Uint8Array(e),br):Ds();else{if(!t)throw Error();e=void 0}}return e}class sf{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var Iy=Object.freeze({});function o0(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var a0={};function Hr(e){return 128&e?a0:void 0}function tl(e){return e.Na=!0,e}var Dy=tl((e=>typeof e=="number")),rf=tl((e=>typeof e=="string")),Uy=tl((e=>typeof e=="boolean")),el=typeof Sr.BigInt=="function"&&typeof Sr.BigInt(0)=="bigint";function En(e){var t=e;if(rf(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Dy(t)&&!Number.isSafeInteger(t))throw Error(String(t));return el?BigInt(e):e=Uy(e)?e?"1":"0":rf(e)?e.trim()||"0":String(e)}var lh=tl((e=>el?e>=Ny&&e<=By:e[0]==="-"?of(e,Fy):of(e,ky)));const Fy=Number.MIN_SAFE_INTEGER.toString(),Ny=el?BigInt(Number.MIN_SAFE_INTEGER):void 0,ky=Number.MAX_SAFE_INTEGER.toString(),By=el?BigInt(Number.MAX_SAFE_INTEGER):void 0;function of(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const Oy=typeof Uint8Array.prototype.slice=="function";let zy,xe=0,Le=0;function af(e){const t=e>>>0;xe=t,Le=(e-t)/4294967296>>>0}function Ar(e){if(e<0){af(-e);const[t,n]=Wh(xe,Le);xe=t>>>0,Le=n>>>0}else af(e)}function Vh(e){const t=zy||(zy=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Le=0,xe=t.getUint32(0,!0)}function l0(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Ao(e,t)}function Gy(e,t){return En(Gr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Ao(e,t))}function c0(e,t){return Gr()?En(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):En(Hh(e,t))}function Ao(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Gr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+lf(n)+lf(e));return n}function lf(e){return e=String(e),"0000000".slice(e.length)+e}function Hh(e,t){if(2147483648&t)if(Gr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Wh(e,t);e="-"+Ao(n,i)}else e=Ao(e,t);return e}function nl(e){if(e.length<16)Ar(Number(e));else if(Gr())e=BigInt(e),xe=Number(e&BigInt(4294967295))>>>0,Le=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Le=xe=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Le*=1e6,xe=1e6*xe+r,xe>=4294967296&&(Le+=Math.trunc(xe/4294967296),Le>>>=0,xe>>>=0)}if(t){const[i,s]=Wh(xe,Le);xe=i,Le=s}}}function Wh(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Kn(e){return Array.prototype.slice.call(e)}const No=typeof BigInt=="function"?BigInt.asIntN:void 0,Vy=typeof BigInt=="function"?BigInt.asUintN:void 0,Fs=Number.isSafeInteger,il=Number.isFinite,Cr=Math.trunc,Hy=En(0);function fo(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function oi(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Co(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function h0(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const Wy=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function ko(e){switch(typeof e){case"bigint":return!0;case"number":return il(e);case"string":return Wy.test(e);default:return!1}}function Wr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return il(e)?0|e:void 0}function u0(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return il(e)?e>>>0:void 0}function d0(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(nl(e),Hh(xe,Le))}function Xh(e){if(e=Cr(e),!Fs(e)){Ar(e);var t=xe,n=Le;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=l0(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function f0(e){var t=Cr(Number(e));return Fs(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),d0(e))}function p0(e){var t=Cr(Number(e));return Fs(t)?En(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Gr()?En(No(64,BigInt(e))):En(d0(e)))}function m0(e){return Fs(e)?e=En(Xh(e)):(e=Cr(e),Fs(e)?e=String(e):(Ar(e),e=Hh(xe,Le)),e=En(e)),e}function Ga(e){const t=typeof e;return e==null?e:t==="bigint"?En(No(64,e)):ko(e)?t==="string"?p0(e):m0(e):void 0}function g0(e){if(typeof e!="string")throw Error();return e}function Bo(e){if(e!=null&&typeof e!="string")throw Error();return e}function qe(e){return e==null||typeof e=="string"?e:void 0}function qh(e,t,n,i){return e!=null&&e[wr]===Tr?e:Array.isArray(e)?((i=(n=0|e[xt])|32&i|2&i)!==n&&ze(e,i),new t(e)):(n?2&i?((e=t[tf])||(Fo((e=new t).v),e=t[tf]=e),t=e):t=new t:t=void 0,t)}function Xy(e,t,n){if(t)t:{if(!ko(t=e))throw oh("int64");switch(typeof t){case"string":t=p0(t);break t;case"bigint":t=En(No(64,t));break t;default:t=m0(t)}}else t=Ga(e);return(e=t)==null?n?Hy:void 0:e}const qy={};let Yy=(function(){try{return Qa(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class ec{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const jy=Yy?(Object.setPrototypeOf(ec.prototype,Map.prototype),Object.defineProperties(ec.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ec):class extends Map{constructor(){super()}};function cf(e){return e}function nc(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Ui=class extends jy{constructor(e,t,n=cf,i=cf){super(),this.J=0|e[xt],this.K=t,this.S=n,this.fa=this.K?$y:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return To(Array.from(super.entries(),e))}clear(){nc(this),super.clear()}delete(e){return nc(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new sf(e,Ky,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new sf(e,Ui.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return nc(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function $y(e,t,n,i,s,r){return e=qh(e,i,n,r),s&&(e=jh(e)),e}function Ky(e){return[e,this.get(e)]}let Zy;function hf(){return Zy||(Zy=new Ui(Fo([]),void 0,void 0,void 0,qy))}function sl(e){return bn?e[bn]:void 0}function Va(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Ui.prototype.toJSON=void 0;var ch=class{};const Jy={Ka:!0};function Qy(e,t){t<100||Er(Ry,1)}function rl(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=bn;!s&&Vr&&o&&(r=e[o])&&Va(r,Qy),o=[];var a=e.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let m=e[d];if(m!=null&&(m=n(m,i))!=null)if(h&&d>=r){const p=d-u;(t??(t={}))[p]=m}else o[d]=m}if(l)for(let m in l){if((a=l[m])==null||(a=n(a,i))==null)continue;let p;d=+m,h&&!Number.isNaN(d)&&(p=d+u)<r?o[p]=a:(t??(t={}))[m]=a}return t&&(c?o.push(t):o[r]=t),s&&bn&&(e=sl(e))&&e instanceof ch&&(o[bn]=(function(m){const p=new ch;return Va(m,((v,g,f)=>{p[g]=Kn(f)})),p.da=m.da,p})(e)),o}function tM(e){return e[0]=Po(e[0]),e[1]=Po(e[1]),e}function Po(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return lh(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[xt];return e.length===0&&1&t?void 0:rl(e,t,Po)}if(e!=null&&e[wr]===Tr)return _0(e);if(e instanceof ai){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(t0){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Qp(),n=Jp[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Ui?e=e.size!==0?e.V(tM):void 0:void 0}return e}let eM,nM;function _0(e){return rl(e=e.v,0|e[xt],Po)}function ws(e,t){return v0(e,t[0],t[1])}function v0(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[xt],Kd&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Kd)throw Error("carr");Er(Ly,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&ze(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return ze(e,64|s|i),e}function iM(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[xt];return e.length===0&&1&n?void 0:uf(e,n,t)}if(e!=null&&e[wr]===Tr)return df(e);if(e instanceof Ui){if(2&(t=e.J))return e;if(!e.size)return;if(n=Fo(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[wr]===Tr?df(s):Array.isArray(s)?uf(s,0|s[xt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof ai?e:void 0}function uf(e,t,n){return 2&t||(!n||4096&t||16&t?e=Xr(e,t,!1,n&&!(16&t)):(Uo(e,34),4&t&&Object.freeze(e))),e}function Yh(e,t,n){return e=new e.constructor(t),n&&(e.h=Us),e.m=Us,e}function df(e){const t=e.v,n=0|t[xt];return wn(e,n)?e:$h(e,t,n)?Yh(e,t):Xr(t,n)}function Xr(e,t,n,i){return i??(i=!!(34&t)),e=rl(e,t,iM,i),i=32,n&&(i|=2),ze(e,t=16769217&t|i),e}function jh(e){const t=e.v,n=0|t[xt];return wn(e,n)?$h(e,t,n)?Yh(e,t,!0):new e.constructor(Xr(t,n,!1)):e}function qr(e){if(e.h!==Us)return!1;var t=e.v;return Uo(t=Xr(t,0|t[xt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function Yr(e){if(!qr(e)&&wn(e,0|e.v[xt]))throw Error()}function ks(e,t){t===void 0&&(t=0|e[xt]),32&t&&!(4096&t)&&ze(e,4096|t)}function $h(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(ze(t,2|n),e.h=Us,!0)}const x0=En(0),qi={};function ye(e,t,n,i,s){if((t=Fi(e.v,t,n,s))!==null||i&&e.m!==Us)return t}function Fi(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function oe(e,t,n,i){Yr(e),Ne(e=e.v,0|e[xt],t,n,i)}function Ne(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[xt]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Ms(){return Iy===void 0?2:4}function Ss(e,t,n,i,s){let r=e.v,o=0|r[xt];i=wn(e,o)?1:i,s=!!s||i===3,i===2&&qr(e)&&(r=e.v,o=0|r[xt]);let a=(e=Kh(r,t))===Ns?7:0|e[xt],l=Zh(a,o);var c=!(4&l);if(c){4&l&&(e=Kn(e),a=0,l=As(l,o),o=Ne(r,o,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(ze(e,l),2&l&&Object.freeze(e)),y0(e,l,r,o,t,i,c,s)}function y0(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Ts(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&ze(e,t),Object.freeze(e)):(r===2&&Ts(t)&&(e=Kn(e),l=0,t=As(t,i),i=Ne(n,i,s,e)),Ts(t)||(a||(t|=16),t!==l&&ze(e,t))),2&t||!(4096&t||16&t)||ks(n,i),e}function Kh(e,t,n){return e=Fi(e,t,n),Array.isArray(e)?e:Ns}function Zh(e,t){return 2&t&&(e|=2),1|e}function Ts(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function M0(e){return Gh(e,!0)}function S0(e){e=Kn(e);for(let t=0;t<e.length;t++){const n=e[t]=Kn(e[t]);Array.isArray(n[1])&&(n[1]=Fo(n[1]))}return To(e)}function Ki(e,t,n,i){Yr(e),Ne(e=e.v,0|e[xt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function jr(e,t,n){if(2&t)throw Error();const i=Hr(t);let s=Kh(e,n,i),r=s===Ns?7:0|s[xt],o=Zh(r,t);return(2&o||Ts(o)||16&o)&&(o===r||Ts(o)||ze(s,o),s=Kn(s),r=0,o=As(o,t),Ne(e,t,n,s,i)),o&=-13,o!==r&&ze(s,o),s}function ic(e,t){var n=fm;return Qh(Jh(e=e.v),e,void 0,n)===t?t:-1}function Jh(e){if(Vr)return e[oo]??(e[oo]=new Map);if(oo in e)return e[oo];const t=new Map;return Object.defineProperty(e,oo,{value:t}),t}function b0(e,t,n,i,s){const r=Jh(e),o=Qh(r,e,t,n,s);return o!==i&&(o&&(t=Ne(e,t,o,void 0,s)),r.set(n,i)),t}function Qh(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Fi(t,a,s)!=null&&(r!==0&&(n=Ne(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function tu(e,t,n){let i=0|e[xt];const s=Hr(i),r=Fi(e,n,s);let o;if(r!=null&&r[wr]===Tr){if(!wn(r))return qr(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[xt];2&a&&(o=Xr(o,a))}return o=ws(o,t),o!==r&&Ne(e,i,n,o,s),o}function E0(e,t,n,i,s){let r=!1;if((i=Fi(e,i,s,(o=>{const a=qh(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!wn(i)&&ks(e,t),i}function Jt(e,t,n,i){let s=e.v,r=0|s[xt];if((t=E0(s,r,t,n,i))==null)return t;if(r=0|s[xt],!wn(e,r)){const o=jh(t);o!==t&&(qr(e)&&(s=e.v,r=0|s[xt]),r=Ne(s,r,n,t=o,i),ks(s,r))}return t}function w0(e,t,n,i,s,r,o,a){var l=wn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&qr(e)&&(n=0|(t=e.v)[xt]);var c=(e=Kh(t,s))===Ns?7:0|e[xt],h=Zh(c,n);if(a=!(4&h)){var u=e,d=n;const m=!!(2&h);m&&(d|=2);let p=!m,v=!0,g=0,f=0;for(;g<u.length;g++){const T=qh(u[g],i,!1,d);if(T instanceof i){if(!m){const M=wn(T);p&&(p=!M),v&&(v=M)}u[f++]=T}}f<g&&(u.length=f),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(ze(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Ts(h)&&(e=Kn(e),h=As(h,n),n=Ne(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=jh(u))&&(i[c]=h);l|=8,ze(e,h=l=i.length?4096|l:-4097&l)}return y0(e,h,t,n,s,r,a,o)}function Ni(e,t,n){const i=e.v;return w0(e,i,0|i[xt],t,n,Ms(),!1,!0)}function T0(e){return e==null&&(e=void 0),e}function wt(e,t,n,i,s){return oe(e,n,i=T0(i),s),i&&!wn(i)&&ks(e.v),e}function vo(e,t,n,i){t:{var s=i=T0(i);Yr(e);const r=e.v;let o=0|r[xt];if(s==null){const a=Jh(r);if(Qh(a,r,o,n)!==t)break t;a.set(n,0)}else o=b0(r,o,n,t);Ne(r,o,t,s)}i&&!wn(i)&&ks(e.v)}function As(e,t){return-273&(2&t?2|e:-3&e)}function eu(e,t,n,i){var s=i;Yr(e),e=w0(e,i=e.v,0|i[xt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Ns?7:0|e[xt],(s=wn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&ze(e,n),s||ks(i)}function Bn(e,t,n){return Wr(ye(e,t,void 0,n))}function Ae(e,t){return ye(e,t,void 0,void 0,oi)??0}function ki(e,t,n){if(n!=null){if(typeof n!="number"||!il(n))throw oh("int32");n|=0}oe(e,t,n)}function Et(e,t,n){oe(e,t,fo(n))}function Tn(e,t,n){Ki(e,t,Bo(n),"")}function Ha(e,t,n){{Yr(e);const o=e.v;let a=0|o[xt];if(n==null)Ne(o,a,t);else{var i=e=n===Ns?7:0|n[xt],s=Ts(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Kn(n),i=0,e=As(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],c=g0(l);Object.is(l,c)||(r&&(n=Kn(n),i=0,e=As(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=Kn(n),e=As(e,a)),ze(n,e)),Ne(o,a,t,n)}}}function ol(e,t,n){Yr(e),Ss(e,t,qe,2,!0).push(g0(n))}var nr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function nu(e,t){if(typeof e=="string")return new nr(e0(e),t);if(Array.isArray(e))return new nr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new nr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new nr(e,!1);if(e.constructor===ai)return t=zh(e)||new Uint8Array(0),new nr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new nr(e,!1);throw Error()}function iu(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Cs(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function su(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return Cs(e,n),!!(127&t)}throw Error()}function ss(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Cs(e,n),s}function ci(e){return ss(e)>>>0}function Wa(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],Cs(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function sM(e){return ss(e)}function Cs(e,t){if(e.g=t,t>e.l)throw Error()}function A0(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function C0(e,t){if(t==0)return Ds();var n=A0(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):Oy?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Ds():new ai(n,br)}var ff=[];function P0(e,t,n,i){if(Xa.length){const s=Xa.pop();return s.o(i),s.g.init(e,t,n,i),s}return new rM(e,t,n,i)}function R0(e){e.g.clear(),e.l=-1,e.h=-1,Xa.length<100&&Xa.push(e)}function L0(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=ci(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Ua(e){switch(e.h){case 0:e.h!=0?Ua(e):su(e.g);break;case 1:Cs(e=e.g,e.g+8);break;case 2:if(e.h!=2)Ua(e);else{var t=ci(e.g);Cs(e=e.g,e.g+t)}break;case 5:Cs(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!L0(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Ua(e)}break;default:throw Error()}}function Oo(e,t,n){const i=e.g.l;var s=ci(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function ru(e){var t=ci(e.g),n=A0(e=e.g,t);if(e=e.h,vy){var i,s=e;(i=tc)||(i=tc=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(_a===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),_a=!0}catch{_a=!1}}throw!_a&&(tc=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?ps():(a=e[r++],o<194||(192&a)!=128?(r--,ps()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?ps():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,ps()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?ps():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,ps()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):ps(),n.length>=8192&&(l=$d(l,n),n.length=0)}r=$d(l,n)}return r}function I0(e){const t=ci(e.g);return C0(e.g,t)}function al(e,t,n){var i=ci(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var rM=class{constructor(e,t,n,i){if(ff.length){const s=ff.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=nu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Xa=[];function pf(e){return e?/^\d+$/.test(e)?(nl(e),new hh(xe,Le)):null:oM||(oM=new hh(0,0))}var hh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let oM;function mf(e){return e?/^-?\d+$/.test(e)?(nl(e),new uh(xe,Le)):null:aM||(aM=new uh(0,0))}var uh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let aM;function fr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function $r(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function ll(e,t){if(t>=0)$r(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ou(e){var t=xe;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Pr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function On(e,t,n){$r(e.g,8*t+n)}function au(e,t){return On(e,t,2),t=e.g.end(),Pr(e,t),t.push(e.h),t}function lu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function cl(e,t,n){On(e,t,2),$r(e.g,n.length),Pr(e,e.g.end()),Pr(e,n)}function qa(e,t,n,i){n!=null&&(t=au(e,t),i(n,e),lu(e,t))}function ui(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var cu=ui(),D0=ui(),hu=ui(),uu=ui(),du=ui(),U0=ui(),lM=ui(),hl=ui(),F0=ui(),N0=ui();function di(e,t,n){var i=e.v;bn&&bn in i&&(i=i[bn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var yt=class{constructor(e,t){this.v=v0(e,t,void 0,2048)}toJSON(){return _0(this)}j(){var s;var e=HM,t=this.v,n=e.g,i=bn;if(Vr&&i&&((s=t[i])==null?void 0:s[n])!=null&&Er(Py,3),t=e.g,ef&&bn&&ef===void 0&&(i=(n=this.v)[bn])&&(i=i.da))try{i(n,t,Jy)}catch(r){Zp(r)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[xt];return $h(this,e,t)?Yh(this,e,!0):new this.constructor(Xr(e,t,!1))}};yt.prototype[wr]=Tr,yt.prototype.toString=function(){return this.v.toString()};var Kr=class{constructor(e,t,n){this.g=e,this.h=t,e=cu,this.l=!!e&&n===e||!1}};function ul(e,t){return new Kr(e,t,cu)}function k0(e,t,n,i,s){qa(e,n,G0(t,i),s)}const cM=ul((function(e,t,n,i,s){return e.h===2&&(Oo(e,tu(t,i,n),s),!0)}),k0),hM=ul((function(e,t,n,i,s){return e.h===2&&(Oo(e,tu(t,i,n),s),!0)}),k0);var dl=Symbol(),fl=Symbol(),dh=Symbol(),gf=Symbol(),_f=Symbol();let B0,O0;function Bs(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return eM||(eM=[0,void 0,!0]);case"number":return u>0?void 0:u===0?nM||(nM=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,B0??(B0=r),O0??(O0=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Kr?u=r:(u=cM,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?n(s,l,u,c,d):t(s,l,u,d)}}return i[e]=s}function z0(e){return Array.isArray(e)?e[0]instanceof Kr?e:[hM,e]:[e,void 0]}function G0(e,t){return e instanceof yt?e.v:Array.isArray(e)?ws(e,t):void 0}function fu(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function pu(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,c,h)=>r(l,c,h,a||(a=Bs(fl,fu,pu,i).T),o||(o=mu(i)),s)}function mu(e){let t=e[dh];if(t!=null)return t;const n=Bs(fl,fu,pu,e);return t=n.ma?(i,s)=>B0(i,s,n):(i,s)=>{for(;L0(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=dM(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Ua(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=C0(a.g,l);o=void 0,a=i,l&&((o=a[bn]??(a[bn]=new ch))[r]??(o[r]=[])).push(l)}}return(i=sl(i))&&(i.da=n.qa[_f]),!0},e[dh]=t,e[_f]=uM.bind(e),t}function uM(e,t,n,i){var s=this[fl];const r=this[dh],o=ws(void 0,s.T),a=sl(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const m of d){h=P0(m);try{l=!0,r(o,h)}finally{R0(h)}}else i==null||i(e,u,d)},t==null)Va(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|e[xt];if(2&h&&2048&h&&!(n!=null&&n.Ka))throw Error();const u=Hr(h),d=(m,p)=>{if(Fi(e,m,u)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}p!=null&&(h=Ne(e,h,m,p,u)),delete a[m]};t==null?o0(o,0|o[xt],((m,p)=>{d(m,p)})):d(t,Fi(o,t,u))}}}}function dM(e){const t=(e=z0(e))[0].g;if(e=e[1]){const n=mu(e),i=Bs(fl,fu,pu,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function pl(e,t,n){e[t]=n.h}function ml(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||(r=Bs(dl,pl,ml,i).T),s||(s=V0(i)))}function V0(e){let t=e[gf];if(!t){const n=Bs(dl,pl,ml,e);t=(i,s)=>H0(i,s,n),e[gf]=t}return t}function H0(e,t,n){o0(e,0|e[xt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=z0(l))[0].h;if(l=l[1]){const h=V0(l),u=Bs(dl,pl,ml,l).T;l=o.ma?O0(u,h):(d,m,p)=>c(d,m,p,u,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||Er(ah,3)}})),(e=sl(e))&&Va(e,((i,s,r)=>{for(Pr(t,t.g.end()),i=0;i<r.length;i++)Pr(t,zh(r[i])||new Uint8Array(0))}))}const fM=En(0);function Zr(e,t){if(Array.isArray(t)){var n=0|t[xt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&ze(t,e),2&e&&Object.freeze(t),t}}function Qe(e,t,n){return new Kr(e,t,n)}function Jr(e,t,n){return new Kr(e,t,n)}function tn(e,t,n){Ne(e,0|e[xt],t,n,Hr(0|e[xt]))}var pM=ul((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Kn(e=Oo(e,ws([void 0,void 0],i),s)),s=Hr(i=0|t[xt]),2&i)throw Error();let r=Fi(t,n,s);if(r instanceof Ui)(2&r.J)!=0?(r=r.V(),r.push(e),Ne(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[xt];8192&o||ze(r,o|=8192),2&o&&(r=S0(r),Ne(t,i,n,r,s)),r.push(e)}else Ne(t,i,n,To([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Ui)t.forEach(((r,o)=>{qa(e,n,ws([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&qa(e,n,ws(o,i),s)}To(t)}}));function W0(e,t,n){(t=oi(t))!=null&&(On(e,n,5),e=e.g,Vh(t),ou(e))}function X0(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(No(64,i));if(ko(i)){if(s==="string")return f0(i);if(s==="number")return Xh(i)}})(t),t!=null&&(typeof t=="string"&&mf(t),t!=null))switch(On(e,n,0),typeof t){case"number":e=e.g,Ar(t),fr(e,xe,Le);break;case"bigint":n=BigInt.asUintN(64,t),n=new uh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),fr(e.g,n.h,n.g);break;default:n=mf(t),fr(e.g,n.h,n.g)}}function q0(e,t,n){(t=Wr(t))!=null&&t!=null&&(On(e,n,0),ll(e.g,t))}function Y0(e,t,n){(t=h0(t))!=null&&(On(e,n,0),e.g.g.push(t?1:0))}function j0(e,t,n){(t=qe(t))!=null&&cl(e,n,Kp(t))}function $0(e,t,n,i,s){qa(e,n,G0(t,i),s)}function K0(e,t,n){(t=t==null||typeof t=="string"||t instanceof ai?t:void 0)!=null&&cl(e,n,nu(t,!0).buffer)}function Z0(e,t,n){(t=u0(t))!=null&&t!=null&&(On(e,n,0),$r(e.g,t))}function J0(e,t,n){return(e.h===5||e.h===2)&&(t=jr(t,0|t[xt],n),e.h==2?al(e,Wa,t):t.push(Wa(e.g)),!0)}var Ie=Qe((function(e,t,n){return e.h===5&&(tn(t,n,Wa(e.g)),!0)}),W0,hl),mM=Jr(J0,(function(e,t,n){if((t=Zr(oi,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(On(i,s,5),i=i.g,Vh(r),ou(i))}}),hl),gu=Jr(J0,(function(e,t,n){if((t=Zr(oi,t))!=null&&t.length){On(e,n,2),$r(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Vh(t[i]),ou(n)}}),hl),gM=Qe((function(e,t,n){return e.h===5&&(tn(t,n,(e=Wa(e.g))===0?void 0:e),!0)}),W0,hl),rs=Qe((function(e,t,n){return e.h!==0?e=!1:(tn(t,n,iu(e.g,c0)),e=!0),e}),X0,U0),sc=Qe((function(e,t,n){return e.h!==0?t=!1:(tn(t,n,(e=iu(e.g,c0))===fM?void 0:e),t=!0),t}),X0,U0),_M=Qe((function(e,t,n){return e.h!==0?e=!1:(tn(t,n,iu(e.g,Gy)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(Vy(64,i));if(ko(i)){if(s==="string")return s=Cr(Number(i)),Fs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(nl(i),i=Ao(xe,Le))),i;if(s==="number")return(i=Cr(i))>=0&&Fs(i)||(Ar(i),i=l0(xe,Le)),i}})(t),t!=null&&(typeof t=="string"&&pf(t),t!=null))switch(On(e,n,0),typeof t){case"number":e=e.g,Ar(t),fr(e,xe,Le);break;case"bigint":n=BigInt.asUintN(64,t),n=new hh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),fr(e.g,n.h,n.g);break;default:n=pf(t),fr(e.g,n.h,n.g)}}),lM),Ue=Qe((function(e,t,n){return e.h===0&&(tn(t,n,ss(e.g)),!0)}),q0,uu),zo=Jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,0|t[xt],n),e.h==2?al(e,ss,t):t.push(ss(e.g)),!0)}),(function(e,t,n){if((t=Zr(Wr,t))!=null&&t.length){n=au(e,n);for(let i=0;i<t.length;i++)ll(e.g,t[i]);lu(e,n)}}),uu),lr=Qe((function(e,t,n){return e.h===0&&(tn(t,n,(e=ss(e.g))===0?void 0:e),!0)}),q0,uu),Me=Qe((function(e,t,n){return e.h===0&&(tn(t,n,su(e.g)),!0)}),Y0,D0),Ps=Qe((function(e,t,n){return e.h===0&&(tn(t,n,(e=su(e.g))===!1?void 0:e),!0)}),Y0,D0),Ze=Jr((function(e,t,n){return e.h===2&&(e=ru(e),jr(t,0|t[xt],n).push(e),!0)}),(function(e,t,n){if((t=Zr(qe,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&cl(i,s,Kp(r))}}),hu),Ji=Qe((function(e,t,n){return e.h===2&&(tn(t,n,(e=ru(e))===""?void 0:e),!0)}),j0,hu),le=Qe((function(e,t,n){return e.h===2&&(tn(t,n,ru(e)),!0)}),j0,hu),He=(function(e,t,n=cu){return new Kr(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=ws(void 0,i),jr(t,0|t[xt],n).push(i),Oo(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)$0(e,t[r],n,i,s);1&(e=0|t[xt])||ze(t,1|e)}})),_e=ul((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[xt];return b0(t,o,r,n,Hr(o)),Oo(e,t=tu(t,i,n),s),!0}),$0),Q0=Qe((function(e,t,n){return e.h===2&&(tn(t,n,I0(e)),!0)}),K0,F0),vM=Jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,0|t[xt],n),e.h==2?al(e,ci,t):t.push(ci(e.g)),!0)}),(function(e,t,n){if((t=Zr(u0,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(On(i,s,0),$r(i.g,r))}}),du),xM=Qe((function(e,t,n){return e.h===0&&(tn(t,n,(e=ci(e.g))===0?void 0:e),!0)}),Z0,du),Je=Qe((function(e,t,n){return e.h===0&&(tn(t,n,ss(e.g)),!0)}),(function(e,t,n){(t=Wr(t))!=null&&(t=parseInt(t,10),On(e,n,0),ll(e.g,t))}),N0);class yM{constructor(t,n){var i=Cn;this.g=t,this.h=n,this.m=Jt,this.j=wt,this.defaultValue=void 0,this.l=i.Oa!=null?a0:void 0}register(){Qa(this)}}function fi(e,t){return new yM(e,t)}function os(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=P0(n,void 0,void 0,r);try{const o=new e,a=o.v;mu(t)(a,n);var s=o}finally{R0(n)}}return s}}function gl(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};H0(this.v,t,Bs(dl,pl,ml,e)),Pr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var vf=class extends yt{constructor(e){super(e)}},xf=[0,Ji,Qe((function(e,t,n){return e.h===2&&(tn(t,n,(e=I0(e))===Ds()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof yt){const i=t.Ra;return void(i?(t=i(t),t!=null&&cl(e,n,nu(t,!0).buffer)):Er(ah,3))}if(Array.isArray(t))return void Er(ah,3)}K0(e,t,n)}),F0)];let rc,yf=globalThis.trustedTypes;function Mf(e){var t;return rc===void 0&&(rc=(function(){let n=null;if(!yf)return n;try{const i=s=>s;n=yf.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=rc)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function va(e,...t){if(t.length===0)return Mf(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Mf(n)}var tm=[0,Ue,Je,Me,-1,zo,Je,-1,Me],MM=class extends yt{constructor(e){super(e)}},em=[0,Me,le,Me,Je,-1,Jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=jr(t,0|t[xt],n),e.h==2?al(e,sM,t):t.push(ss(e.g)),!0)}),(function(e,t,n){if((t=Zr(Wr,t))!=null&&t.length){n=au(e,n);for(let i=0;i<t.length;i++)ll(e.g,t[i]);lu(e,n)}}),N0),le,-1,[0,Me,-1],Je,Me,-1],nm=[0,3,Me,-1,2,[0,[2],Ue,_e,[0,Qe((function(e,t,n){return e.h===0&&(tn(t,n,ci(e.g)),!0)}),Z0,du)]],[0,Je,Me,Je,Me,Je,Me,le,-1],[0,[3,4],le,-1,_e,[0,Ue],_e,[0,Je]],[0]],im=[0,le,-2],Sf=class extends yt{constructor(e){super(e)}},sm=[0],rm=[0,Ue,Me,1,Me,-4],Cn=class extends yt{constructor(e){super(e,2)}},ke={};ke[336783863]=[0,le,Me,-1,Ue,[0,[1,2,3,4,5,6,7,8,9],_e,sm,_e,em,_e,im,_e,rm,_e,tm,_e,[0,le,-2],_e,[0,le,Je],_e,nm,_e,[0,Je,-1,Me]],[0,le],Me,[0,[1,3],[2,4],_e,[0,zo],-1,_e,[0,Ze],-1,He,[0,le,-1]],le];var bf=[0,sc,-1,Ps,-3,sc,zo,Ji,lr,sc,-1,Ps,lr,Ps,-2,Ji];function ve(e,t){ol(e,3,t)}function qt(e,t){ol(e,4,t)}var pn=class extends yt{constructor(e){super(e,500)}o(e){return wt(this,0,7,e)}},xo=[-1,{}],Ef=[0,le,1,xo],wf=[0,le,Ze,xo];function zn(e,t){eu(e,1,pn,t)}function be(e,t){ol(e,10,t)}function Qt(e,t){ol(e,15,t)}var Pn=class extends yt{constructor(e){super(e,500)}o(e){return wt(this,0,1001,e)}},om=[-500,He,[-500,Ji,-1,Ze,-3,[-2,ke,Me],He,xf,lr,-1,Ef,wf,He,[0,Ji,Ps],Ji,bf,lr,Ze,987,Ze],4,He,[-500,le,-1,[-1,{}],998,le],He,[-500,le,Ze,-1,[-2,{},Me],997,Ze,-1],lr,He,[-500,le,Ze,xo,998,Ze],Ze,lr,Ef,wf,He,[0,Ji,-1,xo],Ze,-2,bf,Ji,-1,Ps,[0,Ps,xM],978,xo,He,xf];Pn.prototype.g=gl(om);var SM=os(Pn,om),bM=class extends yt{constructor(e){super(e)}},am=class extends yt{constructor(e){super(e)}g(){return Ni(this,bM,1)}},lm=[0,He,[0,Ue,Ie,le,-1]],_l=os(am,lm),EM=class extends yt{constructor(e){super(e)}},wM=class extends yt{constructor(e){super(e)}},oc=class extends yt{constructor(e){super(e)}l(){return Jt(this,EM,2)}g(){return Ni(this,wM,5)}},cm=os(class extends yt{constructor(e){super(e)}},[0,Ze,zo,gu,[0,Je,[0,Ue,-3],[0,Ie,-3],[0,Ue,-1,[0,He,[0,Ue,-2]]],He,[0,Ie,-1,le,Ie]],le,-1,rs,He,[0,Ue,Ie],Ze,rs]),hm=class extends yt{constructor(e){super(e)}},pr=os(class extends yt{constructor(e){super(e)}},[0,He,[0,Ie,-4]]),um=class extends yt{constructor(e){super(e)}},Go=os(class extends yt{constructor(e){super(e)}},[0,He,[0,Ie,-4]]),TM=class extends yt{constructor(e){super(e)}},AM=[0,Ue,-1,gu,Je],dm=class extends yt{constructor(e){super(e)}};dm.prototype.g=gl([0,Ie,-4,rs]);var CM=class extends yt{constructor(e){super(e)}},PM=os(class extends yt{constructor(e){super(e)}},[0,He,[0,1,Ue,le,lm],rs]),Tf=class extends yt{constructor(e){super(e)}},RM=class extends yt{constructor(e){super(e)}na(){const e=ye(this,1,void 0,void 0,M0);return e??Ds()}},LM=class extends yt{constructor(e){super(e)}},fm=[1,2],IM=os(class extends yt{constructor(e){super(e)}},[0,He,[0,fm,_e,[0,gu],_e,[0,Q0],Ue,le],rs]),_u=class extends yt{constructor(e){super(e)}},pm=[0,le,Ue,Ie,Ze,-1],Af=class extends yt{constructor(e){super(e)}},DM=[0,Me,-1],Cf=class extends yt{constructor(e){super(e)}},Fa=[1,2,3,4,5,6],Ya=class extends yt{constructor(e){super(e)}g(){return ye(this,1,void 0,void 0,M0)!=null}l(){return qe(ye(this,2))!=null}},Te=class extends yt{constructor(e){super(e)}g(){return h0(ye(this,2))??!1}},mm=[0,Q0,le,[0,Ue,rs,-1],[0,_M,rs]],De=[0,mm,Me,[0,Fa,_e,rm,_e,em,_e,tm,_e,sm,_e,im,_e,nm],Je],vl=class extends yt{constructor(e){super(e)}},vu=[0,De,Ie,-1,Ue],UM=fi(502141897,vl);ke[502141897]=vu;var FM=os(class extends yt{constructor(e){super(e)}},[0,[0,Je,-1,mM,vM],AM]),gm=class extends yt{constructor(e){super(e)}},_m=class extends yt{constructor(e){super(e)}},fh=[0,De,Ie,[0,De],Me],NM=fi(508968150,_m);ke[508968150]=[0,De,vu,fh,Ie,[0,[0,mm]]],ke[508968149]=fh;var ir=class extends yt{constructor(e){super(e)}l(){return Jt(this,_u,2)}g(){oe(this,2)}},vm=[0,De,pm];ke[478825465]=vm;var kM=class extends yt{constructor(e){super(e)}},xm=class extends yt{constructor(e){super(e)}},xu=class extends yt{constructor(e){super(e)}},yu=class extends yt{constructor(e){super(e)}},ym=class extends yt{constructor(e){super(e)}},Pf=[0,De,[0,De],vm,-1],Mm=[0,De,Ie,Ue],Mu=[0,De,Ie],Sm=[0,De,Mm,Mu,Ie],BM=fi(479097054,ym);ke[479097054]=[0,De,Sm,Pf],ke[463370452]=Pf,ke[464864288]=Mm;var OM=fi(462713202,yu);ke[462713202]=Sm,ke[474472470]=Mu;var zM=class extends yt{constructor(e){super(e)}},bm=class extends yt{constructor(e){super(e)}},Em=class extends yt{constructor(e){super(e)}},wm=class extends yt{constructor(e){super(e)}},Su=[0,De,Ie,-1,Ue],ph=[0,De,Ie,Me];wm.prototype.g=gl([0,De,Mu,[0,De],vu,fh,Su,ph]);var Tm=class extends yt{constructor(e){super(e)}},GM=fi(456383383,Tm);ke[456383383]=[0,De,pm];var Am=class extends yt{constructor(e){super(e)}},VM=fi(476348187,Am);ke[476348187]=[0,De,DM];var Cm=class extends yt{constructor(e){super(e)}},Rf=class extends yt{constructor(e){super(e)}},Pm=[0,Je,-1],HM=fi(458105876,class extends yt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[xt];return e=wn(this,n),t=(function(i,s,r,o){var a=Rf;!o&&qr(i)&&(r=0|(s=i.v)[xt]);var l=Fi(s,2);if(i=!1,l==null){if(o)return hf();l=[]}else if(l.constructor===Ui){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[xt])):l=[];if(o){if(!l.length)return hf();i||(i=!0,Fo(l))}else i&&(i=!1,To(l),l=S0(l));return!i&&32&r&&Uo(l,32),r=Ne(s,r,2,o=new Ui(l,a,Xy,void 0)),i||ks(s,r),o})(this,t,n,e),!e&&Rf&&(t.ra=!0),t}});ke[458105876]=[0,Pm,pM,[!0,rs,[0,le,-1,Ze]],[0,zo,Me,Je]];var bu=class extends yt{constructor(e){super(e)}},Rm=fi(458105758,bu);ke[458105758]=[0,De,le,Pm];var ac=class extends yt{constructor(e){super(e)}},Lf=[0,gM,-1,Ps],WM=class extends yt{constructor(e){super(e)}},Lm=class extends yt{constructor(e){super(e)}},mh=[1,2];Lm.prototype.g=gl([0,mh,_e,Lf,_e,[0,He,Lf]]);var Im=class extends yt{constructor(e){super(e)}},XM=fi(443442058,Im);ke[443442058]=[0,De,le,Ue,Ie,Ze,-1,Me,Ie],ke[514774813]=Su;var Dm=class extends yt{constructor(e){super(e)}},qM=fi(516587230,Dm);function gh(e,t){return t=t?t.clone():new _u,e.displayNamesLocale!==void 0?oe(t,1,Bo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&oe(t,1),e.maxResults!==void 0?ki(t,2,e.maxResults):"maxResults"in e&&oe(t,2),e.scoreThreshold!==void 0?Et(t,3,e.scoreThreshold):"scoreThreshold"in e&&oe(t,3),e.categoryAllowlist!==void 0?Ha(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&oe(t,4),e.categoryDenylist!==void 0?Ha(t,5,e.categoryDenylist):"categoryDenylist"in e&&oe(t,5),t}function Um(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Eu(e,t=-1,n=""){return{categories:e.map((i=>({index:Bn(i,1)??0??-1,score:Ae(i,2)??0,categoryName:qe(ye(i,3))??""??"",displayName:qe(ye(i,4))??""??""}))),headIndex:t,headName:n}}function YM(e){const t={classifications:Ni(e,CM,1).map((n=>{var i;return Eu(((i=Jt(n,am,4))==null?void 0:i.g())??[],Bn(n,2)??0,qe(ye(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(lh(n)?n=Number(n):(n=No(64,n),n=lh(n)?Number(n):String(n)),n):ko(n)?typeof n=="number"?Xh(n):f0(n):void 0})(ye(e,2,void 0,void 0,Ga))!=null&&(t.timestampMs=Um(ye(e,2,void 0,void 0,Ga)??x0)),t}function Fm(e){var o,a;var t=Ss(e,3,oi,Ms()),n=Ss(e,2,Wr,Ms()),i=Ss(e,1,qe,Ms()),s=Ss(e,9,qe,Ms());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:n[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=Jt(e,oc,4))==null?void 0:o.l())&&(r.boundingBox={originX:Bn(t,1,qi)??0,originY:Bn(t,2,qi)??0,width:Bn(t,3,qi)??0,height:Bn(t,4,qi)??0,angle:0}),(a=Jt(e,oc,4))==null?void 0:a.g().length)for(const l of Jt(e,oc,4).g())r.keypoints.push({x:ye(l,1,void 0,qi,oi)??0,y:ye(l,2,void 0,qi,oi)??0,score:ye(l,4,void 0,qi,oi)??0,label:qe(ye(l,3,void 0,qi))??""});return r}function xl(e){const t=[];for(const n of Ni(e,um,1))t.push({x:Ae(n,1)??0,y:Ae(n,2)??0,z:Ae(n,3)??0,visibility:Ae(n,4)??0});return t}function yo(e){const t=[];for(const n of Ni(e,hm,1))t.push({x:Ae(n,1)??0,y:Ae(n,2)??0,z:Ae(n,3)??0,visibility:Ae(n,4)??0});return t}function If(e){return Array.from(e,(t=>t>127?t-256:t))}function Df(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let xa;ke[516587230]=[0,De,Su,ph,Ie],ke[518928384]=ph;const jM=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Nm(e){if(e)return!0;if(xa===void 0)try{await WebAssembly.instantiate(jM),xa=!0}catch{xa=!1}return xa}async function ya(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await Nm(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var or=class{};function km(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Uf(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function Bm(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Mt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Ff(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=Bm(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Nf(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function ei(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Yi(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}or.forVisionTasks=function(e,t=!1){return ya("vision",e??va``,t)},or.forTextTasks=function(e,t=!1){return ya("text",e??va``,t)},or.forGenAiTasks=function(e,t=!1){return ya("genai",e??va``,t)},or.forAudioTasks=function(e,t=!1){return ya("audio",e??va``,t)},or.isSimdSupported=function(e=!1){return Nm(e)};async function $M(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await Uf(r),!self.ModuleFactory||o&&(await Uf(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function lc(e,t){const n=Jt(e.baseOptions,Ya,1)||new Ya;typeof t=="string"?(oe(n,2,Bo(t)),oe(n,1)):t instanceof Uint8Array&&(oe(n,1,Gh(t,!1)),oe(n,2)),wt(e.baseOptions,0,1,n)}function kf(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function ut(e,t){e.C=Math.max(e.C,t)}function yl(e,t){e.B=new pn,Tn(e.B,2,"PassThroughCalculator"),ve(e.B,"free_memory"),qt(e.B,"free_memory_unused_out"),be(t,"free_memory"),zn(t,e.B)}function Rr(e,t){ve(e.B,t),qt(e.B,t+"_unused_out")}function Ml(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var _h=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,s,r,o,a;if(t){const l=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=Jt(this.baseOptions,Ya,1))!=null&&s.g()||(r=Jt(this.baseOptions,Ya,1))!=null&&r.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=Jt(c.baseOptions,Cf,3);if(!u){var d=u=new Cf,m=new Sf;vo(d,4,Fa,m)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new MM,vo(h,2,Fa,d)):(h=u,d=new Sf,vo(h,4,Fa,d))),wt(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),lc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)lc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:m}=await c.read();if(d)break;h.push(m),u+=m.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{lc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=SM(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,kf(this)}finishProcessing(){this.g.finishProcessing(),kf(this)}close(){this.B=void 0,this.g.closeGraph()}};function es(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}_h.prototype.close=_h.prototype.close;class KM{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Bf(e,t,n){const i=e.g;if(n=es(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Of(e,t){const n=e.g,i=es(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=es(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=es(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new KM(n,i,s,r)}function wu(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function ZM(e,t,n,i){return wu(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Of(e,!0)),n=e.u):(e.A||(e.A=Of(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Om(e,t,n){return wu(e,t),e=es(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function zm(e,t,n){wu(e,t),e.B||(e.B=es(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function JM(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Gm=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=es(e.createProgram(),"Failed to create WebGL program"),this.X=Bf(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Bf(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ei(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function vh(e){var t=Ei(e,1);if(!t){if(t=Ei(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Lr(e);var n=Tu(e);if(zm(n,i,Vm(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Vm(e){let t=Ei(e,2);if(!t){const n=Lr(e);t=Wm(e);const i=vh(e),s=Hm(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),xh(e)}return t}function Lr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=es(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Hm(e){if(e=Lr(e),!Ma)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ma=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ma=e.R16F}return Ma}function Tu(e){return e.l||(e.l=new Gm),e.l}function Wm(e){const t=Lr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ei(e,2);return n||(n=Om(Tu(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function xh(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Ma,Ve=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--zf===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ei(this,0)}ka(){return!!Ei(this,1)}R(){return!!Ei(this,2)}ja(){return(t=Ei(e=this,0))||(t=vh(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return vh(this)}N(){return Vm(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Lr(this),s=Tu(this);i.activeTexture(i.TEXTURE1),n=Om(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=Hm(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),zm(s,i,n),ZM(s,i,!1,(()=>{Wm(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),xh(this)})),JM(s),xh(this)}}e.push(n)}return new Ve(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Lr(this).deleteTexture(Ei(this,2)),zf=-1}};Ve.prototype.close=Ve.prototype.close,Ve.prototype.clone=Ve.prototype.clone,Ve.prototype.getAsWebGLTexture=Ve.prototype.N,Ve.prototype.getAsFloat32Array=Ve.prototype.ia,Ve.prototype.getAsUint8Array=Ve.prototype.ja,Ve.prototype.hasWebGLTexture=Ve.prototype.R,Ve.prototype.hasFloat32Array=Ve.prototype.ka,Ve.prototype.hasUint8Array=Ve.prototype.Fa;var zf=250;function Zn(...e){return e.map((([t,n])=>({start:t,end:n})))}const QM=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Gf=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:km()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Mt(this,i||"input_audio",(r=>{Mt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){ei(this,"__graph_config__",(t=>{e(t)})),Mt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Mt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Mt(this,t,(i=>{const[s,r]=Ff(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Mt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Mt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Mt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Mt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Mt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Mt(this,t,(i=>{Mt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Mt(this,t,(i=>{Nf(this,Object.keys(e),(s=>{Nf(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Mt(this,n,(s=>{Mt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Mt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Mt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Mt(this,t,(n=>{Mt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Mt(this,n,(i=>{Mt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Mt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){ei(this,e,t),Mt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){ei(this,e,t),Mt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Yi(this,e,t),Mt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ei(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Mt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Gf{get ga(){return this.i}pa(e,t,n){Mt(this,t,(i=>{const[s,r]=Ff(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){ei(this,e,t),Mt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Yi(this,e,t),Mt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Gf,Jn=class extends QM{};async function Kt(e,t,n){return(async function(i,s,r,o){return $M(i,s,r,o)})(e,n.canvas??(km()?void 0:document.createElement("canvas")),t,n)}function Xm(e,t,n,i){if(e.U){const r=new dm;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Et(r,1,(s.left+s.right)/2),Et(r,2,(s.top+s.bottom)/2),Et(r,4,s.right-s.left),Et(r,3,s.bottom-s.top)}else Et(r,1,.5),Et(r,2,.5),Et(r,4,1),Et(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Et(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=Bm(t);n=Ae(r,3)*a/o,s=Ae(r,4)*o/a,Et(r,4,n),Et(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Qn(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Xm(e,t,n,e.C+1)}function pi(e,t,n,i){var s;if(!((s=e.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Xm(e,t,n,i)}function Ir(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ve([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var An=class extends _h{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Gm}l(e,t=!0){if("runningMode"in e&&oe(this.baseOptions,2,Co(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};An.prototype.close=An.prototype.close;var Dn=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},wt(e=this.h=new vl,0,1,t=new Te),Et(this.h,2,.5),Et(this.h,3,.3)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Et(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Et(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Qn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},pi(this,e,n,t),this.j}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect_in"),Qt(e,"detections");const t=new Cn;di(t,UM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect_in"),qt(n,"DETECTIONS:detections"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=cm(r),this.j.detections.push(Fm(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.prototype.detectForVideo=Dn.prototype.G,Dn.prototype.detect=Dn.prototype.F,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=async function(e,t){return Kt(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return Kt(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return Kt(Dn,e,t)};var Au=Zn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Cu=Zn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Pu=Zn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),qm=Zn([474,475],[475,476],[476,477],[477,474]),Ru=Zn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Lu=Zn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ym=Zn([469,470],[470,471],[471,472],[472,469]),Iu=Zn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),jm=[...Au,...Cu,...Pu,...Ru,...Lu,...Iu],$m=Zn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Vf(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var we=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,wt(e=this.h=new _m,0,1,t=new Te),this.A=new gm,wt(this.h,0,3,this.A),this.u=new vl,wt(this.h,0,2,this.u),ki(this.u,4,1),Et(this.u,2,.5),Et(this.A,2,.5),Et(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numFaces"in e&&ki(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Et(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Et(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Vf(this),Qn(this,e,t),this.j}G(e,t,n){return Vf(this),pi(this,e,n,t),this.j}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect"),Qt(e,"face_landmarks");const t=new Cn;di(t,NM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Go(r),this.j.faceLandmarks.push(xl(i));ut(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{ut(this,i)})),this.outputFaceBlendshapes&&(Qt(e,"blendshapes"),qt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=_l(r),this.j.faceBlendshapes.push(Eu(i.g()??[]));ut(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{ut(this,i)}))),this.outputFacialTransformationMatrixes&&(Qt(e,"face_geometry"),qt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Jt(i=FM(r),TM,2))&&this.j.facialTransformationMatrixes.push({rows:Bn(i,1)??0??0,columns:Bn(i,2)??0??0,data:Ss(i,3,oi,Ms()).slice()??[]});ut(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};we.prototype.detectForVideo=we.prototype.G,we.prototype.detect=we.prototype.F,we.prototype.setOptions=we.prototype.o,we.createFromModelPath=function(e,t){return Kt(we,e,{baseOptions:{modelAssetPath:t}})},we.createFromModelBuffer=function(e,t){return Kt(we,e,{baseOptions:{modelAssetBuffer:t}})},we.createFromOptions=function(e,t){return Kt(we,e,t)},we.FACE_LANDMARKS_LIPS=Au,we.FACE_LANDMARKS_LEFT_EYE=Cu,we.FACE_LANDMARKS_LEFT_EYEBROW=Pu,we.FACE_LANDMARKS_LEFT_IRIS=qm,we.FACE_LANDMARKS_RIGHT_EYE=Ru,we.FACE_LANDMARKS_RIGHT_EYEBROW=Lu,we.FACE_LANDMARKS_RIGHT_IRIS=Ym,we.FACE_LANDMARKS_FACE_OVAL=Iu,we.FACE_LANDMARKS_CONTOURS=jm,we.FACE_LANDMARKS_TESSELATION=$m;var Du=Zn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Hf(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Wf(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Xf(e,t=!0){const n=[];for(const s of e){var i=_l(s);e=[];for(const r of i.g())i=t&&Bn(r,1)!=null?Bn(r,1)??0:-1,e.push({score:Ae(r,2)??0,index:i,categoryName:qe(ye(r,3))??""??"",displayName:qe(ye(r,4))??""??""});n.push(e)}return n}var vn=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.j=new ym,0,1,t=new Te),this.u=new yu,wt(this.j,0,2,this.u),this.D=new xu,wt(this.u,0,3,this.D),this.A=new xm,wt(this.u,0,2,this.A),this.h=new kM,wt(this.j,0,3,this.h),Et(this.A,2,.5),Et(this.u,4,.5),Et(this.D,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){var s,r,o,a;if(ki(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Et(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Et(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new ir,n=t,i=gh(e.cannedGesturesClassifierOptions,(s=Jt(this.h,ir,3))==null?void 0:s.l());wt(n,0,2,i),wt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((r=Jt(this.h,ir,3))==null||r.g());return e.customGesturesClassifierOptions?(wt(n=t=new ir,0,2,i=gh(e.customGesturesClassifierOptions,(o=Jt(this.h,ir,4))==null?void 0:o.l())),wt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=Jt(this.h,ir,4))==null||a.g()),this.l(e)}Ha(e,t){return Hf(this),Qn(this,e,t),Wf(this)}Ia(e,t,n){return Hf(this),pi(this,e,n,t),Wf(this)}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect"),Qt(e,"hand_gestures"),Qt(e,"hand_landmarks"),Qt(e,"world_hand_landmarks"),Qt(e,"handedness");const t=new Cn;di(t,BM,this.j);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"HAND_GESTURES:hand_gestures"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Go(r);const o=[];for(const a of Ni(i,um,1))o.push({x:Ae(a,1)??0,y:Ae(a,2)??0,z:Ae(a,3)??0,visibility:Ae(a,4)??0});this.landmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=pr(r);const o=[];for(const a of Ni(i,hm,1))o.push({x:Ae(a,1)??0,y:Ae(a,2)??0,z:Ae(a,3)??0,visibility:Ae(a,4)??0});this.worldLandmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Xf(i,!1)),ut(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Xf(i)),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function qf(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}vn.prototype.recognizeForVideo=vn.prototype.Ia,vn.prototype.recognize=vn.prototype.Ha,vn.prototype.setOptions=vn.prototype.o,vn.createFromModelPath=function(e,t){return Kt(vn,e,{baseOptions:{modelAssetPath:t}})},vn.createFromModelBuffer=function(e,t){return Kt(vn,e,{baseOptions:{modelAssetBuffer:t}})},vn.createFromOptions=function(e,t){return Kt(vn,e,t)},vn.HAND_CONNECTIONS=Du;var rn=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.h=new yu,0,1,t=new Te),this.u=new xu,wt(this.h,0,3,this.u),this.j=new xm,wt(this.h,0,2,this.j),ki(this.j,3,1),Et(this.j,2,.5),Et(this.u,2,.5),Et(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numHands"in e&&ki(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Et(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Et(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Qn(this,e,t),qf(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],pi(this,e,n,t),qf(this)}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect"),Qt(e,"hand_landmarks"),Qt(e,"world_hand_landmarks"),Qt(e,"handedness");const t=new Cn;di(t,OM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Go(r),this.landmarks.push(xl(i));ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=pr(r),this.worldLandmarks.push(yo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=_l(l);const c=[];for(const h of i.g())c.push({score:Ae(h,2)??0,index:Bn(h,1)??0??-1,categoryName:qe(ye(h,3))??""??"",displayName:qe(ye(h,4))??""??""});a.push(c)}o.call(r,...a),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};rn.prototype.detectForVideo=rn.prototype.G,rn.prototype.detect=rn.prototype.F,rn.prototype.setOptions=rn.prototype.o,rn.createFromModelPath=function(e,t){return Kt(rn,e,{baseOptions:{modelAssetPath:t}})},rn.createFromModelBuffer=function(e,t){return Kt(rn,e,{baseOptions:{modelAssetBuffer:t}})},rn.createFromOptions=function(e,t){return Kt(rn,e,t)},rn.HAND_CONNECTIONS=Du;var Km=Zn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Yf(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function jf(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Ml(e)}}function Sa(e,t){e=Go(e),t.push(xl(e))}var ge=class extends An{constructor(e,t){super(new Jn(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,wt(e=this.j=new wm,0,1,t=new Te),this.I=new xu,wt(this.j,0,2,this.I),this.W=new zM,wt(this.j,0,3,this.W),this.u=new vl,wt(this.j,0,4,this.u),this.O=new gm,wt(this.j,0,5,this.O),this.A=new bm,wt(this.j,0,6,this.A),this.M=new Em,wt(this.j,0,7,this.M),Et(this.u,2,.5),Et(this.u,3,.3),Et(this.O,2,.5),Et(this.A,2,.5),Et(this.A,3,.3),Et(this.M,2,.5),Et(this.I,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Et(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Et(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Et(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Et(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Et(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Et(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Et(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Yf(this),Qn(this,e,i),jf(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Yf(this),pi(this,e,s,t),jf(this)}m(){var e=new Pn;be(e,"input_frames_image"),Qt(e,"pose_landmarks"),Qt(e,"pose_world_landmarks"),Qt(e,"face_landmarks"),Qt(e,"left_hand_landmarks"),Qt(e,"left_hand_world_landmarks"),Qt(e,"right_hand_landmarks"),Qt(e,"right_hand_world_landmarks");const t=new Cn,n=new vf;Tn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))oe(s,2,rl(r,0,Po));else{if(!(typeof r=="string"||r instanceof ai||Oh(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ki(s,2,Gh(r,!1),Ds())}})(n,this.j.g());const i=new pn;Tn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),eu(i,8,vf,n),ve(i,"IMAGE:input_frames_image"),qt(i,"POSE_LANDMARKS:pose_landmarks"),qt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),qt(i,"FACE_LANDMARKS:face_landmarks"),qt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),qt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),qt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),qt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),zn(e,i),yl(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Sa(s,this.h.poseLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=pr(s),o.push(yo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{ut(this,s)})),this.outputPoseSegmentationMasks&&(qt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Rr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ir(this,s,!0,!this.D)],ut(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],ut(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Sa(s,this.h.faceLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{ut(this,s)})),this.outputFaceBlendshapes&&(Qt(e,"extra_blendshapes"),qt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=_l(s),o.push(Eu(s.g()??[]))),ut(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{ut(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Sa(s,this.h.leftHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=pr(s),o.push(yo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Sa(s,this.h.rightHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=pr(s),o.push(yo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{ut(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ge.prototype.detectForVideo=ge.prototype.G,ge.prototype.detect=ge.prototype.F,ge.prototype.setOptions=ge.prototype.o,ge.createFromModelPath=function(e,t){return Kt(ge,e,{baseOptions:{modelAssetPath:t}})},ge.createFromModelBuffer=function(e,t){return Kt(ge,e,{baseOptions:{modelAssetBuffer:t}})},ge.createFromOptions=function(e,t){return Kt(ge,e,t)},ge.HAND_CONNECTIONS=Du,ge.POSE_CONNECTIONS=Km,ge.FACE_LANDMARKS_LIPS=Au,ge.FACE_LANDMARKS_LEFT_EYE=Cu,ge.FACE_LANDMARKS_LEFT_EYEBROW=Pu,ge.FACE_LANDMARKS_LEFT_IRIS=qm,ge.FACE_LANDMARKS_RIGHT_EYE=Ru,ge.FACE_LANDMARKS_RIGHT_EYEBROW=Lu,ge.FACE_LANDMARKS_RIGHT_IRIS=Ym,ge.FACE_LANDMARKS_FACE_OVAL=Iu,ge.FACE_LANDMARKS_CONTOURS=jm,ge.FACE_LANDMARKS_TESSELATION=$m;var Un=class extends An{constructor(e,t){super(new Jn(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},wt(e=this.h=new Tm,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return wt(this.h,0,2,gh(e,Jt(this.h,_u,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Qn(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},pi(this,e,n,t),this.j}m(){var e=new Pn;be(e,"input_image"),be(e,"norm_rect"),Qt(e,"classifications");const t=new Cn;di(t,GM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ve(n,"IMAGE:input_image"),ve(n,"NORM_RECT:norm_rect"),qt(n,"CLASSIFICATIONS:classifications"),n.o(t),zn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=YM(PM(i)),ut(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Un.prototype.classifyForVideo=Un.prototype.ta,Un.prototype.classify=Un.prototype.sa,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=function(e,t){return Kt(Un,e,{baseOptions:{modelAssetPath:t}})},Un.createFromModelBuffer=function(e,t){return Kt(Un,e,{baseOptions:{modelAssetBuffer:t}})},Un.createFromOptions=function(e,t){return Kt(Un,e,t)};var xn=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!0),this.h=new Am,this.embeddings={embeddings:[]},wt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){var t=this.h,n=Jt(this.h,Af,2);return n=n?n.clone():new Af,e.l2Normalize!==void 0?oe(n,1,Co(e.l2Normalize)):"l2Normalize"in e&&oe(n,1),e.quantize!==void 0?oe(n,2,Co(e.quantize)):"quantize"in e&&oe(n,2),wt(t,0,2,n),this.l(e)}za(e,t){return Qn(this,e,t),this.embeddings}Aa(e,t,n){return pi(this,e,n,t),this.embeddings}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect"),Qt(e,"embeddings_out");const t=new Cn;di(t,VM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"EMBEDDINGS:embeddings_out"),n.o(t),zn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=IM(i),this.embeddings=(function(r){return{embeddings:Ni(r,LM,1).map((o=>{var c,h;const a={headIndex:Bn(o,3)??0??-1,headName:qe(ye(o,4))??""??""};var l=o.v;return E0(l,0|l[xt],Tf,ic(o,1))!==void 0?(o=Ss(o=Jt(o,Tf,ic(o,1),void 0),1,oi,Ms()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=Jt(o,RM,ic(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:Um(ye(r,2,void 0,void 0,Ga)??x0)}})(i),ut(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Df(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Df(If(e.quantizedEmbedding),If(t.quantizedEmbedding))}return e},xn.prototype.embedForVideo=xn.prototype.Aa,xn.prototype.embed=xn.prototype.za,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return Kt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return Kt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return Kt(xn,e,t)};var yh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function tS(e){var n,i;const t=(function(s){return Ni(s,pn,1)})(e.ca()).filter((s=>(qe(ye(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=Jt(t[0],Cn,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{e.u[Number(r)]=qe(ye(s,1))??""}))}function $f(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Kf(e){try{const t=new yh(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Ml(e)}}yh.prototype.close=yh.prototype.close;var un=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new bu,this.A=new Cm,wt(this.h,0,3,this.A),wt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Bo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){tS(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,$f(this),Qn(this,e,i),Kf(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,$f(this),pi(this,e,s,t),Kf(this)}Da(){return this.u}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect");const t=new Cn;di(t,Rm,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),n.o(t),zn(e,n),yl(this,e),this.outputConfidenceMasks&&(Qt(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Rr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ir(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Qt(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Rr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ir(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Qt(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};un.prototype.getLabels=un.prototype.Da,un.prototype.segmentForVideo=un.prototype.La,un.prototype.segment=un.prototype.segment,un.prototype.setOptions=un.prototype.o,un.createFromModelPath=function(e,t){return Kt(un,e,{baseOptions:{modelAssetPath:t}})},un.createFromModelBuffer=function(e,t){return Kt(un,e,{baseOptions:{modelAssetBuffer:t}})},un.createFromOptions=function(e,t){return Kt(un,e,t)};var Mh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};Mh.prototype.close=Mh.prototype.close;var ni=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new bu,this.u=new Cm,wt(this.h,0,3,this.u),wt(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new Lm,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new ac;Ki(r,3,Co(!0),!1),Ki(r,1,fo(t.keypoint.x),0),Ki(r,2,fo(t.keypoint.y),0),vo(i,1,mh,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new WM;for(r of t.scribble)Ki(t=new ac,3,Co(!0),!1),Ki(t,1,fo(r.x),0),Ki(t,2,fo(r.y),0),eu(a,1,ac,t);vo(i,2,mh,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Qn(this,e,s);t:{try{const a=new Mh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Ml(this)}o=void 0}return o}m(){var e=new Pn;be(e,"image_in"),be(e,"roi_in"),be(e,"norm_rect_in");const t=new Cn;di(t,Rm,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),ve(n,"IMAGE:image_in"),ve(n,"ROI:roi_in"),ve(n,"NORM_RECT:norm_rect_in"),n.o(t),zn(e,n),yl(this,e),this.outputConfidenceMasks&&(Qt(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Rr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ir(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(Qt(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Rr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ir(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),Qt(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ni.prototype.segment=ni.prototype.segment,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=function(e,t){return Kt(ni,e,{baseOptions:{modelAssetPath:t}})},ni.createFromModelBuffer=function(e,t){return Kt(ni,e,{baseOptions:{modelAssetBuffer:t}})},ni.createFromOptions=function(e,t){return Kt(ni,e,t)};var Fn=class extends An{constructor(e,t){super(new Jn(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},wt(e=this.h=new Im,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Bo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),e.maxResults!==void 0?ki(this.h,3,e.maxResults):"maxResults"in e&&oe(this.h,3),e.scoreThreshold!==void 0?Et(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&oe(this.h,4),e.categoryAllowlist!==void 0?Ha(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&oe(this.h,5),e.categoryDenylist!==void 0?Ha(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&oe(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Qn(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},pi(this,e,n,t),this.j}m(){var e=new Pn;be(e,"input_frame_gpu"),be(e,"norm_rect"),Qt(e,"detections");const t=new Cn;di(t,XM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ve(n,"IMAGE:input_frame_gpu"),ve(n,"NORM_RECT:norm_rect"),qt(n,"DETECTIONS:detections"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=cm(r),this.j.detections.push(Fm(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fn.prototype.detectForVideo=Fn.prototype.G,Fn.prototype.detect=Fn.prototype.F,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=async function(e,t){return Kt(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return Kt(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return Kt(Fn,e,t)};var Sh=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function Zf(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Jf(e){try{const t=new Sh(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Ml(e)}}Sh.prototype.close=Sh.prototype.close;var yn=class extends An{constructor(e,t){super(new Jn(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,wt(e=this.h=new Dm,0,1,t=new Te),this.A=new Em,wt(this.h,0,3,this.A),this.j=new bm,wt(this.h,0,2,this.j),ki(this.j,4,1),Et(this.j,2,.5),Et(this.A,2,.5),Et(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numPoses"in e&&ki(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Et(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Et(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Et(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,Zf(this),Qn(this,e,i),Jf(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Zf(this),pi(this,e,s,t),Jf(this)}m(){var e=new Pn;be(e,"image_in"),be(e,"norm_rect"),Qt(e,"normalized_landmarks"),Qt(e,"world_landmarks"),Qt(e,"segmentation_masks");const t=new Cn;di(t,qM,this.h);const n=new pn;Tn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:normalized_landmarks"),qt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),zn(e,n),yl(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Go(r),this.landmarks.push(xl(i));ut(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],ut(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=pr(r),this.worldLandmarks.push(yo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],ut(this,i)})),this.outputSegmentationMasks&&(qt(n,"SEGMENTATION_MASK:segmentation_masks"),Rr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ir(this,r,!0,!this.u))),ut(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.detectForVideo=yn.prototype.G,yn.prototype.detect=yn.prototype.F,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return Kt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return Kt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return Kt(yn,e,t)},yn.POSE_CONNECTIONS=Km;const eS="galaxy-tree-mediapipe-",Zm="galaxy-tree-mediapipe-v0.10.35",Qf="./mediapipe/wasm",nS="./mediapipe/hand_landmarker.task",cc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},hc={loader:5e4,wasm:1e6,model:1e6};async function iS(e){if(!(!(e!=null&&e.keys)||!(e!=null&&e.delete)))try{const t=await e.keys();await Promise.all(t.filter(n=>n.startsWith(eS)&&n!==Zm).map(n=>e.delete(n)))}catch{}}async function sS(e,t){if(!(e!=null&&e.open))return null;t.cleaned||(t.cleaned=!0,await iS(e));try{return await e.open(Zm)}catch{return null}}async function rS(e,{expectedBytes:t=0,onChunk:n}={}){var h,u,d;const i=Number((u=(h=e==null?void 0:e.headers)==null?void 0:h.get)==null?void 0:u.call(h,"content-length"))||0,s=Math.max(i,t||0);if(!((d=e==null?void 0:e.body)!=null&&d.getReader)){const m=new Uint8Array(await e.arrayBuffer()),p=Math.max(s,m.byteLength);return n==null||n(m.byteLength,p),m}const r=e.body.getReader(),o=[];let a=0;for(;;){const{done:m,value:p}=await r.read();if(m)break;if(p!=null&&p.byteLength){o.push(p),a+=p.byteLength;const v=Math.max(s,a);n==null||n(Math.min(a,v),v)}}const l=new Uint8Array(a);let c=0;for(const m of o)l.set(m,c),c+=m.byteLength;return l}async function oS(e,{fetchFn:t,timeoutMs:n=25e3,expectedBytes:i=0,minBytes:s=1,onChunk:r}){var l,c,h,u,d,m;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const o=new AbortController,a=setTimeout(()=>o.abort(new Error("Request timeout")),n);try{const p=await t(e,{signal:o.signal}),v=(((c=(l=p==null?void 0:p.headers)==null?void 0:l.get)==null?void 0:c.call(l,"content-type"))||"").toLowerCase();if(!(p!=null&&p.ok)||v.includes("text/html"))throw(m=(u=(h=p==null?void 0:p.body)==null?void 0:h.cancel)==null?void 0:(d=u.call(h)).catch)==null||m.call(d,()=>{}),new Error(`无效资源响应 (${(p==null?void 0:p.status)||0}): ${e}`);const g=await rS(p,{expectedBytes:i,onChunk:r});if(g.byteLength<s)throw new Error(`模型文件大小异常 (${g.byteLength})`);return g}finally{clearTimeout(a)}}function aS({fetchFn:e=(i=>(i=globalThis.fetch)==null?void 0:i.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:n=25e3}={}){const s=new Map,r=new Map,o={cleaned:!1};async function a({cacheKey:c,url:h,expectedBytes:u=0,minBytes:d=1,contentType:m="application/octet-stream",onProgress:p}){if(s.has(c)){const f=s.get(c);return p==null||p(f.byteLength,f.byteLength),f}if(r.has(c)){const f=r.get(c);return p&&(f.listeners.add(p),f.loaded>0&&p(f.loaded,f.total)),f.promise}const v={loaded:0,total:u||d,listeners:new Set(p?[p]:[]),promise:null},g=(f,T)=>{v.loaded=f,v.total=T;for(const M of v.listeners)M(f,T)};v.promise=(async()=>{const f=`./mediapipe-cache/${c}`,T=await sS(t,o);if(T)try{const S=await T.match(f);if(S){const C=new Uint8Array(await S.arrayBuffer());if(C.byteLength>=d)return s.set(c,C),g(C.byteLength,C.byteLength),C}}catch{}const M=await oS(h,{fetchFn:e,timeoutMs:n,expectedBytes:u,minBytes:d,onChunk:g});if(s.set(c,M),T&&typeof Response<"u")try{await T.put(f,new Response(M,{headers:{"Content-Type":m,"Content-Length":String(M.byteLength)}}))}catch{}return g(M.byteLength,M.byteLength),M})(),r.set(c,v);try{return await v.promise}finally{r.delete(c),v.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:cc[c]||322044},{loaded:0,total:cc[h]||11153617},{loaded:0,total:cc["hand_landmarker.task"]}];let m=0,p=-1;const v=()=>{if(!u)return;const C=d.reduce((P,x)=>P+x.loaded,0),y=Math.max(1,d.reduce((P,x)=>P+x.total,0));let w=Math.floor(C/y*100);w=m<d.length?Math.min(99,Math.max(0,w)):100,w!==p&&(p=w,u(w))},g=(C,y)=>y.then(w=>(d[C].loaded=w.byteLength,d[C].total=w.byteLength,m++,v(),w)),f=C=>(y,w)=>{d[C].loaded=y,d[C].total=Math.max(d[C].total,w),v()},[T,M,S]=await Promise.all([g(0,a({cacheKey:c,url:`${Qf}/${c}`,expectedBytes:d[0].total,minBytes:hc.loader,contentType:"application/javascript",onProgress:f(0)})),g(1,a({cacheKey:h,url:`${Qf}/${h}`,expectedBytes:d[1].total,minBytes:hc.wasm,contentType:"application/wasm",onProgress:f(1)})),g(2,a({cacheKey:"hand_landmarker.task",url:nS,expectedBytes:d[2].total,minBytes:hc.model,contentType:"application/octet-stream",onProgress:f(2)}))]);return{loaderBytes:T,wasmBytes:M,modelBytes:S}}return{loadAsset:a,loadBundle:l}}const tp=aS(),ba=[3,2,1],lS=140,cS=2200,hS=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class uS{constructor(t={}){var n;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((n=this.previewCanvas)==null?void 0:n.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(n=>{this.onStateChange({active:!1,loading:!0,progress:n,message:n>=100?"初始化手势引擎…":`加载模型 ${n}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(n){this.stop(),this.loading=!1;const i=this._friendlyError(n);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await or.forVisionTasks(""),n=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:n,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var n;if(this.preloadScheduled||this.handLandmarker||(n=navigator.connection)!=null&&n.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await tp.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:n,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await tp.loadBundle({loaderFile:n,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await rn.createFromOptions(c,h("GPU"))}catch{return await rn.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const n=(t==null?void 0:t.name)||"";return n==="NotAllowedError"||n==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":n==="NotFoundError"||n==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":n==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,n){t===this.lastLabelText&&n===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=n,this.onGestureLabel(t,n))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),n=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,a*2.2));const c=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(c,t),this.previewVisible&&this._drawSkeleton(c)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||n)&&this.onFrame(this.handState,i)}_processLandmarks(t,n){var P,x;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let c=0,h=0;for(const[_,b]of l.entries()){const R=Math.hypot(t[b].x-o.x,t[b].y-o.y);c+=R;const I=t[b-2],D=Math.hypot(I.x-o.x,I.y-o.y);R-D>a*.2&&(h|=1<<_)}const u=c/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,m=h===7?3:h===3?2:h===1?1:0,p=this._trackFireworksGesture(d>=.36&&!this.isPinching?m:0,n),v=(t[4].x+t[8].x)*.5,g=(t[4].y+t[8].y)*.5,f=Math.max(0,Math.min(1,(1-v-.1)/.8)),T=Math.max(0,Math.min(1,(g-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=f,this.handState.pointerY=T),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const M=(P=this.video)!=null&&P.videoWidth&&((x=this.video)!=null&&x.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,S=Math.hypot((t[9].x-o.x)*M,t[9].y-o.y),C=Math.hypot((t[5].x-t[17].x)*M,t[5].y-t[17].y),y=Math.max(S,C*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=y:Math.abs(y-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(y-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let w="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const _=!this.isPinching;this.isPinching=!0;const b=this.handState.ndcX,R=this.handState.ndcY;this.hasPhotos()?(w="捏合 · 聚焦照片",_&&this.onPinchGrab(b,R)):(w="捏合 · 撒落星光",n-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=n,this.onPinchSpark(b,R))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?n-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=n:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:p||m===3?(w=p||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(w="张掌 · 星云散开",this._debounceMode("SCATTER",n)):u<1.18?(w="握拳 · 聚合成树",this._debounceMode("TREE",n)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(w,!0)}_trackFireworksGesture(t,n){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(n>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=n;else if(t!==i.pose&&n-i.since>=lS&&(i.pose=t,t===ba[i.step]?i.step++:i.step=t===ba[0]?1:0,i.deadline=n+cS,i.step===ba.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${ba[i.step]}`:""}_debounceMode(t,n){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=n;return}n-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=n+900)}_drawSkeleton(t){const n=this.previewCanvas,i=this.previewCtx;if(!(!n||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,n.width,n.height),this.hadSkeleton=!1);return}i.clearRect(0,0,n.width,n.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of hS){const o=(1-t[s].x)*n.width,a=t[s].y*n.height,l=(1-t[r].x)*n.width,c=t[r].y*n.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*n.width,o=t[s].y*n.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,n;this.stop(),(n=(t=this.handLandmarker)==null?void 0:t.close)==null||n.call(t),this.handLandmarker=null}}const dS="GalaxyTreePhotosDB",ii="photos",fS=1;function pS(e,{maxSide:t=1024,quality:n=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const m=u.toDataURL("image/jpeg",n),p=m.endsWith("==")?2:m.endsWith("=")?1:0,v=(m.length-23)*3/4-p;if(m.startsWith("data:image/jpeg;base64,")&&v<=i){s({dataUrl:m,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(e)})}class mS{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,n)=>{const i=indexedDB.open(dS,fS);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ii)||r.createObjectStore(ii,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ii,"readonly").objectStore(ii).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ii,"readwrite");i.objectStore(ii).put(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async remove(t){if(this.memory=this.memory.filter(n=>n.id!==t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ii,"readwrite");i.objectStore(ii).delete(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const n=this.db.transaction(ii,"readwrite");n.objectStore(ii).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}}const Uu=1.7,bh=4,gS=2.36,ep="#ffd082",_S="#fff7e2",Dr=e=>Math.max(0,Math.min(1,e)),vS=e=>1-(1-Dr(e))**3,np=(e,t)=>Array.from((e||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function ao(e){const t=document.createElement("canvas");t.width=t.height=48;const n=t.getContext("2d"),i=n.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,_S),i.addColorStop(.23,e),i.addColorStop(.43,e+"38"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,48,48),t}function Mo(e,t,n,i,s){e.drawImage(t,n-s,i-s,s*2,s*2)}const Eh=e=>"400 "+e+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function xS(e,t,n,i){if(i(e)<=t*1.18)return[e];const s=Array.from(e);let r=[e],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?n*1.35:0);u<o&&(o=u,r=[l,c])}return r}function yS(e,t,n,i,s){const r=i*1.18,o=r*n.length;e.width=Math.ceil(s+16),e.height=Math.ceil(o+i*.36+16),t.font=Eh(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",n.forEach((h,u)=>{const d=e.height/2+(u-(n.length-1)/2)*r;t.fillText(h,e.width/2,d),t.strokeText(h,e.width/2,d)});const a=t.getImageData(0,0,e.width,e.height).data,l=[],c=Math.max(1,Math.sqrt(e.width*e.height/36e3));for(let h=0;h<e.height;h+=c)for(let u=0;u<e.width;u+=c)a[(Math.floor(h)*e.width+Math.floor(u))*4+3]>120&&l.push([u-e.width/2+(Math.random()-.5)*c,h-e.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function MS(e,t,n,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=M=>r.measureText(M).width,a=Math.min(n*(n>=820?.076:.125),i*.132,118),l=n*.86;r.font=Eh(a);const c=[e,t].filter(Boolean).map(M=>xS(M,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((M,S)=>M+S.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=Eh(d);const m=c.map(M=>Math.max(...M.map(o))),p=c.map((M,S)=>yS(s,r,M,d,m[S])),v=p.length>1?d*.3:0,g=u*d*1.18+v;let T=i*.49-g/2;for(const M of p)M.y=T+M.height/2,T+=M.height+v;return p}function ji(e,t,n,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,m=(h%o+Math.random())*(2*Math.PI/d),p=Math.random(),v=u?.27+p*.44:.75+p*.35;return{vx:Math.cos(m)*v,vy:Math.sin(m)*v,life:.8+Math.random()*(Uu-.8),size:u?2.5+p*2.5:4+p*3.5,seed:p,core:u}});return{x:e,y:t,start:n,color:i,sprite:s,scale:r,sparks:l}}function SS(e,t){const n=["left","left","right","left","right","right","right","left","right","left"];return n.slice(0,t?8:n.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=e[(s*3+Math.floor(s/4))%e.length],m=(t?.72:.86)+.31*o;return ji(l,c,h,u,d,m,t?42:62)})}const bS=(e,t,n)=>Math.min(t*.46,n*.34,325)*e.scale,ip=(e,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*e;function ES(e,t,n,i,s,r,o){const a=vS(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;e.strokeStyle=r,e.lineWidth=1.35,e.globalAlpha=.8*a,e.beginPath(),e.moveTo(n-11*(1-a),c),e.lineTo(n-14*(1-a),c+20*a),e.stroke();for(let h=4;h>=0;h--)e.globalAlpha=(1-h*.18)*a,Mo(e,o,n-11*(1-a),c+h*5,7-h*.8)}function sp(e,t,n,i,s,r=bS(t,i,s)){const o=n-t.start;if(o<-.56||o>=Uu)return;const a=t.x*i,l=t.y*s;if(e.strokeStyle=t.color,e.lineWidth=1.35,o<0){ES(e,o,a,l,s,t.color,t.sprite);return}const c=ip(r,o),h=ip(r,o-.11),u=o*o*44,d=1-Dr(o/.21);d>0&&(e.globalAlpha=d*.9,Mo(e,t.sprite,a,l,20+42*(1-d)));for(const m of t.sparks){if(o>=m.life)continue;const p=a+m.vx*c,v=l+m.vy*c+u,g=Dr((m.life-o)/.53)*(.74+.26*Math.cos(m.seed*32+o*24));e.globalAlpha=g*.53,e.beginPath(),e.moveTo(a+m.vx*h,l+m.vy*h+u-o*9),e.lineTo(p,v),e.stroke(),e.globalAlpha=g,Mo(e,t.sprite,p,v,m.size),m.core&&m.seed>.65&&o>.27&&(e.globalAlpha=g*.7,Mo(e,t.sprite,p+m.vx*8,v+9+o*10,2.8))}}function wS(e,t,n,i,s,r,o,a){const l=r?0:Dr((i-bh+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;e.fillStyle=o.textColor;for(const d of t)for(const[m,p,v]of d.points){const g=v*Math.PI*2,f=n/2+m*h+Math.cos(g)*l*38,T=u+(d.y+p-u)*h+(16+Math.sin(g)*31)*l,M=.9+v*.8,S=r?.94:.72+.27*Math.cos(i*5+v*31);e.globalAlpha=Math.min(1,s*S*(1+.26*c)),e.fillRect(f-M*.5,T-M*.5,M,M),v>.93&&Mo(e,a,f,T,3.8+c*2)}}function rp(e,t,n,i){const s=t-e.start;if(s<-.56||s>=Uu)return;const r=Math.max(-.75,Math.min(.75,(e.x-.5)*1.5));e.launched||(e.launched=!0,i("launch",{pan:r,big:n})),s>=0&&!e.bursted&&(e.bursted=!0,i("burst",{pan:r,big:n}))}class TS{constructor(t,n,i=()=>{}){this.canvas=t,this.getTheme=n,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,n,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){n();return}const r=np(t.sender,16),o=np(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=ao("#ffb54b"),c=ao("#ff826f"),h=ao("#a2bbff"),u=ao("#e9a9ff"),d=a?[]:i?SS([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ji(.17,.25,.54,"#ffc877",l,1.03),ji(.8,.21,.72,"#b9caff",h,.94),ji(.31,.4,.94,"#ffad92",c,.85),ji(.71,.43,1.14,ep,l,1.06),ji(.105,.51,1.47,"#b9caff",h,.69),ji(.89,.55,1.67,"#f2bdff",u,.81)],m=a?null:ji(.5,.49,i?d.at(-1).start+.95:gS,ep,l,1,304),p=m?m.start+.3:0;let v=0,g=0,f,T,M,S,C=0,y=!1;const w=P=>{if(T!==void 0&&(C+=Math.min(.12,(P-T)/1e3)),T=P,C>=p+bh){this.cancel(),n();return}const x=this.canvas.clientWidth||window.innerWidth,_=this.canvas.clientHeight||window.innerHeight;if(x!==v||_!==g){v=x,g=_;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(x*I),this.canvas.height=Math.round(_*I),s.setTransform(I,0,0,I,0,0),f=MS(r,o,x,_)}const b=this.getTheme();b!==M&&(M=b,S=ao(M.accent),m&&(m.color=M.accent,m.sprite=S)),s.globalAlpha=1,s.clearRect(0,0,v,g);const R=C-p;if(s.globalCompositeOperation=a?"source-over":"lighter",m){for(const D of d)rp(D,C,!1,this.onSound),sp(s,D,C,v,g);const I=Math.min(v*.47,g*.59,460);rp(m,C,!0,this.onSound),sp(s,m,C,v,g,I)}if(R>=0){y||(y=!0,this.onSound("chime"));const D=(a?1:.48+.52*Dr(R/.22))*Dr((bh-R)/1.05);wS(s,f,v,R,D,a,M,S)}this.frame=requestAnimationFrame(w)};this.frame=requestAnimationFrame(w)}}const qn=25,op="galaxy_tree_greeting_local",ap="galaxy_tree_blessing_local",Ea="Merry Christmas",lp={tree:{index:"01",en:"COSMIC CHRISTMAS TREE",cn:"星河圣诞树",sub:"螺旋流金 · 冬日星尘礼赞"},saturn:{index:"02",en:"GOLDEN SATURN RING",cn:"流金土星巨环",sub:"引力光环 · 气态星云轨道"},blackhole:{index:"03",en:"GARGANTUA SINGULARITY",cn:"卡冈图雅黑洞",sub:"事件视界 · 引力透镜吸积盘"},galaxy:{index:"04",en:"ANDROMEDA SPIRAL M31",cn:"仙女座星系",sub:"四重旋臂 · 恒星诞生地带"},knot:{index:"05",en:"QUANTUM TORUS KNOT",cn:"莫比乌斯量子星环",sub:"五瓣几何 · 实时流动量子光脉"},butterfly:{index:"06",en:"GALAXY BUTTERFLY",cn:"星河幻蝶",sub:"琉璃翅脉 · 实时振翅星光鳞粉"},heart:{index:"07",en:"HEART OF THE GALAXY",cn:"星河之心",sub:"星轨环绕 · 温柔心跳律动"},scatter:{index:"∞",en:"NEBULA MEMORY FIELD",cn:"漫游星云态",sub:"星尘散落 · 环绕观赏照片星海"}},cp={low:"轻量省电",medium:"均衡顺滑",high:"极致密集"},Yn={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"],sender:"",fireworkText:""};class AS{constructor({experience:t,handController:n,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,l;this.experience=t,this.handController=n,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingWrap=document.getElementById("greeting-wrap"),this.greetingEl=document.getElementById("greeting"),this.plaqueEl=document.getElementById("sculpture-plaque"),this.plaqueIndexEl=document.getElementById("plaque-index"),this.plaqueEnEl=document.getElementById("plaque-en"),this.plaqueCnEl=document.getElementById("plaque-cn"),this.plaqueSubEl=document.getElementById("plaque-sub"),this._plaqueKey="tree",this._plaqueTimer=0,this.toolbarEl=document.querySelector(".toolbar"),this.btnRotate=document.getElementById("btn-rotate"),this.rotateLabel=document.getElementById("rotate-label"),this.btnReplay=document.getElementById("btn-replay"),this.shapeScrollWrap=document.getElementById("shape-scroll-wrap"),this.shapeButtons=Array.from(document.querySelectorAll(".shape-btn")),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.fireworksLabel=document.getElementById("fireworks-label"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.currentThemeSwatch=document.getElementById("current-theme-swatch"),this.selectQuality=document.getElementById("select-quality"),this.qualityButtons=Array.from(document.querySelectorAll("#quality-segmented .seg-btn")),this.qualityHintEl=document.getElementById("quality-hint"),this.musicTrackNameEl=document.getElementById("music-track-name"),this.btnCam=document.getElementById("btn-cam"),this.studioCamIndicator=document.getElementById("studio-cam-indicator"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.studioPhotoCountEl=document.getElementById("studio-photo-count"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.fullLabel=document.getElementById("full-label"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.btnMusicUpload=document.getElementById("btn-music-upload"),this.musicInput=document.getElementById("music-input"),this.toolbarHidden=!1,this.popovers=[{key:"theme",btn:document.getElementById("btn-popover-theme"),panel:document.getElementById("panel-theme")},{key:"studio",btn:document.getElementById("btn-popover-studio"),panel:document.getElementById("panel-studio")},{key:"settings",btn:document.getElementById("btn-popover-settings"),panel:document.getElementById("panel-settings")}].filter(c=>c.btn&&c.panel),this.openPopoverKey=null,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new TS(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(c,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(c,h)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(op))||Ea,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncQualityUI(this.experience.quality),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(a=this.sound)==null?void 0:a.setOnChange)==null||l.call(a,()=>this.syncSoundUI()),this.storedPhotosReady=this._loadStoredPhotos(),this.setToolbarHidden(!1)}_loadBlessing(){try{const t=localStorage.getItem(ap);if(t){const n=JSON.parse(t),i=typeof(n==null?void 0:n.to)=="string"?n.to:Yn.to,s=Array.isArray(n==null?void 0:n.lines)?n.lines.filter(r=>typeof r=="string"):Yn.lines;if(i||s.length)return{to:i,lines:s,sender:typeof n.sender=="string"?n.sender:"",fireworkText:typeof n.fireworkText=="string"?n.fireworkText:""}}}catch{}return{to:Yn.to,lines:[...Yn.lines],sender:Yn.sender,fireworkText:Yn.fireworkText}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:n,lines:i,sender:s,fireworkText:r}=this.blessing,o=n.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Ea||o&&o!==Yn.to||a&&a!==Yn.lines.join(`
`))}openBlessingModal(){this.shared||(this.closeAllPopovers(),this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const n=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(n))}_preloadBlessingFonts(t=this.blessing){var r;const n=this._getBlessingChars(t),i=n.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(n.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,n=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},n);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var n;!!this.openingPlaying!==t&&(this.openingPlaying=t,(n=this.onOpeningPlaybackChange)==null||n.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,n=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||n.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,m)=>{s(()=>{h.textContent=u.slice(0,m+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of bx){const n=_o[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.title=n.name,i.setAttribute("aria-label",`切换${n.name}主题`),i.dataset.themeId=t;const s=document.createElement("span");s.className="theme-dot-orb",s.style.background=n.swatch,s.setAttribute("aria-hidden","true");const r=document.createElement("span");r.className="theme-dot-name",r.textContent=n.name;const o=document.createElement("span");o.className="theme-dot-check",o.setAttribute("aria-hidden","true"),i.append(s,r,o),i.addEventListener("click",()=>{var a;this.experience.setTheme(t),this.applyThemeUI(t),(a=this.sound)==null||a.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){var n;this._hintTipTimer=0,this._autoplayHintActive=!1,this._hintDismissed=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent="单指旋转 · 双指缩放 · 点击撒星光 · 底部滑动切换 7 大形态":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光 · 1-7 切换形态 · N 切歌 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText);const t=()=>{this._hintDismissed||(this._hintDismissed=!0,setTimeout(()=>{var i;(i=this.hintEl)==null||i.classList.add("is-dismissed")},2800))};(n=this.experience.canvas)==null||n.addEventListener("pointerdown",t,{once:!0,passive:!0})}_showToast(t,n=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},n))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",n=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(n,4500)}togglePopover(t){const n=this.openPopoverKey===t?null:t;this.openPopoverKey=n;for(const i of this.popovers){const s=i.key===n;i.panel.classList.toggle("hidden",!s),i.btn.classList.toggle("is-open",s),i.btn.setAttribute("aria-expanded",String(s))}}closeAllPopovers(){if(this.openPopoverKey){this.openPopoverKey=null;for(const t of this.popovers)t.panel.classList.add("hidden"),t.btn.classList.remove("is-open"),t.btn.setAttribute("aria-expanded","false")}}applyThemeUI(t){const n=_o[t];if(!n)return;const i=document.documentElement.style;i.setProperty("--accent",n.accent),i.setProperty("--accent-soft",n.accentSoft),i.setProperty("--greeting-color",n.textColor),i.setProperty("--greeting-shadow",n.textShadow),this.currentThemeSwatch&&(this.currentThemeSwatch.style.background=n.swatch);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncQualityUI(t){const n=cp[t]?t:"high";this.selectQuality&&(this.selectQuality.value=n),this.qualityHintEl&&(this.qualityHintEl.textContent=cp[n]);for(const i of this.qualityButtons||[]){const s=i.dataset.quality===n;i.classList.toggle("active",s),i.setAttribute("aria-checked",String(s))}}syncRotateUI(){var n,i,s,r,o,a;const t=this.experience.autoRotate;this.rotateLabel?(this.rotateLabel.textContent=t?"暂停旋转":"继续旋转",(i=(n=this.btnRotate)==null?void 0:n.querySelector(".icon-pause"))==null||i.classList.toggle("hidden",!t),(r=(s=this.btnRotate)==null?void 0:s.querySelector(".icon-play"))==null||r.classList.toggle("hidden",t)):this.btnRotate&&(this.btnRotate.textContent=t?"❚❚":"▶"),(o=this.btnRotate)==null||o.classList.toggle("active",!t),(a=this.btnRotate)==null||a.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}_syncPlaqueUI(t){var i;if(!this.plaqueEl)return;const n=lp[t]||lp.tree;this._plaqueKey===t&&((i=this.plaqueCnEl)==null?void 0:i.textContent)===n.cn||(this._plaqueKey=t,clearTimeout(this._plaqueTimer),this.plaqueEl.classList.add("is-updating"),this._plaqueTimer=setTimeout(()=>{var s;this.plaqueIndexEl&&(this.plaqueIndexEl.textContent=n.index),this.plaqueEnEl&&(this.plaqueEnEl.textContent=n.en),this.plaqueCnEl&&(this.plaqueCnEl.textContent=n.cn),this.plaqueSubEl&&(this.plaqueSubEl.textContent=n.sub),(s=this.plaqueEl)==null||s.classList.remove("is-updating")},150))}syncModeUI(){const t=this.experience.mode==="SCATTER",n=this.experience.mode==="FOCUS",i=this.experience.cosmicShape||"tree",r=t||n||i!=="tree";this._syncGreetingVisibility(),r&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成形":"星云散开",this.btnMode.classList.toggle("active",t||n);let o=null;for(const a of this.shapeButtons||[]){const l=!t&&!n&&a.dataset.shape===i;a.classList.toggle("active",l),l&&(o=a)}o&&this.shapeScrollWrap&&this.shapeScrollWrap.scrollWidth>this.shapeScrollWrap.clientWidth+4&&o.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),this._syncPlaqueUI(t||n?"scatter":i)}_syncGreetingVisibility(){var i;const t=this.experience.cosmicShape&&this.experience.cosmicShape!=="tree",n=this.experience.mode!=="TREE"||t||this.experience.photoFireworks.hasPhotos;n&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=n,this.greetingEl.classList.toggle("greeting-hidden",n),(i=this.greetingWrap)==null||i.classList.toggle("greeting-hidden",n)}updateStatus({count:t,ms:n,mode:i,cosmicShape:s,theme:r,fps:o}){const l=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":{tree:"星河圣诞树",saturn:"土星巨环",blackhole:"卡冈图雅黑洞",galaxy:"仙女座星系",knot:"量子星环",butterfly:"星河幻蝶",heart:"星河之心"}[s||this.experience.cosmicShape]||"星河圣诞树",c=o?` · ${o} FPS`:"",h=n!==void 0?` · ${n} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${r} · ${l}${c}${h}`}syncPhotoFireworksUI(t,n){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.fireworksLabel?this.fireworksLabel.textContent=t?"停止烟花":"烟花秀":this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),n&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const n of t)this.experience.photoWall.addPhoto(n);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,n=t.length;if(this.photoBadge.textContent=String(n),this.photoBadge.classList.toggle("hidden",n===0),this.studioPhotoCountEl&&(this.studioPhotoCountEl.textContent=n>0?`已挂载 ${n} / ${qn} 张照片`:"本地上传 · 星云照片墙"),this.photoModalTitle&&(this.photoModalTitle.textContent=`星河照片挂件（${n} / ${qn}）`),this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=n>=qn),n>=qn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`最多添加 ${qn} 张照片，如需更换请先删除已有照片。`):n<qn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus(""),this.photoGrid.innerHTML="",!n){const o=document.createElement("div");o.className="photo-empty",o.setAttribute("role","button"),o.setAttribute("tabindex","0");const a=document.createElement("span");a.className="photo-empty-icon",a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15.5l-4.5-4.5-6 6-2.5-2.5L3 19"/></svg>';const l=document.createElement("span");l.className="photo-empty-title",l.textContent="拖拽照片到此处，或点击选择图片";const c=document.createElement("span");c.className="photo-empty-sub",c.textContent=`最多添加 ${qn} 张珍藏记忆 · 挂满星河圣诞树`,o.append(a,l,c),o.addEventListener("click",()=>{var h;return(h=this.photoInput)==null?void 0:h.click()}),o.addEventListener("keydown",h=>{var u;(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),(u=this.photoInput)==null||u.click())}),this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),a.appendChild(c),this.photoGrid.appendChild(a)}}openPhotoModal(){this.closeAllPopovers(),this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var n,i;this.camCollapsed=!!t,(n=this.camHud)==null||n.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:n,message:i,error:s,progress:r}){var a,l;const o=!!t;this.btnCam.classList.toggle("active",o),(a=this.studioCamIndicator)==null||a.classList.toggle("hidden",!o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(l=this.handController)==null||l.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||n||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(n&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,n){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!n),n||this.updateReticle({visible:!1})}updateReticle({visible:t,x:n=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(n*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Ea,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),n=document.createRange();n.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(n)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const n=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=n||Ea,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(op,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Mr();this.btnFull.classList.toggle("active",t),this.fullLabel?this.fullLabel.textContent=t?"退出全屏":"全屏观赏":this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),n=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||n,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.musicTrackNameEl&&(this.musicTrackNameEl.textContent=t?s||"正在播放":"已暂停 · 互动音效已开启"),this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",n),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"暂停背景音乐":"开启背景音乐（互动音效已开启）"),this.btnSound.title=t?`暂停背景音乐${s?` · ${s}`:""} (M)`:`开启背景音乐${s?` · ${s}`:""} (M)（互动音效已开启）`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var n;const t=await((n=this.sound)==null?void 0:n.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Mr()){jp();return}if(!qp()){this._showFullscreenFallbackTip();return}Yp().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){var s,r,o;const n=this.toolbarEl||((s=this.btnToolbarHide)==null?void 0:s.closest(".toolbar")),i=t?n==null?void 0:n.contains(document.activeElement):document.activeElement===this.btnToolbarShow;if(this.toolbarHidden=!!t,this.toolbarHidden&&this.closeAllPopovers(),n&&(n.inert=this.toolbarHidden),document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),(r=this.btnToolbarShow)==null||r.classList.toggle("hidden",!this.toolbarHidden),i){const a=t?this.btnToolbarShow:((o=this.shapeButtons)==null?void 0:o[0])||this.btnRotate;a==null||a.focus({preventScroll:!0})}}async _handlePhotoFiles(t){var o;if(!(t!=null&&t.length))return;const n=Math.max(0,qn-this.experience.photoWall.items.length);if(n<=0){this._setPhotoModalStatus(`最多上传 ${qn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const i=t.slice(0,n),s=t.length-i.length;let r=0;for(const a of i){if(this.experience.photoWall.items.length>=qn)break;try{const l=await pS(a),c={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...l};await((o=this.photoStore)==null?void 0:o.add(c)),this.experience.photoWall.addPhoto(c),r++}catch(l){console.warn("Upload photo skipped:",l)}}s>0?this._setPhotoModalStatus(`最多上传 ${qn} 张照片，已添加前 ${r} 张（超出 ${s} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,n,i,s,r,o,a,l,c,h,u,d,m,p,v,g,f,T,M,S,C,y,w,P,x;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()});for(const _ of this.shapeButtons||[])_.addEventListener("click",()=>{var R;const b=_.dataset.shape||"tree";this.experience.setCosmicShape(b),this.syncModeUI(),(R=this.sound)==null||R.playSfx(b==="tree"?"gather":"explode")});this.btnMode.addEventListener("click",()=>{var b;const _=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(_),this.syncModeUI(),(b=this.sound)==null||b.playSfx(_==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()});for(const _ of this.popovers)_.btn.addEventListener("click",b=>{b.stopPropagation(),this.togglePopover(_.key)}),_.panel.addEventListener("click",b=>b.stopPropagation());document.addEventListener("pointerdown",_=>{var b,R;this.openPopoverKey&&((R=(b=_.target)==null?void 0:b.closest)!=null&&R.call(b,".popover-anchor")||this.closeAllPopovers())}),(n=this.selectQuality)==null||n.addEventListener("change",_=>{this.experience.setQuality(_.target.value),this.syncQualityUI(_.target.value)});for(const _ of this.qualityButtons||[])_.addEventListener("click",()=>{const b=_.dataset.quality;b&&(this.experience.setQuality(b),this.syncQualityUI(b),this._showToast(`已切换为「${_.textContent}」画质`,1800))});this.btnCam.addEventListener("click",()=>{this.closeAllPopovers(),this.handController.toggle()}),(i=this.btnCamCollapse)==null||i.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(s=this.btnPhotos)==null||s.addEventListener("click",()=>this.openPhotoModal()),(r=this.btnBlessing)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.poetryLetter)==null||o.addEventListener("click",()=>this.openBlessingModal()),(a=this.btnBlessingClose)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(l=this.btnBlessingCancel)==null||l.addEventListener("click",()=>this.closeBlessingModal()),(c=this.blessingModal)==null||c.addEventListener("click",_=>{_.target===this.blessingModal&&this.closeBlessingModal()}),(h=this.btnBlessingReset)==null||h.addEventListener("click",()=>{this.inputBlessingTo.value=Yn.to,this.inputBlessingBody.value=Yn.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(u=this.btnBlessingSave)==null||u.addEventListener("click",()=>{const _=this.inputBlessingTo.value.trim(),b=this.inputBlessingBody.value.split(/\r?\n/).map(R=>R.trim()).filter(Boolean);this.blessing={..._||b.length?{to:_,lines:b}:Yn,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(ap,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(d=this.btnPhotoClose)==null||d.addEventListener("click",()=>this.closePhotoModal()),(m=this.photoModal)==null||m.addEventListener("click",_=>{_.target===this.photoModal&&this.closePhotoModal()}),(p=this.btnPhotoUpload)==null||p.addEventListener("click",()=>this.photoInput.click()),(v=this.photoInput)==null||v.addEventListener("change",async _=>{const b=Array.from(_.target.files||[]);_.target.value="",await this._handlePhotoFiles(b)}),(g=this.photoGrid)==null||g.addEventListener("dragover",_=>{_.preventDefault(),this.photoGrid.classList.add("is-dragover")}),(f=this.photoGrid)==null||f.addEventListener("dragleave",()=>{this.photoGrid.classList.remove("is-dragover")}),(T=this.photoGrid)==null||T.addEventListener("drop",async _=>{var R;_.preventDefault(),this.photoGrid.classList.remove("is-dragover");const b=Array.from(((R=_.dataTransfer)==null?void 0:R.files)||[]).filter(I=>{var D;return(D=I.type)==null?void 0:D.startsWith("image/")});await this._handlePhotoFiles(b)}),(M=this.btnPhotoClear)==null||M.addEventListener("click",async()=>{var _;await((_=this.photoStore)==null?void 0:_.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var b;const _=this.experience.mode;this.experience.resetView(),this.syncModeUI(),_!=="TREE"&&((b=this.sound)==null||b.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(S=this.btnToolbarHide)==null||S.addEventListener("click",()=>this.setToolbarHidden(!0)),(C=this.btnToolbarShow)==null||C.addEventListener("click",()=>this.setToolbarHidden(!1)),(y=this.btnSound)==null||y.addEventListener("click",async()=>{var R,I,D;const _=await((R=this.sound)==null?void 0:R.toggle()),b=((D=(I=this.sound)==null?void 0:I.currentTrack)==null?void 0:D.name)||"";this._showToast(_?`背景音乐已开启${b?`：${b}`:""}`:"背景音乐已暂停（互动音效保持开启）",2200)}),(w=this.btnMusicNext)==null||w.addEventListener("click",()=>this._switchTrack()),(P=this.btnMusicUpload)==null||P.addEventListener("click",()=>{var _;return(_=this.musicInput)==null?void 0:_.click()}),(x=this.musicInput)==null||x.addEventListener("change",async _=>{var I,D;const b=(I=_.target.files)==null?void 0:I[0];if(_.target.value="",!b)return;const R=await((D=this.sound)==null?void 0:D.loadCustomAudioFile(b));R!=null&&R.name&&this._showToast(`正在播放：${R.name}（纯本地不上传）`,3200)}),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",_=>{_.key==="Enter"?(_.preventDefault(),this._finishEditGreeting(!0)):_.key==="Escape"&&(_.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",_=>{var I,D,G,O,X,z,Q,tt,pt,Lt,Vt;if(this.editingGreeting)return;if(_.key==="Escape"){if(this.openPopoverKey){this.closeAllPopovers();return}if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const b=(I=document.activeElement)==null?void 0:I.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(b))return;const R=_.key.toLowerCase();if(_.code==="Space"){if(b==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;_.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(R==="x"){const Y=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(Y),this.syncModeUI(),(D=this.sound)==null||D.playSfx(Y==="SCATTER"?"explode":"gather")}else if(R==="t"||R==="1")this.experience.setCosmicShape("tree"),this.syncModeUI(),(G=this.sound)==null||G.playSfx("gather");else if(R==="2")this.experience.setCosmicShape("saturn"),this.syncModeUI(),(O=this.sound)==null||O.playSfx("explode");else if(R==="3")this.experience.setCosmicShape("blackhole"),this.syncModeUI(),(X=this.sound)==null||X.playSfx("explode");else if(R==="4")this.experience.setCosmicShape("galaxy"),this.syncModeUI(),(z=this.sound)==null||z.playSfx("explode");else if(R==="5")this.experience.setCosmicShape("knot"),this.syncModeUI(),(Q=this.sound)==null||Q.playSfx("explode");else if(R==="6")this.experience.setCosmicShape("butterfly"),this.syncModeUI(),(tt=this.sound)==null||tt.playSfx("explode");else if(R==="7")this.experience.setCosmicShape("heart"),this.syncModeUI(),(pt=this.sound)==null||pt.playSfx("explode");else if(R==="r"){const Y=this.experience.mode;this.experience.resetView(),this.syncModeUI(),Y!=="TREE"&&((Lt=this.sound)==null||Lt.playSfx("gather"))}else R==="i"?(this.experience.replayIntro(),this.syncModeUI()):R==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():R==="f"?this._toggleFullscreen():R==="h"?this.setToolbarHidden(!this.toolbarHidden):R==="m"?(Vt=this.sound)==null||Vt.toggle().then(Y=>{var mt,it;const J=((it=(mt=this.sound)==null?void 0:mt.currentTrack)==null?void 0:it.name)||"";this._showToast(Y?`背景音乐已开启${J?`：${J}`:""}`:"背景音乐已暂停（互动音效保持开启）",2200)}):R==="n"&&this._switchTrack()})}}const wa=[{id:"interstellarPulse",name:"星际穿越 · 宇宙管风琴",tempoMs:225,sleighBell:!1,melody:[440,659.25,440,659.25,440,659.25,440,659.25,493.88,659.25,493.88,659.25,493.88,659.25,493.88,659.25,523.25,659.25,523.25,659.25,523.25,659.25,523.25,659.25,587.33,659.25,587.33,659.25,523.25,659.25,493.88,659.25,440,880,659.25,880,440,880,659.25,880,493.88,987.77,659.25,987.77,493.88,987.77,659.25,987.77,523.25,1046.5,659.25,1046.5,587.33,987.77,659.25,880,659.25,0,523.25,0,493.88,0,440,0],chords:[[174.61,220,261.63],[196,246.94,293.66],[220,261.63,329.63],[196,246.94,329.63],[174.61,220,329.63],[196,246.94,329.63],[220,261.63,329.63],[164.81,220,261.63]],bass:[87.31,98,110,98,87.31,98,110,110]},{id:"canonStarlight",name:"星河卡农 · 八音盒",tempoMs:260,sleighBell:!1,melody:[659.25,0,587.33,0,523.25,0,493.88,0,440,0,392,0,440,0,493.88,0,523.25,659.25,783.99,659.25,587.33,493.88,392,493.88,440,523.25,659.25,523.25,329.63,392,493.88,392,349.23,440,523.25,440,392,523.25,659.25,523.25,349.23,440,523.25,587.33,493.88,392,587.33,493.88,523.25,0,783.99,0,659.25,0,523.25,0,440,523.25,587.33,659.25,523.25,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[164.81,196,246.94],[174.61,220,261.63],[261.63,329.63,392],[174.61,220,261.63],[196,246.94,293.66]],bass:[130.81,98,110,82.41,87.31,130.81,87.31,98]},{id:"moonlightReverie",name:"月光深空 · 静谧夜曲",tempoMs:310,sleighBell:!1,melody:[329.63,440,523.25,659.25,523.25,440,329.63,0,293.66,392,493.88,587.33,493.88,392,293.66,0,261.63,349.23,440,523.25,440,349.23,261.63,0,246.94,329.63,392,493.88,392,329.63,246.94,0,659.25,0,587.33,523.25,493.88,0,440,0,523.25,0,493.88,440,392,0,329.63,0,440,523.25,659.25,783.99,659.25,523.25,440,0,493.88,0,440,0,329.63,0,0,0],chords:[[220,261.63,329.63],[196,246.94,293.66],[174.61,220,261.63],[164.81,196,246.94],[220,261.63,329.63],[196,246.94,293.66],[174.61,220,261.63],[164.81,220,246.94]],bass:[110,98,87.31,82.41,110,98,87.31,82.41]},{id:"auroraLullaby",name:"极光幻想 · 空灵星梦",tempoMs:280,sleighBell:!1,melody:[523.25,0,783.99,0,880,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,783.99,659.25,698.46,587.33,659.25,523.25,587.33,0,783.99,880,1046.5,880,783.99,659.25,523.25,0,587.33,659.25,698.46,783.99,880,783.99,698.46,659.25,587.33,523.25,493.88,523.25,587.33,0,783.99,0,1046.5,0,880,783.99,659.25,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[174.61,220,261.63],[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392]],bass:[130.81,87.31,130.81,110,87.31,98,110,130.81]},{id:"quantumSynth",name:"量子星河 · 夜间巡航",tempoMs:205,sleighBell:!1,melody:[261.63,392,523.25,659.25,523.25,392,523.25,783.99,293.66,440,587.33,739.99,587.33,440,587.33,880,329.63,493.88,659.25,783.99,659.25,493.88,659.25,987.77,293.66,440,587.33,659.25,587.33,493.88,440,392,523.25,0,659.25,783.99,0,659.25,587.33,523.25,440,0,587.33,659.25,0,587.33,523.25,493.88,392,523.25,659.25,783.99,880,783.99,659.25,587.33,523.25,0,392,0,523.25,0,0,0],chords:[[261.63,329.63,392],[220,293.66,369.99],[246.94,329.63,392],[196,293.66,392],[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,392]],bass:[130.81,146.83,164.81,146.83,130.81,110,87.31,98]},{id:"jingleBells",name:"Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]},{id:"oChristmasTree",name:"圣诞树之歌 · O Christmas Tree",tempoMs:285,sleighBell:!1,melody:[392,0,523.25,523.25,523.25,0,587.33,0,659.25,659.25,659.25,0,659.25,587.33,659.25,0,698.46,0,493.88,0,587.33,0,523.25,0,0,0,392,0,523.25,523.25,523.25,0,587.33,0,659.25,659.25,659.25,0,659.25,587.33,659.25,0,698.46,0,493.88,0,587.33,0,523.25,0,783.99,783.99,659.25,0,880,0,783.99,783.99,698.46,0,698.46,0,698.46,0,587.33,0,783.99,783.99,659.25,0,659.25,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[174.61,220,261.63],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,98,130.81,130.81,98,130.81,87.31,98,130.81]},{id:"deckTheHalls",name:"圣诞欢歌 · Deck the Halls",tempoMs:225,sleighBell:!0,melody:[783.99,0,698.46,659.25,587.33,0,523.25,0,587.33,0,659.25,0,523.25,0,0,0,587.33,659.25,698.46,587.33,659.25,0,587.33,523.25,493.88,0,523.25,0,0,0,0,0,587.33,0,659.25,698.46,587.33,0,659.25,0,698.46,783.99,880,783.99,698.46,0,659.25,0,783.99,0,698.46,659.25,587.33,0,523.25,0,587.33,659.25,698.46,587.33,523.25,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[174.61,220,261.63],[196,246.94,293.66],[196,246.94,293.66],[174.61,220,261.63],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,98,87.31,98,98,87.31,130.81,130.81]},{id:"joyToTheWorld",name:"普世欢腾 · Joy to the World",tempoMs:245,sleighBell:!0,melody:[1046.5,0,987.77,880,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,0,783.99,880,0,880,0,987.77,0,987.77,0,1046.5,0,0,0,1046.5,1046.5,987.77,880,783.99,783.99,698.46,659.25,1046.5,1046.5,987.77,880,783.99,783.99,698.46,659.25,659.25,659.25,659.25,659.25,659.25,698.46,783.99,0,698.46,659.25,587.33,587.33,587.33,659.25,698.46,0,659.25,587.33,523.25,0],chords:[[261.63,329.63,392],[174.61,220,261.63],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[174.61,220,261.63],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,87.31,98,130.81,130.81,87.31,98,130.81]}],CS="./audio/fireworks/",PS={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},uc=(e,t,n)=>Math.max(t,Math.min(n,e)),RS="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function LS(e,t){return new Promise((n,i)=>{const s=e.decodeAudioData(t,n,i);s&&typeof s.then=="function"&&s.then(n,i)})}class IS{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.musicEnabled=t.musicEnabled??!1,this.sfxEnabled=t.sfxEnabled??!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=-1/0,this.lastSparkMs=-1/0,this.sparkIndex=0,this._iosHtmlAudio=null,this._customAudio=null,this._customAudioUrl=null,this._customTrackName="",this._usingCustomAudio=!1}get enabled(){return this.musicEnabled}set enabled(t){this.musicEnabled=!!t}get isPlaying(){return this._usingCustomAudio&&this._customAudio?!!(this.musicEnabled&&!this.suspendedByPage&&!this._customAudio.paused):!!(this.musicEnabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.musicEnabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return this._usingCustomAudio&&this._customTrackName?{id:"customAudio",name:`本地音乐 · ${this._customTrackName}`}:wa[this.currentTrackIdx]||wa[0]}async loadCustomAudioFile(t){if(!t)return null;this._customAudio&&(this._customAudio.pause(),this._customAudio.src=""),this._customAudioUrl&&URL.revokeObjectURL(this._customAudioUrl),this._customAudioUrl=URL.createObjectURL(t);const n=new Audio(this._customAudioUrl);return n.loop=!0,n.volume=.72,this._customAudio=n,this._customTrackName=t.name.replace(/\.[^.]+$/,"").slice(0,22),this._usingCustomAudio=!0,this.musicEnabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this._emitChange(),this.currentTrack}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const n=t.userAgent||"";return/iPhone|iPad|iPod/i.test(n)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const n=(t=globalThis.navigator)==null?void 0:t.audioSession;n&&n.type!=="playback"&&(n.type="playback")}catch{}}_primeIOSAudio(t){var n,i,s,r,o;if(!((n=globalThis.navigator)!=null&&n.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(RS);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const n=this._getAudioContextCtor();if(!n)return null;this._configureAudioSession();const i=new n;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{i.state==="running"&&this.sfxEnabled&&this._scheduleFireworkPreload(),this.musicEnabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const n=[];for(const[i,s]of Object.entries(PS))for(const r of s)n.push(globalThis.fetch(CS+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?LS(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(n).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:n=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),n&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=uc(n,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.48,n+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.9,n+.8)},t*1e3)}playBellNote(t,n=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),o&&typeof a.createStereoPanner=="function"){const m=a.createStereoPanner();m.pan.value=uc(o,-.85,.85),c.connect(m),m.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+n+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+n+.02),[h,u]}playWarmPad(t,n=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,n*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+n+.03)}}playSleighShaker(t=.065,n=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.musicEnabled||!this.readyToPlay||this.suspendedByPage)return;if(this._usingCustomAudio&&this._customAudio){this._customAudio.play().then(()=>this._emitChange()).catch(()=>{}),this._scheduleFireworkPreload(),this._emitChange();return}if(!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,n=()=>{if(!this.musicEnabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};n(),this.musicTimer=globalThis.setInterval(n,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),this._customAudio&&!this._customAudio.paused&&this._customAudio.pause()}playFireworkLaunch({pan:t=0,big:n=!1}={}){var r,o;if(!this.sfxEnabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:n?.56:.42,rateMin:.9,rateMax:1.12});return s&&this.isPlaying&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:n=!1}={}){if(!this.sfxEnabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=n?"burst":"burstSmall",s=n?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})){if(this.isPlaying&&this._duckMusic(2.6),n||Math.random()<.65){const o=n?"crackle":"crackleSmall",a=n?"crackleSmall":"crackle",l={pan:uc(t+(Math.random()-.5)*.35,-.85,.85),volume:n?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.sfxEnabled||this.suspendedByPage)return;const n=this.ctx;if(!(!n||n.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=n.currentTime,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=n.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,n={}){t==="launch"?this.playFireworkLaunch(n):t==="burst"?this.playFireworkBurst(n):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.sfxEnabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t,n;if(!this.readyToPlay&&(this.readyToPlay=!0,!this.suspendedByPage&&(((t=this.ctx)==null?void 0:t.state)==="running"&&this.sfxEnabled&&this._scheduleFireworkPreload(),!!this.musicEnabled))){if(((n=this.ctx)==null?void 0:n.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){var s;if(!this.musicEnabled&&!this.sfxEnabled||this.suspendedByPage)return!1;if(this.musicEnabled&&this.isPlaying)return!0;if(!this.musicEnabled&&((s=this.ctx)==null?void 0:s.state)==="running")return this.sfxEnabled&&this._scheduleFireworkPreload(),!1;const n=this._isIOS();if(n&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(n&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return this.suspendedByPage?!1:((i==null?void 0:i.state)==="running"&&this.sfxEnabled&&(t&&!this._samplesPromise?this.preloadFireworkSamples():this._scheduleFireworkPreload()),this.musicEnabled&&this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){return this._usingCustomAudio?(this._usingCustomAudio=!1,this.currentTrackIdx=0):this._customAudio&&this.currentTrackIdx===wa.length-1?this._usingCustomAudio=!0:this.currentTrackIdx=(this.currentTrackIdx+1)%wa.length,this.noteStep=0,this.musicEnabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.musicEnabled&&!this.isPlaying&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.musicEnabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.musicEnabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var n,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((n=this.ctx)==null?void 0:n.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.musicEnabled||this.sfxEnabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.musicEnabled&&this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._customAudio&&(this._customAudio.src="",this._customAudio=null),this._customAudioUrl&&(URL.revokeObjectURL(this._customAudioUrl),this._customAudioUrl=null),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const DS=document.getElementById("scene"),US=document.getElementById("webgl-error"),FS=document.getElementById("webgl-error-text");function Jm(e){FS.textContent=e,US.classList.remove("hidden")}async function NS(){var c;const e=new IS({deferStart:!0,musicEnabled:!1,sfxEnabled:!0}),t=h=>{var u,d;(d=(u=h.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const h of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(h,t,{capture:!0,passive:!0});const n=()=>e.unlock({fromGesture:!0});typeof((c=window.WeixinJSBridge)==null?void 0:c.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},n):document.addEventListener("WeixinJSBridgeReady",n,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!a.introCompleted||!!(i!=null&&i.openingPlaying)||a.photoFireworks.playing),o=new mS,a=new _y(DS,{onStatus:h=>i==null?void 0:i.updateStatus(h),onError:h=>Jm(h),onSpark:()=>{var h;return e.playSpark((((h=a._ndc)==null?void 0:h.x)||0)*.65)},onFireworkSound:(h,u)=>e.playFireworkEvent(h,u),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(i==null||i.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{i==null||i.playIntroPoetry(),r(),l.schedulePreload()},onFocusChange:h=>{i==null||i.syncModeUI(),h&&e.playSfx("flip")},onReticleUpdate:h=>i==null?void 0:i.updateReticle(h),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(h,u)=>{i==null||i.syncPhotoFireworksUI(h,u),r()},playFireworksWithoutPhotos:h=>i.playFireworksWithoutPhotos(h)}),l=new uS({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:h=>i==null?void 0:i.handleCamState(h),onGestureLabel:(h,u)=>i==null?void 0:i.handleGestureLabel(h,u),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:h=>{a.photoFireworks.playing||h==="SCATTER"&&a.mode==="FOCUS"||a.mode!==h&&(a.setMode(h),i==null||i.syncModeUI(),e.playSfx(h==="SCATTER"?"explode":"gather"))},hasPhotos:()=>a.photoWall.hasVisiblePhotos()&&(a.mode==="SCATTER"||a.mode==="FOCUS"),onPinchGrab:(h,u)=>{a.grabNearestPhoto(h,u,!0)},onPinchRelease:()=>a.releasePinchedPhoto(),onPinchSpark:(h,u)=>{a.triggerSparkAtNDC(h,u)},onFrame:(h,u)=>{a.applyHandInput(h,u)}});i=new AS({experience:a,handController:l,photoStore:o,sharedTree:null,sound:e,onOpeningPlaybackChange:r}),s=fy(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),a.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:a.treeParticles.particleCount,mode:a.mode,theme:a.targetTheme.name})}NS().catch(e=>{console.error(e),Jm((e==null?void 0:e.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
