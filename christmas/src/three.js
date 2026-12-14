(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const D0="172",Yp=0,of=1,Bp=2,ih=1,oh=2,sa=3,Ca=0,Dn=1,Bt=2,ba=0,Ws=1,Lr=2,cf=3,lf=4,Kp=5,vs=100,Qp=101,_p=102,$p=103,t2=104,e2=200,n2=201,r2=202,a2=203,Ru=204,Du=205,s2=206,i2=207,o2=208,c2=209,l2=210,u2=211,d2=212,f2=213,h2=214,Au=0,Ju=1,Uu=2,wi=3,Zu=4,Fu=5,Eu=6,Iu=7,A0=0,p2=1,x2=2,Za=0,ch=1,lh=2,uh=3,J0=4,m2=5,dh=6,fh=7,hh=300,ji=301,Ti=302,Cc=303,Cu=304,dl=306,Xn=1e3,Ts=1001,Yu=1002,sr=1003,b2=1004,_o=1005,pr=1006,ql=1007,fa=1008,wa=1009,ph=1010,xh=1011,Xo=1012,U0=1013,Ya=1014,Fr=1015,va=1016,Z0=1017,F0=1018,Mi=1020,mh=35902,bh=1021,vh=1022,Xr=1023,Ph=1024,Sh=1025,mi=1026,Wi=1027,E0=1028,I0=1029,yh=1030,C0=1031,Y0=1033,Vc=33776,qc=33777,Gc=33778,Rc=33779,Bu=35840,Ku=35841,Qu=35842,_u=35843,$u=36196,t0=37492,e0=37496,n0=37808,r0=37809,a0=37810,s0=37811,i0=37812,o0=37813,c0=37814,l0=37815,u0=37816,d0=37817,f0=37818,h0=37819,p0=37820,x0=37821,Dc=36492,m0=36494,b0=36495,wh=36283,v0=36284,P0=36285,S0=36286,v2=3200,P2=3201,B0=0,S2=1,Ra="",le="srgb",gi="srgb-linear",Yc="linear",Xe="srgb",Js=7680,uf=519,y2=512,w2=513,j2=514,jh=515,T2=516,M2=517,W2=518,g2=519,df=35044,y0=35048,ff="300 es",ha=2e3,Bc=2001;class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const a=r.slice(0);for(let s=0,i=a.length;s<i;s++)a[s].call(this,t);t.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hf=1234567;const jo=Math.PI/180,Hi=180/Math.PI;function Xs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function K0(n,t){return(n%t+t)%t}function H2(n,t,e,r,a){return r+(n-t)*(a-r)/(e-t)}function O2(n,t,e){return n!==t?(e-n)/(t-n):0}function To(n,t,e){return(1-e)*n+e*t}function N2(n,t,e,r){return To(n,t,1-Math.exp(-e*r))}function z2(n,t=1){return t-Math.abs(K0(n,t*2)-t)}function X2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function k2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function L2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V2(n,t){return n+Math.random()*(t-n)}function q2(n){return n*(.5-Math.random())}function G2(n){n!==void 0&&(hf=n);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R2(n){return n*jo}function D2(n){return n*Hi}function A2(n){return(n&n-1)===0&&n!==0}function J2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function U2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Z2(n,t,e,r,a){const s=Math.cos,i=Math.sin,o=s(e/2),c=i(e/2),l=s((t+r)/2),u=i((t+r)/2),d=s((t-r)/2),f=i((t-r)/2),h=s((r-t)/2),p=i((r-t)/2);switch(a){case"XYX":n.set(o*u,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*h,o*l);break;case"YXY":n.set(c*h,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*h,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qt={DEG2RAD:jo,RAD2DEG:Hi,generateUUID:Xs,clamp:de,euclideanModulo:K0,mapLinear:H2,inverseLerp:O2,lerp:To,damp:N2,pingpong:z2,smoothstep:X2,smootherstep:k2,randInt:L2,randFloat:V2,randFloatSpread:q2,seededRandom:G2,degToRad:R2,radToDeg:D2,isPowerOfTwo:A2,ceilPowerOfTwo:J2,floorPowerOfTwo:U2,setQuaternionFromProperEuler:Z2,normalize:Jn,denormalize:ii};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,r=this.y,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6],this.y=a[1]*e+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const r=this.dot(t)/e;return Math.acos(de(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const r=Math.cos(e),a=Math.sin(e),s=this.x-t.x,i=this.y-t.y;return this.x=s*r-i*a+t.x,this.y=s*a+i*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,r,a,s,i,o,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,a,s,i,o,c,l)}set(t,e,r,a,s,i,o,c,l){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=r,u[7]=i,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const r=t.elements,a=e.elements,s=this.elements,i=r[0],o=r[3],c=r[6],l=r[1],u=r[4],d=r[7],f=r[2],h=r[5],p=r[8],b=a[0],m=a[3],x=a[6],P=a[1],S=a[4],v=a[7],T=a[2],j=a[5],M=a[8];return s[0]=i*b+o*P+c*T,s[3]=i*m+o*S+c*j,s[6]=i*x+o*v+c*M,s[1]=l*b+u*P+d*T,s[4]=l*m+u*S+d*j,s[7]=l*x+u*v+d*M,s[2]=f*b+h*P+p*T,s[5]=f*m+h*S+p*j,s[8]=f*x+h*v+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],i=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*i*u-e*o*l-r*s*u+r*o*c+a*s*l-a*i*c}invert(){const t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],i=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*i-o*l,f=o*c-u*s,h=l*s-i*c,p=e*d+r*f+a*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/p;return t[0]=d*b,t[1]=(a*l-u*r)*b,t[2]=(o*r-a*i)*b,t[3]=f*b,t[4]=(u*e-a*c)*b,t[5]=(a*s-o*e)*b,t[6]=h*b,t[7]=(r*c-l*e)*b,t[8]=(i*e-r*s)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,a,s,i,o){const c=Math.cos(s),l=Math.sin(s);return this.set(r*c,r*l,-r*(c*i+l*o)+i+t,-a*l,a*c,-a*(-l*i+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,r=t.elements;for(let a=0;a<9;a++)if(e[a]!==r[a])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){const r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gl=new ce;function Th(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function F2(){const n=ko("canvas");return n.style.display="block",n}const pf={};function oi(n){n in pf||(pf[n]=!0,console.warn(n))}function E2(n,t,e){return new Promise(function(r,a){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:r()}}setTimeout(s,e)})}function I2(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function C2(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y2(){const n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(a,s,i){return this.enabled===!1||s===i||!s||!i||(this.spaces[s].transfer===Xe&&(a.r=Pa(a.r),a.g=Pa(a.g),a.b=Pa(a.b)),this.spaces[s].primaries!==this.spaces[i].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Xe&&(a.r=bi(a.r),a.g=bi(a.g),a.b=bi(a.b))),a},fromWorkingColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},toWorkingColorSpace:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ra?Yc:this.spaces[a].transfer},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,i){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[gi]:{primaries:t,whitePoint:r,transfer:Yc,toXYZ:xf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:le},outputColorSpaceConfig:{drawingBufferColorSpace:le}},[le]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:xf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:le}}}),n}const Me=Y2();function Pa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Us;class B2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=ko("canvas")),Us.width=t.width,Us.height=t.height;const r=Us.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const a=r.getImageData(0,0,t.width,t.height),s=a.data;for(let i=0;i<s.length;i++)s[i]=Pa(s[i]/255)*255;return r.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(Pa(e[r]/255)*255):e[r]=Pa(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let K2=0;class Mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let i=0,o=a.length;i<o;i++)a[i].isDataTexture?s.push(Rl(a[i].image)):s.push(Rl(a[i]))}else s=Rl(a);r.url=s}return e||(t.images[this.uuid]=r),r}}function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?B2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Q2=0;class zn extends ki{constructor(t=zn.DEFAULT_IMAGE,e=zn.DEFAULT_MAPPING,r=Ts,a=Ts,s=pr,i=fa,o=Xr,c=wa,l=zn.DEFAULT_ANISOTROPY,u=Ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=Xs(),this.name="",this.source=new Mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=i,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Yu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Yu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=hh;zn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,r=0,a=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,a){return this.x=t,this.y=e,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,r=this.y,a=this.z,s=this.w,i=t.elements;return this.x=i[0]*e+i[4]*r+i[8]*a+i[12]*s,this.y=i[1]*e+i[5]*r+i[9]*a+i[13]*s,this.z=i[2]*e+i[6]*r+i[10]*a+i[14]*s,this.w=i[3]*e+i[7]*r+i[11]*a+i[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,a,s;const c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],b=c[2],m=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,v=(h+1)/2,T=(x+1)/2,j=(u+f)/4,M=(d+b)/4,W=(p+m)/4;return S>v&&S>T?S<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(S),a=j/r,s=M/r):v>T?v<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),r=j/a,s=W/a):T<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(T),r=M/s,a=W/s),this.set(r,a,s,e),this}let P=Math.sqrt((m-p)*(m-p)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(P)<.001&&(P=1),this.x=(m-p)/P,this.y=(d-b)/P,this.z=(f-u)/P,this.w=Math.acos((l+h+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _2 extends ki{constructor(t=1,e=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const a={width:t,height:e,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const s=new zn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);s.flipY=!1,s.generateMipmaps=r.generateMipmaps,s.internalFormat=r.internalFormat,this.textures=[];const i=r.count;for(let o=0;o<i;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,a=t.textures.length;r<a;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Mh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kr extends _2{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}}class Wh extends zn{constructor(t=null,e=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:a},this.magFilter=sr,this.minFilter=sr,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $2 extends zn{constructor(t=null,e=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:a},this.magFilter=sr,this.minFilter=sr,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qa{constructor(t=0,e=0,r=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=a}static slerpFlat(t,e,r,a,s,i,o){let c=r[a+0],l=r[a+1],u=r[a+2],d=r[a+3];const f=s[i+0],h=s[i+1],p=s[i+2],b=s[i+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=h,t[e+2]=p,t[e+3]=b;return}if(d!==b||c!==f||l!==h||u!==p){let m=1-o;const x=c*f+l*h+u*p+d*b,P=x>=0?1:-1,S=1-x*x;if(S>Number.EPSILON){const T=Math.sqrt(S),j=Math.atan2(T,x*P);m=Math.sin(m*j)/T,o=Math.sin(o*j)/T}const v=o*P;if(c=c*m+f*v,l=l*m+h*v,u=u*m+p*v,d=d*m+b*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,r,a,s,i){const o=r[a],c=r[a+1],l=r[a+2],u=r[a+3],d=s[i],f=s[i+1],h=s[i+2],p=s[i+3];return t[e]=o*p+u*d+c*h-l*f,t[e+1]=c*p+u*f+l*d-o*h,t[e+2]=l*p+u*h+o*f-c*d,t[e+3]=u*p-o*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,a){return this._x=t,this._y=e,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const r=t._x,a=t._y,s=t._z,i=t._order,o=Math.cos,c=Math.sin,l=o(r/2),u=o(a/2),d=o(s/2),f=c(r/2),h=c(a/2),p=c(s/2);switch(i){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+i)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const r=e/2,a=Math.sin(r);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,r=e[0],a=e[4],s=e[8],i=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=r+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(i-a)*h}else if(r>o&&r>d){const h=2*Math.sqrt(1+r-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(a+i)/h,this._z=(s+l)/h}else if(o>d){const h=2*Math.sqrt(1+o-r-d);this._w=(s-l)/h,this._x=(a+i)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+d-r-o);this._w=(i-a)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const r=this.angleTo(t);if(r===0)return this;const a=Math.min(1,e/r);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const r=t._x,a=t._y,s=t._z,i=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=r*u+i*o+a*l-s*c,this._y=a*u+i*c+s*o-r*l,this._z=s*u+i*l+r*c-a*o,this._w=i*u-r*o-a*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const r=this._x,a=this._y,s=this._z,i=this._w;let o=i*t._w+r*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=i,this._x=r,this._y=a,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const h=1-e;return this._w=h*i+e*this._w,this._x=h*r+e*this._x,this._y=h*a+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=i*d+this._w*f,this._x=r*d+this._x*f,this._y=a*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,r=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6]*a,this.y=s[1]*e+s[4]*r+s[7]*a,this.z=s[2]*e+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,r=this.y,a=this.z,s=t.elements,i=1/(s[3]*e+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*r+s[8]*a+s[12])*i,this.y=(s[1]*e+s[5]*r+s[9]*a+s[13])*i,this.z=(s[2]*e+s[6]*r+s[10]*a+s[14])*i,this}applyQuaternion(t){const e=this.x,r=this.y,a=this.z,s=t.x,i=t.y,o=t.z,c=t.w,l=2*(i*a-o*r),u=2*(o*e-s*a),d=2*(s*r-i*e);return this.x=e+c*l+i*d-o*u,this.y=r+c*u+o*l-s*d,this.z=a+c*d+s*u-i*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*a,this.y=s[1]*e+s[5]*r+s[9]*a,this.z=s[2]*e+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const r=t.x,a=t.y,s=t.z,i=e.x,o=e.y,c=e.z;return this.x=a*c-s*o,this.y=s*i-r*c,this.z=r*o-a*i,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const r=this.dot(t)/e;return Math.acos(de(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return e*e+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){const a=Math.sin(e)*t;return this.x=a*Math.sin(r),this.y=Math.cos(e)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dl=new N,bf=new Qa;class _a{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(vr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(vr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const r=vr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const s=r.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let i=0,o=s.count;i<o;i++)t.isMesh===!0?t.getVertexPosition(i,vr):vr.fromBufferAttribute(s,i),vr.applyMatrix4(t.matrixWorld),this.expandByPoint(vr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),$o.copy(r.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}const a=t.children;for(let s=0,i=a.length;s<i;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vr),vr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),tc.subVectors(this.max,$i),Zs.subVectors(t.a,$i),Fs.subVectors(t.b,$i),Es.subVectors(t.c,$i),Ha.subVectors(Fs,Zs),Oa.subVectors(Es,Fs),cs.subVectors(Zs,Es);let e=[0,-Ha.z,Ha.y,0,-Oa.z,Oa.y,0,-cs.z,cs.y,Ha.z,0,-Ha.x,Oa.z,0,-Oa.x,cs.z,0,-cs.x,-Ha.y,Ha.x,0,-Oa.y,Oa.x,0,-cs.y,cs.x,0];return!Al(e,Zs,Fs,Es,tc)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,Zs,Fs,Es,tc))?!1:(ec.crossVectors(Ha,Oa),e=[ec.x,ec.y,ec.z],Al(e,Zs,Fs,Es,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Kr=[new N,new N,new N,new N,new N,new N,new N,new N],vr=new N,$o=new _a,Zs=new N,Fs=new N,Es=new N,Ha=new N,Oa=new N,cs=new N,$i=new N,tc=new N,ec=new N,ls=new N;function Al(n,t,e,r,a){for(let s=0,i=n.length-3;s<=i;s+=3){ls.fromArray(n,s);const o=a.x*Math.abs(ls.x)+a.y*Math.abs(ls.y)+a.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),u=r.dot(ls);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const tx=new _a,to=new N,Jl=new N;class ks{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const r=this.center;e!==void 0?r.copy(e):tx.setFromPoints(t).getCenter(r);let a=0;for(let s=0,i=t.length;s<i;s++)a=Math.max(a,r.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);const e=to.lengthSq();if(e>this.radius*this.radius){const r=Math.sqrt(e),a=(r-this.radius)*.5;this.center.addScaledVector(to,a/r),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Jl)),this.expandByPoint(to.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qr=new N,Ul=new N,nc=new N,Na=new N,Zl=new N,rc=new N,Fl=new N;class fl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qr.copy(this.origin).addScaledVector(this.direction,e),Qr.distanceToSquared(t))}distanceSqToSegment(t,e,r,a){Ul.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),Na.copy(this.origin).sub(Ul);const s=t.distanceTo(e)*.5,i=-this.direction.dot(nc),o=Na.dot(this.direction),c=-Na.dot(nc),l=Na.lengthSq(),u=Math.abs(1-i*i);let d,f,h,p;if(u>0)if(d=i*c-o,f=i*o-c,p=s*u,d>=0)if(f>=-p)if(f<=p){const b=1/u;d*=b,f*=b,h=d*(d+i*f+2*o)+f*(i*d+f+2*c)+l}else f=s,d=Math.max(0,-(i*f+o)),h=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(i*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-i*s+o)),f=d>0?-s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-s,-c),s),h=f*(f+2*c)+l):(d=Math.max(0,-(i*s+o)),f=d>0?s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l);else f=i>0?-s:s,d=Math.max(0,-(i*f+o)),h=-d*d+f*(f+2*c)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Ul).addScaledVector(nc,f),h}intersectSphere(t,e){Qr.subVectors(t.center,this.origin);const r=Qr.dot(this.direction),a=Qr.dot(Qr)-r*r,s=t.radius*t.radius;if(a>s)return null;const i=Math.sqrt(s-a),o=r-i,c=r+i;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){const r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,a,s,i,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(r=(t.min.x-f.x)*l,a=(t.max.x-f.x)*l):(r=(t.max.x-f.x)*l,a=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,i=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,i=(t.min.y-f.y)*u),r>i||s>a||((s>r||isNaN(r))&&(r=s),(i<a||isNaN(a))&&(a=i),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),r>c||o>a)||((o>r||r!==r)&&(r=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(r>=0?r:a,e)}intersectsBox(t){return this.intersectBox(t,Qr)!==null}intersectTriangle(t,e,r,a,s){Zl.subVectors(e,t),rc.subVectors(r,t),Fl.crossVectors(Zl,rc);let i=this.direction.dot(Fl),o;if(i>0){if(a)return null;o=1}else if(i<0)o=-1,i=-i;else return null;Na.subVectors(this.origin,t);const c=o*this.direction.dot(rc.crossVectors(Na,rc));if(c<0)return null;const l=o*this.direction.dot(Zl.cross(Na));if(l<0||c+l>i)return null;const u=-o*Na.dot(Fl);return u<0?null:this.at(u/i,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,r,a,s,i,o,c,l,u,d,f,h,p,b,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,a,s,i,o,c,l,u,d,f,h,p,b,m)}set(t,e,r,a,s,i,o,c,l,u,d,f,h,p,b,m){const x=this.elements;return x[0]=t,x[4]=e,x[8]=r,x[12]=a,x[1]=s,x[5]=i,x[9]=o,x[13]=c,x[2]=l,x[6]=u,x[10]=d,x[14]=f,x[3]=h,x[7]=p,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){const e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,r=t.elements,a=1/Is.setFromMatrixColumn(t,0).length(),s=1/Is.setFromMatrixColumn(t,1).length(),i=1/Is.setFromMatrixColumn(t,2).length();return e[0]=r[0]*a,e[1]=r[1]*a,e[2]=r[2]*a,e[3]=0,e[4]=r[4]*s,e[5]=r[5]*s,e[6]=r[6]*s,e[7]=0,e[8]=r[8]*i,e[9]=r[9]*i,e[10]=r[10]*i,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,r=t.x,a=t.y,s=t.z,i=Math.cos(r),o=Math.sin(r),c=Math.cos(a),l=Math.sin(a),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=i*u,h=i*d,p=o*u,b=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+p*l,e[5]=f-b*l,e[9]=-o*c,e[2]=b-f*l,e[6]=p+h*l,e[10]=i*c}else if(t.order==="YXZ"){const f=c*u,h=c*d,p=l*u,b=l*d;e[0]=f+b*o,e[4]=p*o-h,e[8]=i*l,e[1]=i*d,e[5]=i*u,e[9]=-o,e[2]=h*o-p,e[6]=b+f*o,e[10]=i*c}else if(t.order==="ZXY"){const f=c*u,h=c*d,p=l*u,b=l*d;e[0]=f-b*o,e[4]=-i*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=i*u,e[9]=b-f*o,e[2]=-i*l,e[6]=o,e[10]=i*c}else if(t.order==="ZYX"){const f=i*u,h=i*d,p=o*u,b=o*d;e[0]=c*u,e[4]=p*l-h,e[8]=f*l+b,e[1]=c*d,e[5]=b*l+f,e[9]=h*l-p,e[2]=-l,e[6]=o*c,e[10]=i*c}else if(t.order==="YZX"){const f=i*c,h=i*l,p=o*c,b=o*l;e[0]=c*u,e[4]=b-f*d,e[8]=p*d+h,e[1]=d,e[5]=i*u,e[9]=-o*u,e[2]=-l*u,e[6]=h*d+p,e[10]=f-b*d}else if(t.order==="XZY"){const f=i*c,h=i*l,p=o*c,b=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+b,e[5]=i*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=b*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,r){const a=this.elements;return er.subVectors(t,e),er.lengthSq()===0&&(er.z=1),er.normalize(),za.crossVectors(r,er),za.lengthSq()===0&&(Math.abs(r.z)===1?er.x+=1e-4:er.z+=1e-4,er.normalize(),za.crossVectors(r,er)),za.normalize(),ac.crossVectors(er,za),a[0]=za.x,a[4]=ac.x,a[8]=er.x,a[1]=za.y,a[5]=ac.y,a[9]=er.y,a[2]=za.z,a[6]=ac.z,a[10]=er.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const r=t.elements,a=e.elements,s=this.elements,i=r[0],o=r[4],c=r[8],l=r[12],u=r[1],d=r[5],f=r[9],h=r[13],p=r[2],b=r[6],m=r[10],x=r[14],P=r[3],S=r[7],v=r[11],T=r[15],j=a[0],M=a[4],W=a[8],y=a[12],w=a[1],g=a[5],V=a[9],q=a[13],J=a[2],R=a[6],A=a[10],U=a[14],G=a[3],B=a[7],ut=a[11],_=a[15];return s[0]=i*j+o*w+c*J+l*G,s[4]=i*M+o*g+c*R+l*B,s[8]=i*W+o*V+c*A+l*ut,s[12]=i*y+o*q+c*U+l*_,s[1]=u*j+d*w+f*J+h*G,s[5]=u*M+d*g+f*R+h*B,s[9]=u*W+d*V+f*A+h*ut,s[13]=u*y+d*q+f*U+h*_,s[2]=p*j+b*w+m*J+x*G,s[6]=p*M+b*g+m*R+x*B,s[10]=p*W+b*V+m*A+x*ut,s[14]=p*y+b*q+m*U+x*_,s[3]=P*j+S*w+v*J+T*G,s[7]=P*M+S*g+v*R+T*B,s[11]=P*W+S*V+v*A+T*ut,s[15]=P*y+S*q+v*U+T*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],r=t[4],a=t[8],s=t[12],i=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],b=t[7],m=t[11],x=t[15];return p*(+s*c*d-a*l*d-s*o*f+r*l*f+a*o*h-r*c*h)+b*(+e*c*h-e*l*f+s*i*f-a*i*h+a*l*u-s*c*u)+m*(+e*l*d-e*o*h-s*i*d+r*i*h+s*o*u-r*l*u)+x*(-a*o*u-e*c*d+e*o*f+a*i*d-r*i*f+r*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=r),this}invert(){const t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],i=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],b=t[13],m=t[14],x=t[15],P=d*m*l-b*f*l+b*c*h-o*m*h-d*c*x+o*f*x,S=p*f*l-u*m*l-p*c*h+i*m*h+u*c*x-i*f*x,v=u*b*l-p*d*l+p*o*h-i*b*h-u*o*x+i*d*x,T=p*d*c-u*b*c-p*o*f+i*b*f+u*o*m-i*d*m,j=e*P+r*S+a*v+s*T;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/j;return t[0]=P*M,t[1]=(b*f*s-d*m*s-b*a*h+r*m*h+d*a*x-r*f*x)*M,t[2]=(o*m*s-b*c*s+b*a*l-r*m*l-o*a*x+r*c*x)*M,t[3]=(d*c*s-o*f*s-d*a*l+r*f*l+o*a*h-r*c*h)*M,t[4]=S*M,t[5]=(u*m*s-p*f*s+p*a*h-e*m*h-u*a*x+e*f*x)*M,t[6]=(p*c*s-i*m*s-p*a*l+e*m*l+i*a*x-e*c*x)*M,t[7]=(i*f*s-u*c*s+u*a*l-e*f*l-i*a*h+e*c*h)*M,t[8]=v*M,t[9]=(p*d*s-u*b*s-p*r*h+e*b*h+u*r*x-e*d*x)*M,t[10]=(i*b*s-p*o*s+p*r*l-e*b*l-i*r*x+e*o*x)*M,t[11]=(u*o*s-i*d*s-u*r*l+e*d*l+i*r*h-e*o*h)*M,t[12]=T*M,t[13]=(u*b*a-p*d*a+p*r*f-e*b*f-u*r*m+e*d*m)*M,t[14]=(p*o*a-i*b*a-p*r*c+e*b*c+i*r*m-e*o*m)*M,t[15]=(i*d*a-u*o*a+u*r*c-e*d*c-i*r*f+e*o*f)*M,this}scale(t){const e=this.elements,r=t.x,a=t.y,s=t.z;return e[0]*=r,e[4]*=a,e[8]*=s,e[1]*=r,e[5]*=a,e[9]*=s,e[2]*=r,e[6]*=a,e[10]*=s,e[3]*=r,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,a))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const r=Math.cos(e),a=Math.sin(e),s=1-r,i=t.x,o=t.y,c=t.z,l=s*i,u=s*o;return this.set(l*i+r,l*o-a*c,l*c+a*o,0,l*o+a*c,u*o+r,u*c-a*i,0,l*c-a*o,u*c+a*i,s*c*c+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,a,s,i){return this.set(1,r,s,0,t,1,i,0,e,a,1,0,0,0,0,1),this}compose(t,e,r){const a=this.elements,s=e._x,i=e._y,o=e._z,c=e._w,l=s+s,u=i+i,d=o+o,f=s*l,h=s*u,p=s*d,b=i*u,m=i*d,x=o*d,P=c*l,S=c*u,v=c*d,T=r.x,j=r.y,M=r.z;return a[0]=(1-(b+x))*T,a[1]=(h+v)*T,a[2]=(p-S)*T,a[3]=0,a[4]=(h-v)*j,a[5]=(1-(f+x))*j,a[6]=(m+P)*j,a[7]=0,a[8]=(p+S)*M,a[9]=(m-P)*M,a[10]=(1-(f+b))*M,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,r){const a=this.elements;let s=Is.set(a[0],a[1],a[2]).length();const i=Is.set(a[4],a[5],a[6]).length(),o=Is.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Pr.copy(this);const l=1/s,u=1/i,d=1/o;return Pr.elements[0]*=l,Pr.elements[1]*=l,Pr.elements[2]*=l,Pr.elements[4]*=u,Pr.elements[5]*=u,Pr.elements[6]*=u,Pr.elements[8]*=d,Pr.elements[9]*=d,Pr.elements[10]*=d,e.setFromRotationMatrix(Pr),r.x=s,r.y=i,r.z=o,this}makePerspective(t,e,r,a,s,i,o=ha){const c=this.elements,l=2*s/(e-t),u=2*s/(r-a),d=(e+t)/(e-t),f=(r+a)/(r-a);let h,p;if(o===ha)h=-(i+s)/(i-s),p=-2*i*s/(i-s);else if(o===Bc)h=-i/(i-s),p=-i*s/(i-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,r,a,s,i,o=ha){const c=this.elements,l=1/(e-t),u=1/(r-a),d=1/(i-s),f=(e+t)*l,h=(r+a)*u;let p,b;if(o===ha)p=(i+s)*d,b=-2*d;else if(o===Bc)p=s*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=b,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,r=t.elements;for(let a=0;a<16;a++)if(e[a]!==r[a])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){const r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}}const Is=new N,Pr=new xe,ex=new N(0,0,0),nx=new N(1,1,1),za=new N,ac=new N,er=new N,vf=new xe,Pf=new Qa;class $n{constructor(t=0,e=0,r=0,a=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,a=this._order){return this._x=t,this._y=e,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){const a=t.elements,s=a[0],i=a[4],o=a[8],c=a[1],l=a[5],u=a[9],d=a[2],f=a[6],h=a[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-i,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-i,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-i,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-de(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vf,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Q0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rx=0;const Sf=new N,Cs=new Qa,_r=new xe,sc=new N,eo=new N,ax=new N,sx=new Qa,yf=new N(1,0,0),wf=new N(0,1,0),jf=new N(0,0,1),Tf={type:"added"},ix={type:"removed"},Ys={type:"childadded",child:null},El={type:"childremoved",child:null};class Re extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new N,e=new $n,r=new Qa,a=new N(1,1,1);function s(){r.setFromEuler(e,!1)}function i(){e.setFromQuaternion(r,void 0,!1)}e._onChange(s),r._onChange(i),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new xe},normalMatrix:{value:new ce}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Q0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?sc.copy(t):sc.set(t,e,r);const a=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(eo,sc,this.up):_r.lookAt(sc,eo,this.up),this.quaternion.setFromRotationMatrix(_r),a&&(_r.extractRotation(a.matrixWorld),Cs.setFromRotationMatrix(_r),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ix),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_r.multiply(t.parent.matrixWorld)),t.applyMatrix4(_r),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,a=this.children.length;r<a;r++){const i=this.children[r].getObjectByProperty(t,e);if(i!==void 0)return i}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);const a=this.children;for(let s=0,i=a.length;s<i;s++)a[s].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,ax),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,i=a.length;s<i;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(s(t.animations,c))}}if(e){const o=i(t.geometries),c=i(t.materials),l=i(t.textures),u=i(t.images),d=i(t.shapes),f=i(t.skeletons),h=i(t.animations),p=i(t.nodes);o.length>0&&(r.geometries=o),c.length>0&&(r.materials=c),l.length>0&&(r.textures=l),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),f.length>0&&(r.skeletons=f),h.length>0&&(r.animations=h),p.length>0&&(r.nodes=p)}return r.object=a,r;function i(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){const a=t.children[r];this.add(a.clone())}return this}}Re.DEFAULT_UP=new N(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sr=new N,$r=new N,Il=new N,ta=new N,Bs=new N,Ks=new N,Mf=new N,Cl=new N,Yl=new N,Bl=new N,Kl=new Oe,Ql=new Oe,_l=new Oe;class Nr{constructor(t=new N,e=new N,r=new N){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,a){a.subVectors(r,e),Sr.subVectors(t,e),a.cross(Sr);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,r,a,s){Sr.subVectors(a,e),$r.subVectors(r,e),Il.subVectors(t,e);const i=Sr.dot(Sr),o=Sr.dot($r),c=Sr.dot(Il),l=$r.dot($r),u=$r.dot(Il),d=i*l-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(l*c-o*u)*f,p=(i*u-o*c)*f;return s.set(1-h-p,p,h)}static containsPoint(t,e,r,a){return this.getBarycoord(t,e,r,a,ta)===null?!1:ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(t,e,r,a,s,i,o,c){return this.getBarycoord(t,e,r,a,ta)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ta.x),c.addScaledVector(i,ta.y),c.addScaledVector(o,ta.z),c)}static getInterpolatedAttribute(t,e,r,a,s,i){return Kl.setScalar(0),Ql.setScalar(0),_l.setScalar(0),Kl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,r),_l.fromBufferAttribute(t,a),i.setScalar(0),i.addScaledVector(Kl,s.x),i.addScaledVector(Ql,s.y),i.addScaledVector(_l,s.z),i}static isFrontFacing(t,e,r,a){return Sr.subVectors(r,e),$r.subVectors(t,e),Sr.cross($r).dot(a)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,a){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,r,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sr.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),Sr.cross($r).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nr.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,a,s){return Nr.getInterpolation(t,this.a,this.b,this.c,e,r,a,s)}containsPoint(t){return Nr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const r=this.a,a=this.b,s=this.c;let i,o;Bs.subVectors(a,r),Ks.subVectors(s,r),Cl.subVectors(t,r);const c=Bs.dot(Cl),l=Ks.dot(Cl);if(c<=0&&l<=0)return e.copy(r);Yl.subVectors(t,a);const u=Bs.dot(Yl),d=Ks.dot(Yl);if(u>=0&&d<=u)return e.copy(a);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return i=c/(c-u),e.copy(r).addScaledVector(Bs,i);Bl.subVectors(t,s);const h=Bs.dot(Bl),p=Ks.dot(Bl);if(p>=0&&h<=p)return e.copy(s);const b=h*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(r).addScaledVector(Ks,o);const m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Mf.subVectors(s,a),o=(d-u)/(d-u+(h-p)),e.copy(a).addScaledVector(Mf,o);const x=1/(m+b+f);return i=b*x,o=f*x,e.copy(r).addScaledVector(Bs,i).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},ic={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class At{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,r,a=Me.workingColorSpace){return this.r=t,this.g=e,this.b=r,Me.toWorkingColorSpace(this,a),this}setHSL(t,e,r,a=Me.workingColorSpace){if(t=K0(t,1),e=de(e,0,1),r=de(r,0,1),e===0)this.r=this.g=this.b=r;else{const s=r<=.5?r*(1+e):r+e-r*e,i=2*r-s;this.r=$l(i,s,t+1/3),this.g=$l(i,s,t),this.b=$l(i,s,t-1/3)}return Me.toWorkingColorSpace(this,a),this}setStyle(t,e=le){function r(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const i=a[1],o=a[2];switch(i){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],i=s.length;if(i===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(i===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=le){const r=gh[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=le){return Me.fromWorkingColorSpace(qn.copy(this),t),Math.round(de(qn.r*255,0,255))*65536+Math.round(de(qn.g*255,0,255))*256+Math.round(de(qn.b*255,0,255))}getHexString(t=le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(qn.copy(this),e);const r=qn.r,a=qn.g,s=qn.b,i=Math.max(r,a,s),o=Math.min(r,a,s);let c,l;const u=(o+i)/2;if(o===i)c=0,l=0;else{const d=i-o;switch(l=u<=.5?d/(i+o):d/(2-i-o),i){case r:c=(a-s)/d+(a<s?6:0);break;case a:c=(s-r)/d+2;break;case s:c=(r-a)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=le){Me.fromWorkingColorSpace(qn.copy(this),t);const e=qn.r,r=qn.g,a=qn.b;return t!==le?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(t,e,r){return this.getHSL(Xa),this.setHSL(Xa.h+t,Xa.s+e,Xa.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Xa),t.getHSL(ic);const r=To(Xa.h,ic.h,e),a=To(Xa.s,ic.s,e),s=To(Xa.l,ic.l,e);return this.setHSL(r,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,r=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*r+s[6]*a,this.g=s[1]*e+s[4]*r+s[7]*a,this.b=s[2]*e+s[5]*r+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new At;At.NAMES=gh;let ox=0;class $a extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Ws,this.side=Ca,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Du,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[e]=r}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(r.blending=this.blending),this.side!==Ca&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ru&&(r.blendSrc=this.blendSrc),this.blendDst!==Du&&(r.blendDst=this.blendDst),this.blendEquation!==vs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(s){const i=[];for(const o in s){const c=s[o];delete c.metadata,i.push(c)}return i}if(e){const s=a(t.textures),i=a(t.images);s.length>0&&(r.textures=s),i.length>0&&(r.images=i)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let r=null;if(e!==null){const a=e.length;r=new Array(a);for(let s=0;s!==a;++s)r[s]=e[s].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends $a{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=A0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new N,oc=new et;class Se{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=df,this.updateRanges=[],this.gpuType=Fr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[r+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=ii(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=Jn(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),r=Jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,a){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),r=Jn(r,this.array),a=Jn(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=a,this}setXYZW(t,e,r,a,s){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),r=Jn(r,this.array),a=Jn(a,this.array),s=Jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==df&&(t.usage=this.usage),t}}class Hh extends Se{constructor(t,e,r){super(new Uint16Array(t),e,r)}}class Oh extends Se{constructor(t,e,r){super(new Uint32Array(t),e,r)}}class xt extends Se{constructor(t,e,r){super(new Float32Array(t),e,r)}}let cx=0;const lr=new xe,tu=new Re,Qs=new N,nr=new _a,no=new _a,mn=new N;class Ft extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Oh:Hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const s=new ce().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return lr.makeRotationFromQuaternion(t),this.applyMatrix4(lr),this}rotateX(t){return lr.makeRotationX(t),this.applyMatrix4(lr),this}rotateY(t){return lr.makeRotationY(t),this.applyMatrix4(lr),this}rotateZ(t){return lr.makeRotationZ(t),this.applyMatrix4(lr),this}translate(t,e,r){return lr.makeTranslation(t,e,r),this.applyMatrix4(lr),this}scale(t,e,r){return lr.makeScale(t,e,r),this.applyMatrix4(lr),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const r=[];for(let a=0,s=t.length;a<s;a++){const i=t[a];r.push(i.x,i.y,i.z||0)}this.setAttribute("position",new xt(r,3))}else{const r=Math.min(t.length,e.count);for(let a=0;a<r;a++){const s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const s=e[r];nr.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,nr.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,nr.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(nr.min),this.boundingBox.expandByPoint(nr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const r=this.boundingSphere.center;if(nr.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){const o=e[s];no.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(nr.min,no.min),nr.expandByPoint(mn),mn.addVectors(nr.max,no.max),nr.expandByPoint(mn)):(nr.expandByPoint(no.min),nr.expandByPoint(no.max))}nr.getCenter(r);let a=0;for(let s=0,i=t.count;s<i;s++)mn.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(mn));if(e)for(let s=0,i=e.length;s<i;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)mn.fromBufferAttribute(o,l),c&&(Qs.fromBufferAttribute(t,l),mn.add(Qs)),a=Math.max(a,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*r.count),4));const i=this.getAttribute("tangent"),o=[],c=[];for(let W=0;W<r.count;W++)o[W]=new N,c[W]=new N;const l=new N,u=new N,d=new N,f=new et,h=new et,p=new et,b=new N,m=new N;function x(W,y,w){l.fromBufferAttribute(r,W),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,w),f.fromBufferAttribute(s,W),h.fromBufferAttribute(s,y),p.fromBufferAttribute(s,w),u.sub(l),d.sub(l),h.sub(f),p.sub(f);const g=1/(h.x*p.y-p.x*h.y);isFinite(g)&&(b.copy(u).multiplyScalar(p.y).addScaledVector(d,-h.y).multiplyScalar(g),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-p.x).multiplyScalar(g),o[W].add(b),o[y].add(b),o[w].add(b),c[W].add(m),c[y].add(m),c[w].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let W=0,y=P.length;W<y;++W){const w=P[W],g=w.start,V=w.count;for(let q=g,J=g+V;q<J;q+=3)x(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const S=new N,v=new N,T=new N,j=new N;function M(W){T.fromBufferAttribute(a,W),j.copy(T);const y=o[W];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(j,y);const g=v.dot(c[W])<0?-1:1;i.setXYZW(W,S.x,S.y,S.z,g)}for(let W=0,y=P.length;W<y;++W){const w=P[W],g=w.start,V=w.count;for(let q=g,J=g+V;q<J;q+=3)M(t.getX(q+0)),M(t.getX(q+1)),M(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let f=0,h=r.count;f<h;f++)r.setXYZ(f,0,0,0);const a=new N,s=new N,i=new N,o=new N,c=new N,l=new N,u=new N,d=new N;if(t)for(let f=0,h=t.count;f<h;f+=3){const p=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);a.fromBufferAttribute(e,p),s.fromBufferAttribute(e,b),i.fromBufferAttribute(e,m),u.subVectors(i,s),d.subVectors(a,s),u.cross(d),o.fromBufferAttribute(r,p),c.fromBufferAttribute(r,b),l.fromBufferAttribute(r,m),o.add(u),c.add(u),l.add(u),r.setXYZ(p,o.x,o.y,o.z),r.setXYZ(b,c.x,c.y,c.z),r.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)a.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),i.fromBufferAttribute(e,f+2),u.subVectors(i,s),d.subVectors(a,s),u.cross(d),r.setXYZ(f+0,u.x,u.y,u.z),r.setXYZ(f+1,u.x,u.y,u.z),r.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u);let h=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?h=c[b]*o.data.stride+o.offset:h=c[b]*u;for(let x=0;x<u;x++)f[p++]=l[h++]}return new Se(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ft,r=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=t(c,r);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const f=l[u],h=t(f,r);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const i=this.groups;for(let o=0,c=i.length;o<c;o++){const l=i[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const r=this.attributes;for(const c in r){const l=r[c];t.data.attributes[c]=l.toJSON(t.data)}const a={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(a[c]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const i=this.groups;i.length>0&&(t.data.groups=JSON.parse(JSON.stringify(i)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(e));const a=t.attributes;for(const l in a){const u=a[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],d=s[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const i=t.groups;for(let l=0,u=i.length;l<u;l++){const d=i[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wf=new xe,us=new fl,cc=new ks,gf=new N,lc=new N,uc=new N,dc=new N,eu=new N,fc=new N,Hf=new N,hc=new N;class L extends Re{constructor(t=new Ft,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){const a=e[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const r=this.geometry,a=r.attributes.position,s=r.morphAttributes.position,i=r.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){fc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(eu.fromBufferAttribute(d,t),i?fc.addScaledVector(eu,u):fc.addScaledVector(eu.sub(e),u))}e.add(fc)}return e}raycast(t,e){const r=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),cc.copy(r.boundingSphere),cc.applyMatrix4(s),us.copy(t.ray).recast(t.near),!(cc.containsPoint(us.origin)===!1&&(us.intersectSphere(cc,gf)===null||us.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(Wf.copy(s).invert(),us.copy(t.ray).applyMatrix4(Wf),!(r.boundingBox!==null&&us.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,r){let a;const s=this.geometry,i=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(i))for(let p=0,b=f.length;p<b;p++){const m=f[p],x=i[m.materialIndex],P=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=P,T=S;v<T;v+=3){const j=o.getX(v),M=o.getX(v+1),W=o.getX(v+2);a=pc(this,x,t,r,l,u,d,j,M,W),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const p=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let m=p,x=b;m<x;m+=3){const P=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);a=pc(this,i,t,r,l,u,d,P,S,v),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(c!==void 0)if(Array.isArray(i))for(let p=0,b=f.length;p<b;p++){const m=f[p],x=i[m.materialIndex],P=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=P,T=S;v<T;v+=3){const j=v,M=v+1,W=v+2;a=pc(this,x,t,r,l,u,d,j,M,W),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const p=Math.max(0,h.start),b=Math.min(c.count,h.start+h.count);for(let m=p,x=b;m<x;m+=3){const P=m,S=m+1,v=m+2;a=pc(this,i,t,r,l,u,d,P,S,v),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function lx(n,t,e,r,a,s,i,o){let c;if(t.side===Dn?c=r.intersectTriangle(i,s,a,!0,o):c=r.intersectTriangle(a,s,i,t.side===Ca,o),c===null)return null;hc.copy(o),hc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(hc);return l<e.near||l>e.far?null:{distance:l,point:hc.clone(),object:n}}function pc(n,t,e,r,a,s,i,o,c,l){n.getVertexPosition(o,lc),n.getVertexPosition(c,uc),n.getVertexPosition(l,dc);const u=lx(n,t,e,r,lc,uc,dc,Hf);if(u){const d=new N;Nr.getBarycoord(Hf,lc,uc,dc,d),a&&(u.uv=Nr.getInterpolatedAttribute(a,o,c,l,d,new et)),s&&(u.uv1=Nr.getInterpolatedAttribute(s,o,c,l,d,new et)),i&&(u.normal=Nr.getInterpolatedAttribute(i,o,c,l,d,new N),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new N,materialIndex:0};Nr.getNormal(lc,uc,dc,f.normal),u.face=f,u.barycoord=d}return u}class Gt extends Ft{constructor(t=1,e=1,r=1,a=1,s=1,i=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:a,heightSegments:s,depthSegments:i};const o=this;a=Math.floor(a),s=Math.floor(s),i=Math.floor(i);const c=[],l=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,r,e,t,i,s,0),p("z","y","x",1,-1,r,e,-t,i,s,1),p("x","z","y",1,1,t,r,e,a,i,2),p("x","z","y",1,-1,t,r,-e,a,i,3),p("x","y","z",1,-1,t,e,r,a,s,4),p("x","y","z",-1,-1,t,e,-r,a,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function p(b,m,x,P,S,v,T,j,M,W,y){const w=v/M,g=T/W,V=v/2,q=T/2,J=j/2,R=M+1,A=W+1;let U=0,G=0;const B=new N;for(let ut=0;ut<A;ut++){const _=ut*g-q;for(let Q=0;Q<R;Q++){const nt=Q*w-V;B[b]=nt*P,B[m]=_*S,B[x]=J,l.push(B.x,B.y,B.z),B[b]=0,B[m]=0,B[x]=j>0?1:-1,u.push(B.x,B.y,B.z),d.push(Q/M),d.push(1-ut/W),U+=1}}for(let ut=0;ut<W;ut++)for(let _=0;_<M;_++){const Q=f+_+R*ut,nt=f+_+R*(ut+1),E=f+(_+1)+R*(ut+1),st=f+(_+1)+R*ut;c.push(Q,nt,st),c.push(nt,E,st),G+=6}o.addGroup(h,G,y),h+=G,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Oi(n){const t={};for(const e in n){t[e]={};for(const r in n[e]){const a=n[e][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=a.clone():Array.isArray(a)?t[e][r]=a.slice():t[e][r]=a}}return t}function Un(n){const t={};for(let e=0;e<n.length;e++){const r=Oi(n[e]);for(const a in r)t[a]=r[a]}return t}function ux(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Lo={clone:Oi,merge:Un};var dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends $a{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const i=this.uniforms[a].value;i&&i.isTexture?e.uniforms[a]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[a]={type:"m4",value:i.toArray()}:e.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}}class zh extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ha}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new N,Of=new et,Nf=new et;class Kn extends zh{constructor(t=50,e=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Nf),e.subVectors(Nf,Of)}setViewOffset(t,e,r,a,s,i){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=a,this.view.width=s,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jo*.5*this.fov)/this.zoom,r=2*e,a=this.aspect*r,s=-.5*a;const i=this.view;if(this.view!==null&&this.view.enabled){const c=i.fullWidth,l=i.fullHeight;s+=i.offsetX*a/c,e-=i.offsetY*r/l,a*=i.width/c,r*=i.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,$s=1;class hx extends Re{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Kn(_s,$s,t,e);a.layers=this.layers,this.add(a);const s=new Kn(_s,$s,t,e);s.layers=this.layers,this.add(s);const i=new Kn(_s,$s,t,e);i.layers=this.layers,this.add(i);const o=new Kn(_s,$s,t,e);o.layers=this.layers,this.add(o);const c=new Kn(_s,$s,t,e);c.layers=this.layers,this.add(c);const l=new Kn(_s,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[r,a,s,i,o,c]=e;for(const l of e)this.remove(l);if(t===ha)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),i.up.set(0,0,1),i.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),i.up.set(0,0,-1),i.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,i,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,a),t.render(e,s),t.setRenderTarget(r,1,a),t.render(e,i),t.setRenderTarget(r,2,a),t.render(e,o),t.setRenderTarget(r,3,a),t.render(e,c),t.setRenderTarget(r,4,a),t.render(e,l),r.texture.generateMipmaps=b,t.setRenderTarget(r,5,a),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,r.texture.needsPMREMUpdate=!0}}class Xh extends zn{constructor(t,e,r,a,s,i,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,r,a,s,i,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class px extends kr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},a=[r,r,r,r,r,r];this.texture=new Xh(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pr}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Gt(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:Oi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Dn,blending:ba});s.uniforms.tEquirect.value=e;const i=new L(a,s),o=e.minFilter;return e.minFilter===fa&&(e.minFilter=pr),new hx(1,10,this).update(t,i),e.minFilter=o,i.geometry.dispose(),i.material.dispose(),this}clear(t,e,r,a){const s=t.getRenderTarget();for(let i=0;i<6;i++)t.setRenderTarget(this,i),t.clear(e,r,a);t.setRenderTarget(s)}}class xx extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _0 extends zn{constructor(t=null,e=1,r=1,a,s,i,o,c,l=sr,u=sr,d,f){super(null,i,o,c,l,u,a,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zf extends Se{constructor(t,e,r,a=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ti=new xe,Xf=new xe,xc=[],kf=new _a,mx=new xe,ro=new L,ao=new ks;class ja extends L{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zf(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,mx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _a),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,ti),kf.copy(t.boundingBox).applyMatrix4(ti),this.boundingBox.union(kf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,ti),ao.copy(t.boundingSphere).applyMatrix4(ti),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const r=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=r.length+1,i=t*s+1;for(let o=0;o<r.length;o++)r[o]=a[i+o]}raycast(t,e){const r=this.matrixWorld,a=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(r),t.ray.intersectsSphere(ao)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,ti),Xf.multiplyMatrices(r,ti),ro.matrixWorld=Xf,ro.raycast(t,xc);for(let i=0,o=xc.length;i<o;i++){const c=xc[i];c.instanceId=s,c.object=this,e.push(c)}xc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const r=e.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new _0(new Float32Array(a*this.count),a,this.count,E0,Fr));const s=this.morphTexture.source.data.data;let i=0;for(let l=0;l<r.length;l++)i+=r[l];const o=this.geometry.morphTargetsRelative?1:1-i,c=a*t;s[c]=o,s.set(r,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const nu=new N,bx=new N,vx=new ce;class ms{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,a){return this.normal.set(t,e,r),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){const a=nu.subVectors(r,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const r=t.delta(nu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(r,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const r=e||vx.getNormalMatrix(t),a=this.coplanarPoint(nu).applyMatrix4(t),s=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new ks,mc=new N;class $0{constructor(t=new ms,e=new ms,r=new ms,a=new ms,s=new ms,i=new ms){this.planes=[t,e,r,a,s,i]}set(t,e,r,a,s,i){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(r),o[3].copy(a),o[4].copy(s),o[5].copy(i),this}copy(t){const e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=ha){const r=this.planes,a=t.elements,s=a[0],i=a[1],o=a[2],c=a[3],l=a[4],u=a[5],d=a[6],f=a[7],h=a[8],p=a[9],b=a[10],m=a[11],x=a[12],P=a[13],S=a[14],v=a[15];if(r[0].setComponents(c-s,f-l,m-h,v-x).normalize(),r[1].setComponents(c+s,f+l,m+h,v+x).normalize(),r[2].setComponents(c+i,f+u,m+p,v+P).normalize(),r[3].setComponents(c-i,f-u,m-p,v-P).normalize(),r[4].setComponents(c-o,f-d,m-b,v-S).normalize(),e===ha)r[5].setComponents(c+o,f+d,m+b,v+S).normalize();else if(e===Bc)r[5].setComponents(o,d,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){const e=this.planes,r=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(r)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let r=0;r<6;r++){const a=e[r];if(mc.x=a.normal.x>0?t.max.x:t.min.x,mc.y=a.normal.y>0?t.max.y:t.min.y,mc.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kh extends $a{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kc=new N,Qc=new N,Lf=new xe,so=new fl,bc=new ks,ru=new N,Vf=new N;class Px extends Re{constructor(t=new Ft,e=new kh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,r=[0];for(let a=1,s=e.count;a<s;a++)Kc.fromBufferAttribute(e,a-1),Qc.fromBufferAttribute(e,a),r[a]=r[a-1],r[a]+=Kc.distanceTo(Qc);t.setAttribute("lineDistance",new xt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const r=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,i=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(a),bc.radius+=s,t.ray.intersectsSphere(bc)===!1)return;Lf.copy(a).invert(),so.copy(t.ray).applyMatrix4(Lf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=r.index,f=r.attributes.position;if(u!==null){const h=Math.max(0,i.start),p=Math.min(u.count,i.start+i.count);for(let b=h,m=p-1;b<m;b+=l){const x=u.getX(b),P=u.getX(b+1),S=vc(this,t,so,c,x,P);S&&e.push(S)}if(this.isLineLoop){const b=u.getX(p-1),m=u.getX(h),x=vc(this,t,so,c,b,m);x&&e.push(x)}}else{const h=Math.max(0,i.start),p=Math.min(f.count,i.start+i.count);for(let b=h,m=p-1;b<m;b+=l){const x=vc(this,t,so,c,b,b+1);x&&e.push(x)}if(this.isLineLoop){const b=vc(this,t,so,c,p-1,h);b&&e.push(b)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){const a=e[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vc(n,t,e,r,a,s){const i=n.geometry.attributes.position;if(Kc.fromBufferAttribute(i,a),Qc.fromBufferAttribute(i,s),e.distanceSqToSegment(Kc,Qc,ru,Vf)>r)return;ru.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ru);if(!(c<t.near||c>t.far))return{distance:c,point:Vf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const qf=new N,Gf=new N;class Sx extends Px{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,r=[];for(let a=0,s=e.count;a<s;a+=2)qf.fromBufferAttribute(e,a),Gf.fromBufferAttribute(e,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+qf.distanceTo(Gf);t.setAttribute("lineDistance",new xt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lh extends $a{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rf=new xe,w0=new fl,Pc=new ks,Sc=new N;class Va extends Re{constructor(t=new Ft,e=new Lh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const r=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,i=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pc.copy(r.boundingSphere),Pc.applyMatrix4(a),Pc.radius+=s,t.ray.intersectsSphere(Pc)===!1)return;Rf.copy(a).invert(),w0.copy(t.ray).applyMatrix4(Rf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=r.index,d=r.attributes.position;if(l!==null){const f=Math.max(0,i.start),h=Math.min(l.count,i.start+i.count);for(let p=f,b=h;p<b;p++){const m=l.getX(p);Sc.fromBufferAttribute(d,m),Df(Sc,m,c,a,t,e,this)}}else{const f=Math.max(0,i.start),h=Math.min(d.count,i.start+i.count);for(let p=f,b=h;p<b;p++)Sc.fromBufferAttribute(d,p),Df(Sc,p,c,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){const a=e[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,i=a.length;s<i;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Df(n,t,e,r,a,s,i){const o=w0.distanceSqToPoint(n);if(o<e){const c=new N;w0.closestPointToPoint(n,c),c.applyMatrix4(r);const l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:i})}}class vt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ae extends zn{constructor(t,e,r,a,s,i,o,c,l){super(t,e,r,a,s,i,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class td extends zn{constructor(t,e,r,a,s,i,o,c,l,u=mi){if(u!==mi&&u!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&u===mi&&(r=Ya),r===void 0&&u===Wi&&(r=Mi),super(null,a,s,i,o,c,u,r,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sr,this.minFilter=c!==void 0?c:sr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const r=this.getUtoTmapping(t);return this.getPoint(r,e)}getPoints(t=5){const e=[];for(let r=0;r<=t;r++)e.push(this.getPoint(r/t));return e}getSpacedPoints(t=5){const e=[];for(let r=0;r<=t;r++)e.push(this.getPointAt(r/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let r,a=this.getPoint(0),s=0;e.push(0);for(let i=1;i<=t;i++)r=this.getPoint(i/t),s+=r.distanceTo(a),e.push(s),a=r;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const r=this.getLengths();let a=0;const s=r.length;let i;e?i=e:i=t*r[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=r[a]-i,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,r[a]===i)return a/(s-1);const u=r[a],f=r[a+1]-u,h=(i-u)/f;return(a+h)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const i=this.getPoint(a),o=this.getPoint(s),c=e||(i.isVector2?new et:new N);return c.copy(o).sub(i).normalize(),c}getTangentAt(t,e){const r=this.getUtoTmapping(t);return this.getTangent(r,e)}computeFrenetFrames(t,e){const r=new N,a=[],s=[],i=[],o=new N,c=new xe;for(let h=0;h<=t;h++){const p=h/t;a[h]=this.getTangentAt(p,new N)}s[0]=new N,i[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(a[0].x),d=Math.abs(a[0].y),f=Math.abs(a[0].z);u<=l&&(l=u,r.set(1,0,0)),d<=l&&(l=d,r.set(0,1,0)),f<=l&&r.set(0,0,1),o.crossVectors(a[0],r).normalize(),s[0].crossVectors(a[0],o),i[0].crossVectors(a[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),i[h]=i[h-1].clone(),o.crossVectors(a[h-1],a[h]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(de(a[h-1].dot(a[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(o,p))}i[h].crossVectors(a[h],s[h])}if(e===!0){let h=Math.acos(de(s[0].dot(s[t]),-1,1));h/=t,a[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(a[p],h*p)),i[p].crossVectors(a[p],s[p])}return{tangents:a,normals:s,binormals:i}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ed extends Cr{constructor(t=0,e=0,r=1,a=1,s=0,i=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=r,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=i,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new et){const r=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const i=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(i?s=0:s=a),this.aClockwise===!0&&!i&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return r.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yx extends ed{constructor(t,e,r,a,s,i){super(t,e,r,r,a,s,i),this.isArcCurve=!0,this.type="ArcCurve"}}function nd(){let n=0,t=0,e=0,r=0;function a(s,i,o,c){n=s,t=o,e=-3*s+3*i-2*o-c,r=2*s-2*i+o+c}return{initCatmullRom:function(s,i,o,c,l){a(i,o,l*(o-s),l*(c-i))},initNonuniformCatmullRom:function(s,i,o,c,l,u,d){let f=(i-s)/l-(o-s)/(l+u)+(o-i)/u,h=(o-i)/u-(c-i)/(u+d)+(c-o)/d;f*=u,h*=u,a(i,o,f,h)},calc:function(s){const i=s*s,o=i*s;return n+t*s+e*i+r*o}}}const yc=new N,au=new nd,su=new nd,iu=new nd;class We extends Cr{constructor(t=[],e=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=r,this.tension=a}getPoint(t,e=new N){const r=e,a=this.points,s=a.length,i=(s-(this.closed?0:1))*t;let o=Math.floor(i),c=i-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=a[(o-1)%s]:(yc.subVectors(a[0],a[1]).add(a[0]),l=yc);const d=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(yc.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=yc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),h),b=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),au.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,b,m),su.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,b,m),iu.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),su.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),iu.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return r.set(au.calc(c),su.calc(c),iu.calc(c)),r}copy(t){super.copy(t),this.points=[];for(let e=0,r=t.points.length;e<r;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,r=this.points.length;e<r;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,r=t.points.length;e<r;e++){const a=t.points[e];this.points.push(new N().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Af(n,t,e,r,a){const s=(r-t)*.5,i=(a-e)*.5,o=n*n,c=n*o;return(2*e-2*r+s+i)*c+(-3*e+3*r-2*s-i)*o+s*n+e}function wx(n,t){const e=1-n;return e*e*t}function jx(n,t){return 2*(1-n)*n*t}function Tx(n,t){return n*n*t}function Mo(n,t,e,r){return wx(n,t)+jx(n,e)+Tx(n,r)}function Mx(n,t){const e=1-n;return e*e*e*t}function Wx(n,t){const e=1-n;return 3*e*e*n*t}function gx(n,t){return 3*(1-n)*n*n*t}function Hx(n,t){return n*n*n*t}function Wo(n,t,e,r,a){return Mx(n,t)+Wx(n,e)+gx(n,r)+Hx(n,a)}class Vh extends Cr{constructor(t=new et,e=new et,r=new et,a=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=r,this.v3=a}getPoint(t,e=new et){const r=e,a=this.v0,s=this.v1,i=this.v2,o=this.v3;return r.set(Wo(t,a.x,s.x,i.x,o.x),Wo(t,a.y,s.y,i.y,o.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ox extends Cr{constructor(t=new N,e=new N,r=new N,a=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=r,this.v3=a}getPoint(t,e=new N){const r=e,a=this.v0,s=this.v1,i=this.v2,o=this.v3;return r.set(Wo(t,a.x,s.x,i.x,o.x),Wo(t,a.y,s.y,i.y,o.y),Wo(t,a.z,s.z,i.z,o.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qh extends Cr{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const r=e;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nx extends Cr{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const r=e;return t===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(t).add(this.v1)),r}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends Cr{constructor(t=new et,e=new et,r=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=r}getPoint(t,e=new et){const r=e,a=this.v0,s=this.v1,i=this.v2;return r.set(Mo(t,a.x,s.x,i.x),Mo(t,a.y,s.y,i.y)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends Cr{constructor(t=new N,e=new N,r=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=r}getPoint(t,e=new N){const r=e,a=this.v0,s=this.v1,i=this.v2;return r.set(Mo(t,a.x,s.x,i.x),Mo(t,a.y,s.y,i.y),Mo(t,a.z,s.z,i.z)),r}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dh extends Cr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const r=e,a=this.points,s=(a.length-1)*t,i=Math.floor(s),o=s-i,c=a[i===0?i:i-1],l=a[i],u=a[i>a.length-2?a.length-1:i+1],d=a[i>a.length-3?a.length-1:i+2];return r.set(Af(o,c.x,l.x,u.x,d.x),Af(o,c.y,l.y,u.y,d.y)),r}copy(t){super.copy(t),this.points=[];for(let e=0,r=t.points.length;e<r;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,r=this.points.length;e<r;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,r=t.points.length;e<r;e++){const a=t.points[e];this.points.push(new et().fromArray(a))}return this}}var _c=Object.freeze({__proto__:null,ArcCurve:yx,CatmullRomCurve3:We,CubicBezierCurve:Vh,CubicBezierCurve3:Ox,EllipseCurve:ed,LineCurve:qh,LineCurve3:Nx,QuadraticBezierCurve:Gh,QuadraticBezierCurve3:Rh,SplineCurve:Dh});class zx extends Cr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const r=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[r](e,t))}return this}getPoint(t,e){const r=t*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=r){const i=a[s]-r,o=this.curves[s],c=o.getLength(),l=c===0?0:1-i/c;return o.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let r=0,a=this.curves.length;r<a;r++)e+=this.curves[r].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let r=0;r<=t;r++)e.push(this.getPoint(r/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let r;for(let a=0,s=this.curves;a<s.length;a++){const i=s[a],o=i.isEllipseCurve?t*2:i.isLineCurve||i.isLineCurve3?1:i.isSplineCurve?t*i.points.length:t,c=i.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];r&&r.equals(u)||(e.push(u),r=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,r=t.curves.length;e<r;e++){const a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,r=this.curves.length;e<r;e++){const a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,r=t.curves.length;e<r;e++){const a=t.curves[e];this.curves.push(new _c[a.type]().fromJSON(a))}return this}}class Ta extends zx{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,r=t.length;e<r;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const r=new qh(this.currentPoint.clone(),new et(t,e));return this.curves.push(r),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,r,a){const s=new Gh(this.currentPoint.clone(),new et(t,e),new et(r,a));return this.curves.push(s),this.currentPoint.set(r,a),this}bezierCurveTo(t,e,r,a,s,i){const o=new Vh(this.currentPoint.clone(),new et(t,e),new et(r,a),new et(s,i));return this.curves.push(o),this.currentPoint.set(s,i),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),r=new Dh(e);return this.curves.push(r),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,r,a,s,i){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,r,a,s,i),this}absarc(t,e,r,a,s,i){return this.absellipse(t,e,r,r,a,s,i),this}ellipse(t,e,r,a,s,i,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,r,a,s,i,o,c),this}absellipse(t,e,r,a,s,i,o,c){const l=new ed(t,e,r,a,s,i,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sn extends Ft{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:r,phiLength:a},e=Math.floor(e),a=de(a,0,Math.PI*2);const s=[],i=[],o=[],c=[],l=[],u=1/e,d=new N,f=new et,h=new N,p=new N,b=new N;let m=0,x=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:m=t[P+1].x-t[P].x,x=t[P+1].y-t[P].y,h.x=x*1,h.y=-m,h.z=x*0,b.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(b.x,b.y,b.z);break;default:m=t[P+1].x-t[P].x,x=t[P+1].y-t[P].y,h.x=x*1,h.y=-m,h.z=x*0,p.copy(h),h.x+=b.x,h.y+=b.y,h.z+=b.z,h.normalize(),c.push(h.x,h.y,h.z),b.copy(p)}for(let P=0;P<=e;P++){const S=r+P*u*a,v=Math.sin(S),T=Math.cos(S);for(let j=0;j<=t.length-1;j++){d.x=t[j].x*v,d.y=t[j].y,d.z=t[j].x*T,i.push(d.x,d.y,d.z),f.x=P/e,f.y=j/(t.length-1),o.push(f.x,f.y);const M=c[3*j+0]*v,W=c[3*j+1],y=c[3*j+0]*T;l.push(M,W,y)}}for(let P=0;P<e;P++)for(let S=0;S<t.length-1;S++){const v=S+P*t.length,T=v,j=v+t.length,M=v+t.length+1,W=v+1;s.push(T,j,W),s.push(M,W,j)}this.setIndex(s),this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.points,t.segments,t.phiStart,t.phiLength)}}class _n extends Sn{constructor(t=1,e=1,r=4,a=8){const s=new Ta;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:r,radialSegments:a}}static fromJSON(t){return new _n(t.radius,t.length,t.capSegments,t.radialSegments)}}class Li extends Ft{constructor(t=1,e=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:r,thetaLength:a},e=Math.max(3,e);const s=[],i=[],o=[],c=[],l=new N,u=new et;i.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const h=r+d/e*a;l.x=t*Math.cos(h),l.y=t*Math.sin(h),i.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(i[f]/t+1)/2,u.y=(i[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new xt(i,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zt extends Ft{constructor(t=1,e=1,r=1,a=32,s=1,i=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:r,radialSegments:a,heightSegments:s,openEnded:i,thetaStart:o,thetaLength:c};const l=this;a=Math.floor(a),s=Math.floor(s);const u=[],d=[],f=[],h=[];let p=0;const b=[],m=r/2;let x=0;P(),i===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(h,2));function P(){const v=new N,T=new N;let j=0;const M=(e-t)/r;for(let W=0;W<=s;W++){const y=[],w=W/s,g=w*(e-t)+t;for(let V=0;V<=a;V++){const q=V/a,J=q*c+o,R=Math.sin(J),A=Math.cos(J);T.x=g*R,T.y=-w*r+m,T.z=g*A,d.push(T.x,T.y,T.z),v.set(R,M,A).normalize(),f.push(v.x,v.y,v.z),h.push(q,1-w),y.push(p++)}b.push(y)}for(let W=0;W<a;W++)for(let y=0;y<s;y++){const w=b[y][W],g=b[y+1][W],V=b[y+1][W+1],q=b[y][W+1];(t>0||y!==0)&&(u.push(w,g,q),j+=3),(e>0||y!==s-1)&&(u.push(g,V,q),j+=3)}l.addGroup(x,j,0),x+=j}function S(v){const T=p,j=new et,M=new N;let W=0;const y=v===!0?t:e,w=v===!0?1:-1;for(let V=1;V<=a;V++)d.push(0,m*w,0),f.push(0,w,0),h.push(.5,.5),p++;const g=p;for(let V=0;V<=a;V++){const J=V/a*c+o,R=Math.cos(J),A=Math.sin(J);M.x=y*A,M.y=m*w,M.z=y*R,d.push(M.x,M.y,M.z),f.push(0,w,0),j.x=R*.5+.5,j.y=A*.5*w+.5,h.push(j.x,j.y),p++}for(let V=0;V<a;V++){const q=T+V,J=g+V;v===!0?u.push(J,J+1,q):u.push(J+1,J,q),W+=3}l.addGroup(x,W,v===!0?1:2),x+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class En extends Zt{constructor(t=1,e=1,r=32,a=1,s=!1,i=0,o=Math.PI*2){super(0,t,e,r,a,s,i,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:i,thetaLength:o}}static fromJSON(t){return new En(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hl extends Ft{constructor(t=[],e=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:r,detail:a};const s=[],i=[];o(a),l(r),u(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(i,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(P){const S=new N,v=new N,T=new N;for(let j=0;j<e.length;j+=3)h(e[j+0],S),h(e[j+1],v),h(e[j+2],T),c(S,v,T,P)}function c(P,S,v,T){const j=T+1,M=[];for(let W=0;W<=j;W++){M[W]=[];const y=P.clone().lerp(v,W/j),w=S.clone().lerp(v,W/j),g=j-W;for(let V=0;V<=g;V++)V===0&&W===j?M[W][V]=y:M[W][V]=y.clone().lerp(w,V/g)}for(let W=0;W<j;W++)for(let y=0;y<2*(j-W)-1;y++){const w=Math.floor(y/2);y%2===0?(f(M[W][w+1]),f(M[W+1][w]),f(M[W][w])):(f(M[W][w+1]),f(M[W+1][w+1]),f(M[W+1][w]))}}function l(P){const S=new N;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(P),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function u(){const P=new N;for(let S=0;S<s.length;S+=3){P.x=s[S+0],P.y=s[S+1],P.z=s[S+2];const v=m(P)/2/Math.PI+.5,T=x(P)/Math.PI+.5;i.push(v,1-T)}p(),d()}function d(){for(let P=0;P<i.length;P+=6){const S=i[P+0],v=i[P+2],T=i[P+4],j=Math.max(S,v,T),M=Math.min(S,v,T);j>.9&&M<.1&&(S<.2&&(i[P+0]+=1),v<.2&&(i[P+2]+=1),T<.2&&(i[P+4]+=1))}}function f(P){s.push(P.x,P.y,P.z)}function h(P,S){const v=P*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){const P=new N,S=new N,v=new N,T=new N,j=new et,M=new et,W=new et;for(let y=0,w=0;y<s.length;y+=9,w+=6){P.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),j.set(i[w+0],i[w+1]),M.set(i[w+2],i[w+3]),W.set(i[w+4],i[w+5]),T.copy(P).add(S).add(v).divideScalar(3);const g=m(T);b(j,w+0,P,g),b(M,w+2,S,g),b(W,w+4,v,g)}}function b(P,S,v,T){T<0&&P.x===1&&(i[S]=P.x-1),v.x===0&&v.z===0&&(i[S]=T/2/Math.PI+.5)}function m(P){return Math.atan2(P.z,-P.x)}function x(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.vertices,t.indices,t.radius,t.details)}}class Fe extends Ta{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let r=0,a=this.holes.length;r<a;r++)e[r]=this.holes[r].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,r=t.holes.length;e<r;e++){const a=t.holes[e];this.holes.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,r=this.holes.length;e<r;e++){const a=this.holes[e];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,r=t.holes.length;e<r;e++){const a=t.holes[e];this.holes.push(new Ta().fromJSON(a))}return this}}const Xx={triangulate:function(n,t,e=2){const r=t&&t.length,a=r?t[0]*e:n.length;let s=Ah(n,0,a,e,!0);const i=[];if(!s||s.next===s.prev)return i;let o,c,l,u,d,f,h;if(r&&(s=Gx(n,t,s,e)),n.length>80*e){o=l=n[0],c=u=n[1];for(let p=e;p<a;p+=e)d=n[p],f=n[p+1],d<o&&(o=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);h=Math.max(l-o,u-c),h=h!==0?32767/h:0}return Vo(s,i,e,o,c,h,0),i}};function Ah(n,t,e,r,a){let s,i;if(a===Yx(n,t,e,r)>0)for(s=t;s<e;s+=r)i=Jf(s,n[s],n[s+1],i);else for(s=e-r;s>=t;s-=r)i=Jf(s,n[s],n[s+1],i);return i&&pl(i,i.next)&&(Go(i),i=i.next),i}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,r;do if(r=!1,!e.steiner&&(pl(e,e.next)||Be(e.prev,e,e.next)===0)){if(Go(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function Vo(n,t,e,r,a,s,i){if(!n)return;!i&&s&&Ux(n,r,a,s);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?Lx(n,r,a,s):kx(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Go(n),n=l.next,o=l.next;continue}if(n=l,n===o){i?i===1?(n=Vx(Ns(n),t,e),Vo(n,t,e,r,a,s,2)):i===2&&qx(n,t,e,r,a,s):Vo(Ns(n),t,e,r,a,s,1);break}}}function kx(n){const t=n.prev,e=n,r=n.next;if(Be(t,e,r)>=0)return!1;const a=t.x,s=e.x,i=r.x,o=t.y,c=e.y,l=r.y,u=a<s?a<i?a:i:s<i?s:i,d=o<c?o<l?o:l:c<l?c:l,f=a>s?a>i?a:i:s>i?s:i,h=o>c?o>l?o:l:c>l?c:l;let p=r.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&di(a,o,s,c,i,l,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lx(n,t,e,r){const a=n.prev,s=n,i=n.next;if(Be(a,s,i)>=0)return!1;const o=a.x,c=s.x,l=i.x,u=a.y,d=s.y,f=i.y,h=o<c?o<l?o:l:c<l?c:l,p=u<d?u<f?u:f:d<f?d:f,b=o>c?o>l?o:l:c>l?c:l,m=u>d?u>f?u:f:d>f?d:f,x=j0(h,p,t,e,r),P=j0(b,m,t,e,r);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=x&&v&&v.z<=P;){if(S.x>=h&&S.x<=b&&S.y>=p&&S.y<=m&&S!==a&&S!==i&&di(o,u,c,d,l,f,S.x,S.y)&&Be(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=h&&v.x<=b&&v.y>=p&&v.y<=m&&v!==a&&v!==i&&di(o,u,c,d,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=h&&S.x<=b&&S.y>=p&&S.y<=m&&S!==a&&S!==i&&di(o,u,c,d,l,f,S.x,S.y)&&Be(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=P;){if(v.x>=h&&v.x<=b&&v.y>=p&&v.y<=m&&v!==a&&v!==i&&di(o,u,c,d,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vx(n,t,e){let r=n;do{const a=r.prev,s=r.next.next;!pl(a,s)&&Jh(a,r,r.next,s)&&qo(a,s)&&qo(s,a)&&(t.push(a.i/e|0),t.push(r.i/e|0),t.push(s.i/e|0),Go(r),Go(r.next),r=n=s),r=r.next}while(r!==n);return Ns(r)}function qx(n,t,e,r,a,s){let i=n;do{let o=i.next.next;for(;o!==i.prev;){if(i.i!==o.i&&Ex(i,o)){let c=Uh(i,o);i=Ns(i,i.next),c=Ns(c,c.next),Vo(i,t,e,r,a,s,0),Vo(c,t,e,r,a,s,0);return}o=o.next}i=i.next}while(i!==n)}function Gx(n,t,e,r){const a=[];let s,i,o,c,l;for(s=0,i=t.length;s<i;s++)o=t[s]*r,c=s<i-1?t[s+1]*r:n.length,l=Ah(n,o,c,r,!1),l===l.next&&(l.steiner=!0),a.push(Fx(l));for(a.sort(Rx),s=0;s<a.length;s++)e=Dx(a[s],e);return e}function Rx(n,t){return n.x-t.x}function Dx(n,t){const e=Ax(n,t);if(!e)return t;const r=Uh(e,n);return Ns(r,r.next),Ns(e,e.next)}function Ax(n,t){let e=t,r=-1/0,a;const s=n.x,i=n.y;do{if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===s))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0,d;e=a;do s>=e.x&&e.x>=c&&s!==e.x&&di(i<l?s:r,i,c,l,i<l?r:s,i,e.x,e.y)&&(d=Math.abs(i-e.y)/(s-e.x),qo(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Jx(a,e)))&&(a=e,u=d)),e=e.next;while(e!==o);return a}function Jx(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function Ux(n,t,e,r){let a=n;do a.z===0&&(a.z=j0(a.x,a.y,t,e,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,Zx(a)}function Zx(n){let t,e,r,a,s,i,o,c,l=1;do{for(e=n,n=null,s=null,i=0;e;){for(i++,r=e,o=0,t=0;t<l&&(o++,r=r.nextZ,!!r);t++);for(c=l;o>0||c>0&&r;)o!==0&&(c===0||!r||e.z<=r.z)?(a=e,e=e.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:n=a,a.prevZ=s,s=a;e=r}s.nextZ=null,l*=2}while(i>1);return n}function j0(n,t,e,r,a){return n=(n-e)*a|0,t=(t-r)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function di(n,t,e,r,a,s,i,o){return(a-i)*(t-o)>=(n-i)*(s-o)&&(n-i)*(r-o)>=(e-i)*(t-o)&&(e-i)*(s-o)>=(a-i)*(r-o)}function Ex(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ix(n,t)&&(qo(n,t)&&qo(t,n)&&Cx(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||pl(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pl(n,t){return n.x===t.x&&n.y===t.y}function Jh(n,t,e,r){const a=jc(Be(n,t,e)),s=jc(Be(n,t,r)),i=jc(Be(e,r,n)),o=jc(Be(e,r,t));return!!(a!==s&&i!==o||a===0&&wc(n,e,t)||s===0&&wc(n,r,t)||i===0&&wc(e,n,r)||o===0&&wc(e,t,r))}function wc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jc(n){return n>0?1:n<0?-1:0}function Ix(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qo(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function Cx(n,t){let e=n,r=!1;const a=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==n);return r}function Uh(n,t){const e=new T0(n.i,n.x,n.y),r=new T0(t.i,t.x,t.y),a=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=a,a.prev=e,r.next=e,e.prev=r,s.next=r,r.prev=s,r}function Jf(n,t,e,r){const a=new T0(n,t,e);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Go(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function T0(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yx(n,t,e,r){let a=0;for(let s=t,i=e-r;s<e;s+=r)a+=(n[i]-n[s])*(n[s+1]+n[i+1]),i=s;return a}class Sa{static area(t){const e=t.length;let r=0;for(let a=e-1,s=0;s<e;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Sa.area(t)<0}static triangulateShape(t,e){const r=[],a=[],s=[];Uf(t),Zf(r,t);let i=t.length;e.forEach(Uf);for(let c=0;c<e.length;c++)a.push(i),i+=e[c].length,Zf(r,e[c]);const o=Xx.triangulate(r,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function Uf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Zf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class kn extends Ft{constructor(t=new Fe([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const r=this,a=[],s=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];i(l)}this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function i(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:Bx;let S,v=!1,T,j,M,W;x&&(S=x.getSpacedPoints(u),v=!0,f=!1,T=x.computeFrenetFrames(u,!1),j=new N,M=new N,W=new N),f||(m=0,h=0,p=0,b=0);const y=o.extractPoints(l);let w=y.shape;const g=y.holes;if(!Sa.isClockWise(w)){w=w.reverse();for(let X=0,D=g.length;X<D;X++){const z=g[X];Sa.isClockWise(z)&&(g[X]=z.reverse())}}const q=Sa.triangulateShape(w,g),J=w;for(let X=0,D=g.length;X<D;X++){const z=g[X];w=w.concat(z)}function R(X,D,z){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(D,z)}const A=w.length,U=q.length;function G(X,D,z){let Mt,ht,Wt;const wt=X.x-D.x,It=X.y-D.y,Ot=z.x-X.x,k=z.y-X.y,H=wt*wt+It*It,Y=wt*k-It*Ot;if(Math.abs(Y)>Number.EPSILON){const it=Math.sqrt(H),mt=Math.sqrt(Ot*Ot+k*k),ot=D.x-It/it,Lt=D.y+wt/it,Ht=z.x-k/mt,Nt=z.y+Ot/mt,te=((Ht-ot)*k-(Nt-Lt)*Ot)/(wt*k-It*Ot);Mt=ot+wt*te-X.x,ht=Lt+It*te-X.y;const St=Mt*Mt+ht*ht;if(St<=2)return new et(Mt,ht);Wt=Math.sqrt(St/2)}else{let it=!1;wt>Number.EPSILON?Ot>Number.EPSILON&&(it=!0):wt<-Number.EPSILON?Ot<-Number.EPSILON&&(it=!0):Math.sign(It)===Math.sign(k)&&(it=!0),it?(Mt=-It,ht=wt,Wt=Math.sqrt(H)):(Mt=wt,ht=It,Wt=Math.sqrt(H/2))}return new et(Mt/Wt,ht/Wt)}const B=[];for(let X=0,D=J.length,z=D-1,Mt=X+1;X<D;X++,z++,Mt++)z===D&&(z=0),Mt===D&&(Mt=0),B[X]=G(J[X],J[z],J[Mt]);const ut=[];let _,Q=B.concat();for(let X=0,D=g.length;X<D;X++){const z=g[X];_=[];for(let Mt=0,ht=z.length,Wt=ht-1,wt=Mt+1;Mt<ht;Mt++,Wt++,wt++)Wt===ht&&(Wt=0),wt===ht&&(wt=0),_[Mt]=G(z[Mt],z[Wt],z[wt]);ut.push(_),Q=Q.concat(_)}for(let X=0;X<m;X++){const D=X/m,z=h*Math.cos(D*Math.PI/2),Mt=p*Math.sin(D*Math.PI/2)+b;for(let ht=0,Wt=J.length;ht<Wt;ht++){const wt=R(J[ht],B[ht],Mt);ft(wt.x,wt.y,-z)}for(let ht=0,Wt=g.length;ht<Wt;ht++){const wt=g[ht];_=ut[ht];for(let It=0,Ot=wt.length;It<Ot;It++){const k=R(wt[It],_[It],Mt);ft(k.x,k.y,-z)}}}const nt=p+b;for(let X=0;X<A;X++){const D=f?R(w[X],Q[X],nt):w[X];v?(M.copy(T.normals[0]).multiplyScalar(D.x),j.copy(T.binormals[0]).multiplyScalar(D.y),W.copy(S[0]).add(M).add(j),ft(W.x,W.y,W.z)):ft(D.x,D.y,0)}for(let X=1;X<=u;X++)for(let D=0;D<A;D++){const z=f?R(w[D],Q[D],nt):w[D];v?(M.copy(T.normals[X]).multiplyScalar(z.x),j.copy(T.binormals[X]).multiplyScalar(z.y),W.copy(S[X]).add(M).add(j),ft(W.x,W.y,W.z)):ft(z.x,z.y,d/u*X)}for(let X=m-1;X>=0;X--){const D=X/m,z=h*Math.cos(D*Math.PI/2),Mt=p*Math.sin(D*Math.PI/2)+b;for(let ht=0,Wt=J.length;ht<Wt;ht++){const wt=R(J[ht],B[ht],Mt);ft(wt.x,wt.y,d+z)}for(let ht=0,Wt=g.length;ht<Wt;ht++){const wt=g[ht];_=ut[ht];for(let It=0,Ot=wt.length;It<Ot;It++){const k=R(wt[It],_[It],Mt);v?ft(k.x,k.y+S[u-1].y,S[u-1].x+z):ft(k.x,k.y,d+z)}}}E(),st();function E(){const X=a.length/3;if(f){let D=0,z=A*D;for(let Mt=0;Mt<U;Mt++){const ht=q[Mt];dt(ht[2]+z,ht[1]+z,ht[0]+z)}D=u+m*2,z=A*D;for(let Mt=0;Mt<U;Mt++){const ht=q[Mt];dt(ht[0]+z,ht[1]+z,ht[2]+z)}}else{for(let D=0;D<U;D++){const z=q[D];dt(z[2],z[1],z[0])}for(let D=0;D<U;D++){const z=q[D];dt(z[0]+A*u,z[1]+A*u,z[2]+A*u)}}r.addGroup(X,a.length/3-X,0)}function st(){const X=a.length/3;let D=0;yt(J,D),D+=J.length;for(let z=0,Mt=g.length;z<Mt;z++){const ht=g[z];yt(ht,D),D+=ht.length}r.addGroup(X,a.length/3-X,1)}function yt(X,D){let z=X.length;for(;--z>=0;){const Mt=z;let ht=z-1;ht<0&&(ht=X.length-1);for(let Wt=0,wt=u+m*2;Wt<wt;Wt++){const It=A*Wt,Ot=A*(Wt+1),k=D+Mt+It,H=D+ht+It,Y=D+ht+Ot,it=D+Mt+Ot;rt(k,H,Y,it)}}}function ft(X,D,z){c.push(X),c.push(D),c.push(z)}function dt(X,D,z){K(X),K(D),K(z);const Mt=a.length/3,ht=P.generateTopUV(r,a,Mt-3,Mt-2,Mt-1);pt(ht[0]),pt(ht[1]),pt(ht[2])}function rt(X,D,z,Mt){K(X),K(D),K(Mt),K(D),K(z),K(Mt);const ht=a.length/3,Wt=P.generateSideWallUV(r,a,ht-6,ht-3,ht-2,ht-1);pt(Wt[0]),pt(Wt[1]),pt(Wt[3]),pt(Wt[1]),pt(Wt[2]),pt(Wt[3])}function K(X){a.push(c[X*3+0]),a.push(c[X*3+1]),a.push(c[X*3+2])}function pt(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,r=this.parameters.options;return Kx(e,r,t)}static fromJSON(t,e){const r=[];for(let s=0,i=t.shapes.length;s<i;s++){const o=e[t.shapes[s]];r.push(o)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new _c[a.type]().fromJSON(a)),new kn(r,t.options)}}const Bx={generateTopUV:function(n,t,e,r,a){const s=t[e*3],i=t[e*3+1],o=t[r*3],c=t[r*3+1],l=t[a*3],u=t[a*3+1];return[new et(s,i),new et(o,c),new et(l,u)]},generateSideWallUV:function(n,t,e,r,a,s){const i=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[a*3],h=t[a*3+1],p=t[a*3+2],b=t[s*3],m=t[s*3+1],x=t[s*3+2];return Math.abs(o-u)<Math.abs(i-l)?[new et(i,1-c),new et(l,1-d),new et(f,1-p),new et(b,1-x)]:[new et(o,1-c),new et(u,1-d),new et(h,1-p),new et(m,1-x)]}};function Kx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let r=0,a=n.length;r<a;r++){const s=n[r];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xl extends hl{constructor(t=1,e=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xl(t.radius,t.detail)}}class ml extends hl{constructor(t=1,e=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class De extends Ft{constructor(t=1,e=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:a};const s=t/2,i=e/2,o=Math.floor(r),c=Math.floor(a),l=o+1,u=c+1,d=t/o,f=e/c,h=[],p=[],b=[],m=[];for(let x=0;x<u;x++){const P=x*f-i;for(let S=0;S<l;S++){const v=S*d-s;p.push(v,-P,0),b.push(0,0,1),m.push(S/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let P=0;P<o;P++){const S=P+l*x,v=P+l*(x+1),T=P+1+l*(x+1),j=P+1+l*x;h.push(S,v,j),h.push(v,T,j)}this.setIndex(h),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}class rd extends Ft{constructor(t=.5,e=1,r=32,a=1,s=0,i=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:i},r=Math.max(3,r),a=Math.max(1,a);const o=[],c=[],l=[],u=[];let d=t;const f=(e-t)/a,h=new N,p=new et;for(let b=0;b<=a;b++){for(let m=0;m<=r;m++){const x=s+m/r*i;h.x=d*Math.cos(x),h.y=d*Math.sin(x),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let b=0;b<a;b++){const m=b*(r+1);for(let x=0;x<r;x++){const P=x+m,S=P,v=P+r+1,T=P+r+2,j=P+1;o.push(S,v,j),o.push(v,T,j)}}this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ls extends Ft{constructor(t=new Fe([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const r=[],a=[],s=[],i=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(s,3)),this.setAttribute("uv",new xt(i,2));function l(u){const d=a.length/3,f=u.extractPoints(e);let h=f.shape;const p=f.holes;Sa.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,x=p.length;m<x;m++){const P=p[m];Sa.isClockWise(P)===!0&&(p[m]=P.reverse())}const b=Sa.triangulateShape(h,p);for(let m=0,x=p.length;m<x;m++){const P=p[m];h=h.concat(P)}for(let m=0,x=h.length;m<x;m++){const P=h[m];a.push(P.x,P.y,0),s.push(0,0,1),i.push(P.x,P.y)}for(let m=0,x=b.length;m<x;m++){const P=b[m],S=P[0]+d,v=P[1]+d,T=P[2]+d;r.push(S,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Qx(e,t)}static fromJSON(t,e){const r=[];for(let a=0,s=t.shapes.length;a<s;a++){const i=e[t.shapes[a]];r.push(i)}return new Ls(r,t.curveSegments)}}function Qx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,r=n.length;e<r;e++){const a=n[e];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t}class Et extends Ft{constructor(t=1,e=32,r=16,a=0,s=Math.PI*2,i=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:r,phiStart:a,phiLength:s,thetaStart:i,thetaLength:o},e=Math.max(3,Math.floor(e)),r=Math.max(2,Math.floor(r));const c=Math.min(i+o,Math.PI);let l=0;const u=[],d=new N,f=new N,h=[],p=[],b=[],m=[];for(let x=0;x<=r;x++){const P=[],S=x/r;let v=0;x===0&&i===0?v=.5/e:x===r&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const j=T/e;d.x=-t*Math.cos(a+j*s)*Math.sin(i+S*o),d.y=t*Math.cos(i+S*o),d.z=t*Math.sin(a+j*s)*Math.sin(i+S*o),p.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),m.push(j+v,1-S),P.push(l++)}u.push(P)}for(let x=0;x<r;x++)for(let P=0;P<e;P++){const S=u[x][P+1],v=u[x][P],T=u[x+1][P],j=u[x+1][P+1];(x!==0||i>0)&&h.push(S,v,j),(x!==r-1||c<Math.PI)&&h.push(v,T,j)}this.setIndex(h),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(b,3)),this.setAttribute("uv",new xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fe extends Ft{constructor(t=1,e=.4,r=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:r,tubularSegments:a,arc:s},r=Math.floor(r),a=Math.floor(a);const i=[],o=[],c=[],l=[],u=new N,d=new N,f=new N;for(let h=0;h<=r;h++)for(let p=0;p<=a;p++){const b=p/a*s,m=h/r*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/a),l.push(h/r)}for(let h=1;h<=r;h++)for(let p=1;p<=a;p++){const b=(a+1)*h+p-1,m=(a+1)*(h-1)+p-1,x=(a+1)*(h-1)+p,P=(a+1)*h+p;i.push(b,m,P),i.push(m,x,P)}this.setIndex(i),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ze extends Ft{constructor(t=new Rh(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:r,radialSegments:a,closed:s};const i=t.computeFrenetFrames(e,s);this.tangents=i.tangents,this.normals=i.normals,this.binormals=i.binormals;const o=new N,c=new N,l=new et;let u=new N;const d=[],f=[],h=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(h,2));function b(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),P(),x()}function m(S){u=t.getPointAt(S/e,u);const v=i.normals[S],T=i.binormals[S];for(let j=0;j<=a;j++){const M=j/a*Math.PI*2,W=Math.sin(M),y=-Math.cos(M);c.x=y*v.x+W*T.x,c.y=y*v.y+W*T.y,c.z=y*v.z+W*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+r*c.x,o.y=u.y+r*c.y,o.z=u.z+r*c.z,d.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=e;S++)for(let v=1;v<=a;v++){const T=(a+1)*(S-1)+(v-1),j=(a+1)*S+(v-1),M=(a+1)*S+v,W=(a+1)*(S-1)+v;p.push(T,j,W),p.push(j,M,W)}}function P(){for(let S=0;S<=e;S++)for(let v=0;v<=a;v++)l.x=S/e,l.y=v/a,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ze(new _c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _x extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends $a{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ne extends lt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $x extends $a{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=A0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tm extends $a{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class em extends $a{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ff={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class nm{constructor(t,e,r){const a=this;let s=!1,i=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,i,o),s=!0},this.itemEnd=function(u){i++,a.onProgress!==void 0&&a.onProgress(u,i,o),i===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null}}}const rm=new nm;class ad{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const r=this;return new Promise(function(a,s){r.load(t,a,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ad.DEFAULT_MATERIAL_NAME="__DEFAULT";class am extends ad{constructor(t){super(t)}load(t,e,r,a){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,i=Ff.get(t);if(i!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(i),s.manager.itemEnd(t)},0),i;const o=ko("img");function c(){u(),Ff.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(d){u(),a&&a(d),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Zh extends ad{constructor(t){super(t)}load(t,e,r,a){const s=new zn,i=new am(this.manager);return i.setCrossOrigin(this.crossOrigin),i.setPath(this.path),i.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},r,a),s}}class bl extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sm extends bl{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ou=new xe,Ef=new N,If=new N;class sd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $0,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,r=this.matrix;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),If.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(If),e.updateMatrixWorld(),ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class im extends sd{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,r=Hi*2*t.angle*this.focus,a=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(r!==e.fov||a!==e.aspect||s!==e.far)&&(e.fov=r,e.aspect=a,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class id extends bl{constructor(t,e,r=0,a=Math.PI/3,s=0,i=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=r,this.angle=a,this.penumbra=s,this.decay=i,this.map=null,this.shadow=new im}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Cf=new xe,io=new N,cu=new N;class om extends sd{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Oe(2,1,1,1),new Oe(0,1,1,1),new Oe(3,1,1,1),new Oe(1,1,1,1),new Oe(3,0,1,1),new Oe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const r=this.camera,a=this.matrix,s=t.distance||r.far;s!==r.far&&(r.far=s,r.updateProjectionMatrix()),io.setFromMatrixPosition(t.matrixWorld),r.position.copy(io),cu.copy(r.position),cu.add(this._cubeDirections[e]),r.up.copy(this._cubeUps[e]),r.lookAt(cu),r.updateMatrixWorld(),a.makeTranslation(-io.x,-io.y,-io.z),Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf)}}class gn extends bl{constructor(t,e,r=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class od extends zh{constructor(t=-1,e=1,r=1,a=-1,s=.1,i=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=a,this.near=s,this.far=i,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,a,s,i){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=a,this.view.width=s,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=r-t,i=r+t,o=a+e,c=a-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,i=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,i,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cm extends sd{constructor(){super(new od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lm extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new cm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class um extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yf(){return performance.now()}const Bf=new xe;class dm{constructor(t,e,r=0,a=1/0){this.ray=new fl(t,e),this.near=r,this.far=a,this.camera=null,this.layers=new Q0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(t,e=!0,r=[]){return M0(t,this,r,e),r.sort(Kf),r}intersectObjects(t,e=!0,r=[]){for(let a=0,s=t.length;a<s;a++)M0(t[a],this,r,e);return r.sort(Kf),r}}function Kf(n,t){return n.distance-t.distance}function M0(n,t,e,r){let a=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(a=!1),a===!0&&r===!0){const s=n.children;for(let i=0,o=s.length;i<o;i++)M0(s[i],t,e,!0)}}function Qf(n,t,e,r){const a=fm(r);switch(e){case bh:return n*t;case Ph:return n*t;case Sh:return n*t*2;case E0:return n*t/a.components*a.byteLength;case I0:return n*t/a.components*a.byteLength;case yh:return n*t*2/a.components*a.byteLength;case C0:return n*t*2/a.components*a.byteLength;case vh:return n*t*3/a.components*a.byteLength;case Xr:return n*t*4/a.components*a.byteLength;case Y0:return n*t*4/a.components*a.byteLength;case Vc:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ku:case _u:return Math.max(n,16)*Math.max(t,8)/4;case Bu:case Qu:return Math.max(n,8)*Math.max(t,8)/2;case $u:case t0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case e0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case n0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case r0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case a0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case s0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case i0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case o0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case c0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case l0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case u0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case d0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case f0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case h0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case p0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case x0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case m0:case b0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wh:case v0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case P0:case S0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(n){switch(n){case wa:case ph:return{byteLength:1,components:1};case Xo:case xh:case va:return{byteLength:2,components:1};case Z0:case F0:return{byteLength:2,components:4};case Ya:case U0:case Fr:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:D0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=D0);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Eh(){let n=null,t=!1,e=null,r=null;function a(s,i){e(s,i),r=n.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(a),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function hm(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){const p=d[f],b=d[h];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,d[f]=b)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){const b=d[h];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function i(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:i}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,n3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s3=`uniform bool receiveShadow;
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
#endif`,i3=`#ifdef USE_ENVMAP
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
#endif`,o3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d3=`PhysicalMaterial material;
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
#endif`,f3=`struct PhysicalMaterial {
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
}`,h3=`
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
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
#endif`,x3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j3=`#if defined( USE_POINTS_UV )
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
#endif`,T3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O3=`#ifdef USE_MORPHTARGETS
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
#endif`,N3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q3=`#ifdef USE_NORMALMAP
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
#endif`,G3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_3=`float getShadowMask() {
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
}`,$3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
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
}`,Sb=`#if DEPTH_PACKING == 3200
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
}`,yb=`#define DISTANCE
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
}`,wb=`#define DISTANCE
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,gb=`#include <common>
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,kb=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Vb=`#define PHONG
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
}`,qb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Ab=`#define TOON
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
}`,Jb=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Zb=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:pm,alphahash_pars_fragment:xm,alphamap_fragment:mm,alphamap_pars_fragment:bm,alphatest_fragment:vm,alphatest_pars_fragment:Pm,aomap_fragment:Sm,aomap_pars_fragment:ym,batching_pars_vertex:wm,batching_vertex:jm,begin_vertex:Tm,beginnormal_vertex:Mm,bsdfs:Wm,iridescence_fragment:gm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Xm,color_fragment:km,color_pars_fragment:Lm,color_pars_vertex:Vm,color_vertex:qm,common:Gm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Am,displacementmap_vertex:Jm,emissivemap_fragment:Um,emissivemap_pars_fragment:Zm,colorspace_fragment:Fm,colorspace_pars_fragment:Em,envmap_fragment:Im,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Ym,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:i3,envmap_vertex:Km,fog_vertex:Qm,fog_pars_vertex:_m,fog_fragment:$m,fog_pars_fragment:t3,gradientmap_pars_fragment:e3,lightmap_pars_fragment:n3,lights_lambert_fragment:r3,lights_lambert_pars_fragment:a3,lights_pars_begin:s3,lights_toon_fragment:o3,lights_toon_pars_fragment:c3,lights_phong_fragment:l3,lights_phong_pars_fragment:u3,lights_physical_fragment:d3,lights_physical_pars_fragment:f3,lights_fragment_begin:h3,lights_fragment_maps:p3,lights_fragment_end:x3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:b3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:P3,map_fragment:S3,map_pars_fragment:y3,map_particle_fragment:w3,map_particle_pars_fragment:j3,metalnessmap_fragment:T3,metalnessmap_pars_fragment:M3,morphinstance_vertex:W3,morphcolor_vertex:g3,morphnormal_vertex:H3,morphtarget_pars_vertex:O3,morphtarget_vertex:N3,normal_fragment_begin:z3,normal_fragment_maps:X3,normal_pars_fragment:k3,normal_pars_vertex:L3,normal_vertex:V3,normalmap_pars_fragment:q3,clearcoat_normal_fragment_begin:G3,clearcoat_normal_fragment_maps:R3,clearcoat_pars_fragment:D3,iridescence_pars_fragment:A3,opaque_fragment:J3,packing:U3,premultiplied_alpha_fragment:Z3,project_vertex:F3,dithering_fragment:E3,dithering_pars_fragment:I3,roughnessmap_fragment:C3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:B3,shadowmap_pars_vertex:K3,shadowmap_vertex:Q3,shadowmask_pars_fragment:_3,skinbase_vertex:$3,skinning_pars_vertex:tb,skinning_vertex:eb,skinnormal_vertex:nb,specularmap_fragment:rb,specularmap_pars_fragment:ab,tonemapping_fragment:sb,tonemapping_pars_fragment:ib,transmission_fragment:ob,transmission_pars_fragment:cb,uv_pars_fragment:lb,uv_pars_vertex:ub,uv_vertex:db,worldpos_vertex:fb,background_vert:hb,background_frag:pb,backgroundCube_vert:xb,backgroundCube_frag:mb,cube_vert:bb,cube_frag:vb,depth_vert:Pb,depth_frag:Sb,distanceRGBA_vert:yb,distanceRGBA_frag:wb,equirect_vert:jb,equirect_frag:Tb,linedashed_vert:Mb,linedashed_frag:Wb,meshbasic_vert:gb,meshbasic_frag:Hb,meshlambert_vert:Ob,meshlambert_frag:Nb,meshmatcap_vert:zb,meshmatcap_frag:Xb,meshnormal_vert:kb,meshnormal_frag:Lb,meshphong_vert:Vb,meshphong_frag:qb,meshphysical_vert:Gb,meshphysical_frag:Rb,meshtoon_vert:Db,meshtoon_frag:Ab,points_vert:Jb,points_frag:Ub,shadow_vert:Zb,shadow_frag:Fb,sprite_vert:Eb,sprite_frag:Ib},kt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ar={basic:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new At(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Un([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Un([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new At(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Un([kt.points,kt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Un([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Un([kt.common,kt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Un([kt.sprite,kt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Un([kt.common,kt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Un([kt.lights,kt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ar.physical={uniforms:Un([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Tc={r:0,b:0,g:0},fs=new $n,Cb=new xe;function Yb(n,t,e,r,a,s,i){const o=new At(0);let c=s===!0?0:1,l,u,d=null,f=0,h=null;function p(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function b(S){let v=!1;const T=p(S);T===null?x(o,c):T&&T.isColor&&(x(T,1),v=!0);const j=n.xr.getEnvironmentBlendMode();j==="additive"?r.buffers.color.setClear(0,0,0,1,i):j==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,i),(n.autoClear||v)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,v){const T=p(v);T&&(T.isCubeTexture||T.mapping===dl)?(u===void 0&&(u=new L(new Gt(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Oi(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(j,M,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),fs.copy(v.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(fs)),u.material.toneMapped=Me.getTransfer(T.colorSpace)!==Xe,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new L(new De(2,2),new Ue({name:"BackgroundMaterial",uniforms:Oi(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:Ca,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Me.getTransfer(T.colorSpace)!==Xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,v){S.getRGB(Tc,Nh(n)),r.buffers.color.setClear(Tc.r,Tc.g,Tc.b,v,i)}function P(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),c=v,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,x(o,c)},render:b,addToRenderList:m,dispose:P}}function Bb(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},a=f(null);let s=a,i=!1;function o(w,g,V,q,J){let R=!1;const A=d(q,V,g);s!==A&&(s=A,l(s.object)),R=h(w,q,V,J),R&&p(w,q,V,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(R||i)&&(i=!1,v(w,g,V,q),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function d(w,g,V){const q=V.wireframe===!0;let J=r[w.id];J===void 0&&(J={},r[w.id]=J);let R=J[g.id];R===void 0&&(R={},J[g.id]=R);let A=R[q];return A===void 0&&(A=f(c()),R[q]=A),A}function f(w){const g=[],V=[],q=[];for(let J=0;J<e;J++)g[J]=0,V[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:V,attributeDivisors:q,object:w,attributes:{},index:null}}function h(w,g,V,q){const J=s.attributes,R=g.attributes;let A=0;const U=V.getAttributes();for(const G in U)if(U[G].location>=0){const ut=J[G];let _=R[G];if(_===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(_=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(_=w.instanceColor)),ut===void 0||ut.attribute!==_||_&&ut.data!==_.data)return!0;A++}return s.attributesNum!==A||s.index!==q}function p(w,g,V,q){const J={},R=g.attributes;let A=0;const U=V.getAttributes();for(const G in U)if(U[G].location>=0){let ut=R[G];ut===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor));const _={};_.attribute=ut,ut&&ut.data&&(_.data=ut.data),J[G]=_,A++}s.attributes=J,s.attributesNum=A,s.index=q}function b(){const w=s.newAttributes;for(let g=0,V=w.length;g<V;g++)w[g]=0}function m(w){x(w,0)}function x(w,g){const V=s.newAttributes,q=s.enabledAttributes,J=s.attributeDivisors;V[w]=1,q[w]===0&&(n.enableVertexAttribArray(w),q[w]=1),J[w]!==g&&(n.vertexAttribDivisor(w,g),J[w]=g)}function P(){const w=s.newAttributes,g=s.enabledAttributes;for(let V=0,q=g.length;V<q;V++)g[V]!==w[V]&&(n.disableVertexAttribArray(V),g[V]=0)}function S(w,g,V,q,J,R,A){A===!0?n.vertexAttribIPointer(w,g,V,J,R):n.vertexAttribPointer(w,g,V,q,J,R)}function v(w,g,V,q){b();const J=q.attributes,R=V.getAttributes(),A=g.defaultAttributeValues;for(const U in R){const G=R[U];if(G.location>=0){let B=J[U];if(B===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){const ut=B.normalized,_=B.itemSize,Q=t.get(B);if(Q===void 0)continue;const nt=Q.buffer,E=Q.type,st=Q.bytesPerElement,yt=E===n.INT||E===n.UNSIGNED_INT||B.gpuType===U0;if(B.isInterleavedBufferAttribute){const ft=B.data,dt=ft.stride,rt=B.offset;if(ft.isInstancedInterleavedBuffer){for(let K=0;K<G.locationSize;K++)x(G.location+K,ft.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let K=0;K<G.locationSize;K++)m(G.location+K);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let K=0;K<G.locationSize;K++)S(G.location+K,_/G.locationSize,E,ut,dt*st,(rt+_/G.locationSize*K)*st,yt)}else{if(B.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)x(G.location+ft,B.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ft=0;ft<G.locationSize;ft++)m(G.location+ft);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let ft=0;ft<G.locationSize;ft++)S(G.location+ft,_/G.locationSize,E,ut,_*st,_/G.locationSize*ft*st,yt)}}else if(A!==void 0){const ut=A[U];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(G.location,ut);break;case 3:n.vertexAttrib3fv(G.location,ut);break;case 4:n.vertexAttrib4fv(G.location,ut);break;default:n.vertexAttrib1fv(G.location,ut)}}}}P()}function T(){W();for(const w in r){const g=r[w];for(const V in g){const q=g[V];for(const J in q)u(q[J].object),delete q[J];delete g[V]}delete r[w]}}function j(w){if(r[w.id]===void 0)return;const g=r[w.id];for(const V in g){const q=g[V];for(const J in q)u(q[J].object),delete q[J];delete g[V]}delete r[w.id]}function M(w){for(const g in r){const V=r[g];if(V[w.id]===void 0)continue;const q=V[w.id];for(const J in q)u(q[J].object),delete q[J];delete V[w.id]}}function W(){y(),i=!0,s!==a&&(s=a,l(s.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:W,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:j,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:m,disableUnusedAttributes:P}}function Kb(n,t,e){let r;function a(l){r=l}function s(l,u){n.drawArrays(r,l,u),e.update(u,r,1)}function i(l,u,d){d!==0&&(n.drawArraysInstanced(r,l,u,d),e.update(u,r,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,d);let h=0;for(let p=0;p<d;p++)h+=u[p];e.update(h,r,1)}function c(l,u,d,f){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)i(l[p],u[p],f[p]);else{h.multiDrawArraysInstancedWEBGL(r,l,0,u,0,f,0,d);let p=0;for(let b=0;b<d;b++)p+=u[b]*f[b];e.update(p,r,1)}}this.setMode=a,this.render=s,this.renderInstances=i,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Qb(n,t,e,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function i(M){return!(M!==Xr&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const W=M===va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==wa&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Fr&&!W)}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),P=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,j=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:i,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:P,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:j}}function _b(n){const t=this;let e=null,r=0,a=!1,s=!1;const i=new ms,o=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||r!==0||a;return a=f,r=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,x=n.get(d);if(!a||p===null||p.length===0||s&&!m)s?u(null):l();else{const P=s?0:r,S=P*4;let v=x.clippingState||null;c.value=v,v=u(p,f,S,h);for(let T=0;T!==S;++T)v[T]=e[T];x.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=P}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(d,f,h,p){const b=d!==null?d.length:0;let m=null;if(b!==0){if(m=c.value,p!==!0||m===null){const x=h+b*4,P=f.matrixWorldInverse;o.getNormalMatrix(P),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,v=h;S!==b;++S,v+=4)i.copy(d[S]).applyMatrix4(P,o),i.normal.toArray(m,v),m[v+3]=i.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function $b(n){let t=new WeakMap;function e(i,o){return o===Cc?i.mapping=ji:o===Cu&&(i.mapping=Ti),i}function r(i){if(i&&i.isTexture){const o=i.mapping;if(o===Cc||o===Cu)if(t.has(i)){const c=t.get(i).texture;return e(c,i.mapping)}else{const c=i.image;if(c&&c.height>0){const l=new px(c.height);return l.fromEquirectangularTexture(n,i),t.set(i,l),i.addEventListener("dispose",a),e(l.texture,i.mapping)}else return null}}return i}function a(i){const o=i.target;o.removeEventListener("dispose",a);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:r,dispose:s}}const fi=4,_f=[.125,.215,.35,.446,.526,.582],Ps=20,lu=new od,$f=new At;let uu=null,du=0,fu=0,hu=!1;const bs=(1+Math.sqrt(5))/2,ei=1/bs,t1=[new N(-bs,ei,0),new N(bs,ei,0),new N(-ei,0,bs),new N(ei,0,bs),new N(0,bs,-ei),new N(0,bs,ei),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class W0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,a=100){uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,r,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=hu,t.scissorTest=!1,Mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:pr,minFilter:pr,generateMipmaps:!1,type:va,format:Xr,colorSpace:gi,depthBuffer:!1},a=e1(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e1(t,e,r);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t4(s)),this._blurMaterial=e4(s,t,e)}return a}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,lu)}_sceneToCubeUV(t,e,r,a){const o=new Kn(90,1,e,r),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($f),u.toneMapping=Za,u.autoClear=!1;const h=new tn({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),p=new L(new Gt,h);let b=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,b=!0):(h.color.copy($f),b=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(o.up.set(0,c[x],0),o.lookAt(l[x],0,0)):P===1?(o.up.set(0,0,c[x]),o.lookAt(0,l[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,l[x]));const S=this._cubeSize;Mc(a,P*S,x>2?S:0,S,S),u.setRenderTarget(a),b&&u.render(p,o),u.render(t,o)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){const r=this._renderer,a=t.mapping===ji||t.mapping===Ti;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=r1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n1());const s=a?this._cubemapMaterial:this._equirectMaterial,i=new L(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Mc(e,0,0,3*c,2*c),r.setRenderTarget(e),r.render(i,lu)}_applyPMREM(t){const e=this._renderer,r=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const i=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=t1[(a-s-1)%t1.length];this._blur(t,s-1,s,i,o)}e.autoClear=r}_blur(t,e,r,a,s){const i=this._pingPongRenderTarget;this._halfBlur(t,i,e,r,a,"latitudinal",s),this._halfBlur(i,t,r,r,a,"longitudinal",s)}_halfBlur(t,e,r,a,s,i,o){const c=this._renderer,l=this._blurMaterial;i!=="latitudinal"&&i!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new L(this._lodPlanes[a],l),f=l.uniforms,h=this._sizeLods[r]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ps-1),b=s/p,m=isFinite(s)?1+Math.floor(u*b):Ps;m>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);const x=[];let P=0;for(let M=0;M<Ps;++M){const W=M/b,y=Math.exp(-W*W/2);x.push(y),M===0?P+=y:M<m&&(P+=2*y)}for(let M=0;M<x.length;M++)x[M]=x[M]/P;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=i==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-r;const v=this._sizeLods[a],T=3*v*(a>S-fi?a-S+fi:0),j=4*(this._cubeSize-v);Mc(e,T,j,3*v,2*v),c.setRenderTarget(e),c.render(d,lu)}}function t4(n){const t=[],e=[],r=[];let a=n;const s=n-fi+1+_f.length;for(let i=0;i<s;i++){const o=Math.pow(2,a);e.push(o);let c=1/o;i>n-fi?c=_f[i-n+fi-1]:i===0&&(c=0),r.push(c);const l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,p=6,b=3,m=2,x=1,P=new Float32Array(b*p*h),S=new Float32Array(m*p*h),v=new Float32Array(x*p*h);for(let j=0;j<h;j++){const M=j%3*2/3-1,W=j>2?0:-1,y=[M,W,0,M+2/3,W,0,M+2/3,W+1,0,M,W,0,M+2/3,W+1,0,M,W+1,0];P.set(y,b*p*j),S.set(f,m*p*j);const w=[j,j,j,j,j,j];v.set(w,x*p*j)}const T=new Ft;T.setAttribute("position",new Se(P,b)),T.setAttribute("uv",new Se(S,m)),T.setAttribute("faceIndex",new Se(v,x)),t.push(T),a>fi&&a--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function e1(n,t,e){const r=new kr(n,t,e);return r.texture.mapping=dl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Mc(n,t,e,r,a){n.viewport.set(t,e,r,a),n.scissor.set(t,e,r,a)}function e4(n,t,e){const r=new Float32Array(Ps),a=new N(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:cd(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function n1(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function r1(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function n4(n){let t=new WeakMap,e=null;function r(o){if(o&&o.isTexture){const c=o.mapping,l=c===Cc||c===Cu,u=c===ji||c===Ti;if(l||u){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new W0(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const h=o.image;return l&&h&&h.height>0||u&&h&&a(h)?(e===null&&(e=new W0(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function a(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function i(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:i}}function r4(n){const t={};function e(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(r)}return t[r]=a,a}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){const a=e(r);return a===null&&oi("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function a4(n,t,e,r){const a={},s=new WeakMap;function i(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",i),delete a[f.id];const h=s.get(f);h&&(t.remove(h),s.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return a[f.id]===!0||(f.addEventListener("dispose",i),a[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const h in f)t.update(f[h],n.ARRAY_BUFFER)}function l(d){const f=[],h=d.index,p=d.attributes.position;let b=0;if(h!==null){const P=h.array;b=h.version;for(let S=0,v=P.length;S<v;S+=3){const T=P[S+0],j=P[S+1],M=P[S+2];f.push(T,j,j,M,M,T)}}else if(p!==void 0){const P=p.array;b=p.version;for(let S=0,v=P.length/3-1;S<v;S+=3){const T=S+0,j=S+1,M=S+2;f.push(T,j,j,M,M,T)}}else return;const m=new(Th(f)?Oh:Hh)(f,1);m.version=b;const x=s.get(d);x&&t.remove(x),s.set(d,m)}function u(d){const f=s.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function s4(n,t,e){let r;function a(f){r=f}let s,i;function o(f){s=f.type,i=f.bytesPerElement}function c(f,h){n.drawElements(r,h,s,f*i),e.update(h,r,1)}function l(f,h,p){p!==0&&(n.drawElementsInstanced(r,h,s,f*i,p),e.update(h,r,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,h,0,s,f,0,p);let m=0;for(let x=0;x<p;x++)m+=h[x];e.update(m,r,1)}function d(f,h,p,b){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)l(f[x]/i,h[x],b[x]);else{m.multiDrawElementsInstancedWEBGL(r,h,0,s,f,0,b,0,p);let x=0;for(let P=0;P<p;P++)x+=h[P]*b[P];e.update(x,r,1)}}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function i4(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,i,o){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:r}}function o4(n,t,e){const r=new WeakMap,a=new Oe;function s(i,o,c){const l=i.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=r.get(o);if(f===void 0||f.count!==d){let w=function(){W.dispose(),r.delete(o),o.removeEventListener("dispose",w)};var h=w;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],P=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),b===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,j=1;T>t.maxTextureSize&&(j=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const M=new Float32Array(T*j*4*d),W=new Wh(M,T,j,d);W.type=Fr,W.needsUpdate=!0;const y=v*4;for(let g=0;g<d;g++){const V=x[g],q=P[g],J=S[g],R=T*j*4*g;for(let A=0;A<V.count;A++){const U=A*y;p===!0&&(a.fromBufferAttribute(V,A),M[R+U+0]=a.x,M[R+U+1]=a.y,M[R+U+2]=a.z,M[R+U+3]=0),b===!0&&(a.fromBufferAttribute(q,A),M[R+U+4]=a.x,M[R+U+5]=a.y,M[R+U+6]=a.z,M[R+U+7]=0),m===!0&&(a.fromBufferAttribute(J,A),M[R+U+8]=a.x,M[R+U+9]=a.y,M[R+U+10]=a.z,M[R+U+11]=J.itemSize===4?a.w:1)}}f={count:d,texture:W,size:new et(T,j)},r.set(o,f),o.addEventListener("dispose",w)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",i.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",b),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function c4(n,t,e,r){let a=new WeakMap;function s(c){const l=r.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==l&&(t.update(d),a.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==l&&(f.update(),a.set(f,l))}return d}function i(){a=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:i}}const Ih=new zn,a1=new td(1,1),Ch=new Wh,Yh=new $2,Bh=new Xh,s1=[],i1=[],o1=new Float32Array(16),c1=new Float32Array(9),l1=new Float32Array(4);function Vi(n,t,e){const r=n[0];if(r<=0||r>0)return n;const a=t*e;let s=s1[a];if(s===void 0&&(s=new Float32Array(a),s1[a]=s),t!==0){r.toArray(s,0);for(let i=1,o=0;i!==t;++i)o+=e,n[i].toArray(s,o)}return s}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function vl(n,t){let e=i1[t];e===void 0&&(e=new Int32Array(t),i1[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function l4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function d4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function f4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function h4(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(pn(e,r))return;l1.set(r),n.uniformMatrix2fv(this.addr,!1,l1),xn(e,r)}}function p4(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(pn(e,r))return;c1.set(r),n.uniformMatrix3fv(this.addr,!1,c1),xn(e,r)}}function x4(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(pn(e,r))return;o1.set(r),n.uniformMatrix4fv(this.addr,!1,o1),xn(e,r)}}function m4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function v4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function P4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function S4(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function w4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function j4(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function T4(n,t,e){const r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(n.uniform1i(this.addr,a),r[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(a1.compareFunction=jh,s=a1):s=Ih,e.setTexture2D(t||s,a)}function M4(n,t,e){const r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(n.uniform1i(this.addr,a),r[0]=a),e.setTexture3D(t||Yh,a)}function W4(n,t,e){const r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(n.uniform1i(this.addr,a),r[0]=a),e.setTextureCube(t||Bh,a)}function g4(n,t,e){const r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(n.uniform1i(this.addr,a),r[0]=a),e.setTexture2DArray(t||Ch,a)}function H4(n){switch(n){case 5126:return l4;case 35664:return u4;case 35665:return d4;case 35666:return f4;case 35674:return h4;case 35675:return p4;case 35676:return x4;case 5124:case 35670:return m4;case 35667:case 35671:return b4;case 35668:case 35672:return v4;case 35669:case 35673:return P4;case 5125:return S4;case 36294:return y4;case 36295:return w4;case 36296:return j4;case 35678:case 36198:case 36298:case 36306:case 35682:return T4;case 35679:case 36299:case 36307:return M4;case 35680:case 36300:case 36308:case 36293:return W4;case 36289:case 36303:case 36311:case 36292:return g4}}function O4(n,t){n.uniform1fv(this.addr,t)}function N4(n,t){const e=Vi(t,this.size,2);n.uniform2fv(this.addr,e)}function z4(n,t){const e=Vi(t,this.size,3);n.uniform3fv(this.addr,e)}function X4(n,t){const e=Vi(t,this.size,4);n.uniform4fv(this.addr,e)}function k4(n,t){const e=Vi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L4(n,t){const e=Vi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function V4(n,t){const e=Vi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function q4(n,t){n.uniform1iv(this.addr,t)}function G4(n,t){n.uniform2iv(this.addr,t)}function R4(n,t){n.uniform3iv(this.addr,t)}function D4(n,t){n.uniform4iv(this.addr,t)}function A4(n,t){n.uniform1uiv(this.addr,t)}function J4(n,t){n.uniform2uiv(this.addr,t)}function U4(n,t){n.uniform3uiv(this.addr,t)}function Z4(n,t){n.uniform4uiv(this.addr,t)}function F4(n,t,e){const r=this.cache,a=t.length,s=vl(e,a);pn(r,s)||(n.uniform1iv(this.addr,s),xn(r,s));for(let i=0;i!==a;++i)e.setTexture2D(t[i]||Ih,s[i])}function E4(n,t,e){const r=this.cache,a=t.length,s=vl(e,a);pn(r,s)||(n.uniform1iv(this.addr,s),xn(r,s));for(let i=0;i!==a;++i)e.setTexture3D(t[i]||Yh,s[i])}function I4(n,t,e){const r=this.cache,a=t.length,s=vl(e,a);pn(r,s)||(n.uniform1iv(this.addr,s),xn(r,s));for(let i=0;i!==a;++i)e.setTextureCube(t[i]||Bh,s[i])}function C4(n,t,e){const r=this.cache,a=t.length,s=vl(e,a);pn(r,s)||(n.uniform1iv(this.addr,s),xn(r,s));for(let i=0;i!==a;++i)e.setTexture2DArray(t[i]||Ch,s[i])}function Y4(n){switch(n){case 5126:return O4;case 35664:return N4;case 35665:return z4;case 35666:return X4;case 35674:return k4;case 35675:return L4;case 35676:return V4;case 5124:case 35670:return q4;case 35667:case 35671:return G4;case 35668:case 35672:return R4;case 35669:case 35673:return D4;case 5125:return A4;case 36294:return J4;case 36295:return U4;case 36296:return Z4;case 35678:case 36198:case 36298:case 36306:case 35682:return F4;case 35679:case 36299:case 36307:return E4;case 35680:case 36300:case 36308:case 36293:return I4;case 36289:case 36303:case 36311:case 36292:return C4}}class B4{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=H4(e.type)}}class K4{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y4(e.type)}}class Q4{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){const a=this.seq;for(let s=0,i=a.length;s!==i;++s){const o=a[s];o.setValue(t,e[o.id],r)}}}const pu=/(\w+)(\])?(\[|\.)?/g;function u1(n,t){n.seq.push(t),n.map[t.id]=t}function _4(n,t,e){const r=n.name,a=r.length;for(pu.lastIndex=0;;){const s=pu.exec(r),i=pu.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&i+2===a){u1(e,l===void 0?new B4(o,n,t):new K4(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Q4(o),u1(e,d)),e=d}}}class Ac{constructor(t,e){this.seq=[],this.map={};const r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const s=t.getActiveUniform(e,a),i=t.getUniformLocation(e,s.name);_4(s,i,this)}}setValue(t,e,r,a){const s=this.map[e];s!==void 0&&s.setValue(t,r,a)}setOptional(t,e,r){const a=e[r];a!==void 0&&this.setValue(t,r,a)}static upload(t,e,r,a){for(let s=0,i=e.length;s!==i;++s){const o=e[s],c=r[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,a)}}static seqWithValue(t,e){const r=[];for(let a=0,s=t.length;a!==s;++a){const i=t[a];i.id in e&&r.push(i)}return r}}function d1(n,t,e){const r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}const $4=37297;let tv=0;function ev(n,t){const e=n.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let i=a;i<s;i++){const o=i+1;r.push(`${o===t?">":" "} ${o}: ${e[i]}`)}return r.join(`
`)}const f1=new ce;function nv(n){Me._getMatrix(f1,Me.workingColorSpace,n);const t=`mat3( ${f1.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Yc:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function h1(n,t,e){const r=n.getShaderParameter(t,n.COMPILE_STATUS),a=n.getShaderInfoLog(t).trim();if(r&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const i=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+ev(n.getShaderSource(t),i)}else return a}function rv(n,t){const e=nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(n,t){let e;switch(t){case ch:e="Linear";break;case lh:e="Reinhard";break;case uh:e="Cineon";break;case J0:e="ACESFilmic";break;case dh:e="AgX";break;case fh:e="Neutral";break;case m2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wc=new N;function sv(){Me.getLuminanceCoefficients(Wc);const n=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function ov(n){const t=[];for(const e in n){const r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function cv(n,t){const e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const s=n.getActiveAttrib(t,a),i=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[i]={type:s.type,location:n.getAttribLocation(t,i),locationSize:o}}return e}function So(n){return n!==""}function p1(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function x1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function g0(n){return n.replace(lv,dv)}const uv=new Map;function dv(n,t){let e=ue[t];if(e===void 0){const r=uv.get(t);if(r!==void 0)e=ue[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return g0(e)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m1(n){return n.replace(fv,hv)}function hv(n,t,e,r){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function b1(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===sa&&(t="SHADOWMAP_TYPE_VSM"),t}function xv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ji:case Ti:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ti:t="ENVMAP_MODE_REFRACTION";break}return t}function bv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case A0:t="ENVMAP_BLENDING_MULTIPLY";break;case p2:t="ENVMAP_BLENDING_MIX";break;case x2:t="ENVMAP_BLENDING_ADD";break}return t}function vv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Pv(n,t,e,r){const a=n.getContext(),s=e.defines;let i=e.vertexShader,o=e.fragmentShader;const c=pv(e),l=xv(e),u=mv(e),d=bv(e),f=vv(e),h=iv(e),p=ov(s),b=a.createProgram();let m,x,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),x.length>0&&(x+=`
`)):(m=[b1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),x=[b1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Za?"#define TONE_MAPPING":"",e.toneMapping!==Za?ue.tonemapping_pars_fragment:"",e.toneMapping!==Za?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),i=g0(i),i=p1(i,e),i=x1(i,e),o=g0(o),o=p1(o,e),o=x1(o,e),i=m1(i),o=m1(o),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const S=P+m+i,v=P+x+o,T=d1(a,a.VERTEX_SHADER,S),j=d1(a,a.FRAGMENT_SHADER,v);a.attachShader(b,T),a.attachShader(b,j),e.index0AttributeName!==void 0?a.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function M(g){if(n.debug.checkShaderErrors){const V=a.getProgramInfoLog(b).trim(),q=a.getShaderInfoLog(T).trim(),J=a.getShaderInfoLog(j).trim();let R=!0,A=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,b,T,j);else{const U=h1(a,T,"vertex"),G=h1(a,j,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+V+`
`+U+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(q===""||J==="")&&(A=!1);A&&(g.diagnostics={runnable:R,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:J,prefix:x}})}a.deleteShader(T),a.deleteShader(j),W=new Ac(a,b),y=cv(a,b)}let W;this.getUniforms=function(){return W===void 0&&M(this),W};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(b,$4)),w},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=j,this}let Sv=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,r=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(r),i=this._getShaderCacheForMaterial(t);return i.has(a)===!1&&(i.add(a),a.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){const e=this.shaderCache;let r=e.get(t);return r===void 0&&(r=new wv(t),e.set(t,r)),r}}class wv{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}}function jv(n,t,e,r,a,s,i){const o=new Q0,c=new yv,l=new Set,u=[],d=a.logarithmicDepthBuffer,f=a.vertexTextures;let h=a.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,g,V,q){const J=V.fog,R=q.geometry,A=y.isMeshStandardMaterial?V.environment:null,U=(y.isMeshStandardMaterial?e:t).get(y.envMap||A),G=U&&U.mapping===dl?U.image.height:null,B=p[y.type];y.precision!==null&&(h=a.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const ut=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,_=ut!==void 0?ut.length:0;let Q=0;R.morphAttributes.position!==void 0&&(Q=1),R.morphAttributes.normal!==void 0&&(Q=2),R.morphAttributes.color!==void 0&&(Q=3);let nt,E,st,yt;if(B){const we=Ar[B];nt=we.vertexShader,E=we.fragmentShader}else nt=y.vertexShader,E=y.fragmentShader,c.update(y),st=c.getVertexShaderID(y),yt=c.getFragmentShaderID(y);const ft=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),rt=q.isInstancedMesh===!0,K=q.isBatchedMesh===!0,pt=!!y.map,X=!!y.matcap,D=!!U,z=!!y.aoMap,Mt=!!y.lightMap,ht=!!y.bumpMap,Wt=!!y.normalMap,wt=!!y.displacementMap,It=!!y.emissiveMap,Ot=!!y.metalnessMap,k=!!y.roughnessMap,H=y.anisotropy>0,Y=y.clearcoat>0,it=y.dispersion>0,mt=y.iridescence>0,ot=y.sheen>0,Lt=y.transmission>0,Ht=H&&!!y.anisotropyMap,Nt=Y&&!!y.clearcoatMap,te=Y&&!!y.clearcoatNormalMap,St=Y&&!!y.clearcoatRoughnessMap,Vt=mt&&!!y.iridescenceMap,Yt=mt&&!!y.iridescenceThicknessMap,$t=ot&&!!y.sheenColorMap,Dt=ot&&!!y.sheenRoughnessMap,he=!!y.specularMap,ee=!!y.specularColorMap,me=!!y.specularIntensityMap,F=Lt&&!!y.transmissionMap,zt=Lt&&!!y.thicknessMap,at=!!y.gradientMap,bt=!!y.alphaMap,Rt=y.alphaTest>0,qt=!!y.alphaHash,ie=!!y.extensions;let ye=Za;y.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ye=n.toneMapping);const ln={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:E,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:K,batchingColor:K&&q._colorsTexture!==null,instancing:rt,instancingColor:rt&&q.instanceColor!==null,instancingMorph:rt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:gi,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:X,envMap:D,envMapMode:D&&U.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Mt,bumpMap:ht,normalMap:Wt,displacementMap:f&&wt,emissiveMap:It,normalMapObjectSpace:Wt&&y.normalMapType===S2,normalMapTangentSpace:Wt&&y.normalMapType===B0,metalnessMap:Ot,roughnessMap:k,anisotropy:H,anisotropyMap:Ht,clearcoat:Y,clearcoatMap:Nt,clearcoatNormalMap:te,clearcoatRoughnessMap:St,dispersion:it,iridescence:mt,iridescenceMap:Vt,iridescenceThicknessMap:Yt,sheen:ot,sheenColorMap:$t,sheenRoughnessMap:Dt,specularMap:he,specularColorMap:ee,specularIntensityMap:me,transmission:Lt,transmissionMap:F,thicknessMap:zt,gradientMap:at,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:Rt,alphaHash:qt,combine:y.combine,mapUv:pt&&b(y.map.channel),aoMapUv:z&&b(y.aoMap.channel),lightMapUv:Mt&&b(y.lightMap.channel),bumpMapUv:ht&&b(y.bumpMap.channel),normalMapUv:Wt&&b(y.normalMap.channel),displacementMapUv:wt&&b(y.displacementMap.channel),emissiveMapUv:It&&b(y.emissiveMap.channel),metalnessMapUv:Ot&&b(y.metalnessMap.channel),roughnessMapUv:k&&b(y.roughnessMap.channel),anisotropyMapUv:Ht&&b(y.anisotropyMap.channel),clearcoatMapUv:Nt&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&b(y.sheenRoughnessMap.channel),specularMapUv:he&&b(y.specularMap.channel),specularColorMapUv:ee&&b(y.specularColorMap.channel),specularIntensityMapUv:me&&b(y.specularIntensityMap.channel),transmissionMapUv:F&&b(y.transmissionMap.channel),thicknessMapUv:zt&&b(y.thicknessMap.channel),alphaMapUv:bt&&b(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Wt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!R.attributes.uv&&(pt||bt),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:dt,skinning:q.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:_,morphTextureStride:Q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Xe,decodeVideoTextureEmissive:It&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===Dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ie&&y.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&y.extensions.multiDraw===!0||K)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ln.vertexUv1s=l.has(1),ln.vertexUv2s=l.has(2),ln.vertexUv3s=l.has(3),l.clear(),ln}function x(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const g in y.defines)w.push(g),w.push(y.defines[g]);return y.isRawShaderMaterial===!1&&(P(w,y),S(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function P(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function S(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const w=p[y.type];let g;if(w){const V=Ar[w];g=Lo.clone(V.uniforms)}else g=y.uniforms;return g}function T(y,w){let g;for(let V=0,q=u.length;V<q;V++){const J=u[V];if(J.cacheKey===w){g=J,++g.usedTimes;break}}return g===void 0&&(g=new Pv(n,w,y,s),u.push(g)),g}function j(y){if(--y.usedTimes===0){const w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function M(y){c.remove(y)}function W(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:j,releaseShaderCache:M,programs:u,dispose:W}}function Tv(){let n=new WeakMap;function t(i){return n.has(i)}function e(i){let o=n.get(i);return o===void 0&&(o={},n.set(i,o)),o}function r(i){n.delete(i)}function a(i,o,c){n.get(i)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:r,update:a,dispose:s}}function Mv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function v1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function P1(){const n=[];let t=0;const e=[],r=[],a=[];function s(){t=0,e.length=0,r.length=0,a.length=0}function i(d,f,h,p,b,m){let x=n[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:h,groupOrder:p,renderOrder:d.renderOrder,z:b,group:m},n[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=h,x.groupOrder=p,x.renderOrder=d.renderOrder,x.z=b,x.group=m),t++,x}function o(d,f,h,p,b,m){const x=i(d,f,h,p,b,m);h.transmission>0?r.push(x):h.transparent===!0?a.push(x):e.push(x)}function c(d,f,h,p,b,m){const x=i(d,f,h,p,b,m);h.transmission>0?r.unshift(x):h.transparent===!0?a.unshift(x):e.unshift(x)}function l(d,f){e.length>1&&e.sort(d||Mv),r.length>1&&r.sort(f||v1),a.length>1&&a.sort(f||v1)}function u(){for(let d=t,f=n.length;d<f;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:r,transparent:a,init:s,push:o,unshift:c,finish:u,sort:l}}function Wv(){let n=new WeakMap;function t(r,a){const s=n.get(r);let i;return s===void 0?(i=new P1,n.set(r,[i])):a>=s.length?(i=new P1,s.push(i)):i=s[a],i}function e(){n=new WeakMap}return{get:t,dispose:e}}function gv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Hv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ov=0;function Nv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zv(n){const t=new gv,e=Hv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new N);const a=new N,s=new xe,i=new xe;function o(l){let u=0,d=0,f=0;for(let y=0;y<9;y++)r.probe[y].set(0,0,0);let h=0,p=0,b=0,m=0,x=0,P=0,S=0,v=0,T=0,j=0,M=0;l.sort(Nv);for(let y=0,w=l.length;y<w;y++){const g=l[y],V=g.color,q=g.intensity,J=g.distance,R=g.shadow&&g.shadow.map?g.shadow.map.texture:null;if(g.isAmbientLight)u+=V.r*q,d+=V.g*q,f+=V.b*q;else if(g.isLightProbe){for(let A=0;A<9;A++)r.probe[A].addScaledVector(g.sh.coefficients[A],q);M++}else if(g.isDirectionalLight){const A=t.get(g);if(A.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const U=g.shadow,G=e.get(g);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,r.directionalShadow[h]=G,r.directionalShadowMap[h]=R,r.directionalShadowMatrix[h]=g.shadow.matrix,P++}r.directional[h]=A,h++}else if(g.isSpotLight){const A=t.get(g);A.position.setFromMatrixPosition(g.matrixWorld),A.color.copy(V).multiplyScalar(q),A.distance=J,A.coneCos=Math.cos(g.angle),A.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),A.decay=g.decay,r.spot[b]=A;const U=g.shadow;if(g.map&&(r.spotLightMap[T]=g.map,T++,U.updateMatrices(g),g.castShadow&&j++),r.spotLightMatrix[b]=U.matrix,g.castShadow){const G=e.get(g);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,r.spotShadow[b]=G,r.spotShadowMap[b]=R,v++}b++}else if(g.isRectAreaLight){const A=t.get(g);A.color.copy(V).multiplyScalar(q),A.halfWidth.set(g.width*.5,0,0),A.halfHeight.set(0,g.height*.5,0),r.rectArea[m]=A,m++}else if(g.isPointLight){const A=t.get(g);if(A.color.copy(g.color).multiplyScalar(g.intensity),A.distance=g.distance,A.decay=g.decay,g.castShadow){const U=g.shadow,G=e.get(g);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,r.pointShadow[p]=G,r.pointShadowMap[p]=R,r.pointShadowMatrix[p]=g.shadow.matrix,S++}r.point[p]=A,p++}else if(g.isHemisphereLight){const A=t.get(g);A.skyColor.copy(g.color).multiplyScalar(q),A.groundColor.copy(g.groundColor).multiplyScalar(q),r.hemi[x]=A,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=kt.LTC_FLOAT_1,r.rectAreaLTC2=kt.LTC_FLOAT_2):(r.rectAreaLTC1=kt.LTC_HALF_1,r.rectAreaLTC2=kt.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=f;const W=r.hash;(W.directionalLength!==h||W.pointLength!==p||W.spotLength!==b||W.rectAreaLength!==m||W.hemiLength!==x||W.numDirectionalShadows!==P||W.numPointShadows!==S||W.numSpotShadows!==v||W.numSpotMaps!==T||W.numLightProbes!==M)&&(r.directional.length=h,r.spot.length=b,r.rectArea.length=m,r.point.length=p,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=v,r.spotShadowMap.length=v,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=v+T-j,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=j,r.numLightProbes=M,W.directionalLength=h,W.pointLength=p,W.spotLength=b,W.rectAreaLength=m,W.hemiLength=x,W.numDirectionalShadows=P,W.numPointShadows=S,W.numSpotShadows=v,W.numSpotMaps=T,W.numLightProbes=M,r.version=Ov++)}function c(l,u){let d=0,f=0,h=0,p=0,b=0;const m=u.matrixWorldInverse;for(let x=0,P=l.length;x<P;x++){const S=l[x];if(S.isDirectionalLight){const v=r.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),d++}else if(S.isSpotLight){const v=r.spot[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),h++}else if(S.isRectAreaLight){const v=r.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),i.identity(),s.copy(S.matrixWorld),s.premultiply(m),i.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(i),v.halfHeight.applyMatrix4(i),p++}else if(S.isPointLight){const v=r.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const v=r.hemi[b];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:r}}function S1(n){const t=new zv(n),e=[],r=[];function a(u){l.camera=u,e.length=0,r.length=0}function s(u){e.push(u)}function i(u){r.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:i}}function Xv(n){let t=new WeakMap;function e(a,s=0){const i=t.get(a);let o;return i===void 0?(o=new S1(n),t.set(a,[o])):s>=i.length?(o=new S1(n),i.push(o)):o=i[s],o}function r(){t=new WeakMap}return{get:e,dispose:r}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`;function Vv(n,t,e){let r=new $0;const a=new et,s=new et,i=new Oe,o=new tm({depthPacking:P2}),c=new em,l={},u=e.maxTextureSize,d={[Ca]:Dn,[Dn]:Ca,[Bt]:Bt},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:kv,fragmentShader:Lv}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new Ft;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new L(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let x=this.type;this.render=function(j,M,W){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||j.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),g=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ba),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const q=x!==sa&&this.type===sa,J=x===sa&&this.type!==sa;for(let R=0,A=j.length;R<A;R++){const U=j[R],G=U.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const B=G.getFrameExtents();if(a.multiply(B),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/B.x),a.x=s.x*B.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/B.y),a.y=s.y*B.y,G.mapSize.y=s.y)),G.map===null||q===!0||J===!0){const _=this.type!==sa?{minFilter:sr,magFilter:sr}:{};G.map!==null&&G.map.dispose(),G.map=new kr(a.x,a.y,_),G.map.texture.name=U.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ut=G.getViewportCount();for(let _=0;_<ut;_++){const Q=G.getViewport(_);i.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),V.viewport(i),G.updateMatrices(U,_),r=G.getFrustum(),v(M,W,G.camera,U,this.type)}G.isPointLightShadow!==!0&&this.type===sa&&P(G,W),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(y,w,g)};function P(j,M){const W=t.update(b);f.defines.VSM_SAMPLES!==j.blurSamples&&(f.defines.VSM_SAMPLES=j.blurSamples,h.defines.VSM_SAMPLES=j.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),j.mapPass===null&&(j.mapPass=new kr(a.x,a.y)),f.uniforms.shadow_pass.value=j.map.texture,f.uniforms.resolution.value=j.mapSize,f.uniforms.radius.value=j.radius,n.setRenderTarget(j.mapPass),n.clear(),n.renderBufferDirect(M,null,W,f,b,null),h.uniforms.shadow_pass.value=j.mapPass.texture,h.uniforms.resolution.value=j.mapSize,h.uniforms.radius.value=j.radius,n.setRenderTarget(j.map),n.clear(),n.renderBufferDirect(M,null,W,h,b,null)}function S(j,M,W,y){let w=null;const g=W.isPointLight===!0?j.customDistanceMaterial:j.customDepthMaterial;if(g!==void 0)w=g;else if(w=W.isPointLight===!0?c:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const V=w.uuid,q=M.uuid;let J=l[V];J===void 0&&(J={},l[V]=J);let R=J[q];R===void 0&&(R=w.clone(),J[q]=R,M.addEventListener("dispose",T)),w=R}if(w.visible=M.visible,w.wireframe=M.wireframe,y===sa?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:d[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const V=n.properties.get(w);V.light=W}return w}function v(j,M,W,y,w){if(j.visible===!1)return;if(j.layers.test(M.layers)&&(j.isMesh||j.isLine||j.isPoints)&&(j.castShadow||j.receiveShadow&&w===sa)&&(!j.frustumCulled||r.intersectsObject(j))){j.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,j.matrixWorld);const q=t.update(j),J=j.material;if(Array.isArray(J)){const R=q.groups;for(let A=0,U=R.length;A<U;A++){const G=R[A],B=J[G.materialIndex];if(B&&B.visible){const ut=S(j,B,y,w);j.onBeforeShadow(n,j,M,W,q,ut,G),n.renderBufferDirect(W,null,q,ut,j,G),j.onAfterShadow(n,j,M,W,q,ut,G)}}}else if(J.visible){const R=S(j,J,y,w);j.onBeforeShadow(n,j,M,W,q,R,null),n.renderBufferDirect(W,null,q,R,j,null),j.onAfterShadow(n,j,M,W,q,R,null)}}const V=j.children;for(let q=0,J=V.length;q<J;q++)v(V[q],M,W,y,w)}function T(j){j.target.removeEventListener("dispose",T);for(const W in l){const y=l[W],w=j.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const qv={[Au]:Ju,[Uu]:Eu,[Zu]:Iu,[wi]:Fu,[Ju]:Au,[Eu]:Uu,[Iu]:Zu,[Fu]:wi};function Gv(n,t){function e(){let F=!1;const zt=new Oe;let at=null;const bt=new Oe(0,0,0,0);return{setMask:function(Rt){at!==Rt&&!F&&(n.colorMask(Rt,Rt,Rt,Rt),at=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,qt,ie,ye,ln){ln===!0&&(Rt*=ye,qt*=ye,ie*=ye),zt.set(Rt,qt,ie,ye),bt.equals(zt)===!1&&(n.clearColor(Rt,qt,ie,ye),bt.copy(zt))},reset:function(){F=!1,at=null,bt.set(-1,0,0,0)}}}function r(){let F=!1,zt=!1,at=null,bt=null,Rt=null;return{setReversed:function(qt){if(zt!==qt){const ie=t.get("EXT_clip_control");zt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const ye=Rt;Rt=null,this.setClear(ye)}zt=qt},getReversed:function(){return zt},setTest:function(qt){qt?ft(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(qt){at!==qt&&!F&&(n.depthMask(qt),at=qt)},setFunc:function(qt){if(zt&&(qt=qv[qt]),bt!==qt){switch(qt){case Au:n.depthFunc(n.NEVER);break;case Ju:n.depthFunc(n.ALWAYS);break;case Uu:n.depthFunc(n.LESS);break;case wi:n.depthFunc(n.LEQUAL);break;case Zu:n.depthFunc(n.EQUAL);break;case Fu:n.depthFunc(n.GEQUAL);break;case Eu:n.depthFunc(n.GREATER);break;case Iu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=qt}},setLocked:function(qt){F=qt},setClear:function(qt){Rt!==qt&&(zt&&(qt=1-qt),n.clearDepth(qt),Rt=qt)},reset:function(){F=!1,at=null,bt=null,Rt=null,zt=!1}}}function a(){let F=!1,zt=null,at=null,bt=null,Rt=null,qt=null,ie=null,ye=null,ln=null;return{setTest:function(we){F||(we?ft(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(we){zt!==we&&!F&&(n.stencilMask(we),zt=we)},setFunc:function(we,In,or){(at!==we||bt!==In||Rt!==or)&&(n.stencilFunc(we,In,or),at=we,bt=In,Rt=or)},setOp:function(we,In,or){(qt!==we||ie!==In||ye!==or)&&(n.stencilOp(we,In,or),qt=we,ie=In,ye=or)},setLocked:function(we){F=we},setClear:function(we){ln!==we&&(n.clearStencil(we),ln=we)},reset:function(){F=!1,zt=null,at=null,bt=null,Rt=null,qt=null,ie=null,ye=null,ln=null}}}const s=new e,i=new r,o=new a,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,h=[],p=null,b=!1,m=null,x=null,P=null,S=null,v=null,T=null,j=null,M=new At(0,0,0),W=0,y=!1,w=null,g=null,V=null,q=null,J=null;const R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,U=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(G)[1]),A=U>=1):G.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),A=U>=2);let B=null,ut={};const _=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),nt=new Oe().fromArray(_),E=new Oe().fromArray(Q);function st(F,zt,at,bt){const Rt=new Uint8Array(4),qt=n.createTexture();n.bindTexture(F,qt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<at;ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(zt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(zt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return qt}const yt={};yt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),i.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),i.setFunc(wi),ht(!1),Wt(of),ft(n.CULL_FACE),z(ba);function ft(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function dt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function rt(F,zt){return d[F]!==zt?(n.bindFramebuffer(F,zt),d[F]=zt,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=zt),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=zt),!0):!1}function K(F,zt){let at=h,bt=!1;if(F){at=f.get(zt),at===void 0&&(at=[],f.set(zt,at));const Rt=F.textures;if(at.length!==Rt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let qt=0,ie=Rt.length;qt<ie;qt++)at[qt]=n.COLOR_ATTACHMENT0+qt;at.length=Rt.length,bt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,bt=!0);bt&&n.drawBuffers(at)}function pt(F){return p!==F?(n.useProgram(F),p=F,!0):!1}const X={[vs]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};X[$p]=n.MIN,X[t2]=n.MAX;const D={[e2]:n.ZERO,[n2]:n.ONE,[r2]:n.SRC_COLOR,[Ru]:n.SRC_ALPHA,[l2]:n.SRC_ALPHA_SATURATE,[o2]:n.DST_COLOR,[s2]:n.DST_ALPHA,[a2]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[c2]:n.ONE_MINUS_DST_COLOR,[i2]:n.ONE_MINUS_DST_ALPHA,[u2]:n.CONSTANT_COLOR,[d2]:n.ONE_MINUS_CONSTANT_COLOR,[f2]:n.CONSTANT_ALPHA,[h2]:n.ONE_MINUS_CONSTANT_ALPHA};function z(F,zt,at,bt,Rt,qt,ie,ye,ln,we){if(F===ba){b===!0&&(dt(n.BLEND),b=!1);return}if(b===!1&&(ft(n.BLEND),b=!0),F!==Kp){if(F!==m||we!==y){if((x!==vs||v!==vs)&&(n.blendEquation(n.FUNC_ADD),x=vs,v=vs),we)switch(F){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFunc(n.ONE,n.ONE);break;case cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}P=null,S=null,T=null,j=null,M.set(0,0,0),W=0,m=F,y=we}return}Rt=Rt||zt,qt=qt||at,ie=ie||bt,(zt!==x||Rt!==v)&&(n.blendEquationSeparate(X[zt],X[Rt]),x=zt,v=Rt),(at!==P||bt!==S||qt!==T||ie!==j)&&(n.blendFuncSeparate(D[at],D[bt],D[qt],D[ie]),P=at,S=bt,T=qt,j=ie),(ye.equals(M)===!1||ln!==W)&&(n.blendColor(ye.r,ye.g,ye.b,ln),M.copy(ye),W=ln),m=F,y=!1}function Mt(F,zt){F.side===Bt?dt(n.CULL_FACE):ft(n.CULL_FACE);let at=F.side===Dn;zt&&(at=!at),ht(at),F.blending===Ws&&F.transparent===!1?z(ba):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),i.setFunc(F.depthFunc),i.setTest(F.depthTest),i.setMask(F.depthWrite),s.setMask(F.colorWrite);const bt=F.stencilWrite;o.setTest(bt),bt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),It(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){w!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),w=F)}function Wt(F){F!==Yp?(ft(n.CULL_FACE),F!==g&&(F===of?n.cullFace(n.BACK):F===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),g=F}function wt(F){F!==V&&(A&&n.lineWidth(F),V=F)}function It(F,zt,at){F?(ft(n.POLYGON_OFFSET_FILL),(q!==zt||J!==at)&&(n.polygonOffset(zt,at),q=zt,J=at)):dt(n.POLYGON_OFFSET_FILL)}function Ot(F){F?ft(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function k(F){F===void 0&&(F=n.TEXTURE0+R-1),B!==F&&(n.activeTexture(F),B=F)}function H(F,zt,at){at===void 0&&(B===null?at=n.TEXTURE0+R-1:at=B);let bt=ut[at];bt===void 0&&(bt={type:void 0,texture:void 0},ut[at]=bt),(bt.type!==F||bt.texture!==zt)&&(B!==at&&(n.activeTexture(at),B=at),n.bindTexture(F,zt||yt[F]),bt.type=F,bt.texture=zt)}function Y(){const F=ut[B];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(F){nt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),nt.copy(F))}function Dt(F){E.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),E.copy(F))}function he(F,zt){let at=l.get(zt);at===void 0&&(at=new WeakMap,l.set(zt,at));let bt=at.get(F);bt===void 0&&(bt=n.getUniformBlockIndex(zt,F.name),at.set(F,bt))}function ee(F,zt){const bt=l.get(zt).get(F);c.get(zt)!==bt&&(n.uniformBlockBinding(zt,bt,F.__bindingPointIndex),c.set(zt,bt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},B=null,ut={},d={},f=new WeakMap,h=[],p=null,b=!1,m=null,x=null,P=null,S=null,v=null,T=null,j=null,M=new At(0,0,0),W=0,y=!1,w=null,g=null,V=null,q=null,J=null,nt.set(0,0,n.canvas.width,n.canvas.height),E.set(0,0,n.canvas.width,n.canvas.height),s.reset(),i.reset(),o.reset()}return{buffers:{color:s,depth:i,stencil:o},enable:ft,disable:dt,bindFramebuffer:rt,drawBuffers:K,useProgram:pt,setBlending:z,setMaterial:Mt,setFlipSided:ht,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:It,setScissorTest:Ot,activeTexture:k,bindTexture:H,unbindTexture:Y,compressedTexImage2D:it,compressedTexImage3D:mt,texImage2D:Vt,texImage3D:Yt,updateUBOMapping:he,uniformBlockBinding:ee,texStorage2D:te,texStorage3D:St,texSubImage2D:ot,texSubImage3D:Lt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Nt,scissor:$t,viewport:Dt,reset:me}}function Rv(n,t,e,r,a,s,i){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,H){return h?new OffscreenCanvas(k,H):ko("canvas")}function b(k,H,Y){let it=1;const mt=Ot(k);if((mt.width>Y||mt.height>Y)&&(it=Y/Math.max(mt.width,mt.height)),it<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const ot=Math.floor(it*mt.width),Lt=Math.floor(it*mt.height);d===void 0&&(d=p(ot,Lt));const Ht=H?p(ot,Lt):d;return Ht.width=ot,Ht.height=Lt,Ht.getContext("2d").drawImage(k,0,0,ot,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ot+"x"+Lt+")."),Ht}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),k;return k}function m(k){return k.generateMipmaps}function x(k){n.generateMipmap(k)}function P(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(k,H,Y,it,mt=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ot=H;if(H===n.RED&&(Y===n.FLOAT&&(ot=n.R32F),Y===n.HALF_FLOAT&&(ot=n.R16F),Y===n.UNSIGNED_BYTE&&(ot=n.R8)),H===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.R8UI),Y===n.UNSIGNED_SHORT&&(ot=n.R16UI),Y===n.UNSIGNED_INT&&(ot=n.R32UI),Y===n.BYTE&&(ot=n.R8I),Y===n.SHORT&&(ot=n.R16I),Y===n.INT&&(ot=n.R32I)),H===n.RG&&(Y===n.FLOAT&&(ot=n.RG32F),Y===n.HALF_FLOAT&&(ot=n.RG16F),Y===n.UNSIGNED_BYTE&&(ot=n.RG8)),H===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Y===n.UNSIGNED_INT&&(ot=n.RG32UI),Y===n.BYTE&&(ot=n.RG8I),Y===n.SHORT&&(ot=n.RG16I),Y===n.INT&&(ot=n.RG32I)),H===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Y===n.UNSIGNED_INT&&(ot=n.RGB32UI),Y===n.BYTE&&(ot=n.RGB8I),Y===n.SHORT&&(ot=n.RGB16I),Y===n.INT&&(ot=n.RGB32I)),H===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Y===n.BYTE&&(ot=n.RGBA8I),Y===n.SHORT&&(ot=n.RGBA16I),Y===n.INT&&(ot=n.RGBA32I)),H===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),H===n.RGBA){const Lt=mt?Yc:Me.getTransfer(it);Y===n.FLOAT&&(ot=n.RGBA32F),Y===n.HALF_FLOAT&&(ot=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ot=Lt===Xe?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(k,H){let Y;return k?H===null||H===Ya||H===Mi?Y=n.DEPTH24_STENCIL8:H===Fr?Y=n.DEPTH32F_STENCIL8:H===Xo&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):H===null||H===Ya||H===Mi?Y=n.DEPTH_COMPONENT24:H===Fr?Y=n.DEPTH_COMPONENT32F:H===Xo&&(Y=n.DEPTH_COMPONENT16),Y}function T(k,H){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==sr&&k.minFilter!==pr?Math.log2(Math.max(H.width,H.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?H.mipmaps.length:1}function j(k){const H=k.target;H.removeEventListener("dispose",j),W(H),H.isVideoTexture&&u.delete(H)}function M(k){const H=k.target;H.removeEventListener("dispose",M),w(H)}function W(k){const H=r.get(k);if(H.__webglInit===void 0)return;const Y=k.source,it=f.get(Y);if(it){const mt=it[H.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&y(k),Object.keys(it).length===0&&f.delete(Y)}r.remove(k)}function y(k){const H=r.get(k);n.deleteTexture(H.__webglTexture);const Y=k.source,it=f.get(Y);delete it[H.__cacheKey],i.memory.textures--}function w(k){const H=r.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),r.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(H.__webglFramebuffer[it]))for(let mt=0;mt<H.__webglFramebuffer[it].length;mt++)n.deleteFramebuffer(H.__webglFramebuffer[it][mt]);else n.deleteFramebuffer(H.__webglFramebuffer[it]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[it])}else{if(Array.isArray(H.__webglFramebuffer))for(let it=0;it<H.__webglFramebuffer.length;it++)n.deleteFramebuffer(H.__webglFramebuffer[it]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let it=0;it<H.__webglColorRenderbuffer.length;it++)H.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[it]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}const Y=k.textures;for(let it=0,mt=Y.length;it<mt;it++){const ot=r.get(Y[it]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),i.memory.textures--),r.remove(Y[it])}r.remove(k)}let g=0;function V(){g=0}function q(){const k=g;return k>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+a.maxTextures),g+=1,k}function J(k){const H=[];return H.push(k.wrapS),H.push(k.wrapT),H.push(k.wrapR||0),H.push(k.magFilter),H.push(k.minFilter),H.push(k.anisotropy),H.push(k.internalFormat),H.push(k.format),H.push(k.type),H.push(k.generateMipmaps),H.push(k.premultiplyAlpha),H.push(k.flipY),H.push(k.unpackAlignment),H.push(k.colorSpace),H.join()}function R(k,H){const Y=r.get(k);if(k.isVideoTexture&&wt(k),k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){const it=k.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(Y,k,H);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+H)}function A(k,H){const Y=r.get(k);if(k.version>0&&Y.__version!==k.version){E(Y,k,H);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+H)}function U(k,H){const Y=r.get(k);if(k.version>0&&Y.__version!==k.version){E(Y,k,H);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+H)}function G(k,H){const Y=r.get(k);if(k.version>0&&Y.__version!==k.version){st(Y,k,H);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+H)}const B={[Xn]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[Yu]:n.MIRRORED_REPEAT},ut={[sr]:n.NEAREST,[b2]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[pr]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[fa]:n.LINEAR_MIPMAP_LINEAR},_={[y2]:n.NEVER,[g2]:n.ALWAYS,[w2]:n.LESS,[jh]:n.LEQUAL,[j2]:n.EQUAL,[W2]:n.GEQUAL,[T2]:n.GREATER,[M2]:n.NOTEQUAL};function Q(k,H){if(H.type===Fr&&t.has("OES_texture_float_linear")===!1&&(H.magFilter===pr||H.magFilter===ql||H.magFilter===_o||H.magFilter===fa||H.minFilter===pr||H.minFilter===ql||H.minFilter===_o||H.minFilter===fa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,B[H.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,B[H.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,B[H.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,ut[H.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,ut[H.minFilter]),H.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,_[H.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(H.magFilter===sr||H.minFilter!==_o&&H.minFilter!==fa||H.type===Fr&&t.has("OES_texture_float_linear")===!1)return;if(H.anisotropy>1||r.get(H).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(H.anisotropy,a.getMaxAnisotropy())),r.get(H).__currentAnisotropy=H.anisotropy}}}function nt(k,H){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,H.addEventListener("dispose",j));const it=H.source;let mt=f.get(it);mt===void 0&&(mt={},f.set(it,mt));const ot=J(H);if(ot!==k.__cacheKey){mt[ot]===void 0&&(mt[ot]={texture:n.createTexture(),usedTimes:0},i.memory.textures++,Y=!0),mt[ot].usedTimes++;const Lt=mt[k.__cacheKey];Lt!==void 0&&(mt[k.__cacheKey].usedTimes--,Lt.usedTimes===0&&y(H)),k.__cacheKey=ot,k.__webglTexture=mt[ot].texture}return Y}function E(k,H,Y){let it=n.TEXTURE_2D;(H.isDataArrayTexture||H.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),H.isData3DTexture&&(it=n.TEXTURE_3D);const mt=nt(k,H),ot=H.source;e.bindTexture(it,k.__webglTexture,n.TEXTURE0+Y);const Lt=r.get(ot);if(ot.version!==Lt.__version||mt===!0){e.activeTexture(n.TEXTURE0+Y);const Ht=Me.getPrimaries(Me.workingColorSpace),Nt=H.colorSpace===Ra?null:Me.getPrimaries(H.colorSpace),te=H.colorSpace===Ra||Ht===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,H.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,H.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let St=b(H.image,!1,a.maxTextureSize);St=It(H,St);const Vt=s.convert(H.format,H.colorSpace),Yt=s.convert(H.type);let $t=S(H.internalFormat,Vt,Yt,H.colorSpace,H.isVideoTexture);Q(it,H);let Dt;const he=H.mipmaps,ee=H.isVideoTexture!==!0,me=Lt.__version===void 0||mt===!0,F=ot.dataReady,zt=T(H,St);if(H.isDepthTexture)$t=v(H.format===Wi,H.type),me&&(ee?e.texStorage2D(n.TEXTURE_2D,1,$t,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,$t,St.width,St.height,0,Vt,Yt,null));else if(H.isDataTexture)if(he.length>0){ee&&me&&e.texStorage2D(n.TEXTURE_2D,zt,$t,he[0].width,he[0].height);for(let at=0,bt=he.length;at<bt;at++)Dt=he[at],ee?F&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Vt,Yt,Dt.data):e.texImage2D(n.TEXTURE_2D,at,$t,Dt.width,Dt.height,0,Vt,Yt,Dt.data);H.generateMipmaps=!1}else ee?(me&&e.texStorage2D(n.TEXTURE_2D,zt,$t,St.width,St.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St.width,St.height,Vt,Yt,St.data)):e.texImage2D(n.TEXTURE_2D,0,$t,St.width,St.height,0,Vt,Yt,St.data);else if(H.isCompressedTexture)if(H.isCompressedArrayTexture){ee&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,$t,he[0].width,he[0].height,St.depth);for(let at=0,bt=he.length;at<bt;at++)if(Dt=he[at],H.format!==Xr)if(Vt!==null)if(ee){if(F)if(H.layerUpdates.size>0){const Rt=Qf(Dt.width,Dt.height,H.format,H.type);for(const qt of H.layerUpdates){const ie=Dt.data.subarray(qt*Rt/Dt.data.BYTES_PER_ELEMENT,(qt+1)*Rt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,qt,Dt.width,Dt.height,1,Vt,ie)}H.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,St.depth,Vt,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,$t,Dt.width,Dt.height,St.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Dt.width,Dt.height,St.depth,Vt,Yt,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,$t,Dt.width,Dt.height,St.depth,0,Vt,Yt,Dt.data)}else{ee&&me&&e.texStorage2D(n.TEXTURE_2D,zt,$t,he[0].width,he[0].height);for(let at=0,bt=he.length;at<bt;at++)Dt=he[at],H.format!==Xr?Vt!==null?ee?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Vt,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,$t,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?F&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Dt.width,Dt.height,Vt,Yt,Dt.data):e.texImage2D(n.TEXTURE_2D,at,$t,Dt.width,Dt.height,0,Vt,Yt,Dt.data)}else if(H.isDataArrayTexture)if(ee){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,$t,St.width,St.height,St.depth),F)if(H.layerUpdates.size>0){const at=Qf(St.width,St.height,H.format,H.type);for(const bt of H.layerUpdates){const Rt=St.data.subarray(bt*at/St.data.BYTES_PER_ELEMENT,(bt+1)*at/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,St.width,St.height,1,Vt,Yt,Rt)}H.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Vt,Yt,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,St.width,St.height,St.depth,0,Vt,Yt,St.data);else if(H.isData3DTexture)ee?(me&&e.texStorage3D(n.TEXTURE_3D,zt,$t,St.width,St.height,St.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Vt,Yt,St.data)):e.texImage3D(n.TEXTURE_3D,0,$t,St.width,St.height,St.depth,0,Vt,Yt,St.data);else if(H.isFramebufferTexture){if(me)if(ee)e.texStorage2D(n.TEXTURE_2D,zt,$t,St.width,St.height);else{let at=St.width,bt=St.height;for(let Rt=0;Rt<zt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,$t,at,bt,0,Vt,Yt,null),at>>=1,bt>>=1}}else if(he.length>0){if(ee&&me){const at=Ot(he[0]);e.texStorage2D(n.TEXTURE_2D,zt,$t,at.width,at.height)}for(let at=0,bt=he.length;at<bt;at++)Dt=he[at],ee?F&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Vt,Yt,Dt):e.texImage2D(n.TEXTURE_2D,at,$t,Vt,Yt,Dt);H.generateMipmaps=!1}else if(ee){if(me){const at=Ot(St);e.texStorage2D(n.TEXTURE_2D,zt,$t,at.width,at.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,Yt,St)}else e.texImage2D(n.TEXTURE_2D,0,$t,Vt,Yt,St);m(H)&&x(it),Lt.__version=ot.version,H.onUpdate&&H.onUpdate(H)}k.__version=H.version}function st(k,H,Y){if(H.image.length!==6)return;const it=nt(k,H),mt=H.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Y);const ot=r.get(mt);if(mt.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+Y);const Lt=Me.getPrimaries(Me.workingColorSpace),Ht=H.colorSpace===Ra?null:Me.getPrimaries(H.colorSpace),Nt=H.colorSpace===Ra||Lt===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,H.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,H.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const te=H.isCompressedTexture||H.image[0].isCompressedTexture,St=H.image[0]&&H.image[0].isDataTexture,Vt=[];for(let bt=0;bt<6;bt++)!te&&!St?Vt[bt]=b(H.image[bt],!0,a.maxCubemapSize):Vt[bt]=St?H.image[bt].image:H.image[bt],Vt[bt]=It(H,Vt[bt]);const Yt=Vt[0],$t=s.convert(H.format,H.colorSpace),Dt=s.convert(H.type),he=S(H.internalFormat,$t,Dt,H.colorSpace),ee=H.isVideoTexture!==!0,me=ot.__version===void 0||it===!0,F=mt.dataReady;let zt=T(H,Yt);Q(n.TEXTURE_CUBE_MAP,H);let at;if(te){ee&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,he,Yt.width,Yt.height);for(let bt=0;bt<6;bt++){at=Vt[bt].mipmaps;for(let Rt=0;Rt<at.length;Rt++){const qt=at[Rt];H.format!==Xr?$t!==null?ee?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt,0,0,qt.width,qt.height,$t,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt,he,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt,0,0,qt.width,qt.height,$t,Dt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt,he,qt.width,qt.height,0,$t,Dt,qt.data)}}}else{if(at=H.mipmaps,ee&&me){at.length>0&&zt++;const bt=Ot(Vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,he,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(St){ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Vt[bt].width,Vt[bt].height,$t,Dt,Vt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,he,Vt[bt].width,Vt[bt].height,0,$t,Dt,Vt[bt].data);for(let Rt=0;Rt<at.length;Rt++){const ie=at[Rt].image[bt].image;ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt+1,0,0,ie.width,ie.height,$t,Dt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt+1,he,ie.width,ie.height,0,$t,Dt,ie.data)}}else{ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,$t,Dt,Vt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,he,$t,Dt,Vt[bt]);for(let Rt=0;Rt<at.length;Rt++){const qt=at[Rt];ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt+1,0,0,$t,Dt,qt.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt+1,he,$t,Dt,qt.image[bt])}}}m(H)&&x(n.TEXTURE_CUBE_MAP),ot.__version=mt.version,H.onUpdate&&H.onUpdate(H)}k.__version=H.version}function yt(k,H,Y,it,mt,ot){const Lt=s.convert(Y.format,Y.colorSpace),Ht=s.convert(Y.type),Nt=S(Y.internalFormat,Lt,Ht,Y.colorSpace),te=r.get(H),St=r.get(Y);if(St.__renderTarget=H,!te.__hasExternalTextures){const Vt=Math.max(1,H.width>>ot),Yt=Math.max(1,H.height>>ot);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,ot,Nt,Vt,Yt,H.depth,0,Lt,Ht,null):e.texImage2D(mt,ot,Nt,Vt,Yt,0,Lt,Ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Wt(H)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,mt,St.__webglTexture,0,ht(H)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,mt,St.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(k,H,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,k),H.depthBuffer){const it=H.depthTexture,mt=it&&it.isDepthTexture?it.type:null,ot=v(H.stencilBuffer,mt),Lt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=ht(H);Wt(H)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,ot,H.width,H.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,ot,H.width,H.height):n.renderbufferStorage(n.RENDERBUFFER,ot,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,k)}else{const it=H.textures;for(let mt=0;mt<it.length;mt++){const ot=it[mt],Lt=s.convert(ot.format,ot.colorSpace),Ht=s.convert(ot.type),Nt=S(ot.internalFormat,Lt,Ht,ot.colorSpace),te=ht(H);Y&&Wt(H)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Nt,H.width,H.height):Wt(H)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Nt,H.width,H.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,H.width,H.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(k,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(H.depthTexture&&H.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=r.get(H.depthTexture);it.__renderTarget=H,(!it.__webglTexture||H.depthTexture.image.width!==H.width||H.depthTexture.image.height!==H.height)&&(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),R(H.depthTexture,0);const mt=it.__webglTexture,ot=ht(H);if(H.depthTexture.format===mi)Wt(H)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(H.depthTexture.format===Wi)Wt(H)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function rt(k){const H=r.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(H.__boundDepthTexture!==k.depthTexture){const it=k.depthTexture;if(H.__depthDisposeCallback&&H.__depthDisposeCallback(),it){const mt=()=>{delete H.__boundDepthTexture,delete H.__depthDisposeCallback,it.removeEventListener("dispose",mt)};it.addEventListener("dispose",mt),H.__depthDisposeCallback=mt}H.__boundDepthTexture=it}if(k.depthTexture&&!H.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");dt(H.__webglFramebuffer,k)}else if(Y){H.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer[it]),H.__webglDepthbuffer[it]===void 0)H.__webglDepthbuffer[it]=n.createRenderbuffer(),ft(H.__webglDepthbuffer[it],k,!1);else{const mt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=H.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),H.__webglDepthbuffer===void 0)H.__webglDepthbuffer=n.createRenderbuffer(),ft(H.__webglDepthbuffer,k,!1);else{const it=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=H.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(k,H,Y){const it=r.get(k);H!==void 0&&yt(it.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&rt(k)}function pt(k){const H=k.texture,Y=r.get(k),it=r.get(H);k.addEventListener("dispose",M);const mt=k.textures,ot=k.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=H.version,i.memory.textures++),ot){Y.__webglFramebuffer=[];for(let Ht=0;Ht<6;Ht++)if(H.mipmaps&&H.mipmaps.length>0){Y.__webglFramebuffer[Ht]=[];for(let Nt=0;Nt<H.mipmaps.length;Nt++)Y.__webglFramebuffer[Ht][Nt]=n.createFramebuffer()}else Y.__webglFramebuffer[Ht]=n.createFramebuffer()}else{if(H.mipmaps&&H.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ht=0;Ht<H.mipmaps.length;Ht++)Y.__webglFramebuffer[Ht]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let Ht=0,Nt=mt.length;Ht<Nt;Ht++){const te=r.get(mt[Ht]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),i.memory.textures++)}if(k.samples>0&&Wt(k)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ht=0;Ht<mt.length;Ht++){const Nt=mt[Ht];Y.__webglColorRenderbuffer[Ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ht]);const te=s.convert(Nt.format,Nt.colorSpace),St=s.convert(Nt.type),Vt=S(Nt.internalFormat,te,St,Nt.colorSpace,k.isXRRenderTarget===!0),Yt=ht(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Vt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Q(n.TEXTURE_CUBE_MAP,H);for(let Ht=0;Ht<6;Ht++)if(H.mipmaps&&H.mipmaps.length>0)for(let Nt=0;Nt<H.mipmaps.length;Nt++)yt(Y.__webglFramebuffer[Ht][Nt],k,H,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Nt);else yt(Y.__webglFramebuffer[Ht],k,H,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0);m(H)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Ht=0,Nt=mt.length;Ht<Nt;Ht++){const te=mt[Ht],St=r.get(te);e.bindTexture(n.TEXTURE_2D,St.__webglTexture),Q(n.TEXTURE_2D,te),yt(Y.__webglFramebuffer,k,te,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,0),m(te)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let Ht=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ht=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ht,it.__webglTexture),Q(Ht,H),H.mipmaps&&H.mipmaps.length>0)for(let Nt=0;Nt<H.mipmaps.length;Nt++)yt(Y.__webglFramebuffer[Nt],k,H,n.COLOR_ATTACHMENT0,Ht,Nt);else yt(Y.__webglFramebuffer,k,H,n.COLOR_ATTACHMENT0,Ht,0);m(H)&&x(Ht),e.unbindTexture()}k.depthBuffer&&rt(k)}function X(k){const H=k.textures;for(let Y=0,it=H.length;Y<it;Y++){const mt=H[Y];if(m(mt)){const ot=P(k),Lt=r.get(mt).__webglTexture;e.bindTexture(ot,Lt),x(ot),e.unbindTexture()}}}const D=[],z=[];function Mt(k){if(k.samples>0){if(Wt(k)===!1){const H=k.textures,Y=k.width,it=k.height;let mt=n.COLOR_BUFFER_BIT;const ot=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=r.get(k),Ht=H.length>1;if(Ht)for(let Nt=0;Nt<H.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<H.length;Nt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const te=r.get(H[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,Y,it,0,0,Y,it,mt,n.NEAREST),c===!0&&(D.length=0,z.length=0,D.push(n.COLOR_ATTACHMENT0+Nt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(D.push(ot),z.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ht)for(let Nt=0;Nt<H.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const te=r.get(H[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const H=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[H])}}}function ht(k){return Math.min(a.maxSamples,k.samples)}function Wt(k){const H=r.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&H.__useRenderToTexture!==!1}function wt(k){const H=i.render.frame;u.get(k)!==H&&(u.set(k,H),k.update())}function It(k,H){const Y=k.colorSpace,it=k.format,mt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==gi&&Y!==Ra&&(Me.getTransfer(Y)===Xe?(it!==Xr||mt!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),H}function Ot(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=V,this.setTexture2D=R,this.setTexture2DArray=A,this.setTexture3D=U,this.setTextureCube=G,this.rebindTextures=K,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Wt}function Dv(n,t){function e(r,a=Ra){let s;const i=Me.getTransfer(a);if(r===wa)return n.UNSIGNED_BYTE;if(r===Z0)return n.UNSIGNED_SHORT_4_4_4_4;if(r===F0)return n.UNSIGNED_SHORT_5_5_5_1;if(r===mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===ph)return n.BYTE;if(r===xh)return n.SHORT;if(r===Xo)return n.UNSIGNED_SHORT;if(r===U0)return n.INT;if(r===Ya)return n.UNSIGNED_INT;if(r===Fr)return n.FLOAT;if(r===va)return n.HALF_FLOAT;if(r===bh)return n.ALPHA;if(r===vh)return n.RGB;if(r===Xr)return n.RGBA;if(r===Ph)return n.LUMINANCE;if(r===Sh)return n.LUMINANCE_ALPHA;if(r===mi)return n.DEPTH_COMPONENT;if(r===Wi)return n.DEPTH_STENCIL;if(r===E0)return n.RED;if(r===I0)return n.RED_INTEGER;if(r===yh)return n.RG;if(r===C0)return n.RG_INTEGER;if(r===Y0)return n.RGBA_INTEGER;if(r===Vc||r===qc||r===Gc||r===Rc)if(i===Xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Vc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Vc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bu||r===Ku||r===Qu||r===_u)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ku)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_u)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$u||r===t0||r===e0)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===$u||r===t0)return i===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===e0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===n0||r===r0||r===a0||r===s0||r===i0||r===o0||r===c0||r===l0||r===u0||r===d0||r===f0||r===h0||r===p0||r===x0)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===n0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===r0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===a0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===s0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===i0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===o0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===c0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===l0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===u0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===d0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===f0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===h0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===p0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===x0)return i===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Dc||r===m0||r===b0)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===Dc)return i===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===m0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===b0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wh||r===v0||r===P0||r===S0)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(r===v0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===P0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===S0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Mi?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}const Av={type:"move"};class xu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let a=null,s=null,i=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){i=!0;for(const b of t.hand.values()){const m=e.getJointPose(b,r),x=this._getHandJoint(l,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,r),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=i!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const r=new vt;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}}const Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,r){if(this.texture===null){const a=new zn,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!==r.depthNear||e.depthFar!==r.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,r=new Ue({vertexShader:Jv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new De(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends ki{constructor(t,e){super();const r=this;let a=null,s=1,i=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null;const b=new Zv,m=e.getContextAttributes();let x=null,P=null;const S=[],v=[],T=new et;let j=null;const M=new Kn;M.viewport=new Oe;const W=new Kn;W.viewport=new Oe;const y=[M,W],w=new um;let g=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let st=S[E];return st===void 0&&(st=new xu,S[E]=st),st.getTargetRaySpace()},this.getControllerGrip=function(E){let st=S[E];return st===void 0&&(st=new xu,S[E]=st),st.getGripSpace()},this.getHand=function(E){let st=S[E];return st===void 0&&(st=new xu,S[E]=st),st.getHandSpace()};function q(E){const st=v.indexOf(E.inputSource);if(st===-1)return;const yt=S[st];yt!==void 0&&(yt.update(E.inputSource,E.frame,l||i),yt.dispatchEvent({type:E.type,data:E.inputSource}))}function J(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",J),a.removeEventListener("inputsourceschange",R);for(let E=0;E<S.length;E++){const st=v[E];st!==null&&(v[E]=null,S[E].disconnect(st))}g=null,V=null,b.reset(),t.setRenderTarget(x),h=null,f=null,d=null,a=null,P=null,nt.stop(),r.isPresenting=!1,t.setPixelRatio(j),t.setSize(T.width,T.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){s=E,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||i},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(E){if(a=E,a!==null){if(x=t.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",J),a.addEventListener("inputsourceschange",R),m.xrCompatible!==!0&&await e.makeXRCompatible(),j=t.getPixelRatio(),t.getSize(T),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let yt=null,ft=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Wi:mi,ft=m.stencil?Mi:Ya);const rt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};d=new XRWebGLBinding(a,e),f=d.createProjectionLayer(rt),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),P=new kr(f.textureWidth,f.textureHeight,{format:Xr,type:wa,depthTexture:new td(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,e,yt),a.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),P=new kr(h.framebufferWidth,h.framebufferHeight,{format:Xr,type:wa,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}P.isXRRenderTarget=!0,this.setFoveation(c),l=null,i=await a.requestReferenceSpace(o),nt.setContext(a),nt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function R(E){for(let st=0;st<E.removed.length;st++){const yt=E.removed[st],ft=v.indexOf(yt);ft>=0&&(v[ft]=null,S[ft].disconnect(yt))}for(let st=0;st<E.added.length;st++){const yt=E.added[st];let ft=v.indexOf(yt);if(ft===-1){for(let rt=0;rt<S.length;rt++)if(rt>=v.length){v.push(yt),ft=rt;break}else if(v[rt]===null){v[rt]=yt,ft=rt;break}if(ft===-1)break}const dt=S[ft];dt&&dt.connect(yt)}}const A=new N,U=new N;function G(E,st,yt){A.setFromMatrixPosition(st.matrixWorld),U.setFromMatrixPosition(yt.matrixWorld);const ft=A.distanceTo(U),dt=st.projectionMatrix.elements,rt=yt.projectionMatrix.elements,K=dt[14]/(dt[10]-1),pt=dt[14]/(dt[10]+1),X=(dt[9]+1)/dt[5],D=(dt[9]-1)/dt[5],z=(dt[8]-1)/dt[0],Mt=(rt[8]+1)/rt[0],ht=K*z,Wt=K*Mt,wt=ft/(-z+Mt),It=wt*-z;if(st.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(It),E.translateZ(wt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),dt[10]===-1)E.projectionMatrix.copy(st.projectionMatrix),E.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ot=K+wt,k=pt+wt,H=ht-It,Y=Wt+(ft-It),it=X*pt/k*Ot,mt=D*pt/k*Ot;E.projectionMatrix.makePerspective(H,Y,it,mt,Ot,k),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function B(E,st){st===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(st.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(a===null)return;let st=E.near,yt=E.far;b.texture!==null&&(b.depthNear>0&&(st=b.depthNear),b.depthFar>0&&(yt=b.depthFar)),w.near=W.near=M.near=st,w.far=W.far=M.far=yt,(g!==w.near||V!==w.far)&&(a.updateRenderState({depthNear:w.near,depthFar:w.far}),g=w.near,V=w.far),M.layers.mask=E.layers.mask|2,W.layers.mask=E.layers.mask|4,w.layers.mask=M.layers.mask|W.layers.mask;const ft=E.parent,dt=w.cameras;B(w,ft);for(let rt=0;rt<dt.length;rt++)B(dt[rt],ft);dt.length===2?G(w,M,W):w.projectionMatrix.copy(M.projectionMatrix),ut(E,w,ft)};function ut(E,st,yt){yt===null?E.matrix.copy(st.matrixWorld):(E.matrix.copy(yt.matrixWorld),E.matrix.invert(),E.matrix.multiply(st.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(st.projectionMatrix),E.projectionMatrixInverse.copy(st.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Hi*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(E){c=E,f!==null&&(f.fixedFoveation=E),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=E)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)};let _=null;function Q(E,st){if(u=st.getViewerPose(l||i),p=st,u!==null){const yt=u.views;h!==null&&(t.setRenderTargetFramebuffer(P,h.framebuffer),t.setRenderTarget(P));let ft=!1;yt.length!==w.cameras.length&&(w.cameras.length=0,ft=!0);for(let rt=0;rt<yt.length;rt++){const K=yt[rt];let pt=null;if(h!==null)pt=h.getViewport(K);else{const D=d.getViewSubImage(f,K);pt=D.viewport,rt===0&&(t.setRenderTargetTextures(P,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(P))}let X=y[rt];X===void 0&&(X=new Kn,X.layers.enable(rt),X.viewport=new Oe,y[rt]=X),X.matrix.fromArray(K.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(K.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(pt.x,pt.y,pt.width,pt.height),rt===0&&(w.matrix.copy(X.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ft===!0&&w.cameras.push(X)}const dt=a.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const rt=d.getDepthInformation(yt[0]);rt&&rt.isValid&&rt.texture&&b.init(t,rt,a.renderState)}}for(let yt=0;yt<S.length;yt++){const ft=v[yt],dt=S[yt];ft!==null&&dt!==void 0&&dt.update(ft,st,l||i)}_&&_(E,st),st.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:st}),p=null}const nt=new Eh;nt.setAnimationLoop(Q),this.setAnimationLoop=function(E){_=E},this.dispose=function(){}}}const hs=new $n,Ev=new xe;function Iv(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function r(m,x){x.color.getRGB(m.fogColor.value,Nh(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function a(m,x,P,S,v){x.isMeshBasicMaterial||x.isMeshLambertMaterial?s(m,x):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),u(m,x)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&h(m,x,v)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),b(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(i(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,P,S):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const P=t.get(x),S=P.envMap,v=P.envMapRotation;S&&(m.envMap.value=S,hs.copy(v),hs.x*=-1,hs.y*=-1,hs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(hs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function i(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,P,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*P,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,P){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=P.texture,m.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){const P=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(P.matrixWorld),m.nearDistance.value=P.shadow.camera.near,m.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Cv(n,t,e,r){let a={},s={},i=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(P,S){const v=S.program;r.uniformBlockBinding(P,v)}function l(P,S){let v=a[P.id];v===void 0&&(p(P),v=u(P),a[P.id]=v,P.addEventListener("dispose",m));const T=S.program;r.updateUBOMapping(P,T);const j=t.render.frame;s[P.id]!==j&&(f(P),s[P.id]=j)}function u(P){const S=d();P.__bindingPointIndex=S;const v=n.createBuffer(),T=P.__size,j=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,j),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function d(){for(let P=0;P<o;P++)if(i.indexOf(P)===-1)return i.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){const S=a[P.id],v=P.uniforms,T=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let j=0,M=v.length;j<M;j++){const W=Array.isArray(v[j])?v[j]:[v[j]];for(let y=0,w=W.length;y<w;y++){const g=W[y];if(h(g,j,y,T)===!0){const V=g.__offset,q=Array.isArray(g.value)?g.value:[g.value];let J=0;for(let R=0;R<q.length;R++){const A=q[R],U=b(A);typeof A=="number"||typeof A=="boolean"?(g.__data[0]=A,n.bufferSubData(n.UNIFORM_BUFFER,V+J,g.__data)):A.isMatrix3?(g.__data[0]=A.elements[0],g.__data[1]=A.elements[1],g.__data[2]=A.elements[2],g.__data[3]=0,g.__data[4]=A.elements[3],g.__data[5]=A.elements[4],g.__data[6]=A.elements[5],g.__data[7]=0,g.__data[8]=A.elements[6],g.__data[9]=A.elements[7],g.__data[10]=A.elements[8],g.__data[11]=0):(A.toArray(g.__data,J),J+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,g.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(P,S,v,T){const j=P.value,M=S+"_"+v;if(T[M]===void 0)return typeof j=="number"||typeof j=="boolean"?T[M]=j:T[M]=j.clone(),!0;{const W=T[M];if(typeof j=="number"||typeof j=="boolean"){if(W!==j)return T[M]=j,!0}else if(W.equals(j)===!1)return W.copy(j),!0}return!1}function p(P){const S=P.uniforms;let v=0;const T=16;for(let M=0,W=S.length;M<W;M++){const y=Array.isArray(S[M])?S[M]:[S[M]];for(let w=0,g=y.length;w<g;w++){const V=y[w],q=Array.isArray(V.value)?V.value:[V.value];for(let J=0,R=q.length;J<R;J++){const A=q[J],U=b(A),G=v%T,B=G%U.boundary,ut=G+B;v+=B,ut!==0&&T-ut<U.storage&&(v+=T-ut),V.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=U.storage}}}const j=v%T;return j>0&&(v+=T-j),P.__size=v,P.__cache={},this}function b(P){const S={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(S.boundary=4,S.storage=4):P.isVector2?(S.boundary=8,S.storage=8):P.isVector3||P.isColor?(S.boundary=16,S.storage=12):P.isVector4?(S.boundary=16,S.storage=16):P.isMatrix3?(S.boundary=48,S.storage=48):P.isMatrix4?(S.boundary=64,S.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),S}function m(P){const S=P.target;S.removeEventListener("dispose",m);const v=i.indexOf(S.__bindingPointIndex);i.splice(v,1),n.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function x(){for(const P in a)n.deleteBuffer(a[P]);i=[],a={},s={}}return{bind:c,update:l,dispose:x}}class Yv{constructor(t={}){const{canvas:e=F2(),context:r=null,depth:a=!0,stencil:s=!1,alpha:i=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=r.getContextAttributes().alpha}else h=i;const p=new Uint32Array(4),b=new Int32Array(4);let m=null,x=null;const P=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=le,this.toneMapping=Za,this.toneMappingExposure=1;const v=this;let T=!1,j=0,M=0,W=null,y=-1,w=null;const g=new Oe,V=new Oe;let q=null;const J=new At(0);let R=0,A=e.width,U=e.height,G=1,B=null,ut=null;const _=new Oe(0,0,A,U),Q=new Oe(0,0,A,U);let nt=!1;const E=new $0;let st=!1,yt=!1;this.transmissionResolutionScale=1;const ft=new xe,dt=new xe,rt=new N,K=new Oe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function D(){return W===null?G:1}let z=r;function Mt(O,I){return e.getContext(O,I)}try{const O={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${D0}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",qt,!1),z===null){const I="webgl2";if(z=Mt(I,O),z===null)throw Mt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ht,Wt,wt,It,Ot,k,H,Y,it,mt,ot,Lt,Ht,Nt,te,St,Vt,Yt,$t,Dt,he,ee,me,F;function zt(){ht=new r4(z),ht.init(),ee=new Dv(z,ht),Wt=new Qb(z,ht,t,ee),wt=new Gv(z,ht),Wt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),It=new i4(z),Ot=new Tv,k=new Rv(z,ht,wt,Ot,Wt,ee,It),H=new $b(v),Y=new n4(v),it=new hm(z),me=new Bb(z,it),mt=new a4(z,it,It,me),ot=new c4(z,mt,it,It),$t=new o4(z,Wt,k),St=new _b(Ot),Lt=new jv(v,H,Y,ht,Wt,me,St),Ht=new Iv(v,Ot),Nt=new Wv,te=new Xv(ht),Yt=new Yb(v,H,Y,wt,ot,h,c),Vt=new Vv(v,ot,Wt),F=new Cv(z,It,Wt,wt),Dt=new Kb(z,ht,It),he=new s4(z,ht,It),It.programs=Lt.programs,v.capabilities=Wt,v.extensions=ht,v.properties=Ot,v.renderLists=Nt,v.shadowMap=Vt,v.state=wt,v.info=It}zt();const at=new Fv(v,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const O=ht.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=ht.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(O){O!==void 0&&(G=O,this.setSize(A,U,!1))},this.getSize=function(O){return O.set(A,U)},this.setSize=function(O,I,$=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=O,U=I,e.width=Math.floor(O*G),e.height=Math.floor(I*G),$===!0&&(e.style.width=O+"px",e.style.height=I+"px"),this.setViewport(0,0,O,I)},this.getDrawingBufferSize=function(O){return O.set(A*G,U*G).floor()},this.setDrawingBufferSize=function(O,I,$){A=O,U=I,G=$,e.width=Math.floor(O*$),e.height=Math.floor(I*$),this.setViewport(0,0,O,I)},this.getCurrentViewport=function(O){return O.copy(g)},this.getViewport=function(O){return O.copy(_)},this.setViewport=function(O,I,$,tt){O.isVector4?_.set(O.x,O.y,O.z,O.w):_.set(O,I,$,tt),wt.viewport(g.copy(_).multiplyScalar(G).round())},this.getScissor=function(O){return O.copy(Q)},this.setScissor=function(O,I,$,tt){O.isVector4?Q.set(O.x,O.y,O.z,O.w):Q.set(O,I,$,tt),wt.scissor(V.copy(Q).multiplyScalar(G).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(O){wt.setScissorTest(nt=O)},this.setOpaqueSort=function(O){B=O},this.setTransparentSort=function(O){ut=O},this.getClearColor=function(O){return O.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(O=!0,I=!0,$=!0){let tt=0;if(O){let C=!1;if(W!==null){const Tt=W.texture.format;C=Tt===Y0||Tt===C0||Tt===I0}if(C){const Tt=W.texture.type,Xt=Tt===wa||Tt===Ya||Tt===Xo||Tt===Mi||Tt===Z0||Tt===F0,Jt=Yt.getClearColor(),Ut=Yt.getClearAlpha(),_t=Jt.r,re=Jt.g,Ct=Jt.b;Xt?(p[0]=_t,p[1]=re,p[2]=Ct,p[3]=Ut,z.clearBufferuiv(z.COLOR,0,p)):(b[0]=_t,b[1]=re,b[2]=Ct,b[3]=Ut,z.clearBufferiv(z.COLOR,0,b))}else tt|=z.COLOR_BUFFER_BIT}I&&(tt|=z.DEPTH_BUFFER_BIT),$&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Yt.dispose(),Nt.dispose(),te.dispose(),Ot.dispose(),H.dispose(),Y.dispose(),ot.dispose(),me.dispose(),F.dispose(),Lt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ji),at.removeEventListener("sessionend",rs),Yr.stop()};function bt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const O=It.autoReset,I=Vt.enabled,$=Vt.autoUpdate,tt=Vt.needsUpdate,C=Vt.type;zt(),It.autoReset=O,Vt.enabled=I,Vt.autoUpdate=$,Vt.needsUpdate=tt,Vt.type=C}function qt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ie(O){const I=O.target;I.removeEventListener("dispose",ie),ye(I)}function ye(O){ln(O),Ot.remove(O)}function ln(O){const I=Ot.get(O).programs;I!==void 0&&(I.forEach(function($){Lt.releaseProgram($)}),O.isShaderMaterial&&Lt.releaseShaderCache(O))}this.renderBufferDirect=function(O,I,$,tt,C,Tt){I===null&&(I=pt);const Xt=C.isMesh&&C.matrixWorld.determinant()<0,Jt=mr(O,I,$,tt,C);wt.setMaterial(tt,Xt);let Ut=$.index,_t=1;if(tt.wireframe===!0){if(Ut=mt.getWireframeAttribute($),Ut===void 0)return;_t=2}const re=$.drawRange,Ct=$.attributes.position;let pe=re.start*_t,je=(re.start+re.count)*_t;Tt!==null&&(pe=Math.max(pe,Tt.start*_t),je=Math.min(je,(Tt.start+Tt.count)*_t)),Ut!==null?(pe=Math.max(pe,0),je=Math.min(je,Ut.count)):Ct!=null&&(pe=Math.max(pe,0),je=Math.min(je,Ct.count));const Ke=je-pe;if(Ke<0||Ke===1/0)return;me.setup(C,tt,Jt,$,Ut);let Le,be=Dt;if(Ut!==null&&(Le=it.get(Ut),be=he,be.setIndex(Le)),C.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*D()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(C.isLine){let Kt=tt.linewidth;Kt===void 0&&(Kt=1),wt.setLineWidth(Kt*D()),C.isLineSegments?be.setMode(z.LINES):C.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else C.isPoints?be.setMode(z.POINTS):C.isSprite&&be.setMode(z.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)be.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))be.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const Kt=C._multiDrawStarts,ve=C._multiDrawCounts,Te=C._multiDrawCount,yn=Ut?it.get(Ut).bytesPerElement:1,cr=Ot.get(tt).currentProgram.getUniforms();for(let un=0;un<Te;un++)cr.setValue(z,"_gl_DrawID",un),be.render(Kt[un]/yn,ve[un])}else if(C.isInstancedMesh)be.renderInstances(pe,Ke,C.count);else if($.isInstancedBufferGeometry){const Kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ve=Math.min($.instanceCount,Kt);be.renderInstances(pe,Ke,ve)}else be.render(pe,Ke)};function we(O,I,$){O.transparent===!0&&O.side===Bt&&O.forceSinglePass===!1?(O.side=Dn,O.needsUpdate=!0,Gs(O,I,$),O.side=Ca,O.needsUpdate=!0,Gs(O,I,$),O.side=Bt):Gs(O,I,$)}this.compile=function(O,I,$=null){$===null&&($=O),x=te.get($),x.init(I),S.push(x),$.traverseVisible(function(C){C.isLight&&C.layers.test(I.layers)&&(x.pushLight(C),C.castShadow&&x.pushShadow(C))}),O!==$&&O.traverseVisible(function(C){C.isLight&&C.layers.test(I.layers)&&(x.pushLight(C),C.castShadow&&x.pushShadow(C))}),x.setupLights();const tt=new Set;return O.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const Tt=C.material;if(Tt)if(Array.isArray(Tt))for(let Xt=0;Xt<Tt.length;Xt++){const Jt=Tt[Xt];we(Jt,$,C),tt.add(Jt)}else we(Tt,$,C),tt.add(Tt)}),S.pop(),x=null,tt},this.compileAsync=function(O,I,$=null){const tt=this.compile(O,I,$);return new Promise(C=>{function Tt(){if(tt.forEach(function(Xt){Ot.get(Xt).currentProgram.isReady()&&tt.delete(Xt)}),tt.size===0){C(O);return}setTimeout(Tt,10)}ht.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let In=null;function or(O){In&&In(O)}function Ji(){Yr.stop()}function rs(){Yr.start()}const Yr=new Eh;Yr.setAnimationLoop(or),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(O){In=O,at.setAnimationLoop(O),O===null?Yr.stop():Yr.start()},at.addEventListener("sessionstart",Ji),at.addEventListener("sessionend",rs),this.render=function(O,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,I,W),x=te.get(O,S.length),x.init(I),S.push(x),dt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),E.setFromProjectionMatrix(dt),yt=this.localClippingEnabled,st=St.init(this.clippingPlanes,yt),m=Nt.get(O,P.length),m.init(),P.push(m),at.enabled===!0&&at.isPresenting===!0){const Tt=v.xr.getDepthSensingMesh();Tt!==null&&Vs(Tt,I,-1/0,v.sortObjects)}Vs(O,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,ut),X=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,X&&Yt.addToRenderList(m,O),this.info.render.frame++,st===!0&&St.beginShadows();const $=x.state.shadowsArray;Vt.render($,O,I),st===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,C=m.transmissive;if(x.setupLights(),I.isArrayCamera){const Tt=I.cameras;if(C.length>0)for(let Xt=0,Jt=Tt.length;Xt<Jt;Xt++){const Ut=Tt[Xt];Zi(tt,C,O,Ut)}X&&Yt.render(O);for(let Xt=0,Jt=Tt.length;Xt<Jt;Xt++){const Ut=Tt[Xt];Ui(m,O,Ut,Ut.viewport)}}else C.length>0&&Zi(tt,C,O,I),X&&Yt.render(O),Ui(m,O,I);W!==null&&M===0&&(k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W)),O.isScene===!0&&O.onAfterRender(v,O,I),me.resetDefaultState(),y=-1,w=null,S.pop(),S.length>0?(x=S[S.length-1],st===!0&&St.setGlobalState(v.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?m=P[P.length-1]:m=null};function Vs(O,I,$,tt){if(O.visible===!1)return;if(O.layers.test(I.layers)){if(O.isGroup)$=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(I);else if(O.isLight)x.pushLight(O),O.castShadow&&x.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||E.intersectsSprite(O)){tt&&K.setFromMatrixPosition(O.matrixWorld).applyMatrix4(dt);const Xt=ot.update(O),Jt=O.material;Jt.visible&&m.push(O,Xt,Jt,$,K.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||E.intersectsObject(O))){const Xt=ot.update(O),Jt=O.material;if(tt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),K.copy(O.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),K.copy(Xt.boundingSphere.center)),K.applyMatrix4(O.matrixWorld).applyMatrix4(dt)),Array.isArray(Jt)){const Ut=Xt.groups;for(let _t=0,re=Ut.length;_t<re;_t++){const Ct=Ut[_t],pe=Jt[Ct.materialIndex];pe&&pe.visible&&m.push(O,Xt,pe,$,K.z,Ct)}}else Jt.visible&&m.push(O,Xt,Jt,$,K.z,null)}}const Tt=O.children;for(let Xt=0,Jt=Tt.length;Xt<Jt;Xt++)Vs(Tt[Xt],I,$,tt)}function Ui(O,I,$,tt){const C=O.opaque,Tt=O.transmissive,Xt=O.transparent;x.setupLightsView($),st===!0&&St.setGlobalState(v.clippingPlanes,$),tt&&wt.viewport(g.copy(tt)),C.length>0&&qr(C,I,$),Tt.length>0&&qr(Tt,I,$),Xt.length>0&&qr(Xt,I,$),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Zi(O,I,$,tt){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[tt.id]===void 0&&(x.state.transmissionRenderTarget[tt.id]=new kr(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?va:wa,minFilter:fa,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Tt=x.state.transmissionRenderTarget[tt.id],Xt=tt.viewport||g;Tt.setSize(Xt.z*v.transmissionResolutionScale,Xt.w*v.transmissionResolutionScale);const Jt=v.getRenderTarget();v.setRenderTarget(Tt),v.getClearColor(J),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),X&&Yt.render($);const Ut=v.toneMapping;v.toneMapping=Za;const _t=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),x.setupLightsView(tt),st===!0&&St.setGlobalState(v.clippingPlanes,tt),qr(O,$,tt),k.updateMultisampleRenderTarget(Tt),k.updateRenderTargetMipmap(Tt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ct=0,pe=I.length;Ct<pe;Ct++){const je=I[Ct],Ke=je.object,Le=je.geometry,be=je.material,Kt=je.group;if(be.side===Bt&&Ke.layers.test(tt.layers)){const ve=be.side;be.side=Dn,be.needsUpdate=!0,qs(Ke,$,tt,Le,be,Kt),be.side=ve,be.needsUpdate=!0,re=!0}}re===!0&&(k.updateMultisampleRenderTarget(Tt),k.updateRenderTargetMipmap(Tt))}v.setRenderTarget(Jt),v.setClearColor(J,R),_t!==void 0&&(tt.viewport=_t),v.toneMapping=Ut}function qr(O,I,$){const tt=I.isScene===!0?I.overrideMaterial:null;for(let C=0,Tt=O.length;C<Tt;C++){const Xt=O[C],Jt=Xt.object,Ut=Xt.geometry,_t=tt===null?Xt.material:tt,re=Xt.group;Jt.layers.test($.layers)&&qs(Jt,I,$,Ut,_t,re)}}function qs(O,I,$,tt,C,Tt){O.onBeforeRender(v,I,$,tt,C,Tt),O.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),C.onBeforeRender(v,I,$,tt,O,Tt),C.transparent===!0&&C.side===Bt&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,v.renderBufferDirect($,I,tt,C,O,Tt),C.side=Ca,C.needsUpdate=!0,v.renderBufferDirect($,I,tt,C,O,Tt),C.side=Bt):v.renderBufferDirect($,I,tt,C,O,Tt),O.onAfterRender(v,I,$,tt,C,Tt)}function Gs(O,I,$){I.isScene!==!0&&(I=pt);const tt=Ot.get(O),C=x.state.lights,Tt=x.state.shadowsArray,Xt=C.state.version,Jt=Lt.getParameters(O,C.state,Tt,I,$),Ut=Lt.getProgramCacheKey(Jt);let _t=tt.programs;tt.environment=O.isMeshStandardMaterial?I.environment:null,tt.fog=I.fog,tt.envMap=(O.isMeshStandardMaterial?Y:H).get(O.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&O.envMap===null?I.environmentRotation:O.envMapRotation,_t===void 0&&(O.addEventListener("dispose",ie),_t=new Map,tt.programs=_t);let re=_t.get(Ut);if(re!==void 0){if(tt.currentProgram===re&&tt.lightsStateVersion===Xt)return wl(O,Jt),re}else Jt.uniforms=Lt.getUniforms(O),O.onBeforeCompile(Jt,v),re=Lt.acquireProgram(Jt,Ut),_t.set(Ut,re),tt.uniforms=Jt.uniforms;const Ct=tt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ct.clippingPlanes=St.uniform),wl(O,Jt),tt.needsLights=Uo(O),tt.lightsStateVersion=Xt,tt.needsLights&&(Ct.ambientLightColor.value=C.state.ambient,Ct.lightProbe.value=C.state.probe,Ct.directionalLights.value=C.state.directional,Ct.directionalLightShadows.value=C.state.directionalShadow,Ct.spotLights.value=C.state.spot,Ct.spotLightShadows.value=C.state.spotShadow,Ct.rectAreaLights.value=C.state.rectArea,Ct.ltc_1.value=C.state.rectAreaLTC1,Ct.ltc_2.value=C.state.rectAreaLTC2,Ct.pointLights.value=C.state.point,Ct.pointLightShadows.value=C.state.pointShadow,Ct.hemisphereLights.value=C.state.hemi,Ct.directionalShadowMap.value=C.state.directionalShadowMap,Ct.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Ct.spotShadowMap.value=C.state.spotShadowMap,Ct.spotLightMatrix.value=C.state.spotLightMatrix,Ct.spotLightMap.value=C.state.spotLightMap,Ct.pointShadowMap.value=C.state.pointShadowMap,Ct.pointShadowMatrix.value=C.state.pointShadowMatrix),tt.currentProgram=re,tt.uniformsList=null,re}function Fi(O){if(O.uniformsList===null){const I=O.currentProgram.getUniforms();O.uniformsList=Ac.seqWithValue(I.seq,O.uniforms)}return O.uniformsList}function wl(O,I){const $=Ot.get(O);$.outputColorSpace=I.outputColorSpace,$.batching=I.batching,$.batchingColor=I.batchingColor,$.instancing=I.instancing,$.instancingColor=I.instancingColor,$.instancingMorph=I.instancingMorph,$.skinning=I.skinning,$.morphTargets=I.morphTargets,$.morphNormals=I.morphNormals,$.morphColors=I.morphColors,$.morphTargetsCount=I.morphTargetsCount,$.numClippingPlanes=I.numClippingPlanes,$.numIntersection=I.numClipIntersection,$.vertexAlphas=I.vertexAlphas,$.vertexTangents=I.vertexTangents,$.toneMapping=I.toneMapping}function mr(O,I,$,tt,C){I.isScene!==!0&&(I=pt),k.resetTextureUnits();const Tt=I.fog,Xt=tt.isMeshStandardMaterial?I.environment:null,Jt=W===null?v.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:gi,Ut=(tt.isMeshStandardMaterial?Y:H).get(tt.envMap||Xt),_t=tt.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,re=!!$.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ct=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,je=!!$.morphAttributes.color;let Ke=Za;tt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ke=v.toneMapping);const Le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,be=Le!==void 0?Le.length:0,Kt=Ot.get(tt),ve=x.state.lights;if(st===!0&&(yt===!0||O!==w)){const sn=O===w&&tt.id===y;St.setState(tt,O,sn)}let Te=!1;tt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ve.state.version||Kt.outputColorSpace!==Jt||C.isBatchedMesh&&Kt.batching===!1||!C.isBatchedMesh&&Kt.batching===!0||C.isBatchedMesh&&Kt.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&Kt.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&Kt.instancing===!1||!C.isInstancedMesh&&Kt.instancing===!0||C.isSkinnedMesh&&Kt.skinning===!1||!C.isSkinnedMesh&&Kt.skinning===!0||C.isInstancedMesh&&Kt.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Kt.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Kt.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Kt.instancingMorph===!1&&C.morphTexture!==null||Kt.envMap!==Ut||tt.fog===!0&&Kt.fog!==Tt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==St.numPlanes||Kt.numIntersection!==St.numIntersection)||Kt.vertexAlphas!==_t||Kt.vertexTangents!==re||Kt.morphTargets!==Ct||Kt.morphNormals!==pe||Kt.morphColors!==je||Kt.toneMapping!==Ke||Kt.morphTargetsCount!==be)&&(Te=!0):(Te=!0,Kt.__version=tt.version);let yn=Kt.currentProgram;Te===!0&&(yn=Gs(tt,I,C));let cr=!1,un=!1,Ge=!1;const ze=yn.getUniforms(),wn=Kt.uniforms;if(wt.useProgram(yn.program)&&(cr=!0,un=!0,Ge=!0),tt.id!==y&&(y=tt.id,un=!0),cr||w!==O){wt.buffers.depth.getReversed()?(ft.copy(O.projectionMatrix),I2(ft),C2(ft),ze.setValue(z,"projectionMatrix",ft)):ze.setValue(z,"projectionMatrix",O.projectionMatrix),ze.setValue(z,"viewMatrix",O.matrixWorldInverse);const dn=ze.map.cameraPosition;dn!==void 0&&dn.setValue(z,rt.setFromMatrixPosition(O.matrixWorld)),Wt.logarithmicDepthBuffer&&ze.setValue(z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ze.setValue(z,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,un=!0,Ge=!0)}if(C.isSkinnedMesh){ze.setOptional(z,C,"bindMatrix"),ze.setOptional(z,C,"bindMatrixInverse");const sn=C.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ze.setValue(z,"boneTexture",sn.boneTexture,k))}C.isBatchedMesh&&(ze.setOptional(z,C,"batchingTexture"),ze.setValue(z,"batchingTexture",C._matricesTexture,k),ze.setOptional(z,C,"batchingIdTexture"),ze.setValue(z,"batchingIdTexture",C._indirectTexture,k),ze.setOptional(z,C,"batchingColorTexture"),C._colorsTexture!==null&&ze.setValue(z,"batchingColorTexture",C._colorsTexture,k));const jn=$.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&$t.update(C,$,yn),(un||Kt.receiveShadow!==C.receiveShadow)&&(Kt.receiveShadow=C.receiveShadow,ze.setValue(z,"receiveShadow",C.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(wn.envMap.value=Ut,wn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&I.environment!==null&&(wn.envMapIntensity.value=I.environmentIntensity),un&&(ze.setValue(z,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Jo(wn,Ge),Tt&&tt.fog===!0&&Ht.refreshFogUniforms(wn,Tt),Ht.refreshMaterialUniforms(wn,tt,G,U,x.state.transmissionRenderTarget[O.id]),Ac.upload(z,Fi(Kt),wn,k)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ac.upload(z,Fi(Kt),wn,k),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ze.setValue(z,"center",C.center),ze.setValue(z,"modelViewMatrix",C.modelViewMatrix),ze.setValue(z,"normalMatrix",C.normalMatrix),ze.setValue(z,"modelMatrix",C.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const sn=tt.uniformsGroups;for(let dn=0,Gr=sn.length;dn<Gr;dn++){const Br=sn[dn];F.update(Br,yn),F.bind(Br,yn)}}return yn}function Jo(O,I){O.ambientLightColor.needsUpdate=I,O.lightProbe.needsUpdate=I,O.directionalLights.needsUpdate=I,O.directionalLightShadows.needsUpdate=I,O.pointLights.needsUpdate=I,O.pointLightShadows.needsUpdate=I,O.spotLights.needsUpdate=I,O.spotLightShadows.needsUpdate=I,O.rectAreaLights.needsUpdate=I,O.hemisphereLights.needsUpdate=I}function Uo(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(O,I,$){Ot.get(O.texture).__webglTexture=I,Ot.get(O.depthTexture).__webglTexture=$;const tt=Ot.get(O);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=$===void 0,tt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,I){const $=Ot.get(O);$.__webglFramebuffer=I,$.__useDefaultFramebuffer=I===void 0};const Zo=z.createFramebuffer();this.setRenderTarget=function(O,I=0,$=0){W=O,j=I,M=$;let tt=!0,C=null,Tt=!1,Xt=!1;if(O){const Ut=Ot.get(O);if(Ut.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(z.FRAMEBUFFER,null),tt=!1;else if(Ut.__webglFramebuffer===void 0)k.setupRenderTarget(O);else if(Ut.__hasExternalTextures)k.rebindTextures(O,Ot.get(O.texture).__webglTexture,Ot.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const Ct=O.depthTexture;if(Ut.__boundDepthTexture!==Ct){if(Ct!==null&&Ot.has(Ct)&&(O.width!==Ct.image.width||O.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(O)}}const _t=O.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Xt=!0);const re=Ot.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(re[I])?C=re[I][$]:C=re[I],Tt=!0):O.samples>0&&k.useMultisampledRTT(O)===!1?C=Ot.get(O).__webglMultisampledFramebuffer:Array.isArray(re)?C=re[$]:C=re,g.copy(O.viewport),V.copy(O.scissor),q=O.scissorTest}else g.copy(_).multiplyScalar(G).floor(),V.copy(Q).multiplyScalar(G).floor(),q=nt;if($!==0&&(C=Zo),wt.bindFramebuffer(z.FRAMEBUFFER,C)&&tt&&wt.drawBuffers(O,C),wt.viewport(g),wt.scissor(V),wt.setScissorTest(q),Tt){const Ut=Ot.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ut.__webglTexture,$)}else if(Xt){const Ut=Ot.get(O.texture),_t=I;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.__webglTexture,$,_t)}else if(O!==null&&$!==0){const Ut=Ot.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(O,I,$,tt,C,Tt,Xt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Ot.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Xt!==void 0&&(Jt=Jt[Xt]),Jt){wt.bindFramebuffer(z.FRAMEBUFFER,Jt);try{const Ut=O.texture,_t=Ut.format,re=Ut.type;if(!Wt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=O.width-tt&&$>=0&&$<=O.height-C&&z.readPixels(I,$,tt,C,ee.convert(_t),ee.convert(re),Tt)}finally{const Ut=W!==null?Ot.get(W).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(O,I,$,tt,C,Tt,Xt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Ot.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Xt!==void 0&&(Jt=Jt[Xt]),Jt){const Ut=O.texture,_t=Ut.format,re=Ut.type;if(!Wt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=O.width-tt&&$>=0&&$<=O.height-C){wt.bindFramebuffer(z.FRAMEBUFFER,Jt);const Ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(I,$,tt,C,ee.convert(_t),ee.convert(re),0);const pe=W!==null?Ot.get(W).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,pe);const je=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await E2(z,je,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.deleteBuffer(Ct),z.deleteSync(je),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,I=null,$=0){O.isTexture!==!0&&(oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,O=arguments[1]);const tt=Math.pow(2,-$),C=Math.floor(O.image.width*tt),Tt=Math.floor(O.image.height*tt),Xt=I!==null?I.x:0,Jt=I!==null?I.y:0;k.setTexture2D(O,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Xt,Jt,C,Tt),wt.unbindTexture()};const Fo=z.createFramebuffer(),An=z.createFramebuffer();this.copyTextureToTexture=function(O,I,$=null,tt=null,C=0,Tt=null){O.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,O=arguments[1],I=arguments[2],Tt=arguments[3]||0,$=null),Tt===null&&(C!==0?(oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=C,C=0):Tt=0);let Xt,Jt,Ut,_t,re,Ct,pe,je,Ke;const Le=O.isCompressedTexture?O.mipmaps[Tt]:O.image;if($!==null)Xt=$.max.x-$.min.x,Jt=$.max.y-$.min.y,Ut=$.isBox3?$.max.z-$.min.z:1,_t=$.min.x,re=$.min.y,Ct=$.isBox3?$.min.z:0;else{const jn=Math.pow(2,-C);Xt=Math.floor(Le.width*jn),Jt=Math.floor(Le.height*jn),O.isDataArrayTexture?Ut=Le.depth:O.isData3DTexture?Ut=Math.floor(Le.depth*jn):Ut=1,_t=0,re=0,Ct=0}tt!==null?(pe=tt.x,je=tt.y,Ke=tt.z):(pe=0,je=0,Ke=0);const be=ee.convert(I.format),Kt=ee.convert(I.type);let ve;I.isData3DTexture?(k.setTexture3D(I,0),ve=z.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(k.setTexture2DArray(I,0),ve=z.TEXTURE_2D_ARRAY):(k.setTexture2D(I,0),ve=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,I.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,I.unpackAlignment);const Te=z.getParameter(z.UNPACK_ROW_LENGTH),yn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),cr=z.getParameter(z.UNPACK_SKIP_PIXELS),un=z.getParameter(z.UNPACK_SKIP_ROWS),Ge=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_t),z.pixelStorei(z.UNPACK_SKIP_ROWS,re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ct);const ze=O.isDataArrayTexture||O.isData3DTexture,wn=I.isDataArrayTexture||I.isData3DTexture;if(O.isDepthTexture){const jn=Ot.get(O),sn=Ot.get(I),dn=Ot.get(jn.__renderTarget),Gr=Ot.get(sn.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let Br=0;Br<Ut;Br++)ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,C,Ct+Br),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,Tt,Ke+Br)),z.blitFramebuffer(_t,re,Xt,Jt,pe,je,Xt,Jt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(C!==0||O.isRenderTargetTexture||Ot.has(O)){const jn=Ot.get(O),sn=Ot.get(I);wt.bindFramebuffer(z.READ_FRAMEBUFFER,Fo),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,An);for(let dn=0;dn<Ut;dn++)ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jn.__webglTexture,C,Ct+dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jn.__webglTexture,C),wn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Tt,Ke+dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Tt),C!==0?z.blitFramebuffer(_t,re,Xt,Jt,pe,je,Xt,Jt,z.COLOR_BUFFER_BIT,z.NEAREST):wn?z.copyTexSubImage3D(ve,Tt,pe,je,Ke+dn,_t,re,Xt,Jt):z.copyTexSubImage2D(ve,Tt,pe,je,_t,re,Xt,Jt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else wn?O.isDataTexture||O.isData3DTexture?z.texSubImage3D(ve,Tt,pe,je,Ke,Xt,Jt,Ut,be,Kt,Le.data):I.isCompressedArrayTexture?z.compressedTexSubImage3D(ve,Tt,pe,je,Ke,Xt,Jt,Ut,be,Le.data):z.texSubImage3D(ve,Tt,pe,je,Ke,Xt,Jt,Ut,be,Kt,Le):O.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Tt,pe,je,Xt,Jt,be,Kt,Le.data):O.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Tt,pe,je,Le.width,Le.height,be,Le.data):z.texSubImage2D(z.TEXTURE_2D,Tt,pe,je,Xt,Jt,be,Kt,Le);z.pixelStorei(z.UNPACK_ROW_LENGTH,Te),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,cr),z.pixelStorei(z.UNPACK_SKIP_ROWS,un),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ge),Tt===0&&I.generateMipmaps&&z.generateMipmap(ve),wt.unbindTexture()},this.copyTextureToTexture3D=function(O,I,$=null,tt=null,C=0){return O.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,tt=arguments[1]||null,O=arguments[2],I=arguments[3],C=arguments[4]||0),oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,I,$,tt,C)},this.initRenderTarget=function(O){Ot.get(O).__webglFramebuffer===void 0&&k.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?k.setTextureCube(O,0):O.isData3DTexture?k.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?k.setTexture2DArray(O,0):k.setTexture2D(O,0),wt.unbindTexture()},this.resetState=function(){j=0,M=0,W=null,wt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const Kh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bv=new od(-1,1,1,-1,0,1);class Kv extends Ft{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const Qv=new Kv;class ld{constructor(t){this._mesh=new L(Qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ud extends qi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Lo.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ld(this.material)}render(t,e,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class y1 extends qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,r){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,o;this.inverse?(i=0,o=1):(i=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,i,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(r),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class _v extends qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $v{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const r=t.getSize(new et);this._width=r.width,this._height=r.height,e=new kr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:va}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ud(Kh),this.copyPass.material.blending=ba,this.clock=new Fh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let r=!1;for(let a=0,s=this.passes.length;a<s;a++){const i=this.passes[a];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),i.render(this.renderer,this.writeBuffer,this.readBuffer,t,r),i.needsSwap){if(r){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}y1!==void 0&&(i instanceof y1?r=!0:i instanceof _v&&(r=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(r,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class t5 extends qi{constructor(t,e,r=null,a=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,r){const a=t.autoClear;t.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),t.autoClear=a}}const e5={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ni extends qi{constructor(t,e,r,a){super(),this.strength=e!==void 0?e:1,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new kr(s,i,{type:va}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new kr(s,i,{type:va});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new kr(s,i,{type:va});h.texture.name="UnrealBloomPass.v"+d,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),i=Math.round(i/2)}const o=e5;this.highPassUniforms=Lo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new et(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Kh;this.copyUniforms=Lo.clone(u.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Lr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new tn,this.fsQuad=new ld(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let r=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(r,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(r,a),this.renderTargetsVertical[s].setSize(r,a),this.separableBlurMaterials[s].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,e,r,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ni.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ni.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=i}getSeparableBlurMaterial(t){const e=[];for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ni.BlurDirectionX=new et(1,0);Ni.BlurDirectionY=new et(0,1);const n5={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class r5 extends qi{constructor(){super();const t=n5;this.uniforms=Lo.clone(t.uniforms),this.material=new _x({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ld(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ch?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===J0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const a5={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new et(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`},s5="./assets/asset_02.png";let oo;function dd(){return oo||(oo=new Zh().load(s5),oo.colorSpace=le,oo.anisotropy=8),oo}function xr(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Ir(n,t=1,e=1,r=!0){const a=new Ae(n);return a.wrapS=Xn,a.wrapT=Xn,a.repeat.set(t,e),r&&(a.colorSpace=le),a.anisotropy=8,a.needsUpdate=!0,a}function Gi(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function i5(n){const{canvas:r,ctx:a}=xr(512,256),s=a.createLinearGradient(0,0,0,256);s.addColorStop(0,"#121018"),s.addColorStop(.45,"#2b1b14"),s.addColorStop(.75,"#1d120c"),s.addColorStop(1,"#0d0806"),a.fillStyle=s,a.fillRect(0,0,512,256);const i=a.createRadialGradient(512*.52,256*.62,6,512*.52,256*.62,110);i.addColorStop(0,"rgba(255, 196, 98, 1.0)"),i.addColorStop(.35,"rgba(255, 120, 38, 0.72)"),i.addColorStop(1,"rgba(255, 90, 20, 0.0)"),a.fillStyle=i,a.fillRect(0,0,512,256);const o=a.createRadialGradient(512*.28,256*.48,8,512*.28,256*.48,125);o.addColorStop(0,"rgba(255, 224, 148, 0.92)"),o.addColorStop(.45,"rgba(255, 184, 82, 0.45)"),o.addColorStop(1,"rgba(255, 160, 60, 0.0)"),a.fillStyle=o,a.fillRect(0,0,512,256);const c=a.createRadialGradient(512*.8,256*.42,6,512*.8,256*.42,95);c.addColorStop(0,"rgba(148, 192, 255, 0.75)"),c.addColorStop(.5,"rgba(84, 128, 210, 0.28)"),c.addColorStop(1,"rgba(40, 70, 140, 0.0)"),a.fillStyle=c,a.fillRect(0,0,512,256),a.save(),a.translate(512*.8,256*.41),a.beginPath(),a.moveTo(-23,33),a.lineTo(-23,-12),a.bezierCurveTo(-23,-40,23,-40,23,-12),a.lineTo(23,33),a.closePath(),a.clip();const l=a.createLinearGradient(0,-35,0,33);l.addColorStop(0,"#657faa"),l.addColorStop(.64,"#b6c9cf"),l.addColorStop(1,"#738aa0"),a.fillStyle=l,a.fillRect(-24,-39,48,73),a.fillStyle="#37332d",a.fillRect(-1,-36,2.4,70),a.fillRect(-24,-10,48,2.3),a.fillRect(-24,11,48,2.3),a.restore(),a.save(),a.translate(512*.13,256*.47),a.beginPath(),a.moveTo(-8,-15),a.quadraticCurveTo(0,-17,8,-15),a.lineTo(17,12),a.quadraticCurveTo(0,16,-17,12),a.closePath(),a.clip();const u=a.createLinearGradient(0,-16,0,14);u.addColorStop(0,"#c38f5a"),u.addColorStop(.5,"#fff1ce"),u.addColorStop(1,"#e7b67c"),a.fillStyle=u,a.fillRect(-18,-18,36,36),a.lineWidth=.9,a.strokeStyle="rgba(87,47,28,.48)";for(let b=-4;b<=4;b++)a.beginPath(),a.moveTo(b*2.3,-17),a.lineTo(b*4.4,16),a.stroke();a.restore(),a.fillStyle="rgba(250,202,141,.45)",a.fillRect(512*.67,256*.29,3,256*.27),a.fillStyle="rgba(169,122,77,.29)",a.fillRect(512*.47,256*.59,512*.21,2);const d=Gi(991);for(let b=0;b<65;b++){const m=71.68+d()*512*.35,x=256*.18+d()*256*.62,P=1.5+d()*3.5;a.fillStyle=`rgba(255, 232, 168, ${.4+d()*.5})`,a.beginPath(),a.arc(m,x,P,0,Math.PI*2),a.fill()}const f=new Ae(r);f.mapping=Cc,f.colorSpace=le;const h=new W0(n),p=h.fromEquirectangular(f);return f.dispose(),h.dispose(),p.texture}function o5(n=2.5,t=2){const a=xr(512,512),s=xr(512,512),i=Gi(101);a.ctx.fillStyle="#33231b",a.ctx.fillRect(0,0,512,512),s.ctx.fillStyle="#1c1c1c",s.ctx.fillRect(0,0,512,512);const o=10,c=4,l=512/o,u=512/c,d=5,f=[[128,102,79],[109,89,73],[149,112,81],[95,80,69],[135,106,84],[82,73,65],[151,120,90]];for(let h=0;h<o;h++){const p=h%2*(u*.5);for(let b=-1;b<=c;b++){const m=b*u+p,x=h*l,P=f[Math.floor(i()*f.length)],S=.84+i()*.34,v=Math.min(255,Math.floor(P[0]*S)),T=Math.min(255,Math.floor(P[1]*S)),j=Math.min(255,Math.floor(P[2]*S)),M=a.ctx.createLinearGradient(m,x,m,x+l);M.addColorStop(0,`rgb(${Math.min(255,v+18)},${Math.min(255,T+14)},${Math.min(255,j+10)})`),M.addColorStop(.5,`rgb(${v},${T},${j})`),M.addColorStop(1,`rgb(${Math.max(0,v-24)},${Math.max(0,T-18)},${Math.max(0,j-14)})`),a.ctx.fillStyle=M,a.ctx.fillRect(m+d*.5,x+d*.5,u-d,l-d);for(let y=0;y<32;y++){const w=m+d+i()*(u-d*2),g=x+d+i()*(l-d*2),V=i()>.45;a.ctx.fillStyle=V?`rgba(22,12,8,${.09+i()*.18})`:`rgba(220,170,125,${.06+i()*.12})`,a.ctx.fillRect(w,g,2+i()*7,1+i()*3)}const W=Math.floor(178+i()*58);s.ctx.fillStyle=`rgb(${W},${W},${W})`,s.ctx.fillRect(m+d*.6,x+d*.6,u-d*1.2,l-d*1.2),s.ctx.strokeStyle="#555555",s.ctx.lineWidth=2,s.ctx.strokeRect(m+d*.6,x+d*.6,u-d*1.2,l-d*1.2)}}return{map:Ir(a.canvas,n,t,!0),bumpMap:Ir(s.canvas,n,t,!1)}}function c5(){const{canvas:t,ctx:e}=xr(512,512),r=Gi(2026);e.fillStyle="#eeeded",e.fillRect(0,0,512,512);for(let s=0;s<512;s+=4)e.fillStyle=s%16?"rgba(95,95,95,.027)":"rgba(88,88,88,.046)",e.fillRect(s,0,1,512);for(let s=0;s<512;s+=3)e.fillStyle="rgba(146,146,146,"+(.012+r()*.023)+")",e.fillRect(0,s,512,1);function a(s,i){e.save(),e.translate(s,i);for(const o of[-1,1]){e.save(),e.scale(o,1),e.strokeStyle="rgba(85,85,85,.12)",e.lineWidth=2.1,e.beginPath(),e.moveTo(0,65),e.bezierCurveTo(4,39,35,34,35,7),e.bezierCurveTo(35,-5,16,-13,16,-29),e.bezierCurveTo(16,-45,9,-51,0,-64),e.stroke();for(const[c,l,u]of[[14,41,.7],[28,26,.67],[34,6,.17],[19,-15,-.65],[14,-36,-.6]])e.save(),e.translate(c,l),e.rotate(u),e.fillStyle="rgba(98,98,98,.1)",e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-7,-1,-12,-9,-12,-17),e.bezierCurveTo(-2,-14,2,-8,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(2,-4,7,-10,15,-12),e.bezierCurveTo(12,-4,6,0,0,0),e.fill(),e.restore();e.restore()}e.fillStyle="rgba(102,102,102,.12)";for(const o of[-10,0,10])e.beginPath(),e.ellipse(0,o,2.5,3.2,0,0,Math.PI*2),e.fill();e.restore()}for(let s=-1;s<=4;s++)for(let i=-1;i<=4;i++)a((i+s%2*.5)*128,s*128);return Ir(t,4,3.8,!0)}function l5(){const e=xr(1024,1024),r=xr(1024,1024),a=xr(1024,1024),s=Gi(404),i=8,o=1024/i;for(let c=0;c<i;c++){const l=c*o,u=3,d=s()*(1024/u);for(let f=-1;f<=u;f++){const h=f*(1024/u)+d,p=1024/u,b=.75+s()*.45,m=Math.floor(98*b),x=Math.floor(55*b),P=Math.floor(28*b);e.ctx.fillStyle=`rgb(${m},${x},${P})`,e.ctx.fillRect(l,h,o,p);const S=Math.floor(66+s()*48);a.ctx.fillStyle=`rgb(${S},${S},${S})`,a.ctx.fillRect(l,h,o,p),r.ctx.fillStyle="#c8c8c8",r.ctx.fillRect(l+2,h+2,o-4,p-4);for(let v=0;v<42;v++){const T=l+2+s()*(o-4),j=s()>.4;e.ctx.strokeStyle=j?`rgba(26, 12, 5, ${.12+s()*.24})`:`rgba(178, 116, 62, ${.09+s()*.15})`,e.ctx.lineWidth=.8+s()*2.2,e.ctx.beginPath(),e.ctx.moveTo(T,h),e.ctx.bezierCurveTo(T+(s()-.5)*10,h+p*.33,T+(s()-.5)*10,h+p*.66,T+(s()-.5)*6,h+p),e.ctx.stroke(),r.ctx.strokeStyle=j?"rgba(85,85,85,0.24)":"rgba(235,235,235,0.18)",r.ctx.lineWidth=1,r.ctx.stroke()}e.ctx.strokeStyle="#160b05",e.ctx.lineWidth=3,e.ctx.strokeRect(l,h,o,p),r.ctx.strokeStyle="#181818",r.ctx.lineWidth=4,r.ctx.strokeRect(l,h,o,p),a.ctx.strokeStyle="#eeeeee",a.ctx.lineWidth=4,a.ctx.strokeRect(l,h,o,p)}}return{map:Ir(e.canvas,3,3,!0),bumpMap:Ir(r.canvas,3,3,!1),roughnessMap:Ir(a.canvas,3,3,!1)}}function u5(n=0){const{canvas:r,ctx:a}=xr(256,512),s=[{base:"#8b2230",band1:"#b69a6e",band2:"#72212b",accent:"#a87a52"},{base:"#7e2032",band1:"#b79a7c",band2:"#621e31",accent:"#a5665b"},{base:"#995347",band1:"#d4b98c",band2:"#813e37",accent:"#bb8a52"},{base:"#8e2930",band1:"#bfa077",band2:"#76202b",accent:"#aa7750"}],i=s[n%s.length];a.fillStyle=i.base,a.fillRect(0,0,256,512);const o=[{y:70,hh:6,col:i.band1},{y:83,hh:30,col:i.accent},{y:122,hh:6,col:i.band1},{y:377,hh:18,col:i.band2}];for(const c of o){a.fillStyle=c.col,a.fillRect(0,c.y,256,c.hh),a.fillStyle=i.base;for(let l=8;l<256;l+=24)a.beginPath(),a.moveTo(l,c.y+4),a.lineTo(l+10,c.y+c.hh*.5),a.lineTo(l,c.y+c.hh-4),a.lineTo(l-10,c.y+c.hh*.5),a.closePath(),a.fill()}a.strokeStyle="rgba(0,0,0,0.16)",a.lineWidth=1.2;for(let c=0;c<512;c+=8)for(let l=0;l<256;l+=8)a.beginPath(),a.moveTo(l,c),a.lineTo(l+4,c+6),a.lineTo(l+8,c),a.stroke();return Ir(r,1,1,!0)}function mu(n=0){const{canvas:r,ctx:a}=xr(256,256),s=Gi(500+n*37);if(n===0){a.fillStyle="#8b191f",a.fillRect(0,0,256,256),a.fillStyle="rgba(20, 62, 38, 0.72)";for(let i=0;i<256;i+=64)a.fillRect(i,0,22,256),a.fillRect(0,i,256,22);a.fillStyle="rgba(218, 178, 86, 0.85)";for(let i=36;i<256;i+=64)a.fillRect(i,0,3,256),a.fillRect(0,i,256,3)}else if(n===1){a.fillStyle="#172b42",a.fillRect(0,0,256,256),a.fillStyle="#e2bb67";for(let i=0;i<42;i++){const o=s()*256,c=s()*256,l=3+s()*4;a.beginPath(),a.arc(o,c,l*.45,0,Math.PI*2),a.fill(),a.fillRect(o-l,c-.8,l*2,1.6),a.fillRect(o-.8,c-l,1.6,l*2)}}else if(n===2){a.fillStyle="#e5d4b6",a.fillRect(0,0,256,256),a.fillStyle="rgba(155, 36, 36, 0.25)";for(let i=0;i<256;i+=28)a.fillRect(i,0,8,256);for(let i=0;i<24;i++){const o=s()*256,c=s()*256;a.fillStyle="#235434",a.beginPath(),a.ellipse(o-5,c,7,3.5,-.4,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(o+5,c,7,3.5,.4,0,Math.PI*2),a.fill(),a.fillStyle="#b61e24",a.beginPath(),a.arc(o,c+2,3,0,Math.PI*2),a.fill()}}else if(n===3){a.fillStyle="#194530",a.fillRect(0,0,256,256),a.strokeStyle="rgba(232, 198, 122, 0.8)",a.lineWidth=1.5;for(let i=24;i<256;i+=52)for(let o=24;o<256;o+=52){const c=o+i/52%2*24;for(let l=0;l<6;l++){const u=l*Math.PI/3;a.beginPath(),a.moveTo(c,i),a.lineTo(c+Math.cos(u)*11,i+Math.sin(u)*11),a.stroke()}}}else if(n===4){a.fillStyle="#b98d4c",a.fillRect(0,0,256,256),a.strokeStyle="rgba(255, 236, 185, 0.35)",a.lineWidth=2;for(let i=0;i<256;i+=16)for(let o=0;o<256;o+=32)a.beginPath(),a.moveTo(o,i),a.lineTo(o+16,i+12),a.lineTo(o+32,i),a.stroke()}else{a.fillStyle="#6c1622",a.fillRect(0,0,256,256),a.fillStyle="rgba(225, 195, 140, 0.28)";for(let i=0;i<256;i+=48)for(let o=0;o<256;o+=48)a.beginPath(),a.moveTo(o+24,i),a.lineTo(o+48,i+24),a.lineTo(o+24,i+48),a.lineTo(o,i+24),a.closePath(),a.fill()}return Ir(r,1,1,!0)}function w1(n="#3d2115"){const{canvas:r,ctx:a}=xr(512,512),s=Gi(313);a.fillStyle=n,a.fillRect(0,0,512,512);for(let i=0;i<180;i++){const o=s()*512;a.strokeStyle=s()>.45?"rgba(18, 7, 3, 0.26)":"rgba(138, 78, 44, 0.16)",a.lineWidth=1+s()*3.5,a.beginPath(),a.moveTo(0,o),a.bezierCurveTo(512*.3,o+(s()-.5)*14,512*.7,o+(s()-.5)*14,512,o),a.stroke()}return Ir(r,1,1,!0)}function d5(){const{canvas:n,ctx:t}=xr(256,256),e=new Ae(n);e.colorSpace=le;function r(a=new Date){t.clearRect(0,0,256,256);const c=t.createRadialGradient(128,128,12,128,128,114);c.addColorStop(0,"#f4e6c8"),c.addColorStop(.85,"#dfca9e"),c.addColorStop(1,"#b59663"),t.fillStyle=c,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.fill(),t.strokeStyle="#3a2a1d",t.lineWidth=3,t.beginPath(),t.arc(128,128,102,0,Math.PI*2),t.stroke();for(let p=0;p<12;p++){const b=p/12*Math.PI*2-Math.PI/2;t.strokeStyle="#241810",t.lineWidth=p%3===0?5:2.5,t.beginPath(),t.moveTo(128+Math.cos(b)*86,128+Math.sin(b)*86),t.lineTo(128+Math.cos(b)*102,128+Math.sin(b)*102),t.stroke()}const l=a.getHours()%12,u=a.getMinutes(),d=a.getSeconds(),f=(l+u/60)/12*Math.PI*2-Math.PI/2;t.strokeStyle="#1d120a",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.moveTo(128-Math.cos(f)*14,128-Math.sin(f)*14),t.lineTo(128+Math.cos(f)*58,128+Math.sin(f)*58),t.stroke();const h=(u+d/60)/60*Math.PI*2-Math.PI/2;t.lineWidth=4.5,t.beginPath(),t.moveTo(128-Math.cos(h)*16,128-Math.sin(h)*16),t.lineTo(128+Math.cos(h)*82,128+Math.sin(h)*82),t.stroke(),t.fillStyle="#9c722c",t.beginPath(),t.arc(128,128,7,0,Math.PI*2),t.fill(),e.needsUpdate=!0}return r(new Date),{texture:e,update:r}}function f5(){const{canvas:e,ctx:r}=xr(512,256);r.fillStyle="#e7dac0",r.fillRect(0,0,512,256),r.fillStyle="#8b1c22",r.fillRect(0,18,512,14),r.fillRect(0,224,512,14),r.fillStyle="#c89c4c",r.fillRect(0,36,512,4),r.fillRect(0,216,512,4),r.strokeStyle="rgba(180, 140, 82, 0.35)",r.lineWidth=2;for(let a=24;a<512;a+=48)r.beginPath(),r.moveTo(a,256/2-22),r.lineTo(a+22,256/2),r.lineTo(a,256/2+22),r.lineTo(a-22,256/2),r.closePath(),r.stroke();return Ir(e,1,1,!0)}const h5={uniforms:{tDiffuse:{value:null},sceneDepth:{value:null},aspect:{value:1},amount:{value:0},clipPlanes:{value:new et(.1,40)},focusDistance:{value:1},depthBand:{value:.24}},vertexShader:`
    varying vec2 uvScene;
    void main(){uvScene=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    uniform sampler2D tDiffuse, sceneDepth;
    uniform float aspect, amount, focusDistance, depthBand;
    uniform vec2 clipPlanes;
    varying vec2 uvScene;
    float eyeDepth(vec2 p) {
      float depth = texture2D(sceneDepth,p).r;
      return clipPlanes.x*clipPlanes.y/(clipPlanes.y - depth*(clipPlanes.y-clipPlanes.x));
    }
    void main() {
      vec3 centre = texture2D(tDiffuse,uvScene).rgb;
      float z = eyeDepth(uvScene);
      float blur = smoothstep(depthBand,depthBand+1.4,abs(z-focusDistance));
      if (blur*amount < .012) {gl_FragColor=vec4(centre,1.);return;}
      vec2 radius = vec2(1./aspect,1.)*.0068*blur*amount;
      vec3 sum=centre;
      float weight=1.;
      for(int i=0;i<18;i++){
        float k=float(i)+.5, angle=k*2.39996;
        vec2 p=uvScene+vec2(cos(angle),sin(angle))*sqrt(k/18.)*radius;
        float tapZ=eyeDepth(p);
        float w=smoothstep(-.29,-.07,tapZ-z);
        sum+=texture2D(tDiffuse,p).rgb*w;
        weight+=w;
      }
      gl_FragColor=vec4(sum/weight,1.);
    }
  `},fd=`
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }
`;function p5(n=0){return new Ue({transparent:!0,depthWrite:!1,blending:Lr,side:Bt,uniforms:{uTime:{value:0},uIntensity:{value:.68},uSeed:{value:n}},vertexShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 3.8 + pos.y * 2.5 + uSeed) * 0.06 * uv.y * (0.3 + uIntensity);
        pos.x += sway;
        // Steplessly scale height & width with flame intensity
        float hScale = 0.14 + uIntensity * 1.18;
        float wScale = 0.55 + uIntensity * 0.55;
        pos.y *= hScale;
        pos.x *= wScale;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uIntensity;
      uniform float uSeed;
      ${fd}

      void main() {
        if (uIntensity < 0.015) discard;
        vec2 uv = vUv;
        float t = uTime * (1.7 + uIntensity * 1.3);

        // Domain-warped turbulent rising flames
        vec2 q = vec2(uv.x * 3.2 + uSeed, uv.y * 2.4 - t * 1.25);
        float n1 = fbm(q);
        float n2 = fbm(vec2(uv.x * 6.0 - uSeed, uv.y * 4.2 - t * 2.0) + n1 * 1.35);

        // Sheets of flame separate where air enters the gaps between the logs.
        float z = uv.y;
        float x = (uv.x - 0.5) * 2.0 + (n1 - 0.5) * (0.09 + 0.63 * z);
        float left  = 0.68 - abs(x + 0.43 + 0.13 * sin(6.2*z+t*.75+uSeed)) * 2.7;
        float mid   = 0.94 - abs(x + 0.18 * sin(5.7*z-t*.65+uSeed)) * 2.0;
        float right = 0.74 - abs(x - 0.42 + 0.12 * sin(8.1*z+t*.82)) * 2.9;
        float fuel = max(mid,max(left,right)) - z*1.18 + (n2-.38)*.65;
        float edge = smoothstep(.04,.18,fuel) * smoothstep(0.,.1,z);
        float hot = smoothstep(.12,.89,fuel) * (1.-.22*z);
        vec3 col = mix(vec3(1.28,.16,.009),vec3(2.35,1.16,.22),hot);
        float alpha = edge * (.27+.19*hot) * smoothstep(.015,.15,uIntensity);
        gl_FragColor = vec4(col,alpha);
      }
    `})}function x5(){return new Ue({uniforms:{uTime:{value:0},uIntensity:{value:.68}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      uniform float uTime;
      uniform float uIntensity;
      ${fd}

      void main() {
        float n = fbm(vUv * 12.0);
        float cracks = smoothstep(0.54, 0.78, n);
        float pulse = 0.75 + 0.25 * sin(uTime * 2.4 + n * 12.0);
        // Deep matte charred wood with rich molten orange-red glowing cracks
        float glowStrength = (0.22 + uIntensity * 1.05) * pulse;
        vec3 charCol = vec3(0.035, 0.022, 0.018);
        vec3 emberCol = mix(vec3(0.75, 0.09, 0.01), vec3(1.0, 0.42, 0.04), smoothstep(0.55, 0.85, n * (0.7 + uIntensity * 0.55)));
        vec3 col = mix(charCol, emberCol * glowStrength, cracks);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function m5(){return new Ue({transparent:!0,depthWrite:!1,blending:Lr,uniforms:{uTime:{value:0},uIgnite:{value:1},uMode:{value:0},uStarburst:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uScreenHeight:{value:1080}},vertexShader:`
      attribute float aPhase;
      attribute float aSize;
      attribute float aHeightNorm;
      attribute vec3 aAltColor;
      varying float vPhase;
      varying float vBrightness;
      varying float vGlint;
      varying vec3 vColor;
      uniform float uTime;
      uniform float uIgnite;
      uniform float uMode;
      uniform float uStarburst;
      uniform float uScreenHeight;

      void main() {
        vPhase = aPhase;
        float reveal = smoothstep(aHeightNorm - .10, aHeightNorm + .035, uIgnite * 1.1)
                     * smoothstep(0., .035, uIgnite);
        float temper = fract(aPhase * 7.617);
        float pulse = .5 + .5 * sin(uTime * (.75 + .75 * temper) + aPhase);
        float brightness = .57 + .49 * temper + .15 * pulse;
        vGlint = step(.85,fract(aPhase*3.703)) * pow(pulse, 3.8) + uStarburst * .55;
        vec3 warmGold = mix(vec3(1., .32, .058), vec3(1., .70, .31), temper);

        if (uMode > 0.5 && uMode < 1.5) {
          // Mode 1: Cascading golden shimmer wave + extra sparkle
          float wave = .5 + .5 * sin(aHeightNorm * 15. - uTime * 2.7 + .5 * sin(aPhase));
          brightness = .33 + .93 * wave * wave + .12 * pulse;
          vColor = mix(warmGold, vec3(1., .90, .66), wave);
        } else if (uMode >= 1.5 && uMode < 2.5) {
          // Mode 2: Cozy Vintage Multicolor
          vColor = mix(aAltColor, vec3(1., .73, .39), .045);
          brightness = .68 + .29 * pulse;
        } else {
          // Mode 0: Signature Warm Starry Bokeh
          vColor = warmGold;
        }

        // Magic starburst boost
        brightness += uStarburst * (.35 + .5 * pulse);
        vBrightness = brightness * reveal * 1.40;

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uScreenHeight * .175 / max(1.,-mvPosition.z), 3., 94.)
                     * (.82 + .18 * reveal + uStarburst * .14) * (1.+.87*vGlint);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying float vPhase;
      varying float vBrightness;
      varying float vGlint;
      varying vec3 vColor;

      void main() {
        if (vBrightness < 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float tilt = .64 * sin(vPhase * 4.);
        vec2 bulb = mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt)) * uv * (1.+.87*vGlint);
        float fil = exp(-dot(bulb * vec2(1.25,.81), bulb * vec2(1.25,.81)) * 164.);
        float glass = exp(-dot(bulb,bulb) * 68.);
        float aura = .205 * exp(-d*d*16.) * (1.-smoothstep(.3,.5,d));
        vec2 spoke = mat2(.985,-.174,.174,.985) * uv;
        float rays = (exp(-abs(spoke.x)*95.-abs(spoke.y)*5.)
                     +exp(-abs(spoke.y)*95.-abs(spoke.x)*5.)) * vGlint * (1.-smoothstep(.37,.50,d));
        vec3 filament = mix(vColor,vec3(1.,.89,.56), .32);
        vec3 light = filament * fil * 3.5 + vColor * (.82*glass + aura + 1.45*rays);
        gl_FragColor = vec4(light * vBrightness, 1.);
      }
    `})}function b5(){return new Ue({transparent:!0,depthWrite:!1,blending:Lr,side:Bt,uniforms:{uTime:{value:0},uLit:{value:1},uSeed:{value:0}},vertexShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uSeed;
      void main() {
        vUv = uv;
        vec3 pos = position;
        pos.x += sin(uTime * 5.2 + uSeed + uv.y * 3.0) * 0.012 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uLit;
      void main() {
        if (uLit < 0.01) discard;
        vec2 p = vUv - vec2(0.5, 0.34);
        // Teardrop silhouette
        float taper = mix(1.0, 2.5, clamp(vUv.y, 0.0, 1.0));
        p.x *= taper * 1.95;
        p.y *= 1.15;
        float d = length(p);
        float body = smoothstep(0.45, 0.05, d);
        float core = smoothstep(0.24, 0.0, length(p + vec2(0.0, 0.06)));
        vec3 col = mix(vec3(1.0, 0.52, 0.08), vec3(1.0, 0.95, 0.72), core);
        // Subtle blue base
        float blueBase = smoothstep(0.18, 0.0, length(vUv - vec2(0.5, 0.12)));
        col = mix(col, vec3(0.35, 0.65, 1.0), blueBase * 0.45);
        float flicker = 0.92 + 0.08 * sin(uTime * 11.0);
        gl_FragColor = vec4(col * 1.65 * flicker, body * uLit);
      }
    `})}function v5(){return new Ue({uniforms:{uTime:{value:0},uAurora:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uAurora;
      ${fd}

      void main() {
        // Deep cozy winter night indigo gradient (Ref Image 2 moody blue dusk)
        vec3 topCol = vec3(.002, .006, .018);
        vec3 midCol = vec3(.007, .015, .036);
        vec3 botCol = vec3(.016, .027, .053);
        vec3 col = mix(botCol, midCol, smoothstep(0.0, 0.48, vUv.y));
        col = mix(col, topCol, smoothstep(0.48, 1.0, vUv.y));

        // Twinkling winter stars
        vec2 grid = floor(vUv * vec2(70.0, 95.0));
        float starRnd = hash(grid);
        if (starRnd > 0.965 && vUv.y > 0.3) {
          vec2 cell = fract(vUv * vec2(70.0, 95.0)) - 0.5;
          float s = smoothstep(0.28, 0.0, length(cell));
          float tw = 0.55 + 0.45 * sin(uTime * 2.5 + starRnd * 50.0);
          col += vec3(0.85, 0.92, 1.0) * s * tw * 0.85;
        }

        // Two folds of an auroral curtain. Each has a thin lower edge and
        // long vertical rays above it, visible through the middle panes.
        if (uAurora > 0.01) {
          float t=uTime*.11;
          vec3 glow=vec3(0.);
          for(int i=0;i<2;i++){
            float layer=float(i);
            float x=vUv.x+layer*.14;
            float fold=.425+.136*layer + .105*sin(5.8*x+t*.69)
                       + .045*sin(14.*x-t*.72) + .068*x;
            float height=vUv.y-fold;
            float lean=x+.24*height+.021*sin(7.*x+t);
            float rays=.34+.66*fbm(vec2(lean*66.-t*1.5,layer+t*.25));
            float veil=exp(-max(height,0.)*(10.+4.*layer))*smoothstep(-.016,.018,height);
            float edge=exp(-abs(height)*81.);
            float folds=.53+.47*pow(.5+.5*sin(16.*x-1.1*t+layer),2.);
            vec3 bottom=mix(vec3(.035,.92,.48),vec3(.045,.60,.78),layer);
            vec3 upper=mix(vec3(.12,.36,.85),vec3(.52,.17,.65),layer);
            glow+=folds*(bottom*.46*edge+mix(bottom,upper,smoothstep(.015,.15,height))*veil*rays*.92);
          }
          col+=glow*uAurora;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function co(n=16755268,t=24,e=!0){return new Ue({transparent:!0,depthWrite:!1,blending:e?Lr:Ws,uniforms:{uColor:{value:new At(n)},uSize:{value:t},uOpacity:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute float aScale;
      attribute float aAlpha;
      varying float vAlpha;
      uniform float uSize;
      uniform float uPixelRatio;
      void main() {
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uSize * aScale * uPixelRatio * (10.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying float vAlpha;
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.04, d);
        gl_FragColor = vec4(uColor * (1.0 + glow * 0.5), glow * vAlpha * uOpacity);
      }
    `})}function j1(n=16756298,t=.24){return new Ue({transparent:!0,depthWrite:!1,blending:Lr,side:Bt,uniforms:{uColor:{value:new At(n)},uOpacity:{value:t}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        float d = length((vUv - 0.5) * 2.0);
        if (d > 1.0) discard;
        float falloff = pow(1.0 - d, 2.4);
        gl_FragColor = vec4(uColor, falloff * uOpacity);
      }
    `})}function tr(n,t=!1){const e=n[0].index!==null,r=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},i={},o=n[0].morphTargetsRelative,c=new Ft;let l=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;i[h]===void 0&&(i[h]=[]),i[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(e){let u=0;const d=[];for(let f=0;f<n.length;++f){const h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(const u in s){const d=T1(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in i){const d=i[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let b=0;b<i[u].length;++b)h.push(i[u][b][f]);const p=T1(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function T1(n){let t,e,r,a=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=u.normalized),r!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const i=new t(s),o=new Se(i,e,r);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const d=c/e;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<e;p++){const b=u.getComponent(f,p);o.setComponent(f+d,p,b)}}else i.set(u.array,c);c+=u.count*e}return a!==void 0&&(o.gpuType=a),o}const Pn=Math.PI*2,hd=Qt.clamp,ke=Qt.smoothstep,Ce=(n,t,e)=>new N(n,t,e);function Ri(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function zr(n,t,e){const r=[],a=[],s=[];for(let o=0;o<=t;o++)for(let c=0;c<=n;c++){const l=c/n,u=o/t;if(e(l,u).toArray(r,r.length),a.push(l,u),c<n&&o<t){const d=o*(n+1)+c,f=d+n+1;s.push(d,d+1,f,d+1,f+1,f)}}const i=new Ft;return i.setAttribute("position",new xt(r,3)),i.setAttribute("uv",new xt(a,2)),i.setIndex(s),i.computeVertexNormals(),i}function Do(n,t){const e=(n-.5)*Pn,r=(t-.5)*Math.PI,a=Math.cos(r);return Ce(Math.sin(e)*a,Math.sin(r),Math.cos(e)*a)}function gs(n,t,e){const{x:r,y:a,z:s}=Do(t,e);if(n==="head"){const l=1+.12*Math.exp(-((a+.12)**2)/.094)-.13*ke(-a,.25,.95),u=.036*Math.exp(-((Math.abs(r)-.22)**2/.042+(a+.21)**2/.056)),d=.018*Math.exp(-(r*r/.024+(a-.02)**2/.18));return Ce(.171*r*l,.158*a,.146*s*(1-.06*a)+ke(s,.45,.85)*(u+d))}const i=ke(r,-.4,.64),o=Math.exp(-((r-.28)**2)/.27),c=.03*Math.exp(-((r-.52)**2/.12+(a+.14)**2/.37))*ke(s,.12,.83);return Ce(.035+.325*r-.034*s*r,.134+.022*i+.028*o+a*(.121+.039*i)+.01*Math.max(0,a)*o,-.111+.191*s*(1+.15*i)+.165*r*r+.019*r+c)}function bu(n,t,e,r,a,s){const i=a-e,o=s-r,c=hd(((n-e)*i+(t-r)*o)/(i*i+o*o),0,1);return Math.hypot(n-e-c*i,t-r-c*o)}function Jc(n,t,e=0){const r=t/.158,a=1+.12*Math.exp(-((r+.12)**2)/.094)-.13*ke(-r,.25,.95),s=n/(.171*a),i=Math.sqrt(Math.max(.001,1-s*s-r*r)),o=gs("head",.5+Math.atan2(s,i)/Pn,.5+Math.asin(r)/Math.PI);return[n,t,o.z+e]}function M1(n){const r=document.createElement("canvas");r.width=768,r.height=384;const a=r.getContext("2d"),s=a.createImageData(768,384),i=Ri(n==="head"?19:23);for(let c=0;c<384;c++)for(let l=0;l<768;l++){const u=(l+.5)/768,d=1-(c+.5)/384,{x:f,y:h,z:p}=Do(u,d),b=Math.abs(f);let m,x;if(n==="head"){const W=.023*Math.sin(15*h+5*f),y=(1-ke(Math.min(bu(b+W,h,.055,.4,.19,.68),bu(b+W,h,.19,.68,.36,.39),bu(b+W,h,.48,.38,.64,.76)),.009,.069))*ke(h,.37,.48)*(1-ke(h,.67,.84)),w=1-ke(Math.abs(h-(.05-.11*(b-.46)+.17*Math.sin(b*2.6+1.6))),.022,.066),g=1-ke(Math.abs(h-(-.08+.2*(b-.62)**2-.14*Math.sin(b*3.7))),.015,.057),V=Math.max(y,Math.max(w,g)*ke(b,.4,.78)),q=ke(Math.cos(f*28+p*4.2+.7*Math.sin(h*5)),.58,.96)*ke(h,.32,.88);m=Math.max(V*ke(p,-.08,.42)*(.58+.08*Math.sin(h*20+f*6)),q*.47),x=Math.max(1-ke(h,-.45,-.06),.74*Math.exp(-((b-.42)**2/.044+(h-.12)**2/.047))*ke(p,.3,.85)),x=Math.max(x,ke(p,.6,.91)*Math.exp(-((b-.18)**2/.14+(h+.24)**2/.08)))}else{const W=f*31+3.1*h+1.27*Math.sin(4.6*h+2.7*f)+1.3*Math.sin(5.4*f+2.1*p),y=ke(Math.cos(W),.43,.96)*ke(h,-.76,-.18),w=ke(h,.48,.94)*(.8+.2*Math.sin(f*12));m=Math.max(y*.79,w*.84),x=1-ke(h,-.87,-.39)}const P=i()*.068+.022*Math.sin(93*u+22*Math.sin(7*d)),S=hd(m*.84+P,0,.94),v=[206,138,77],T=[97,56,35],j=[240,213,164],M=(c*768+l)*4;for(let W=0;W<3;W++){const y=v[W]+(T[W]-v[W])*S;s.data[M+W]=Math.round(y+(j[W]-y)*x*.92)}s.data[M+3]=255}a.putImageData(s,0,0),a.lineWidth=.63;for(let c=0;c<26e3;c++){const l=i()*768,u=i()*384,d=Math.sign(l-768/2),f=d*(n==="head"?1.9:3);a.strokeStyle=i()>.48?"rgba(255,227,167,.29)":"rgba(76,41,27,.24)",a.beginPath(),a.moveTo(l,u),a.lineTo(l+f*(.6+i()),u+1+i()*2.8),a.stroke()}const o=new Ae(r);return o.colorSpace=le,o.anisotropy=4,o}function P5(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=Ri(1218);t.fillStyle="#888",t.fillRect(0,0,128,128);for(let a=0;a<2900;a++){const s=e()*128,i=e()*128;t.strokeStyle=e()>.5?"#b7b7b7":"#5b5b5b",t.lineWidth=.6+e()*.6,t.beginPath(),t.moveTo(s,i),t.lineTo(s+1+e()*1.4,i+2+e()*3),t.stroke()}const r=new Ae(n);return r.wrapS=r.wrapT=Xn,r.repeat.set(5.5,3.5),r}function Wr(n,t,e={}){return new Ne({color:n,roughness:.92,metalness:0,sheen:.85,sheenColor:14596230,sheenRoughness:.65,bumpMap:t,bumpScale:65e-5,...e})}function _e(n,t,e){const r=new L(t,e);return n.add(r),r.castShadow=r.receiveShadow=!0,r}function ia(n,t,e,r){const a=_e(n,new Et(1,28,20),t);return a.position.set(...e),a.scale.set(...r),a}function zi(n,t,e,r){const a=new We(e.map(s=>Ce(...s)));return _e(n,new Ze(a,18,r,5,!1),t)}function W1(n,t,e,r){const a=Ri(t==="head"?197:1912),s=[],i=[],o=[],c=e.image,l=c.getContext("2d").getImageData(0,0,c.width,c.height).data,u=Ce(0,1,0);for(let h=0;h<r;h++){const p=a(),b=.5+Math.asin(a()*1.96-.98)/Math.PI,m=Do(p,b);if(t==="head"&&m.z>.72&&m.y<.24&&m.y>-.29)continue;const x=gs(t,p,b),P=gs(t,p+1e-4,b).sub(x),S=gs(t,p,b+1e-4).sub(x),v=P.cross(S).normalize(),T=t==="head"?Ce(m.x*1.6,-.45,-.59):Ce(.96,-.43,-.11);T.addScaledVector(v,-T.dot(v)).normalize();let j=Ce(0,0,0).crossVectors(T,v);j.lengthSq()<.01&&j.crossVectors(u,v),j.normalize().multiplyScalar(38e-5+a()*43e-5);const M=(t==="head"?.0065:.0095)*(.65+a()*.75),W=x.clone().addScaledVector(v,3e-4),y=W.clone().addScaledVector(T,M).addScaledVector(v,M*(.23+.26*a())),w=4*(Math.min(c.height-1,Math.floor((1-b)*c.height))*c.width+Math.min(c.width-1,Math.floor(p*c.width))),g=new At().setRGB(l[w]/255,l[w+1]/255,l[w+2]/255,le);g.multiplyScalar(.76+a()*.6);for(const V of[W.clone().sub(j),W.clone().add(j),y])s.push(V.x,V.y,V.z),i.push(v.x,v.y,v.z),o.push(g.r,g.g,g.b)}const d=new Ft;d.setAttribute("position",new xt(s,3)),d.setAttribute("normal",new xt(i,3)),d.setAttribute("color",new xt(o,3));const f=_e(n,d,new lt({vertexColors:!0,side:Bt,roughness:1}));f.castShadow=!1}function Qh(n){const t=n?[[-.198,.143,.003],[-.251,.114,.041],[-.288,.072,.097],[-.278,.05,.158],[-.239,.052,.213],[-.194,.065,.254],[-.148,.065,.281],[-.11,.056,.297],[-.087,.049,.31]]:[[-.11,.13,.008],[-.081,.1,.049],[-.054,.062,.101],[-.08,.043,.163],[-.122,.034,.209],[-.163,.033,.249],[-.199,.032,.279],[-.236,.031,.305],[-.255,.03,.323]];return new We(t.map(e=>Ce(...e)))}const g1=[.046,.047,.044,.037,.034,.033,.042,.042,.003],H1=[.043,.047,.043,.034,.026,.024,.03,.027,.003];function _h(n,t,e,r=0){const a=e*8,s=Math.min(7,Math.floor(a)),i=a-s,o=hd((e-.76)/.24,0,1),c=Math.sqrt(Math.max(1e-4,1-o*o)),l=(e>.76?.043*c:Qt.lerp(g1[s],g1[s+1],i))+r,u=(e>.76?.03*c:Qt.lerp(H1[s],H1[s+1],i))+r,d=n.getTangent(e).normalize(),f=Ce(0,1,0).cross(d).normalize(),h=d.clone().cross(f).normalize(),p=t*Pn,b=.0044*Math.exp(-(((Math.abs(Math.cos(p))-.37)/.17)**2))*ke(e,.68,.89)*c*Math.max(0,Math.sin(p));return n.getPoint(e).addScaledVector(f,l*Math.cos(p)).addScaledVector(h,u*Math.sin(p)-b)}function O1(n,t,e){const r=Qh(t),a=[],s=new At(13671016),i=new At(9792587),o=new At(15192491),c=zr(36,60,(l,u)=>{const d=l*Pn,f=Math.exp(-(((Math.abs(Math.cos(d))-.37)/.16)**2))*ke(u,.71,.84)*Math.max(0,Math.sin(d)),h=s.clone().lerp(i,ke(Math.sin(u*Pn*3.7+.65*Math.cos(d)),.54,.97)*.73).lerp(o,ke(u,.49,.81)).multiplyScalar(1-.13*f);return a.push(h.r,h.g,h.b),_h(r,l,u)});c.setAttribute("color",new xt(a,3)),_e(n,c,Wr(16777215,e,{vertexColors:!0,side:Bt}))}function Yn(n,t,e=0){const r=Math.sqrt(1-n*n),a=r*Math.cos(t),s=r*Math.sin(t),i=gs("body",.5+Math.atan2(n,s)/Pn,.5+Math.asin(a)/Math.PI),o=.0029*Math.sin(18*n+2*Math.sin(t*2.1))+.0037*Math.cos(6*t+9*n)*(.3+.7*ke(Math.abs(n),.28,.91));return i.addScaledVector(Ce(.71*n,a*1.14,s).normalize(),.012+o+e)}function S5(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createImageData(128,128),r=Ri(92512);for(let s=0;s<128;s++)for(let i=0;i<128;i++){const o=4*(s*128+i),c=r()*.12+.045*Math.cos((i+s*.23)*Math.PI);e.data[o]=Math.round(179+61*c),e.data[o+1]=Math.round(25+53*c),e.data[o+2]=Math.round(45+55*c),e.data[o+3]=255}t.putImageData(e,0,0);const a=new Ae(n);return a.colorSpace=le,a.wrapS=a.wrapT=Xn,a.repeat.set(4,3),a.anisotropy=4,a}function y5(n,t,e){const r=Wr(16777215,e,{map:S5(),sheenColor:13144200,sheen:.57,roughness:.83,side:Bt}),a=Wr(15918287,e,{sheenColor:16773588,sheen:.9,roughness:1,side:Bt}),s=new lt({color:4008230,roughness:.55,side:Bt,bumpMap:e,bumpScale:23e-5}),i=new lt({color:11109209,roughness:.81}),o=new lt({color:15316580,metalness:.66,roughness:.28}),c=new lt({color:6239011,roughness:.7}),l=Ri(34122),u=(R,A,U,G,B=!1)=>{const ut=Array.from({length:B?G:G+1},(ft,dt)=>A(dt/G)),_=new We(ut,B);_e(R,new Ze(_,G*2,U*.84,9,B),a);const Q=_.computeFrenetFrames(G,B),nt=zr(10,G,(ft,dt)=>{const rt=Math.round(G*dt),K=Pn*ft,pt=U*(1+.075*Math.cos(K*3+rt*1.75)+.05*Math.sin(K*4-rt*.89));return _.getPointAt(dt).addScaledVector(Q.normals[rt],pt*Math.cos(K)).addScaledVector(Q.binormals[rt],pt*Math.sin(K))});_e(R,nt,a);const E=[],st=[];for(let ft=0;ft<G*25;ft++){const dt=l(),rt=Math.min(G,Math.round(dt*G)),K=Pn*l(),pt=Q.normals[rt].clone().multiplyScalar(Math.cos(K)).addScaledVector(Q.binormals[rt],Math.sin(K)),X=_.getPointAt(dt).addScaledVector(pt,U*(.91+.09*l())),D=U*(.1+.13*l()),z=U*(.07+.04*l()),Mt=Q.tangents[rt],ht=X.clone().addScaledVector(Mt,D).addScaledVector(pt,D);for(const Wt of[X.clone().addScaledVector(Mt,-z),X.clone().addScaledVector(Mt,z),ht])E.push(Wt.x,Wt.y,Wt.z),st.push(pt.x,pt.y,pt.z)}const yt=new Ft;yt.setAttribute("position",new xt(E,3)),yt.setAttribute("normal",new xt(st,3)),_e(R,yt,a).castShadow=!1},d=R=>2.27-4.57*R,f=R=>-.66-.052*Math.cos(R),h=R=>.84+.076*Math.cos(R)-.025*Math.sin(R),p=(R,A,U=0)=>{const G=d(A);return Yn(Qt.lerp(f(G),h(G),R),G,U)};_e(n,zr(64,60,p),r),u(n,R=>p(0,R,.002),.013,68),u(n,R=>p(1,R,.002),.014,70);for(const R of[0,1])u(n,A=>p(A,R,.002),.01,42);u(n,R=>{const A=1.17-.1*Math.sin(R*Math.PI);return Yn(Qt.lerp(f(A),h(A),R),A,.004)},.0085,52);const m=R=>.19+.05*Math.cos(R-.5);_e(n,zr(9,72,(R,A)=>{const U=d(A);return Yn(m(U)+(R-.5)*.2,U,.01)}),s);for(const R of[-.077,.077]){const A=Array.from({length:53},(U,G)=>{const B=d(G/52);return Yn(m(B)+R,B,.0108)});_e(n,new Ze(new We(A),65,.0011,5,!1),i)}const x=new vt;n.add(x);const P=1.26,S=m(P),v=Yn(S+.002,P).sub(Yn(S-.002,P)).normalize(),T=Yn(S,P-.002).sub(Yn(S,P+.002)).normalize(),j=Ce(0,0,0).crossVectors(v,T).normalize();T.crossVectors(j,v),x.quaternion.setFromRotationMatrix(new xe().makeBasis(v,T,j)),x.position.copy(Yn(S,P,.017));const M=(R,A,U)=>{const G=new Fe;return G.moveTo(-R+U,-A),G.lineTo(R-U,-A),G.quadraticCurveTo(R,-A,R,-A+U),G.lineTo(R,A-U),G.quadraticCurveTo(R,A,R-U,A),G.lineTo(-R+U,A),G.quadraticCurveTo(-R,A,-R,A-U),G.lineTo(-R,-A+U),G.quadraticCurveTo(-R,-A,-R+U,-A),G.getPoints(5)},W=new Fe(M(.037,.03,.007)),y=new Ta(M(.028,.021,.004).reverse());W.holes.push(y),_e(x,new kn(W,{depth:.0035,bevelEnabled:!0,bevelSize:.0014,bevelThickness:.0014,bevelSegments:2}),o),zi(x,o,[[0,.025,.005],[.001,.004,.006],[.001,-.016,.007]],.0023);for(const R of[-.395,-.125,.62]){const U=Yn(R,1.1,.011),G=Yn(R,1.1+.001).sub(Yn(R,1.1-.001)).cross(Yn(R+.001,1.1).sub(Yn(R-.001,1.1))).normalize(),B=ia(n,o,U.toArray(),[.011,.011,.004]);B.quaternion.setFromUnitVectors(Ce(0,0,1),G);for(const ut of[-1,1])ia(n,c,U.clone().addScaledVector(G,.0037).addScaledVector(v,ut*.0025).toArray(),[.0012,.0012,6e-4]).quaternion.copy(B.quaternion)}for(const R of[!0,!1]){const A=Qh(R),U=(G,B)=>{const ut=B*(R?.53:.49);return _h(A,G,ut,.006+.0018*Math.sin(19*ut+.4*Math.cos(Pn*G)))};_e(n,zr(36,30,U),r),u(n,G=>U(G,1),.01,40,!0)}const w=new vt;t.add(w),w.position.set(.018,.137,-.04),w.rotation.z=-.072;const g=new We([Ce(0,0,0),Ce(.002,.035,-.003),Ce(.018,.076,-.008),Ce(.051,.106,-.009),Ce(.082,.108,-.007),Ce(.108,.09,-.004),Ce(.123,.073,0)]),V=g.computeFrenetFrames(36,!1),q=(R,A)=>{const U=Math.round(A*36),G=Pn*R,B=.081*(1-A)**1.08*(1+.06*Math.sin(7*G+2.1*A));return g.getPointAt(A).addScaledVector(V.normals[U],B*Math.cos(G)*.85).addScaledVector(V.binormals[U],B*Math.sin(G))};_e(w,zr(44,36,q),r),u(w,R=>q(R,0),.011,46,!0);const J=g.getPointAt(1);ia(w,a,J.toArray(),[.018,.019,.018]);for(let R=0;R<40;R++){const A=Do(l(),.5+Math.asin(l()*2-1)/Math.PI),U=J.clone().addScaledVector(A,.016);_e(w,new xl(.0038,0),a).position.copy(U)}Da(w),Da(x)}function Da(n){const t=new Map;for(const e of n.children.slice()){if(!e.isMesh||Array.isArray(e.material))continue;e.updateMatrix();let r=e.geometry.clone().applyMatrix4(e.matrix);if(r.index){const s=r;r=r.toNonIndexed(),s.dispose()}const a=e.material.uuid+Object.keys(r.attributes).sort().join("/");t.has(a)||t.set(a,{mat:e.material,list:[],cast:e.castShadow}),t.get(a).list.push(r),n.remove(e),e.geometry.dispose()}for(const{mat:e,list:r,cast:a}of t.values())_e(n,tr(r),e).castShadow=a,r.forEach(s=>s.dispose())}function w5(n,t,e,r,a){const s=new vt,i=new vt;s.position.set(t*.085,.073,-.006),i.position.copy(s.position).negate(),n.add(s),s.add(i);const o=[[-.082,.063],[-.046,.121],[.008,.176],[.045,.211],[.058,.197],[.072,.149],[.082,.084],[.057,.053],[0,.04]],c=[[.97,-.038],[1,-.012],[.91,.014],[.7,.008],[.37,-.006],[.008,-.009]],l=[],u=[],d=[];for(let p=0;p<c.length;p++){const[b,m]=c[p];for(const[S,v]of o)l.push(t*(.084+S*b),.11+(v-.11)*b,m+.006*(v/.211));if(p===0)continue;const x=u.length,P=o.length;for(let S=0;S<P;S++){const v=(p-1)*P+S,T=(p-1)*P+(S+1)%P;u.push(v,T,v+P,T,T+P,v+P)}d.push([x,u.length-x,p<=2?0:1])}const f=new Ft;f.setAttribute("position",new xt(l,3)),f.setIndex(u),f.computeVertexNormals();for(const[p,b,m]of d)f.addGroup(p,b,m);const h=_e(i,f,[e,r]);h.rotation.y=t*.14;for(let p=0;p<6;p++){const b=.046+p*.012,m=.094+p*.004;zi(i,a,[[t*b,m,.018],[t*(b+.005),m+.011,.015],[t*(b+.016),m+.022,.008]],.001)}return Da(i),s}function j5(n,t,e,r){const a=document.createElement("canvas");a.width=256,a.height=128;const s=a.getContext("2d"),i=Ri(67),o=s.createRadialGradient(128,68,6,128,65,82);o.addColorStop(0,"#714923"),o.addColorStop(.37,"#ac762c"),o.addColorStop(.76,"#d8ad49"),o.addColorStop(1,"#5f552a"),s.fillStyle=o,s.fillRect(0,0,256,128);for(let d=0;d<280;d++){const f=i()*Pn,h=.36+i()*.45;s.strokeStyle=i()>.52?"#e2bd66":"#916630",s.lineWidth=.5+i(),s.beginPath(),s.moveTo(128+Math.cos(f)*78*h,65+Math.sin(f)*74*h),s.lineTo(128+Math.cos(f)*82,65+Math.sin(f)*79),s.stroke()}s.fillStyle="#1d1916",s.beginPath(),s.ellipse(128,65,23,63,0,0,Pn),s.fill(),s.fillStyle="#fff2bd",s.beginPath(),s.ellipse(111,32,10,7,-.3,0,Pn),s.fill(),s.fillStyle="#f4d499",s.beginPath(),s.arc(144,80,3,0,Pn),s.fill();const c=new Ae(a);c.colorSpace=le;const l=new Ne({map:c,side:Bt,roughness:.21,clearcoat:.9,clearcoatRoughness:.12});for(const d of[-1,1]){let f=function(m,x){return Jc(d*(.071+m*.041),.027+m*.005+x,.0021)};var u=f;const h=Array.from({length:13},(m,x)=>{const P=x/6-1;return f(P,(1-P*P)*.018)}),p=Array.from({length:15},(m,x)=>{const P=x/7-1;return f(P,-.008*(1-P*P))});zi(t,r,p,.0025),zi(e,r,h,.0016);const b=zr(28,10,(m,x)=>{const P=2*m-1,S=f(P,(1-P*P)*(.034*x-.016));return S[2]+=.003*(1-P*P)*Math.sin(Math.PI*x),Ce(...S)});_e(e,b,l)}n.add(t,e),e.visible=!1}function T5(n){const t=P5(),e=new vt,r=new vt,a=new vt;e.position.y=.119,n.add(e),e.add(r,a),r.rotation.order="YXZ",r.scale.set(.99,.86,1);const s=M1("head"),i=M1("body"),o=Wr(16777215,t,{map:s}),c=Wr(16777215,t,{map:i}),l=Wr(15256742,t),u=Wr(13273728,t,{side:Bt}),d=Wr(12551502,t,{side:Bt}),f=new lt({color:4928043,roughness:.74});_e(e,zr(72,44,(_,Q)=>gs("body",_,Q)),c),W1(e,"body",i,11500);const h=zr(40,26,(_,Q)=>{const{x:nt,y:E,z:st}=Do(_,Q);return Ce(-.161+.1*nt*(1+.11*E),.129+.102*E,.09+.099*st+.033*(1-E)*.5)});_e(e,h,Wr(14596753,t)),O1(e,!0,t),O1(e,!1,t);const p=Wr(12817253,t),b=ia(e,p,[.224,.071,.113],[.091,.063,.095]);b.rotation.y=-.32;const m=ia(e,l,[.19,.043,.161],[.072,.034,.053]);m.rotation.y=-.31,ia(e,l,[.227,.034,-.086],[.073,.033,.044]);const x=Ce(.283,.124,-.04);a.position.copy(x);const P=new We([[.283,.124,-.04],[.35,.109,.01],[.365,.08,.089],[.309,.062,.165],[.211,.065,.207],[.107,.075,.207],[.039,.08,.205],[-.02,.088,.211],[-.056,.09,.232],[-.076,.085,.259]].map(_=>Ce(..._).sub(x))),S=P.computeFrenetFrames(80,!1),v=zr(18,80,(_,Q)=>{const nt=Math.round(Q*80),E=P.getPointAt(Q),st=.048*Math.max(.02,Math.sin(Math.PI*(.155+Q*.845))**.42)*(1-.16*Q);return E.addScaledVector(S.normals[nt],st*Math.cos(_*Pn)).addScaledVector(S.binormals[nt],st*Math.sin(_*Pn))}),T=[],j=new At(12880727),M=new At(8409655),W=new At(15058847);for(let _=0;_<=80;_++)for(let Q=0;Q<=18;Q++){const nt=_/80,E=ke(Math.sin(nt*Pn*6.75+.48*Math.cos(Pn*Q/18)),.05,.85),st=j.clone().lerp(M,E*.88).lerp(W,ke(nt,.85,.989));T.push(st.r,st.g,st.b)}v.setAttribute("color",new xt(T,3));const y=[];for(let _=0;_<=80;_++)for(let Q=0;Q<=18;Q++){const nt=ke(_/80,.47,1);y.push(nt*.009,nt*.034,nt*.016)}v.morphTargetsRelative=!0,v.morphAttributes.position=[new xt(y,3)];const w=_e(a,v,Wr(16777215,t,{vertexColors:!0,side:Bt}));_e(r,zr(80,48,(_,Q)=>gs("head",_,Q)),o),W1(r,"head",s,6200);const g=new vt,V=new vt;j5(r,g,V,f);const q=new lt({color:15323825,roughness:.9}),J=new vt,R=[];r.add(J);for(const _ of[-1,1]){R.push(w5(r,_,d,u,l));for(let Q=0;Q<5;Q++){const nt=Jc(_*(.039+Q%2*.01+Q%3*.003),-.02-.006*Q,9e-4);ia(J,f,nt,[.0019,.0016,.0013]),zi(J,q,[nt,[_*(.087+Q*.003),-.006-Q*.009,.183],[_*(.14+Q*.003),.004-Q*.013,.174],[_*(.18+.029*Math.sin(Q*1.6)),.002-Q*.021,.146+.024*Math.sin(Q*.86)]],66e-5)}}const A=new Fe;A.moveTo(-.018,.006),A.quadraticCurveTo(0,.013,.018,.006),A.quadraticCurveTo(.015,-.001,.003,-.009),A.quadraticCurveTo(0,-.012,-.004,-.009),A.closePath();const U=new lt({color:11629928,roughness:.48}),G=_e(J,new kn(A,{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),U);G.position.set(...Jc(0,-.017,.0015)),ia(J,U,[0,G.position.y+.003,G.position.z+.0025],[.016,.005,.0065]);for(const _ of[-1,1]){ia(J,U,[_*.011,-.016,G.position.z+.005],[.003,.0017,.0012]);const Q=[[0,-.025],[0,-.034],[_*.007,-.04],[_*.016,-.041],[_*.023,-.037]].map(([nt,E])=>Jc(nt,E,.00138));zi(J,f,Q,.0013)}y5(e,r,t),Da(e),Da(J),Da(g),Da(V),Da(r);const B=new id(16770748,.82,1.85,.69,.93,2);B.position.set(-.42,.84,.74),B.target.position.set(-.06,.26,.03),n.add(B,B.target);const ut={group:n,bodyGroup:e,head:r,tail:a,sleepEyes:g,awakeEyes:V,happyTimer:0,wakeBlend:0,advance(_,Q){this.happyTimer=Math.max(0,this.happyTimer-_);const nt=this.happyTimer>.78;this.wakeBlend=Qt.damp(this.wakeBlend,nt?1:0,nt?4.1:3.2,_);const E=this.wakeBlend,st=Math.sin(Q*(nt?1.8:1.48)),yt=this.happyTimer>1.63&&this.happyTimer<1.83,ft=nt&&E>.24&&!yt;V.visible=ft,g.visible=!ft,r.position.set(-.187+.007*E,.164+.106*E+.002*st*E,.152-.051*E),r.rotation.set(-.14-.027*E,.26-.025*E,.44-.48*E+.021*Math.sin(Q*2.5)*E,"YXZ");for(let dt=0;dt<R.length;dt++)R[dt].rotation.x=-.19*(1-E),R[dt].rotation.z=(dt===0?1:-1)*(.18-.15*E);e.scale.set(1+.0018*st,1+.015*st+.012*E,1+.0063*st),w.morphTargetInfluences[0]=E*(.37+.32*Math.sin(Q*4.2))}};return ut.advance(0,0),ut}const $h=Math.PI*2,M5=(n,t,e)=>new N(n,t,e);let vu;function tp(n,t){const e=document.createElement("canvas");e.width=e.height=n;const r=e.getContext("2d");t(r,n);const a=new Ae(e);return a.colorSpace=le,a.wrapS=a.wrapT=Xn,a.anisotropy=4,a}function qa(n,t=.89){return vu??(vu=tp(256,(e,r)=>{let a=390701;const s=()=>(a=1664525*a+1013904223>>>0)/4294967296;e.fillStyle="#dcd9d0",e.fillRect(0,0,r,r),e.lineCap="round";for(let i=0;i<14500;i++){const o=s()*r,c=s()*r,l=(s()-.5)*2.6+Math.sin(c/r*$h)*.64,u=1+s()*4.2;e.strokeStyle=s()>.45?"rgba(86,73,57,.27)":"rgba(255,255,250,.85)",e.lineWidth=.42+s()*.67,e.beginPath(),e.moveTo(o,c),e.quadraticCurveTo(o+u*.6*Math.cos(l+.09),c+u*.6*Math.sin(l+.09),o+u*Math.cos(l),c+u*Math.sin(l)),e.stroke()}})),new Ne({color:n,map:vu,bumpMap:vu,bumpScale:8e-4,roughness:t,sheen:.93,sheenRoughness:.84,sheenColor:new At(n).lerp(new At(16443331),.19)})}function W5(){const n=tp(256,(t,e)=>{const r=["#6e1b28","#7e2634","#a6323c","#cb9464","#ece1b6","#334e45"],a=e/32,s=e/32;t.fillStyle=r[0],t.fillRect(0,0,e,e),t.lineCap="round";for(let i=-1;i<=32;i++)for(let o=-1;o<=32;o++){const c=(i+32)%32,l=(o+32)%16,u=Math.abs(c-16);let d=c===3||c===28?5:1;[2,4,9,23,27,29].includes(c)&&(d=3),(u<7&&Math.abs(l-8)===u||c===16&&[2,3,13,14].includes(l))&&(d=4);const f=o*a+a*.5,h=i*s;t.strokeStyle=r[d],t.lineWidth=3.2,t.beginPath(),t.moveTo(f-a*.39,h-s*.18),t.quadraticCurveTo(f-a*.38,h+s*.37,f,h+s*.68),t.quadraticCurveTo(f+a*.36,h+s*.29,f+a*.39,h-s*.15),t.stroke(),t.strokeStyle="rgba(251,225,202,.25)",t.lineWidth=.85,t.beginPath(),t.moveTo(f-2.7,h),t.lineTo(f-.2,h+3.9),t.stroke()}});return new Ne({map:n,bumpMap:n,bumpScale:.0014,color:16774631,roughness:.93,sheen:.7,sheenColor:14262160,sheenRoughness:.84,side:Bt})}function yr(n,t,e,r,a,s,i,o){const c=new L(new Et(1,24,18),t);return c.scale.set(s,i,o),c.position.set(e,r,a),n.add(c),c}function lo(n,t,e,r=40){const a=new Sn(e.map(([i,o])=>new et(i,o)),r),s=new L(a,t);return n.add(s),s}function ci(n,t,e,r,a=12){const s=new We(e.map(o=>M5(...o))),i=new L(new Ze(s,a,r,5,!1),t);n.add(i)}function g5(n,t,e){const s=[],i=[],o=[];for(let u=0;u<=8;u++)for(let d=0;d<=70;d++){const f=u/8,h=d/70*$h,b=.137+.02*Math.sin(f*Math.PI)+.0038*Math.cos(h*3+f*3);if(s.push(b*Math.sin(h),.332+(f-.5)*.073+.011*Math.cos(h+.6),.009+b*Math.cos(h)),i.push(3*d/70,f),u<8&&d<70){const m=u*71+d;o.push(m,m+1,m+70+1,m+1,m+70+2,m+70+1)}}const c=new Ft;c.setAttribute("position",new xt(s,3)),c.setAttribute("uv",new xt(i,2)),c.setIndex(o),c.computeVertexNormals(),n.add(new L(c,t));for(const[u,d,f]of[[-.018,.218,-.074],[.043,.147,.045]]){let x=function(S,v){const T=.25*Math.sin(S*5)+f*4*S;return[u+f*S+v*.035*Math.cos(T),.332-d*S+.006*v*Math.sin(S*4),.147+.074*Math.sin(S*2.27)+.014*S+v*.023*Math.sin(T)]};var l=x;const h=[],p=[],b=[];for(let S=0;S<=20;S++)for(let v=0;v<4;v++){const T=S/20,j=v/1.5-1;if(h.push(...x(T,j)),p.push(v/3*.48,T*1.4),S<20&&v<3){const M=S*4+v;b.push(M,M+1,M+4,M+1,M+5,M+4)}}const P=new Ft;P.setAttribute("position",new xt(h,3)),P.setAttribute("uv",new xt(p,2)),P.setIndex(b),P.computeVertexNormals(),n.add(new L(P,t));for(let S=0;S<9;S++){const[v,T,j]=x(1,S/4-1);ci(n,e,[[v,T,j],[v+.002,T-.009,j],[v+.005*Math.sin(S),T-.016-S%3*.003,j+.002]],.0018,4)}}}function H5(n){n.updateMatrixWorld(!0);const t=new Map;n.traverse(r=>{if(!r.isMesh)return;const a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(r.matrixWorld),t.has(r.material)||t.set(r.material,[]),t.get(r.material).push(a),r.geometry.dispose()});const e=new vt;for(const[r,a]of t){const s=new L(tr(a),r);s.castShadow=!0,s.receiveShadow=!0,e.add(s),a.forEach(i=>i.dispose())}return e}function O5(n,t){const e=new vt;e.rotation.set(-.31,-.65,-.035);const r=qa(16773332),a=qa(13351325),s=qa(2439217),i=W5(),o=qa(8791863),c=new lt({color:11436104,roughness:.44,metalness:.65}),l=new Ne({color:2366231,roughness:.3,clearcoat:.6}),u=new tn({color:16770997}),d=qa(15631675),f=qa(12085045),h=yr(e,r,.008,.143,.006,.224,.212,.197);h.rotation.z=-.055;for(const W of[-1,1]){const y=yr(e,r,W*.105,.056,.202,.076,.066,.115);y.rotation.y=W*.18;const w=yr(e,r,W*.16,.044,.258,.024,.023,.034);w.rotation.z=W*.1}for(let W=0;W<20;W++){const y=W/20*Math.PI*.86+.14,w=g=>[.008+Math.cos(.6)*.225*Math.sin(g),.143+.214*Math.cos(g),.006+Math.sin(.6)*.199*Math.sin(g)];ci(e,a,[w(y),w(y+.044),w(y+.084)],.0019,3)}for(const W of[-1,1])ci(e,t,[[W*.163,.237,.035],[W*.222,.246,.084],[W*.25,.259,.156],[W*.265,.285,.209]],.011,11),ci(e,t,[[W*.248,.258,.15],[W*.27,.263,.165],[W*.286,.275,.177]],.0055,6);const p=new vt;p.position.set(-.014,.451,.014),p.rotation.set(.23,-.53,-.065),e.add(p);const b=r.clone();b.vertexColors=!0;const m=yr(p,b,0,0,0,.17,.156,.161),x=m.geometry.attributes.position,P=[];for(let W=0;W<x.count;W++){const y=x.getX(W),w=x.getY(W),g=x.getZ(W),V=Math.exp(-((Math.abs(y)-.57)**2/.042+(w+.12)**2/.043))*Math.max(0,g);P.push(1,1-.36*V,1-.4*V);const q=1+.011*Math.sin(y*6+w*3)*Math.cos(w*4-g*2)+.025*V;x.setXYZ(W,y*q,w*(1-.023*Math.max(0,-w)),g*q)}m.geometry.setAttribute("color",new xt(P,3)),m.geometry.computeVertexNormals();for(const W of[-1,1]){const y=W*.061,w=.036,g=.148,V=yr(p,l,y,w,g,.019,.02,.009);V.rotation.y=W*.27,yr(p,u,y-.006,w+.007,g+.0085,.0038,.0038,.0017),yr(p,a,y+.004,w-.005,g+.0088,.0023,.003,8e-4)}for(let W=0;W<7;W++){const y=W/6,w=(y-.5)*.134,g=-.035-.021*Math.sin(y*Math.PI),V=.161*Math.sqrt(Math.max(0,1-(w/.17)**2-(g/.156)**2)),q=yr(p,l,w,g,V,.0066,.005,.0038);q.rotation.z=(y-.5)*.9}const S=lo(p,d,[[.001,0],[.025,.003],[.032,.013],[.03,.034],[.023,.056],[.014,.081],[.004,.103],[5e-4,.112]],24);S.position.set(0,.001,.146),S.rotation.set(Math.PI*.48,0,-.13);for(const[W,y,w]of[[.026,.03,1.4],[.043,.026,2],[.067,.02,1],[.083,.013,2.5]]){const g=[];for(let V=0;V<6;V++)g.push([y*Math.sin(w+V*.19),W+.0016*Math.sin(V*.7),y*Math.cos(w+V*.19)]);ci(S,f,g,.0018,6)}const v=new vt;v.position.set(-.007,.132,-.02),v.rotation.set(-.09,.09,.15),p.add(v);const T=lo(v,s,[[.002,0],[.08,-.007],[.141,-.008],[.165,.002],[.168,.009],[.163,.014],[.145,.008],[.102,.007],[.06,.009],[.002,.011]]),j=T.geometry.attributes.position;for(let W=0;W<j.count;W++){const y=j.getX(W),w=j.getZ(W),g=Math.hypot(y,w);j.setY(W,j.getY(W)+.015*(g/.17)**4*Math.sin(Math.atan2(y,w)*2+.3))}T.geometry.computeVertexNormals(),T.scale.z=.93,lo(v,s,[[.001,.006],[.114,.006],[.117,.021],[.109,.062],[.105,.093],[.11,.127],[.113,.138],[.108,.146],[.077,.148],[.002,.143]]),lo(v,o,[[.116,.014],[.119,.018],[.115,.039],[.113,.048]]),lo(v,c,[[.115,.045],[.115,.047],[.114,.048]]);for(const[W,y,w]of[[-.088,.046,.55],[-.064,.053,-.2],[-.104,.036,.91]]){const g=yr(v,s,W,y,.087,.013,.035,.004);g.rotation.z=w}for(const W of[-.083,-.065,-.073])yr(v,o,W,.027+(W===-.073?.01:0),.09,.009,.01,.007);g5(e,i,o);for(const W of[.223,.14,.069]){const y=.009+.198*Math.sqrt(1-((W-.143)/.212)**2);yr(e,l,.042,W,y,.021,.02,.008),ci(e,a,[[.037,W+.005,y+.008],[.042,W,y+.009],[.047,W-.005,y+.008]],.0022,3)}const M=H5(e);return M.name="Reclining needle-felt snowman",M.position.set(0,.51,-.028),n.add(M),M}function N5(n){const t=[[-1.63,1.83,.64],[-1.52,2.18,.58],[-1.33,2.23,.55],[-.78,2.04,.62],[-.18,2.2,.59],[.1,2.23,.55],[.7,2.075,.63],[1.37,2.21,.56],[1.6,2.09,.61],[1.68,1.8,.64]],e=new We(t.map(h=>new N(...h))),r=new L(new Ze(e,78,.024,6,!1),new lt({color:3425068,roughness:.94}));n.add(r);const a=dd(),s=new De(1,1,2,4).translate(0,.5,0),i=new ja(s,new lt({map:a,color:10272676,roughness:.88,alphaTest:.28,side:Bt}),156);let o=725;const c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=new Re;for(let h=0;h<i.count;h++){const p=(h+.5)/i.count,b=e.getTangentAt(p),m=p<.52?-1:1,x=Math.atan2(-m*b.x,m*b.y);l.position.copy(e.getPointAt(p)),l.position.z+=c()*.065,l.rotation.set((c()-.5)*.91,(c()-.5)*1.04,x+(h%2?1:-1)*(.3+.68*c()));const P=.095+.125*c();l.scale.set(P*(.55+.18*c()),P,1),l.updateMatrix(),i.setMatrixAt(h,l.matrix)}n.add(i);const u=[.065,.17,.29,.42,.54,.72,.85,.945],d=new ja(new Et(.019,12,8),new lt({color:10232628,roughness:.32}),u.length*5);let f=0;for(const h of u){const p=e.getPointAt(h);for(let b=0;b<5;b++)l.position.set(p.x+.047*Math.cos(b*2.4),p.y+.034*Math.sin(b*2.4),p.z+.065+.018*c()),l.scale.setScalar(.74+.45*c()),l.updateMatrix(),d.setMatrixAt(f++,l.matrix)}n.add(d)}const oa=Math.PI*2,{sin:qe,cos:ar,pow:ep}=Math;function ya(n,t){const e=Qt.clamp(n,0,1);return(.035+1.32*(1-ep(e,.95)))*(1+.04*qe(t*3+e*6.1)+.028*ar(t*5-e*12))}function z5(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function X5(){const n=new De(1,1,4,8),t=n.attributes.position;for(let e=0;e<t.count;e++){const r=t.getX(e),a=t.getY(e)+.5,s=(1-4*r*r)*.07*qe(a*Math.PI),i=-.115*qe(a*Math.PI)+.065*a*a*a;t.setXYZ(e,r+.055*a*a,i+s-.085*Math.abs(r)*a,a)}return n.computeVertexNormals(),n}function Ms(n,t,e,r){if(!r.length)return;const a=new ja(t,e,r.length);for(let s=0;s<r.length;s++)a.setMatrixAt(s,r[s].matrix),r[s].color&&a.setColorAt(s,r[s].color);a.computeBoundingSphere(),n.add(a)}function pa(n,t,e,r,a,s,i=0,o=0,c=0){const l=new $n(o,i,c,"YXZ");return new xe().compose(new N(n,t,e),new Qa().setFromEuler(l),new N(r,a,s))}function k5(n,t,e,r){const a=[];for(let p=0;p<23;p++){const b=p/23,m=Math.round(17-11*b),x=p*2.39996;for(let P=0;P<m;P++){const S=x+oa*(P+(r()-.5)*.7)/m,v=Qt.clamp(b+(r()-.5)*.055+.019*qe(S*2.4+p*.8),0,.98),T=ya(v,S)*(.84+.24*r()),j=.19+.46*r()-.3*v,M=t+v*e+T*.53*qe(j),W=new At().setHSL(.16+r()*.12,.07+r()*.08,.79+r()*.19),y=ar(S),w=qe(S),g=Math.PI/2-S,V=.12*T,q=.88*T;a.push({matrix:pa(V*y,M,V*w,.095+.42*T,T,q/ar(j),g,j,(r()-.5)*.78),color:W});for(let U=0;U<4;U++){const G=.12+U*.205+(r()-.5)*.06;for(const B of[-1,1]){const ut=S+B*(.4+r()*.91),_=(.1+.53*T)*(1-G*.38)*(.84+.34*r()),Q=V+G*q,nt=M-T*.098*qe(G*Math.PI)-Math.tan(j)*G*q,E=W.clone().multiplyScalar(.89+.29*r()),st=(U%2===0?.58+.68*r():-.3+.73*r())-.14*v;a.push({matrix:pa(Q*y,nt,Q*w,_*(.45+.26*r()),_,_,Math.PI/2-ut,st,B*(.25+r()*.94)),color:E})}}const J=.77+r()*.12,R=.12+.31*T,A=M-q*J*Math.tan(j)-.063*T;a.push({matrix:pa((V+J*q)*y,A,(V+J*q)*w,R*.61,R,R,g+r()*.56-.28,.73+.51*r()-.48*v,(r()-.5)*.64),color:W})}}const i=new lt({map:dd(),color:10868418,roughness:.87,side:Bt,alphaTest:.22,metalness:0});Ms(n,X5(),i,a);const o=[],c=[],l=[],u=37,d=32;for(let p=0;p<=d;p++){const b=p/d;for(let m=0;m<u;m++){const x=m/u*oa,P=ya(b,x)*(.3+.1*r()+.07*qe(p*2.29+x*4));o.push(P*ar(x),t+b*e+.036*qe(x*5+p),P*qe(x));const S=new At().setHex(2375209);if(S.multiplyScalar(.67+r()*.37),l.push(S.r,S.g,S.b),p<d){const v=p*u+m,T=p*u+(m+1)%u;c.push(v,v+u,T,T,v+u,T+u)}}}const f=new Ft;f.setAttribute("position",new xt(o,3)),f.setAttribute("color",new xt(l,3)),f.setIndex(c),f.computeVertexNormals();const h=new L(f,new lt({vertexColors:!0,roughness:1,side:Bt}));h.castShadow=!0,n.add(h)}function L5(n,t,e,r){const a=n.map(([o,c])=>new et(o,c)),s=new Sn(a,60),i=s.attributes.position;for(let o=0;o<i.count;o++){const c=i.getX(o),l=i.getY(o),u=i.getZ(o),d=Math.atan2(c,u),f=1+e*ar(t*d+r*l);i.setXYZ(o,c*f,l,u*f)}return s.computeVertexNormals(),s}const gc=[[[.001,-1],[.13,-.81],[.27,-.65],[.46,-.38],[.56,-.13],[.59,.09],[.55,.29],[.45,.49],[.28,.67],[.11,.8],[.1,.9],[.001,.91]],[[.001,-1],[.08,-.82],[.15,-.76],[.13,-.64],[.24,-.52],[.3,-.44],[.21,-.37],[.19,-.29],[.38,-.13],[.5,.07],[.49,.25],[.42,.37],[.26,.5],[.15,.61],[.18,.68],[.11,.75],[.1,.84],[.001,.85]],Array.from({length:23},(n,t)=>{const e=t/22*Math.PI;return[.77*qe(e)+.001,-.78*ar(e)]}),[[.001,-1],[.09,-.85],[.22,-.61],[.33,-.41],[.42,-.18],[.46,.03],[.41,.26],[.32,.45],[.17,.66],[.1,.8],[.001,.84]]];function V5(n,t,e,r){const a=gc.map(()=>[]),s=[],i=[],o=[],c=new Ne({metalness:.72,roughness:.2,clearcoat:1,clearcoatRoughness:.095,envMapIntensity:1.45}),l=new lt({color:13937764,metalness:.78,roughness:.27}),u=new lt({color:9859914,metalness:.5,roughness:.42}),d=[11869478,10295586,14659425,15783584,14535862,11756080,11084838],f=76;for(let h=0;h<f;h++){const p=.055+.863*ep((h+.4)/f,1.13)+(r()-.5)*.046,b=h*2.399963+.65+.39*qe(h*.43)+(r()-.5)*.95,m=ya(p,b)*(.88+.15*r()),x=ar(b)*m,P=qe(b)*m,S=t+e*p,v=h%7===0?1:h%5===0?3:h%3===0?2:0,T=(.094+r()*.051)*(1-.22*p)*(v===1?1.21:1),j=r()*oa,M=d[Math.floor(r()*d.length)];a[v].push({matrix:pa(x,S,P,T,T,T,j),color:new At(M)});const W=S+T*gc[v][gc[v].length-1][1];s.push({matrix:pa(x,W+.007,P,T*.18,.02,T*.18,j)}),i.push({matrix:pa(x,W+.025,P,.013,.016,.013,j)});const y=.033+r()*.065;o.push({matrix:pa(x,W+.043+y/2,P,.0017,y,.0017)})}for(let h=0;h<a.length;h++)Ms(n,L5(gc[h],[10,12,14,11][h],[.053,.027,.032,.078][h],h===3?3.4:.17),c,a[h]);Ms(n,new Zt(.82,1.05,1,12),l,s),Ms(n,new fe(1,.14,5,12),l,i),Ms(n,new Zt(1,1,1,4),u,o)}function q5(n,t,e,r){const a=[],s=new lt({metalness:.55,roughness:.28,envMapIntensity:1.25});for(let i=0;i<19;i++){const o=.12+.72*i/19+(r()-.5)*.04,c=i*2.39-1.1,l=.7+r()*.72,u=ya(o,c)*l,d=Math.max(5,Math.floor(u/.035)),f=.068+.054*r();for(let h=0;h<=d;h++){const p=h/d,b=c+l*p,m=o+.03*p,x=ya(m,b)*(.94+.057*qe(p*Math.PI)),P=t+e*m-f*4*p*(1-p),S=(h%4===0?.013:.0085)*(1-.28*o);a.push({matrix:pa(ar(b)*x,P,qe(b)*x,S,S,S),color:new At(h%4===0?15258284:13344862)})}}Ms(n,new Et(1,8,6),s,a)}function G5(n,t,e){const r=[],a=[],s=[],i=new N;function o(p,b,m){const x=r.length/3,P=[-1,-.91,0,.91,1];for(let S=0;S<=m;S++){const v=S/m,{c:T,width:j,across:M,front:W}=b(v);for(const y of P)i.copy(T).addScaledVector(M,y*j).addScaledVector(W,(1-y*y)*j*.19),i.applyMatrix4(p),r.push(i.x,i.y,i.z);if(S!==m)for(let y=0;y<4;y++){const w=x+S*5+y;a.push(w,w+1,w+5,w+1,w+6,w+5),s.push(y===0||y===3?1:0)}}}const c=[];for(let p=0;p<13;p++){const b=.1+.76*p/13,m=.78+p*2.39996,x=ya(b,m)*.97,P=(.81+.15*qe(p*5.4))*(1-.2*b),S=pa(x*ar(m),t+e*b,x*qe(m),P,P,P,Math.PI/2-m,.11,.13*qe(p*9.1));c.push({matrix:S.clone().multiply(new xe().makeScale(.04,.032,.029))});for(const v of[-1,1]){const T=1+.12*qe(p+v);o(S,j=>{const M=qe(Math.PI*j),W=.38*ar(j*Math.PI*2);return{c:new N(v*(.019+.135*M)*T,.038*M+.044*qe(j*oa),.042*M+.033*(1-ar(j*oa))+.018*qe(j*oa)),width:.018+M*.021,across:new N(0,ar(W),qe(W)),front:new N(0,0,1)}},20),o(S,j=>{const M=v*(.22+1.17*j+.7*qe(j*oa+p));return{c:new N(v*(.014+.096*j+.031*qe(j*oa)),.005-j*(v>0?.255:.189),.022+.029*qe(j*oa+.4)+.015*j),width:.022+.009*qe(j*Math.PI),across:new N(ar(M),0,qe(M)),front:new N(0,0,1)}},18)}}const l=new Ne({color:10229542,roughness:.74,sheen:.65,sheenColor:14966107,sheenRoughness:.66,side:Bt}),u=new lt({color:13934934,metalness:.58,roughness:.38,side:Bt}),d=new Ft,f=[],h=[];for(let p=0;p<s.length;p++)(s[p]?h:f).push(...a.slice(p*6,p*6+6));d.setAttribute("position",new xt(r,3)),d.setIndex(f.concat(h)),d.addGroup(0,f.length,0),d.addGroup(f.length,h.length,1),d.computeVertexNormals(),n.add(new L(d,[l,u])),Ms(n,new Et(1,12,8),l,c)}function R5(n,t,e){const r=z5(122519);k5(n,t,e,r),V5(n,t,e,r),q5(n,t,e,r),G5(n,t,e)}const uo=new N;function ur(n,t,e,r,a,s){const i=2*Math.PI*a/4,o=Math.max(s-2*a,0),c=Math.PI/4;uo.copy(t),uo[r]=0,uo.normalize();const l=.5*i/(i+o),u=1-uo.angleTo(n)/c;return Math.sign(uo[e])===1?u*l:o/(i+o)+l+l*(1-u)}class Fa extends Gt{constructor(t=1,e=1,r=1,a=2,s=.1){if(a=a*2+1,s=Math.min(t/2,e/2,r/2,s),super(1,1,1,a,a,a),a===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const o=new N,c=new N,l=new N(t,e,r).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,h=u.length/6,p=new N,b=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*b,c.y-=Math.sign(c.y)*b,c.z-=Math.sign(c.z)*b,c.normalize(),u[m+0]=l.x*Math.sign(o.x)+c.x*s,u[m+1]=l.y*Math.sign(o.y)+c.y*s,u[m+2]=l.z*Math.sign(o.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/h)){case 0:p.set(1,0,0),f[x+0]=ur(p,c,"z","y",s,r),f[x+1]=1-ur(p,c,"y","z",s,e);break;case 1:p.set(-1,0,0),f[x+0]=1-ur(p,c,"z","y",s,r),f[x+1]=1-ur(p,c,"y","z",s,e);break;case 2:p.set(0,1,0),f[x+0]=1-ur(p,c,"x","z",s,t),f[x+1]=ur(p,c,"z","x",s,r);break;case 3:p.set(0,-1,0),f[x+0]=1-ur(p,c,"x","z",s,t),f[x+1]=1-ur(p,c,"z","x",s,r);break;case 4:p.set(0,0,1),f[x+0]=1-ur(p,c,"x","y",s,t),f[x+1]=1-ur(p,c,"y","x",s,e);break;case 5:p.set(0,0,-1),f[x+0]=ur(p,c,"x","y",s,t),f[x+1]=1-ur(p,c,"y","x",s,e);break}}}function D5(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#b7a68c",t.fillRect(0,0,256,256);for(let r=-1;r<17;r++){const a=r*16;for(let s=-14;s<266;s+=4){const i=r%2?10:-10;t.beginPath(),t.moveTo(a,s),t.lineTo(a+16,s+i),t.strokeStyle=s%8?"#ccbaa1":"#9d8e7a",t.lineWidth=1.1,t.stroke()}}for(const r of[22,29,34,216,222])t.fillStyle=r===29||r===216?"#746f62":"#ddd0b9",t.fillRect(0,r,256,r===29||r===216?3:1);const e=new Ae(n);return e.colorSpace=le,e.wrapS=e.wrapT=Xn,e.anisotropy=4,e}function A5(n){const t=D5(),e=new lt({map:t,roughness:.99,side:Bt}),r=new We([new N(-.165,.47,0),new N(-.235,.54,0),new N(-.287,.653,0),new N(-.312,.663,0),new N(-.337,.625,0),new N(-.34,.46,0),new N(-.356,.235,0)]),a=[],s=[],i=[],o=[],c=26,l=36;for(let p=0;p<=c;p++){const b=p/c,m=r.getPointAt(b);for(let x=0;x<=l;x++){const P=x/l,S=Math.sin(P*7.2*Math.PI+b*.8)+.32*Math.sin(P*15.7*Math.PI-b),v=m.x-.018*S*(.32+.68*b),T=m.y+.1*(.5-P)+.012*S*(.3+.7*b)+.021*b*b*Math.cos(P*10),j=-.35+P*.67+.018*Math.sin(b*6+P*3);if(a.push(v,T,j),s.push(P,1-b),p===c&&o.push(new N(v,T,j)),x&&p){const M=p*(l+1)+x;i.push(M-l-2,M-1,M,M-l-2,M,M-l-1)}}}const u=new Ft;u.setAttribute("position",new xt(a,3)),u.setAttribute("uv",new xt(s,2)),u.setIndex(i),u.computeVertexNormals();const d=new L(u,e);d.castShadow=d.receiveShadow=!0,n.add(d);const f=new ja(new Zt(.0024,.0016,1,4),new lt({color:13221289,roughness:1}),o.length),h=new Re;o.forEach((p,b)=>{const m=.032+.011*(.5+.5*Math.sin(b*21.3));h.position.copy(p),h.position.y-=m/2,h.rotation.z=.09*Math.sin(b*12.3),h.scale.set(1,m,1),h.updateMatrix(),f.setMatrixAt(b,h.matrix)}),n.add(f)}const N1={holly:{wall:3430999,chimney:4086356,bead:5402211,recess:2901826,ceiling:7959394},clay:{wall:12292232,chimney:11240061,bead:13674394,recess:9530214,ceiling:12364186},oat:{wall:13157290,chimney:11907481,bead:14472639,recess:10262661,ceiling:13222572}};function J5(n){const t=document.createElement("canvas");t.width=320,t.height=384;const e=t.getContext("2d");function r(o,c,l,u){e.save(),e.translate(o,c),e.rotate(l),e.scale(u,u),e.lineCap="round",e.lineWidth=1.9,e.strokeStyle="#b59360",e.beginPath(),e.moveTo(-5,23),e.bezierCurveTo(-1,15,-5,1,7,-23),e.stroke();for(const[d,f,h,p]of[[-3,12,-1,15],[-2,6,.76,13],[-2,1,-.77,15],[.4,-7,.8,14],[4,-16,-.48,12],[7,-23,.32,12]])e.save(),e.translate(d,f),e.rotate(h),e.fillStyle="#b59563",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-5,-p*.35,0,-p),e.quadraticCurveTo(5,-p*.45,0,0),e.fill(),e.restore();for(const[d,f]of[[-9,-2],[-12,-6],[-8,-9]])e.fillStyle="#9c7558",e.beginPath(),e.arc(d,f,2.25,0,Math.PI*2),e.fill();e.restore()}r(61,63,-.47,1.2),r(215,161,.53,-.86),r(66,264,.36,1),r(229,352,-.44,.78);const a=new Ae(t);a.colorSpace=le,a.wrapS=a.wrapT=Xn,a.repeat.set(4.1,4.2),a.anisotropy=4;const s=new lt({map:a,roughness:.57,metalness:.22,transparent:!0,opacity:.85,depthWrite:!1}),i=new L(new De(2.91,3.41),s);i.position.z=.341,n.add(i)}function U5(n){const t=new lt({map:n,roughness:.91}),e=new lt({roughness:.9}),r=new lt({roughness:.54}),a=new lt({roughness:.81}),s=new lt({roughness:.93}),i={wall:t,chimney:e,bead:r,recess:a,ceiling:s};function o(c){if(Object.prototype.hasOwnProperty.call(N1,c))for(const[l,u]of Object.entries(i))u.color.setHex(N1[c][l]),u.emissive.copy(u.color),u.emissiveIntensity=l==="ceiling"?.006:.013}return o("holly"),{...i,setPalette:o}}function Z5(n,t,e,r){const a=n/2-e,s=t/2-e;if(!r)return[[-a,-s],[a,-s],[a,s],[-a,s]];const i=a-r,o=s-r;return[[-a,-s],[a,-s],[a,o],[i,o],[i,s],[-i,s],[-i,o],[-a,o]]}function F5(n,t,e,r,a){const s=[],i=[];for(const[l,u]of[[0,0],[e*.19,r*.68],[e*.43,r],[e*.73,r*.7],[e,0]])for(const[d,f]of Z5(n,t,l,a))s.push(d,f,u);const o=a?8:4;for(let l=0;l<4;l++)for(let u=0;u<o;u++){const d=l*o+u,f=l*o+(u+1)%o;i.push(d,f,f+o,d,f+o,d+o)}const c=new Ft;return c.setAttribute("position",new xt(s,3)),c.setIndex(i),c.computeVertexNormals(),c}function Pu(n,t,e){const r=[],a=[];for(const{x:s,y:i,z:o,w:c,h:l,ear:u=0,turn:d=0}of e)for(const[f,h,p,b]of[[a,.048,.009,0],[r,.025,.024,.011]]){const m=F5(c,l,h,p,u);m.translate(0,0,b).rotateY(d).translate(s,i,o),f.push(m)}for(const[s,i]of[[a,t.recess],[r,t.bead]]){const o=tr(s);for(const c of s)c.dispose();n.add(new L(o,i))}}const E5="./assets/asset_01.jpg",I5="./assets/asset_00.jpg";function C5(n){const t=document.createElement("canvas");t.width=640,t.height=430;const e=t.getContext("2d");let r=9263;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,s=(c,l,u,d,f)=>{e.fillStyle=d,e.fillRect(c-.007*u,l-u,.014*u,u);for(let h=1;h<30;h++){const p=h/31;for(const b of[-1,1]){const m=c+b*u*(.015+.225*p)*(.75+a()*.29),x=l-u+p*u,P=x+(.018+a()*.038)*u;e.fillStyle=d,e.beginPath(),e.moveTo(c,x-u*.032),e.quadraticCurveTo((c+m)*.5,P+u*.025,m,P);for(let S=9;S>0;S--){const v=S/10;e.lineTo(c+(m-c)*v,x+(P-x)*v+u*(.018+a()*.048))}e.lineTo(c,x+u*.06),e.fill(),e.strokeStyle=f,e.lineWidth=Math.max(.6,.004*u),e.beginPath(),e.moveTo(c+(m-c)*.23,x),e.quadraticCurveTo((c+m)*.5,P+u*.014,m,P),e.stroke()}}};for(let c=0;c<43;c++)s(c*16-14,355+a()*20,70+a()*65,"#304055","#617285");for(const[c,l]of[[-20,210],[62,226],[108,143],[173,110],[252,124],[451,183],[520,245],[595,285],[652,174]])s(c,434,l,"#142735","#586d79");const i=new Ae(t);i.colorSpace=le;const o=new L(new De(2.72,2.14),new tn({map:i,color:9213867,transparent:!0,depthWrite:!1,alphaTest:.07}));o.position.set(0,1.64,-.54),n.add(o)}const Y5=(n,t,e)=>new N(n,t,e),vi={lacquer:12333378,garnet:7149097,scarlet:13974597,gold:16104553,bronze:11103542,leather:6503223,fur:16772559,cream:16767915,evergreen:3245173},B5=new tn({vertexColors:!0});class $c{constructor(){this.parts=[]}add(t,e,r=0){const a=t.index?t.toNonIndexed():t;a!==t&&t.dispose(),a.deleteAttribute("uv");const s=a.attributes.normal,i=new Float32Array(s.count*3),o=new At(e);for(let c=0;c<s.count;c++){const l=s.getX(c),u=s.getY(c),d=s.getZ(c),f=Math.max(0,-.41*l+.66*u+.62*d),h=Math.max(0,.57*l+.76*u-.31*d)**3,p=Math.max(0,-.2*l+.52*u+.83*d)**17;i[c*3]=o.r*(.46+.84*f+.6*h+r)+.09*p,i[c*3+1]=o.g*(.44+.82*f+.73*h+r)+.075*p,i[c*3+2]=o.b*(.53+.68*f+.96*h+r)+.052*p}a.setAttribute("color",new Se(i,3)),a.deleteAttribute("normal"),this.parts.push(a)}finish(t,e){const r=new L(tr(this.parts),B5);return r.name=e,t.add(r),this.parts.forEach(a=>a.dispose()),r}}function oe(n,t,e,r,a=0,s=0,i=0){const o=new Et(1,14,10);n.add(o.scale(...e).rotateZ(a).rotateY(s).translate(...t),r,i)}function Uc(n,t,e,r){n.add(new Gt(...e).translate(...t),r)}function Rn(n,t,e,r,a=16,s=7,i=0){const o=new We(t.map(u=>Y5(...u))),c=new Ze(o,a,1,s,!1),l=c.attributes.position;for(let u=0;u<=a;u++){const d=u/a,f=o.getPointAt(d),h=d*(e.length-1),p=Math.min(e.length-2,Math.floor(h)),b=Qt.lerp(e[p],e[p+1],h-p);for(let m=0;m<=s;m++){const x=u*(s+1)+m;l.setXYZ(x,f.x+(l.getX(x)-f.x)*b,f.y+(l.getY(x)-f.y)*b,f.z+(l.getZ(x)-f.z)*b)}}c.computeVertexNormals(),n.add(c,r,i)}function K5(n){const t=vi,e=new Fe;e.moveTo(-.253,.119),e.bezierCurveTo(-.279,.159,-.246,.184,-.216,.153),e.bezierCurveTo(-.174,.093,-.096,.06,.044,.07),e.bezierCurveTo(.124,.074,.163,.09,.159,.128),e.bezierCurveTo(.166,.156,.209,.145,.204,.114),e.bezierCurveTo(.201,.075,.15,.005,.107,-.002),e.bezierCurveTo(.02,-.015,-.159,-.012,-.196,.013),e.bezierCurveTo(-.212,.031,-.213,.096,-.253,.119);for(const r of[-1,1]){const a=.061*r;n.add(new kn(e,{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:10}).translate(0,0,a-.004),t.lacquer);const s=e.getPoints(18),i=s.findIndex(c=>c.x>.202&&c.y<.12);Rn(n,s.slice(0,i+1).filter((c,l)=>l%3===0||l===i).map(c=>[c.x,c.y,a]),[.005,.006,.004,.007],t.gold,60,8),Rn(n,[[-.208,.005,a],[-.12,-.018,a],[.087,-.016,a],[.149,.008,a]],[.004,.007,.006,.004],t.bronze),Rn(n,[[-.277,-.051,a],[-.257,-.071,a],[-.149,-.083,a],[.064,-.083,a],[.184,-.062,a],[.246,-.021,a],[.26,.024,a],[.237,.048,a],[.218,.03,a],[.229,.015,a]],[.002,.008,.009,.009,.008,.006,.003],t.gold,54,9);for(const c of[-.132,.088])Rn(n,[[c-.024,-.013,a],[c-.009,-.041,a],[c+.016,-.074,a]],[.009,.006,.01],t.bronze,11,7);const o=a+.008*r;Rn(n,[[-.205,.079,o],[-.161,.048,o],[-.116,.02,o],[-.074,.022,o],[-.03,.04,o],[.008,.045,o],[.049,.036,o],[.094,.039,o],[.145,.064,o]],[.001,.004,.003,.003,.0015],t.gold,52,6);for(const[c,l,u]of[[-.145,.04,-.32],[-.118,.031,.48],[-.071,.031,.53],[-.045,.037,.59],[.063,.041,.5],[.094,.044,.77]])oe(n,[c,l+.007,o],[.012,.0032,.0038],t.gold,u);oe(n,[.005,.029,o],[.009,.009,.0035],t.gold),oe(n,[.005,.029,o+r*.003],[.005,.005,.0025],t.evergreen)}Uc(n,[-.015,.013,0],[.31,.026,.126],t.garnet),oe(n,[-.038,.06,0],[.084,.025,.056],t.evergreen);for(const r of[-.065,.065]){Rn(n,[[.172,.115,r],[.176,.157,r],[.187,.162,r]],[.003,.003,.002],t.bronze,10,7),oe(n,[.19,.128,r],[.012,.018,.011],16762741,0,0,2.1),oe(n,[.19,.145,r],[.015,.005,.014],t.gold),oe(n,[.19,.112,r],[.014,.006,.013],t.bronze);for(const a of[-.008,.008])Rn(n,[[.185,.112,r+a],[.184,.128,r+a],[.186,.144,r+a]],[.001,.0016,.001],t.bronze,6,5)}}function Q5(n){const t=vi;oe(n,[-.159,.105,-.012],[.07,.074,.046],9590857,-.19),oe(n,[-.166,.163,-.012],[.023,.009,.022],t.gold,-.27),oe(n,[-.174,.176,-.012],[.035,.015,.026],10248263,-.29);for(const[e,r,a,s,i,o,c,l]of[[-.215,.147,.017,.06,.049,.055,t.evergreen,t.gold],[-.19,.186,.005,.045,.035,.044,t.cream,t.scarlet],[-.113,.144,.021,.053,.061,.05,3440532,t.cream]]){Uc(n,[e,r,a],[s,i,o],c),Uc(n,[e,r,a],[s*.18,i*1.025,o*1.022],l),Uc(n,[e,r+i*.5,a],[s*1.02,.003,o*.19],l);for(const u of[-1,1])oe(n,[e+u*s*.1,r+i*.55,a],[s*.13,.004,.005],l,u*.5)}}function _5(n,t){const e=vi;oe(n,[.002,.125,-.001],[.056,.065,.044],e.scarlet,.18),oe(n,[.041,.206,.007],[.042,.041,.033],15839627,-.1),oe(n,[.061,.197,.033],[.01,.007,.006],15309183),oe(n,[.076,.204,.018],[.012,.01,.012],16429195),oe(n,[.052,.178,.014],[.034,.032,.028],e.fur,-.26);for(let s=0;s<7;s++){const i=s/6*Math.PI;oe(n,[.031+.038*Math.sin(i),.173+.021*Math.cos(i),.032],[.01,.015,.009],e.fur,-.42+.17*s)}oe(n,[.064,.191,.034],[.016,.006,.007],16774363,-.25),oe(n,[.074,.192,.021],[.008,.005,.007],e.fur,.43),oe(n,[.062,.211,.035],[.0036,.0044,.003],4403502),oe(n,[.063,.213,.037],[.0016,.0014,.001],16772315),oe(n,[.061,.219,.033],[.01,.0025,.0035],e.fur,-.14),oe(n,[.036,.235,.004],[.044,.012,.036],e.fur,-.12),Rn(n,[[.034,.236,.001],[.028,.253,0],[.009,.276,-.004],[-.015,.267,.005],[-.03,.25,.011]],[.03,.027,.017,.009,.002],e.scarlet,26,12),oe(n,[-.029,.25,.011],[.011,.013,.011],e.fur),Rn(n,[[.001,.158,-.025],[.029,.145,-.039],[.084,.139,-.023]],[.02,.017,.011],e.scarlet,16,9),oe(n,[.084,.139,-.023],[.013,.01,.011],e.leather);const r=new vt;r.position.set(-.005,.161,.027),t.add(r);const a=new $c;return Rn(a,[[0,0,0],[-.018,.014,.011],[-.025,.041,.016]],[.016,.013,.011],e.scarlet,15,9),oe(a,[-.024,.042,.016],[.013,.006,.012],e.fur,.13),oe(a,[-.026,.055,.016],[.011,.014,.01],e.garnet,-.15),oe(a,[-.016,.053,.022],[.004,.007,.004],e.garnet,-.4),a.finish(r,"Waving mitten"),r}function $5(n,t){const e=[11762756,11366981,13538652,12617549][n],r=n===3?16726061:5059633,a=new $c,s=new vt,i=.351+n*.248,o=.019+.026*n+.008*(n%2),c=n%2===0?-.008:.02;s.position.set(i,o,c),t.add(s),oe(a,[-.008,.01,.001],[.077,.038,.028],e,.06),oe(a,[.036,.029,.002],[.03,.054,.028],e,-.52),oe(a,[.052,.038,.01],[.017,.035,.018],15255959,-.48),oe(a,[.067,.076,.004],[.035,.022,.022],e,-.13),oe(a,[.086,.07,.011],[.027,.014,.018],14597260,-.14),oe(a,[.109,.07,.014],[.009,.007,.009],r,0,0,n===3?1.55:0),oe(a,[.075,.082,.023],[.0048,.0053,.0034],3485482),oe(a,[.076,.084,.026],[.0015,.0015,.001],16772042),oe(a,[-.081,.024,.001],[.02,.008,.009],15191195,-.4);for(const u of[-1,1]){const d=.014*u;oe(a,[.044,.093,d],[.008,.02,.006],e,.79),oe(a,[.043,.095,d+.004],[.004,.013,.004],12553328,.79),Rn(a,[[.062,.094,d],[.056,.118,d*1.8],[.03,.143,d*2.1],[.007,.154,d*2.35],[-.01,.174,d*2.55]],[.0056,.005,.0042,.0024,5e-4],15386779,20),Rn(a,[[.041,.133,d*1.98],[.051,.148,d*2.35],[.054,.164,d*2.5]],[.0038,.0024,5e-4],15913629,10),Rn(a,[[.024,.147,d*2.18],[.027,.161,d*2.37],[.03,.176,d*2.54]],[.003,.002,5e-4],15386779,10),Rn(a,[[.058,.111,d*1.55],[.071,.122,d*1.8],[.078,.134,d*1.97]],[.0035,.002,5e-4],15913629,10)}oe(a,[-.016,.037,.002],[.04,.015,.027],vi.garnet,.05);for(const u of[-1,1]){Rn(a,[[.014,.041,u*.018],[.02,.025,u*.029],[.029,.003,u*.026],[.042,-.003,u*.014]],[.003,.005,.005,.003],vi.leather,13,7);for(const d of[0,.48,1])oe(a,[.02+d*.016,.025-d*.022,u*.0295],[.0048,.006,.0046],vi.gold)}a.finish(s,"Rangifer with velvet tack and antlers");const l=[];for(const u of[!1,!0])for(const d of[!1,!0]){const f=new vt;f.position.set(u?.038:-.047,.004,d?.014:-.014),s.add(f);const h=new $c,p=u?[[0,0,0],[.006,-.026,0],[.021,-.046,0],[.014,-.065,0],[.004,-.075,0]]:[[0,0,0],[-.003,-.021,0],[-.03,-.048,0],[-.029,-.062,0],[-.045,-.074,0]];Rn(h,p,[.012,.01,.006,.0045,.0039],d?e:9922623,16,8);const b=p[4];oe(h,[b[0]+5e-4,b[1],0],[.007,.004,.0045],4733236,.34),h.finish(f,"Jointed hoof"),l.push({leg:f,front:u,near:d})}return{root:s,legs:l,x:i,y:o,z:c,phase:1.21*n}}function t8(n){const e=new Float32Array(492),r=new Ft,a=[];for(let o=0;o<2;o++)for(let c=0;c<40;c++){const l=o*41*2+c*2;a.push(l,l+1,l+2,l+1,l+3,l+2)}const s=new Se(e,3).setUsage(y0);r.setAttribute("position",s),r.setIndex(a);const i=new L(r,new tn({color:12886131,side:Bt}));return i.frustumCulled=!1,n.add(i),o=>{for(let c=0;c<2;c++)for(let l=0;l<41;l++){const u=Math.min(3,Math.floor(l/10)),d=(l-u*10)/10,f=u?o[u-1].root.position:null,h=o[u].root.position,p=f?f.x+.025:.084,b=f?f.y+.025:.139,m=f?f.z:-.023,x=Qt.lerp(p,h.x+.025,d),P=Qt.lerp(b,h.y+.025,d)-(.016+.005*c)*Math.sin(Math.PI*d),S=Qt.lerp(m,h.z,d)+(c?1:-1)*.027,v=(c*41+l)*2;s.setXYZ(v,x,P-.0016,S),s.setXYZ(v+1,x,P+.0016,S)}s.needsUpdate=!0}}function e8(n){const t=new Ft,e=[],r=[],a=[],s=[],i=[];for(let l=0;l<50;l++){const u=(l+.5)/50,d=l*2.39996,f=-.265-.695*u,h=-.06+.022*Math.sin(8*u)+.052*u*Math.sin(d),p=.053*Math.cos(d)*u,b=(.008+.02*(1-u)**1.35)*(.5+.5*Math.sin(4.4*l)**2)*(l%7===0?1.45:.65);for(const[x,P]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(f,h,p),r.push(x,P),a.push(d),s.push(b);const m=l*4;i.push(m,m+1,m+2,m,m+2,m+3)}t.setAttribute("position",new xt(e,3)),t.setAttribute("uv",new xt(r,2)),t.setAttribute("phase",new xt(a,1)),t.setAttribute("radius",new xt(s,1)),t.setIndex(i);const o=new Ue({uniforms:{clock:{value:0}},transparent:!0,depthWrite:!1,blending:Lr,vertexShader:`attribute float phase, radius;uniform float clock;varying vec2 disc;varying float gain;
      void main(){disc=uv;float t=clock*2.3+phase;gain=.5+.5*sin(t);
        vec3 p=position;p.y+=.012*sin(t+5.*p.x);p.x-=.01*sin(t*.5);
        vec4 eye=modelViewMatrix*vec4(p,1.);eye.xy+=uv*radius*(.78+.22*gain);
        gl_Position=projectionMatrix*eye;}`,fragmentShader:`varying vec2 disc;varying float gain;
      void main(){vec2 d=abs(disc);float r=dot(d,d);
        float core=exp(-32.*r), halo=exp(-6.*r);
        float rays=exp(-21.*min(d.x,d.y))*exp(-4.*max(d.x,d.y));
        gl_FragColor=vec4(mix(vec3(.92,.35,.08),vec3(1.,.88,.60),core),(.22+.78*gain)*(.25*halo+.70*rays+.95*core));}`}),c=new L(t,o);return c.frustumCulled=!1,n.add(c),o.uniforms.clock}function n8(n){const t=new vt;t.name="Christmas Eve mail sleigh",t.visible=!1,t.position.set(-2.2,2.45,-.42),n.add(t);const e=new $c;K5(e),Q5(e);const r=_5(e,t);e.finish(t,"Crimson mail sleigh with gilded runners and lanterns");const a=Array.from({length:4},(c,l)=>$5(l,t)),s=t8(t),i=e8(t);function o(c){r.rotation.z=.17+.38*Math.sin(5.1*c);for(const l of a){const u=6.2*c+l.phase;l.root.position.y=l.y+.013*Math.sin(u)+.003*Math.cos(2*u),l.root.rotation.z=.07*Math.cos(u);for(const{leg:d,front:f,near:h}of l.legs){const p=(f?0:2.83)+(h?0:1.24);d.rotation.z=(f?.28:-.32)+.66*Math.sin(u+p)}}s(a),i.value=c}return o(0),{sleighGroup:t,animateSleigh:o}}const gr=.825,hi=.9,tl=3.34,r8=tl+gr;function a8(){const n=document.createElement("canvas");n.width=640,n.height=1266;const t=n.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,n.width,n.height);const e=n.width/(gr*2);t.setTransform(e,0,0,-e,n.width/2,r8*e),t.strokeStyle="#fff",t.lineCap="round";let r=257846;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;function s(c,l,u,d,f){const h=(a()-.5)*.68,p=m=>{const x=u+h*m*.5;return[c+d*m*Math.cos(x),l+d*m*Math.sin(x)]};t.globalAlpha=f*(.28+a()*.32),t.lineWidth=.0018,t.beginPath(),t.moveTo(c,l),t.quadraticCurveTo(...p(.5),...p(1)),t.stroke();const b=5+Math.round(d*110);for(let m=1;m<b;m++){const x=m/b,[P,S]=p(x);for(const v of[-1,1]){const T=u+h*x+v*(.68+a()*.25),j=d*(.13+a()*.16)*Math.sin(Math.PI*x),M=Math.cos(T)*j,W=Math.sin(T)*j;t.globalAlpha=f*(.25+a()*.48),t.lineWidth=.0013+(1-x)*9e-4,t.beginPath(),t.moveTo(P,S),t.lineTo(P+M,S+W),j>.015&&(t.moveTo(P+M*.52,S+W*.52),t.lineTo(P+M*.52+j*.3*Math.cos(T+v*.5),S+W*.52+j*.3*Math.sin(T+v*.5))),t.stroke()}}}function i(c,l,u,d,f){t.save(),t.translate(c,l),t.scale(u,d);const h=t.createRadialGradient(0,0,.02,0,0,1);h.addColorStop(0,"white"),h.addColorStop(.4,"rgba(255,255,255,.56)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.globalAlpha=f,t.fillRect(-1,-1,2,2),t.restore()}i(-gr+.008,1.04,.12,.31,.24),i(-.73,hi+.012,.16,.052,.18),i(.49,hi+.006,.13,.058,.19),i(gr-.008,2.5,.05,.19,.13),i(-.274,2.97,.034,.1,.08);for(let c=0;c<8;c++){const l=a();s(-gr+.024,.94+l*.27,.48+a()*.45,(.028+(1-l)*.068)*(.7+a()*.35),.68)}for(let c=0;c<7;c++)s(-.8+a()*.14,hi+.019,.6+a()*.66,.031+a()*.06,.58);for(let c=0;c<6;c++)s(.41+a()*.18,hi+.02,1.82+a()*.7,.026+a()*.041,.53);for(let c=0;c<3;c++)s(gr-.021,2.42+a()*.08,2.6+a()*.5,.025+a()*.022,.26);for(let c=0;c<7;c++){const l=1.91+a()*.28,u=gr-.017;s(u*Math.cos(l),tl+u*Math.sin(l),l+Math.PI+(a()-.5)*1.25,.025+.028*a()**2,.42)}const o=new Ae(n);return o.name="Frost feathers along the glazing rebates",o}function s8(n){const t=new Fe;t.moveTo(-gr,hi),t.lineTo(gr,hi),t.lineTo(gr,tl),t.absarc(0,tl,gr,0,Math.PI,!1),t.closePath();const e=new Ue({name:"Clear wavy glass with corner rime",transparent:!0,depthWrite:!1,uniforms:{rime:{value:a8()}},vertexShader:`
      varying vec2 sheet;
      varying vec3 surface;
      void main() {
        sheet = position.xy;
        surface = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(surface, 1.);
      }
    `,fragmentShader:`
      uniform sampler2D rime;
      varying vec2 sheet;
      varying vec3 surface;
      void main() {
        vec2 uv = (sheet - vec2(-.825,.90)) / vec2(1.65,3.265);
        float frost = texture2D(rime, uv).r;
        // Each small cut pane has its own almost imperceptible tilt and waviness.
        float col = step(-.28,sheet.x) + step(.28,sheet.x);
        float row = step(1.48,sheet.y) + step(2.10,sheet.y) + step(2.72,sheet.y) + step(3.34,sheet.y);
        float phase = 2.4 * col + 4.73 * row;
        vec2 wave = vec2(sin(11.*sheet.x + 2.2*sheet.y + phase) + .44*sin(23.*sheet.x - phase),
                         sin(5.*sheet.y - 1.8*sheet.x + phase));
        vec3 normal = normalize(vec3(.0036*wave.x + .0025*sin(phase), .0048*wave.y, 1.));
        vec3 toEye = normalize(cameraPosition - surface);
        vec3 ray = reflect(-toEye, normal);
        float fresnel = .034 + .38 * pow(1.-max(dot(normal,toEye),0.),5.);

        // Reproject the real shaded brass sconce on the right wall. Rays move
        // with the eye, so its dim amber image stays behind the glass on a pan.
        vec2 lamp = surface.xy + ray.xy * ((1.05 - surface.z) / max(ray.z,.01)) - vec2(4.06,2.83);
        float shadeY = clamp((lamp.y + .08) / .16, 0., 1.);
        float width = mix(.095,.055,shadeY);
        vec2 d = abs(lamp) - vec2(width,.080);
        float edge = max(d.x,d.y);
        float shade = 1. - smoothstep(-.012,.022,edge);
        float fluting = .85 + .15*cos(7.*lamp.x / width);
        float light = frost*.012 + shade * fluting + .13 * exp(-7.4 * length(lamp));

        // Clear parts transmit the sky, frost scatters cool light with a trace
        // of the warm room below. Mix in linear light before the room's bloom.
        float ice = min(.26, frost * .38);
        float reflection = light * fresnel * 2.7;
        float opacity = min(.8, .018 + .08*fresnel + ice + reflection);
        vec3 energy = vec3(.016,.037,.054) * .018;
        energy += mix(vec3(.15,.19,.22),vec3(.22,.32,.38),uv.y) * ice;
        energy += vec3(.97,.51,.20) * reflection;
        gl_FragColor = vec4(energy / opacity, opacity);
      }
    `}),r=new L(new Ls(t,40),e);return r.name="Arched hand-drawn glass",r.position.z=-.042,r.renderOrder=1,n.add(r),r}function i8(){const n=Math.PI*2,t=512,e=256,r=new Uint8Array(t*e*4);let a=1819;const s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=new Float32Array(t*e);for(let c=0;c<430;c++){const l=Math.floor(s()*t),u=Math.floor(s()*e),d=5+Math.floor(s()*26),f=3+s()*10;for(let h=0;h<d;h++){const p=(l+h)%t,b=(u+Math.floor(h*.085))%e;i[b*t+p]+=f*Math.sin(Math.PI*h/d)}}for(let c=0;c<e;c++){const l=c/e;for(let u=0;u<t;u++){const d=u/t,f=c*t+u,h=l+.015*Math.sin(n*(d+l*2))+.007*Math.cos(n*(2*d-l)),p=Math.sin(n*(h*12+.36*Math.sin(n*(h*3+d)))),b=Math.pow(.5+.5*Math.sin(n*(h*61+.24*Math.sin(n*(d-l*4)))),9),m=6.5*Math.sin(n*(h*3))+7.3*p-17*b+(s()-.5)*4+i[f];r[f*4]=175+m,r[f*4+1]=165+m*.97,r[f*4+2]=138+m*.88,r[f*4+3]=255}}const o=new _0(r,t,e);return o.colorSpace=le,o.wrapS=o.wrapT=Xn,o.generateMipmaps=!0,o.minFilter=fa,o.magFilter=pr,o.anisotropy=4,o.needsUpdate=!0,new Ne({map:o,bumpMap:o,bumpScale:.0011,vertexColors:!0,roughness:.44,metalness:0,clearcoat:.21,clearcoatRoughness:.32})}function o8(){const n=[],t=[],e=[],r=[],a=[];let s=0;function i(c,l,u=16777215){const d=new At(u),f=++s*.313%1,h=s*.619%1,p=[0];for(let P=1;P<c.length;P++)p[P]=p[P-1]+Math.hypot(c[P][0]-c[P-1][0],c[P][1]-c[P-1][1]);function b(P,S,v,T,j,M){n.push(P[0]-P[3]*S[0],P[1]+P[2]*S[0],S[1]),t.push(T[0],T[1],T[2]),e.push(j+f,M+h+v),r.push(d.r,d.g,d.b)}let m=0;for(let P=0;P<l.length;P++){const S=l[P],v=l[(P+1)%l.length],T=v[0]-S[0],j=v[1]-S[1],M=Math.hypot(T,j),W=n.length/3;for(let y=0;y<c.length;y++){const w=c[y],g=[w[3]*j/M,-w[2]*j/M,T/M];if(b(w,S,m/.27,g,p[y]/1.42,0),b(w,v,(m+M)/.27,g,p[y]/1.42,0),y){const V=W+y*2;a.push(V-2,V,V-1,V,V+1,V-1)}}m+=M}const x=Sa.triangulateShape(l.map(([P,S])=>new et(P,S)),[]);for(const P of[0,c.length-1]){const S=c[P],v=P?1:-1,T=n.length/3;for(const j of l)b(S,j,0,[S[2]*v,S[3]*v,0],j[0]*3,j[1]*7);for(const[j,M,W]of x)P?a.push(T+j,T+M,T+W):a.push(T+W,T+M,T+j)}}function o(){const c=new Ft;return c.setAttribute("position",new xt(n,3)),c.setAttribute("normal",new xt(t,3)),c.setAttribute("uv",new xt(e,2)),c.setAttribute("color",new xt(r,3)),c.setIndex(a),c}return{member:i,finish:o}}function La(n,t,e,r){const a=e-n,s=r-t,i=Math.hypot(a,s);return[[n,t,a/i,s/i],[e,r,a/i,s/i]]}function Su(n,t=Math.PI,e=0,r=64){return Array.from({length:r+1},(a,s)=>{const i=t+(e-t)*s/r,o=Math.cos(i),c=Math.sin(i);return[o*n,3.34+c*n,c,-o]})}function fo(n,t,e=-.054){return[[-n,e],[-n,t-.025],[-n+.0035,t-.018],[-n*.55,t-.012],[-n*.37,t-.004],[-n*.2,t],[n*.2,t],[n*.37,t-.004],[n*.55,t-.012],[n-.0035,t-.018],[n,t-.025],[n,e]]}function c8(n){const t=[],e=[];function r(c,l,u,d,f,h=0,p=0,b=0){l.rotateX(h).rotateY(p).rotateZ(b).translate(u,d,f),c.push(l)}function a(c,l,u){const d=new We(l.map(f=>new N(...f)));c.push(new Ze(d,14,u,8,!1))}function s(c,l,u,d){const f=new Sn([[0,0],[d,0],[d,.002],[d*.88,.0045],[d*.74,.0055],[0,.0055]].map(([h,p])=>new et(h,p)),20);r(t,f,c,l,u,Math.PI/2)}function i(c,l,u,d){s(c,l,u,.005),r(e,new Gt(.0062,.0013,9e-4),c,l,u+.0056,0,0,d)}for(const c of[-.48,.48]){for(const b of[-1,1])s(c+b*.055,.946,.083,.014);a(t,[[c-.055,.946,.083+.003],[c-.055,.946+.001,.083+.025],[c-.044,.946+.009,.083+.037],[c,.946+.012,.083+.039],[c+.044,.946+.009,.083+.037],[c+.055,.946+.001,.083+.025],[c+.055,.946,.083+.003]],.0058);const d=new Fe,f=.107,h=.028,p=.009;d.moveTo(-f/2+p,-h/2),d.lineTo(f/2-p,-h/2),d.quadraticCurveTo(f/2,-h/2,f/2,-h/2+p),d.lineTo(f/2,h/2-p),d.quadraticCurveTo(f/2,h/2,f/2-p,h/2),d.lineTo(-f/2+p,h/2),d.quadraticCurveTo(-f/2,h/2,-f/2,h/2-p),d.lineTo(-f/2,-h/2+p),d.quadraticCurveTo(-f/2,-h/2,-f/2+p,-h/2),r(t,new kn(d,{depth:.0038,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:2}),c,2.1,.084),s(c-.012,2.1,.088,.015),a(t,[[c-.011,2.1,.092],[c-.014,2.108,.105],[c-.003,2.117,.112],[c+.018,2.119,.108],[c+.029,2.112,.104]],.0056),s(c+.031,2.11,.089,.0085),i(c-.042,2.1,.088,.8),i(c+.042,2.1,.088,-.35)}function o(c,l,u){const d=c.map(p=>p.index?p.toNonIndexed():p),f=tr(d),h=new L(f,l);h.name=u,n.add(h);for(const p of new Set([...c,...d]))p.dispose()}o(t,new lt({color:13548162,roughness:.35,metalness:.54,envMapIntensity:1.35}),"Cast brass lifts and sash fasteners"),o(e,new lt({color:3747362,roughness:.58,metalness:.45}),"Recessed screw slots")}function l8(n){const t=o8(),e=t.member,r=[[-.043,-.105],[-.043,-.043],[-.04,-.025],[-.035,-.018],[-.031,.016],[-.026,.032],[-.019,.037],[-.013,.039],[-.01,.042],[-.008,.067],[-.004,.075],[.002,.077],[.005,.073],[.008,.064],[.015,.058],[.029,.057],[.041,.062],[.053,.074],[.061,.091],[.072,.104],[.081,.109],[.088,.108],[.095,.1],[.098,.09],[.107,.09],[.113,.086],[.115,.08],[.115,-.064]],a=[[-.85,.898,0,1],...Su(.85),[.85,.898,0,-1]];e(a,r);for(const o of[Math.PI*.26,Math.PI*.74])e(Su(.85,o+.0012,o-.0012,2),r.map(([c,l])=>[c,l+65e-5]),13483177);e(La(-.978,.86,.978,.86),[[-.05,-.025],[-.05,.126],[-.047,.141],[-.043,.147],[-.038,.149],[-.035,.154],[-.029,.166],[-.023,.18],[-.016,.185],[-.006,.185],[.003,.18],[.008,.171],[.011,.166],[.022,.166],[.029,.174],[.038,.174],[.044,.168],[.045,.157],[.045,-.025]],16773084),e(La(-.904,.762,.904,.762),[[-.043,.018],[-.043,.075],[-.04,.083],[-.031,.087],[-.024,.08],[-.02,.071],[.002,.069],[.024,.074],[.037,.088],[.043,.105],[.053,.114],[.06,.114],[.061,.015]],15059888),e(La(-.815,.938,.815,.938),[[-.035,-.054],[-.035,.067],[-.032,.079],[-.027,.083],[.021,.083],[.026,.078],[.029,.061],[.036,.055],[.039,.043],[.039,-.054]],16773855),e(La(-.815,2.1,.815,2.1),[[-.039,-.054],[-.039,.05],[-.031,.061],[-.026,.075],[-.02,.084],[.016,.084],[.021,.08],[.024,.068],[.028,.058],[.035,.053],[.039,.047],[.039,-.054]],16772822),e(La(-.821,3.34,.821,3.34),fo(.045,.074),16772050);for(const[o,c,l]of[[.977,1.462,.043],[1.498,2.061,.043],[2.139,2.702,.027],[2.738,3.295,.027]])for(const u of[-.28,.28])e(La(u,o,u,c),fo(.0175,l),16119018);for(const[o,c]of[[1.48,.043],[2.72,.027]])e(La(-.811,o,.811,o),fo(.018,c),16119018);const s=.16;e(Su(s),fo(.012,.038),16773855);for(let o=1;o<=4;o++){const c=o*Math.PI/5,l=Math.cos(c),u=Math.sin(c);e(La(l*(s+.01),3.34+u*(s+.01),l*.812,3.34+u*.812),fo(.012,.031),16774370)}const i=new L(t.finish(),i8());i.name="Oiled oak arch, profiled glazing bars and projecting stool",i.receiveShadow=!0,n.add(i),c8(n)}const Jr=Math.PI*2,ea=4.36,ni=.326,H0=4.265,u8=4.15,np=.592,ho=Qt.smoothstep,Fn=(n,t,e)=>new N(n,t,e);function d8(){const n=document.createElement("canvas");n.width=512,n.height=2048;const t=n.getContext("2d"),{width:e,height:r}=n,a=t.createImageData(e,r);let s=930872;for(let c=0;c<r;c++){const l=Math.cos(c*Math.PI/2)*1.8,u=Math.sin(c*.014)+Math.cos(c*.039)*.6;for(let d=0;d<e;d++){s=Math.imul(s,1664525)+1013904223>>>0;const f=Math.cos(d*Math.PI/2+c%4*.42)*2,h=Math.sin(d*.052+u)*1.8+Math.cos(d*.016-c*.006)*1.8,p=l+f+h+(s/4294967296-.5)*14,b=(c*e+d)*4;a.data[b]=142+p,a.data[b+1]=44+p*.47,a.data[b+2]=58+p*.63,a.data[b+3]=255}}t.putImageData(a,0,0);function i(c,l,u){t.save(),t.translate(c,l),t.scale(u,u),t.beginPath(),t.moveTo(0,16),t.bezierCurveTo(2,8,-3,-5,0,-21),t.stroke();for(let d=0;d<3;d++)for(const f of[-1,1]){const h=9-d*7,p=13-2*d;t.beginPath(),t.moveTo(0,h),t.quadraticCurveTo(f*p,h-1,f*(p+1),h-12),t.quadraticCurveTo(f*4,h-13,0,h),t.fill()}t.beginPath(),t.ellipse(0,-21,2.2,4,0,0,Jr),t.fill(),t.restore()}t.strokeStyle="rgba(221,130,123,.22)",t.lineWidth=1,t.fillStyle="rgba(194,109,108,.20)";for(let c=0;c<25;c++)for(let l=0;l<6;l++)i(24+l*90+c%2*45,67+c*82,.9);t.fillStyle="rgba(61,14,24,.50)",t.fillRect(467,0,38,r),t.fillStyle="rgba(168,107,80,.46)",t.fillRect(468,0,3,r),t.fillRect(501,0,2,r),t.strokeStyle="rgba(197,146,99,.84)",t.lineWidth=1.4,t.fillStyle="rgba(171,120,83,.87)";for(let c=-1;c<59;c++){const l=20+c*36;t.beginPath(),t.moveTo(486,l-18),t.bezierCurveTo(476,l-12,496,l+7,486,l+18),t.stroke(),i(486,l,.58)}t.setLineDash([3,3]),t.strokeStyle="rgba(205,142,123,.58)",t.lineWidth=1,t.beginPath();for(const c of[39,44,r-22,r-26])t.moveTo(0,c),t.lineTo(e,c);for(const c of[6,8,474,498])t.moveTo(c,0),t.lineTo(c,r);t.stroke(),t.setLineDash([]);const o=new Ae(n);return o.colorSpace=le,o.anisotropy=4,o}function f8(){const t=new Uint8Array(65536);function e(a,s){const i=Jr*a/8,o=Jr*s/8,c=Math.cos(i*.5)*Math.cos(o*.5);return Math.cos(i)*(.52+.24*c)+Math.cos(o)*(.38-.24*c)}for(let a=0;a<128;a++)for(let s=0;s<128;s++){const i=(e(s-1,a)-e(s+1,a))*.39,o=(e(s,a-1)-e(s,a+1))*.39,c=Math.hypot(i,o,1),l=(a*128+s)*4;t[l]=Math.round((.5+.5*i/c)*255),t[l+1]=Math.round((.5+.5*o/c)*255),t[l+2]=Math.round((.5+.5/c)*255),t[l+3]=255}const r=new _0(t,128,128);return r.wrapS=r.wrapT=Xn,r.repeat.set(12,76),r.generateMipmaps=!0,r.minFilter=fa,r.magFilter=pr,r.anisotropy=4,r.needsUpdate=!0,r}function el(n,t,e){const r=n<0?-.013:.012,a=np+r,s=Math.min(e/a,1),i=Math.max(0,(e-a)/(1-a)),o=.205+.415*(1-ho(s,.055,1))+.351*ho(i,0,1),c=1.19-.021*Math.sin(e*Math.PI)+.025*i*i,l=(4*t+.083*Math.sin(Jr*t)+.026*Math.sin(Jr*t*2))*Jr,u=Math.sin(Math.PI*s)*(.48-t)*1.65+Math.sin(i*Math.PI)*.3,d=l+u+.21*Math.sin(t*6+e*7+n)*Math.sin(e*Math.PI),f=Math.cos(d),h=Math.exp(-Math.pow((e-a)/.074,2)),p=Math.sin(Math.PI*t),b=Math.sin(s*Math.PI)*t,m=ho(e,.88,1),x=.06+.019*i-.04*h,P=.31+.024*b+.108*ho(e,.63,.79)+.02*Math.sin(e*3.2),S=.036*b*Math.sin(Jr*(2.1*e-.83*t)+n*.25),v=P-x*f+.026*p+S+.014*Math.sin(e*19+t*7+n)*m,T=.031*(1-Math.cos(Jr*t*4))*.5*Math.exp(-e*16),j=H0-u8*e-T-.035*b+m*(.035*(1-f)+.033*t+.014*Math.sin(t*8+n)),M=n>0?(c-1.105)*ho(e,.65,.77)*(1-t):0;return{x:n*(c-o*t-M),y:j,z:v,ridge:f,tucked:h}}function h8(n){const r=new De(1,1,92,90),a=r.attributes.position,s=[];for(let i=0;i<=90;i++)for(let o=0;o<=92;o++){const c=el(n,o/92,i/90);a.setXYZ(i*93+o,c.x,c.y,c.z);const l=1-.19*Math.pow(Math.max(0,c.ridge),1.65)-.055*c.tucked;s.push(l,l,l)}if(n>0){const i=r.index.array;for(let o=0;o<i.length;o+=3)[i[o+1],i[o+2]]=[i[o+2],i[o+1]]}return r.setAttribute("color",new xt(s,3)),r.computeVertexNormals(),r}const Ss=(n,t,e=30,r=6,a=!1)=>new Ze(new We(n,a),e,t,r,a);function p8(n,t,e,r){const a=np+(n<0?-.013:.012),s=el(n,1,a),i=el(n,0,a),o=(i.x+s.x)/2,c=s.y,l=.335,u=Math.abs(i.x-s.x)/2+.01,d=.066,f=[],h=[[],[]];for(let v=0;v<160;v++){const T=Jr*v/160,j=Math.cos(T),M=Math.sin(T),W=o+n*u*j,y=c+.029*j-.012*M,w=l+d*M;f.push(Fn(W,y,w));for(let g=0;g<2;g++){const V=19*T+g*Math.PI;h[g].push(Fn(W+n*j*.004*Math.cos(V),y+.0043*Math.sin(V),w+M*.004*Math.cos(V)))}}r.push(Ss(f,.008,112,7,!0));for(const v of h)e.push(Ss(v,.0038,152,5,!0));const p=o-n*u*.71,b=c-.126,m=p+n*.012,x=.407,P=[Fn(p,c-.022,.388),Fn(p-n*.012,c-.052,.405),Fn(m+n*.004,b+.032,x+.009),Fn(m,b,x)];r.push(Ss(P,.009)),e.push(Ss(P.map(v=>Fn(v.x+n*.002,v.y,v.z+.006)),.004));const S=(v,T)=>new Sn(v.map(([j,M])=>new et(j,M)).reverse(),T).translate(m,b,x);e.push(S([[.002,.01],[.014,.004],[.018,-.013],[.013,-.025],[.008,-.036],[.019,-.052],[.029,-.116],[.035,-.165],[.002,-.161]],24)),t.push(S([[.01,-.021],[.016,-.023],[.016,-.029],[.012,-.031],[.011,-.038]],20));for(let v=0;v<44;v++){const T=Jr*v/44,j=[];for(let M=0;M<6;M++){const W=M/5,y=.013+.021*W;j.push(Fn(m+Math.cos(T+.16*W)*y,b-.039-W*(.123+.014*Math.sin(2.7*v)),x+Math.sin(T+.16*W)*y))}(v%4===0?r:e).push(Ss(j,.0019,8,4))}}function x8(n,t){const e=new vt;e.name="Burgundy velvet portières",n.add(e);const r=d8(),a=new Ne({map:r,normalMap:f8(),normalScale:new et(.31,.31),vertexColors:!0,roughness:.86,metalness:0,sheen:.76,sheenColor:14784403,sheenRoughness:.7,side:Bt}),s=new lt({color:6636850,roughness:.36,metalness:.74}),i=new Ne({color:12227680,roughness:.67,sheen:.52,sheenColor:14532248}),o=new lt({color:8937794,roughness:.79}),c=[],l=[],u=[],d=[],f=[];l.push(new Zt(.018,.018,2.39,20).rotateZ(Math.PI/2).translate(0,ea,ni));for(const h of[-1,1]){f.push(h8(h));const p=new Sn([[0,0],[.025,.003],[.025,.012],[.018,.023],[.027,.032],[.032,.046],[.027,.059],[.012,.076],[.003,.083]].map(([b,m])=>new et(b,m)),20);c.push(p.rotateZ(-h*Math.PI/2).translate(h*1.156,ea,ni)),l.push(new Zt(.041,.041,.018,16).rotateX(Math.PI/2).translate(h*1.135,ea-.064,.119)),l.push(Ss([Fn(h*1.135,ea-.064,.126),Fn(h*1.135,ea-.064,.23),Fn(h*1.135,ea-.03,ni),Fn(h*1.135,ea-.009,ni)],.01));for(let b=0;b<=4;b++){const m=b/4,x=el(h,m,0);c.push(new fe(.039,.006,7,22).rotateY(Math.PI/2).translate(x.x,ea-.017,ni)),l.push(Ss([Fn(x.x,ea-.054,ni),Fn(x.x,H0+.014,x.z+.018),Fn(x.x,H0-.015,x.z)],.007,14))}p8(h,c,u,d)}for(const[h,p]of[[a,f],[s,l],[t,c],[i,u],[o,d]]){const b=tr(p),m=new L(b,h);m.receiveShadow=!0,e.add(m);for(const x of p)x.dispose()}return e}function yu(n){const t=new De(1,1,6,28),e=t.attributes.position,r=t.attributes.uv;for(let a=0;a<e.count;a++){const s=1-r.getY(a),i=r.getX(a)*2-1,[o,c,l]=n(s,i);e.setXYZ(a,o,c,l)}return t.computeVertexNormals(),t}function m8(n,t){const e=new vt;e.name="Fir wreath",e.position.set(0,2.24,.145),n.add(e);const r=2*Math.PI,a=new De(1,1,2,6).translate(0,.5,0),s=dd(),i=new ja(a,new lt({map:s,roughness:.87,alphaTest:.23,side:Bt,emissive:6715735,emissiveMap:s,emissiveIntensity:.17}),72),o=new Re,c=new At;for(let b=0;b<i.count;b++){const m=b*r/i.count,x=b%3,P=.222+.014*Math.cos(3*m)+x*.006;o.position.set(P*Math.cos(m),P*Math.sin(m),.018+.013*x),o.rotation.set(.24*Math.sin(11*m),.34*Math.cos(7*m),m+.32-.25*x);const S=.121+.028*Math.sin(17*m+.3)+.012*x;o.scale.set(S*.66,S,1),o.updateMatrix(),i.setMatrixAt(b,o.matrix),c.setRGB(.72+.08*x,.79+.06*x,.64+.045*x),i.setColorAt(b,c)}e.add(i);const l=new ja(new Et(.014,10,8),new lt({roughness:.35,color:13979203}),19);let u=0;for(const[b,m]of[[.33,4],[1.03,3],[2.92,4],[4.08,3],[5.05,5]])for(let x=0;x<m;x++,u++){const P=b+x*.071,S=.261+.017*Math.cos(2.4*x);o.position.set(S*Math.cos(P),S*Math.sin(P),.065+.006*(x%3)),o.rotation.set(0,0,0),o.scale.setScalar(.82+.16*(x%3)),o.updateMatrix(),l.setMatrixAt(u,o.matrix),l.setColorAt(u,c.setRGB(.68+.1*(x%3),.4,.46))}e.add(l);const d=[yu((b,m)=>[m*.014+.004*Math.sin(Math.PI*b),1.1-.85*b,-.047+.067*b])];for(const b of[-1,1])d.push(yu((m,x)=>{const P=Math.sin(Math.PI*m);return[b*(.006+.106*P),.258+.043*P+(.008+.027*P)*x+.013*Math.sin(r*m),.074+.044*Math.sin(r*m)+.012*P*(1-x*x)]})),d.push(yu((m,x)=>[b*(.013+m*(.054+.007*b)+.006*Math.sin(5*m)+x*(.012+.011*m)),.251-(.104+.028*b)*m-.016*m**5*Math.abs(x),.072+.028*Math.sin(4.2*m)+.007*x*Math.sin(3*m)]));const f=new Ne({color:10825026,roughness:.67,sheen:.76,sheenColor:13144693,sheenRoughness:.75,side:Bt});e.add(new L(tr(d),f)),d.forEach(b=>b.dispose());const h=new L(new Et(1,12,8),f);h.scale.set(.022,.023,.017),h.position.set(0,.258,.091),e.add(h);const p=new L(new Et(1,12,8),t);p.position.set(0,1.101,-.036),p.scale.set(.014,.014,.009),e.add(p)}const z1=2*Math.PI,Ur=(n,t,e)=>new N(n,t,e);function b8(){const n=[[.002,-.201],[.062,-.212],[.099,-.242],[.118,-.293],[.134,-.42],[.152,-.492],[.18,-.548],[.205,-.583],[.232,-.615],[.246,-.643],[.251,-.651],[.258,-.652],[.267,-.648],[.271,-.639],[.27,-.632],[.266,-.627],[.255,-.626],[.252,-.619],[.25,-.612],[.249,-.607],[.244,-.604],[.239,-.603],[.221,-.582],[.193,-.543],[.168,-.488],[.152,-.423],[.143,-.343],[.138,-.307],[.136,-.298],[.139,-.294],[.139,-.287],[.133,-.283],[.13,-.273],[.124,-.266],[.123,-.26],[.126,-.257],[.125,-.252],[.12,-.249],[.115,-.237],[.104,-.222],[.085,-.207],[.065,-.196],[.061,-.186],[.059,-.177],[.049,-.173],[.002,-.172]],t=new Sn(n.map(([i,o])=>new et(i,o)),96),e=t.attributes.position,r=[],a=new At,s=new At(9266231);for(let i=0;i<e.count;i++){const o=i%n.length,c=Math.atan2(e.getX(i),e.getZ(i));o<10?a.copy(s):o>=11&&o<=16||o===30||o===36?a.setHex(16174982):o===20||o===31||o===37?a.setHex(11896136):a.setHex(14856807),a.multiplyScalar(.98+.025*Math.sin(c*7+o*.21)+.015*Math.cos(c*17-o*.73)),r.push(a.r,a.g,a.b)}return t.setAttribute("color",new xt(r,3)),t}function rp(n,t,e=!1){const r=new We(n.map(l=>Ur(...l))),a=[],s=[],i=[[],[]],o=28;for(let l=0;l<=o;l++){const u=l/o,d=r.getPoint(u),f=r.getTangent(u),h=Ur(-f.y,f.x,0).normalize();h.applyAxisAngle(f,.22+.27*Math.sin(u*Math.PI*2+.3));const p=t*(.46+.54*Math.sin(Math.PI*u)**.64+(e?.48*u:0));for(let b=0;b<=4;b++){const m=b*.5-1,x=d.clone().addScaledVector(h,p*m);if(x.z+=p*(.12*Math.abs(m)-.19*(1-Math.abs(m))),e&&x.addScaledVector(f,-.031*(1-Math.abs(m))*Math.max(0,4*u-3)),a.push(...x.toArray()),(b===0||b===4)&&i[b===0?0:1].push(x.clone()),l&&b){const P=l*5+b;s.push(P-6,P-5,P,P-6,P,P-1)}}}const c=new Ft;return c.setAttribute("position",new xt(a,3)),c.setIndex(s),c.computeVertexNormals(),{geo:c,hems:i}}function wu(n){const t=new Map;function e(i,o,c,l,u){if(c||l||u){const f=new Qa().setFromEuler(new $n(...u||[0,0,0]));i.applyMatrix4(new xe().compose(c?Ur(...c):Ur(0,0,0),f,l?Ur(...l):Ur(1,1,1)))}const d=i.index?i.toNonIndexed():i;d!==i&&i.dispose(),d.deleteAttribute("uv"),t.has(o)||t.set(o,[]),t.get(o).push(d)}function r(i,o,c){const l=new We(i.map(u=>u.isVector3?u:Ur(...u)));e(new Ze(l,Math.min(30,i.length*3),o,6,!1),c)}function a(i,o,c,l){e(new Et(1,18,12),c,i,o,l)}function s(){for(const[i,o]of t){const c=new L(tr(o),i);c.castShadow=!0,c.receiveShadow=!0,n.add(c),o.forEach(l=>l.dispose())}}return{add:e,tube:r,bead:a,bake:s}}function v8(n,t,e,r,a,s){n.add(new fe(.044,.008,10,40),e,[0,-.044,-.004],[.78,1,1],[0,.36,0]);for(const i of[-1,1]){const o=i<0?1:.9,c=[[.011,-.103,.066],[.085,-.061,.057],[.186,-.037,.017],[.25,-.047,.012],[.227,-.095,.055],[.139,-.128,.081],[.019,-.114,.064]],l=[[.014,-.116,.048],[.082,-.145,.078],[.134,-.195,.105],[.197,-.205,.089],[.236,-.266,.111]];for(const[u,d,f]of[[c,.04,!1],[l,.035,!0]]){const h=rp(u.map(([p,b,m])=>[p*i*o,b+(i>0?.026*p/.25:0),m]),d,f);n.add(h.geo,t),h.hems.forEach(p=>n.tube(p,.0023,e))}}n.bead([0,-.105,.061],[.046,.035,.033],t,[.12,-.12,-.18]);for(const i of[-.019,.018])n.tube([[i-.01,-.081,.065],[i-.003,-.092,.088],[i+.002,-.108,.097],[i+.006,-.123,.084],[i+.006,-.133,.066]],.0026,e);for(const[i,o,c]of[[-.153,.059,-.041],[-.08,.089,-.013],[.129,.08,-.033],[.167,.02,-.026]]){const l=Ur(i>0?.016:-.018,-.091,.075),u=Ur(i,o,c),d=Ur(-o,i,0).normalize(),f=[],h=[],p=[];for(let m=0;m<=10;m++){const x=m/10,P=l.clone().addScaledVector(u,x);P.z+=.02*Math.sin(Math.PI*x);const S=.027*Math.sin(x*Math.PI)*(m%2?1.12:.6),v=P.clone().addScaledVector(d,-S),T=P.clone().addScaledVector(d,S);if(P.z+=S*.28,p.push(P.clone()),f.push(...v.toArray(),...P.toArray(),...T.toArray()),m){const j=3*m;h.push(j-3,j,j-2,j-2,j,j+1,j-2,j+1,j-1,j-1,j+1,j+2)}}const b=new Ft;b.setAttribute("position",new xt(f,3)),b.setIndex(h),b.computeVertexNormals(),n.add(b,r),n.tube(p,.0017,a)}for(const[i,o,c]of[[-.033,-.085,.078],[-.014,-.065,.08],[.008,-.073,.088],[.023,-.089,.082]])n.bead([i,o,c],[.016,.016,.016],s)}function P8(n,t,e){const r=[[.1467,-.364],[.1484,-.379],[.1523,-.408],[.1559,-.434],[.1626,-.465],[.1633,-.47]];n.add(new Sn(r.slice().reverse().map(([s,i])=>new et(s,i)),80),e);for(const[s,i]of[r[0],r[r.length-1]])n.add(new fe(s,.0033,6,72),t,[0,i,0],null,[Math.PI/2,0,0]);const a=new Fe;for(let s=0;s<16;s++){const i=s*Math.PI/8,o=s%2?.011:s%4===0?.046:.032,c=Math.sin(i)*o,l=Math.cos(i)*o;s?a.lineTo(c,l):a.moveTo(c,l)}a.closePath();for(let s=0;s<8;s++){const i=s*z1/8,o=.1558,c=new kn(a,{depth:.0019,bevelSize:.0011,bevelThickness:7e-4,bevelSegments:1});c.rotateX(-.15),n.add(c,t,[Math.sin(i)*o,-.417,Math.cos(i)*o],null,[0,i,0]);const l=i+z1/16;n.bead([Math.sin(l)*o,-.417,Math.cos(l)*o],[.0055,.007,.0055],t)}}function S8(){const n=new vt;n.name="Christmas bell pair · shared velvet bow";const t=wu(n),e=(p,b,m)=>new lt({color:p,roughness:b,metalness:m}),r=new lt({vertexColors:!0,roughness:.3,metalness:.71,emissive:5058062,emissiveIntensity:.18,envMapIntensity:1.32}),a=e(15845760,.25,.65),s=e(9200446,.42,.56),i=e(10056257,.37,.55),o=new Ne({color:10297398,roughness:.76,side:Bt,sheen:.75,sheenRoughness:.68,sheenColor:13724516,emissive:4261392,emissiveIntensity:.13}),c=e(2708796,.6,.04);c.side=Bt,v8(t,o,a,c,e(7835995,.65,.09),e(11873848,.24,.09));function l({name:p,x:b,y:m,z:x,size:P,rest:S,pitch:v,frequency:T}){const j=new vt,M=new vt;j.name=p,j.position.set(b,m,x),j.scale.setScalar(P),j.rotation.set(v,0,S),n.add(j),M.name=p+" · clapper",M.position.y=-.226,j.add(M);const W=wu(j),y=wu(M),w=rp([[0,-.108,-.008],[b*.34,-.143,x*.3-.01],[b*.73,(m-.13)*.55,x*.75-.004],[b,m+.006,x]],.018);t.add(w.geo,o),w.hems.forEach(R=>t.tube(R,.0025,a)),W.add(new fe(.032,.007,8,40),a,[0,-.02,0],[.9,1.05,1],[0,.24,0]),W.tube([[0,-.036,.001],[0,-.082,0],[.001,-.139,.001],[0,-.185,.001]],.013,s),W.add(b8(),r),P8(W,a,i),y.tube([[0,.007,0],[0,-.177,0],[0,-.362,0],[0,-.433,0]],.011,s),y.bead([0,-.442,0],[.052,.054,.052],a),y.bead([0,-.489,0],[.016,.02,.016],s),W.bake(),y.bake();let g=0,V=0,q=0,J=0;return{strike(R){V=R*T*.21,J=-R*4.4},advance(R){if(g===0&&V===0&&q===0&&J===0)return;let A=Math.min(.12,Math.max(0,R));for(;A>0;){const U=Math.min(.008333333333333333,A);A-=U,V+=(-T*T*g-3.7*V)*U,g+=V*U,J+=(-(T*T+47)*q-4.4*J+47*g)*U,q+=J*U;const G=q-g;Math.abs(G)>.451&&(q=g+Math.sign(G)*.451,J=V-.29*(J-V))}Math.abs(g)+Math.abs(V)+Math.abs(q)+Math.abs(J)<.003&&(g=V=q=J=0),j.rotation.z=S+g,M.rotation.z=q-g}}}const u=l({name:"Low bell",x:-.15,y:-.284,z:.024,size:.765,rest:-.265,pitch:-.19,frequency:7.85}),d=l({name:"High bell",x:.151,y:-.213,z:-.028,size:.665,rest:.29,pitch:-.25,frequency:9.3});t.bake();let f=1,h=-1;return{root:n,ring(){f*=-1,u.strike(f),h=.068},update(p,b){u.advance(b),h>=0?(h-=b,h<=0?(d.strike(f),d.advance(-h),h=-1):d.advance(b)):d.advance(b)}}}const X1=Math.PI*2,y8=[{name:"拐杖糖红白卷带",ground:"#a81839",face:"#dd3148",trim:"#fff0c4",height:.73,width:.061,turns:1.46,curl:.083},{name:"冬青绿金飘带",ground:"#126447",face:"#28916a",trim:"#f8d18a",height:.82,width:.074,turns:.67,curl:.105},{name:"冰蓝银丝旋带",ground:"#3276ac",face:"#7cbfdb",trim:"#e7f5ff",height:.79,width:.05,turns:2.28,curl:.072},{name:"香槟金星纹缎带",ground:"#c48b38",face:"#f4c66e",trim:"#8f3536",height:.73,width:.072,turns:.96,curl:.096}],Tr=48,ju=3,Tu=(Tr+1)*3,Hc=Qt.smoothstep;function w8(n,t){const e=document.createElement("canvas");e.width=128,e.height=256;const r=e.getContext("2d"),a=r.createLinearGradient(0,0,128,0);if(a.addColorStop(0,t.ground),a.addColorStop(.43,t.face),a.addColorStop(.79,t.face),a.addColorStop(1,t.ground),r.fillStyle=a,r.fillRect(0,0,128,256),r.fillStyle=r.strokeStyle=t.trim,n===0)for(let i=-96;i<340;i+=64)for(const[o,c]of[[0,17],[22,3]])r.beginPath(),r.moveTo(0,i+o),r.lineTo(128,i+o-50),r.lineTo(128,i+o-50+c),r.lineTo(0,i+o+c),r.fill();else if(n===1)for(let i=-16;i<280;i+=32)for(const o of[-1,1]){const c=64+o*44;r.beginPath(),r.moveTo(c,i+11),r.quadraticCurveTo(c-o*17,i+8,c-o*15,i-6),r.quadraticCurveTo(c-o*3,i-3,c,i+11),r.fill()}else if(n===2){r.lineWidth=2.3;for(let i=-32;i<280;i+=32)r.beginPath(),r.moveTo(64,i-11),r.lineTo(83,i),r.lineTo(64,i+11),r.lineTo(45,i),r.closePath(),r.stroke()}else for(let i=0;i<257;i+=32){const o=i%64===0?48:80;r.beginPath();for(let c=0;c<10;c++){const l=c*Math.PI/5-Math.PI/2,u=c%2===0?9.5:4.1,d=o+Math.cos(l)*u,f=i+Math.sin(l)*u;c===0?r.moveTo(d,f):r.lineTo(d,f)}r.closePath(),r.fill()}r.fillStyle=n===3?"#ffe1a1":t.trim;for(const i of[4,11,115,121])r.fillRect(i,0,i===4||i===121?3:1.6,256);for(let i=0;i<256;i+=4)r.fillStyle=i%8===0?"rgba(255,245,225,.07)":"rgba(43,23,29,.06)",r.fillRect(0,i,128,1);const s=new Ae(e);return s.colorSpace=le,s.wrapT=Xn,s.anisotropy=4,s}function j8(n,t){const e=y8[t],r=new Float32Array(Tu*ju*3),a=[],s=[],i=new Float32Array((Tr+1)*3);for(let m=0;m<ju;m++)for(let x=0;x<=Tr;x++){for(let S=0;S<3;S++)a.push(S*.5,x/Tr*(2.38-.24*m));if(x===Tr)continue;const P=m*Tu+x*3;for(let S=0;S<2;S++)s.push(P+S,P+S+3,P+S+1,P+S+1,P+S+3,P+S+4)}const o=new Ft,c=new Se(r,3).setUsage(y0);o.setAttribute("position",c),o.setAttribute("normal",new Se(new Float32Array(r.length),3).setUsage(y0)),o.setAttribute("uv",new xt(a,2)),o.setIndex(s),o.setDrawRange(0,0);const l=w8(t,e),u=new Ne({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.24,roughness:.49,sheen:.69,sheenColor:t===2?14216703:16769462,sheenRoughness:.54,side:Bt,transparent:!0,depthWrite:!1});u.forceSinglePass=!0;const d=new L(o,u);d.name="Stocking ribbon burst "+(t+1),d.frustumCulled=!1,d.visible=!1,d.renderOrder=2,n.parent.add(d);let f=0;function h(m){const x=Math.max(0,f-.065*m),P=Hc(x,0,.5+.043*m),S=Math.max(0,x-.28),v=1-Math.exp(-1.6*S),T=.42*S-.245*S*S,j=m-1,M=m*2.24+t*.63,W=e.height*(m===1?1:.75+.06*m);for(let y=0;y<=Tr;y++){const w=y/Tr,g=w*P,V=X1*e.turns*g+M+x*.6,q=e.curl*(.72+.38*g),J=Hc(g,0,.22),R=Math.sin(V)*q*J,A=v*(.04*Math.sin(2.1*x+M+g*3.1)+j*.093),U=t===3?Math.sin(1.8*g)*.32:g*.267;i[y*3]=j*U+R+A,i[y*3+1]=W*g+T+.041*J*Math.cos(V+M*.2)+v*.032*Math.sin(3.6*x+M+5*g),i[y*3+2]=.245*(1-Math.exp(-7*g))+.077*J*Math.cos(V)+.132*v+m*.016*P}for(let y=0;y<=Tr;y++){const w=y/Tr,g=3*y,V=3*Math.max(0,y-1),q=3*Math.min(Tr,y+1),J=i[q]-i[V],R=i[q+1]-i[V+1],A=i[q+2]-i[V+2],U=Math.hypot(J,R)||1,G=Math.hypot(U,A),B=J/G,ut=R/G,_=A/G,Q=R/U,nt=-J/U,E=(t===2?2.14:1.48)*Math.sin(X1*e.turns*w*P+M+.95*x),st=Math.cos(E),yt=Math.sin(E),ft=Q*st+nt*_*yt,dt=nt*st-Q*_*yt,rt=(Q*ut-nt*B)*yt,K=e.width*(m===1?1:m===0?.76:.58)*P*(1-.27*w);for(let pt=0;pt<3;pt++){const X=pt-1,D=X*K*.5,z=pt===1?K*.27*Math.max(0,1-(1-w)*Tr/2):0,Mt=pt===1?K*.065:0;c.setXYZ(m*Tu+y*3+pt,i[g]+ft*D-B*z,i[g+1]+dt*D-ut*z,i[g+2]+rt*D-_*z+Mt)}}}function p(m){if(d.visible){if(f+=m,f>=2.65){d.visible=!1,o.setDrawRange(0,0);return}u.opacity=Hc(f,0,.048)*(1-Hc(f,1.91,2.65));for(let x=0;x<ju;x++)h(x);c.needsUpdate=!0,o.computeVertexNormals()}}function b(){n.updateMatrix(),d.position.set(0,-.038,.07).applyMatrix4(n.matrix),d.scale.copy(n.scale),d.visible=!0,o.setDrawRange(0,s.length),f=0,p(0)}return{name:e.name,burst:b,update:p}}let k1;function T8(){const n=[],t=[],e=[],r=[];let a=122428;const s=()=>(a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296);for(let o=0;o<66;o++){const c=o<13,l=s()*2*Math.PI,u=(c?.15:.07)+s()*(c?.27:.45);n.push((s()-.5)*.12,.003,(s()-.5)*.12),t.push(Math.cos(l)*u,.25+s()*.54,Math.sin(l)*u),e.push(c?1:0,s(),s(),s()),r.push(o<4?.03:s()*.89)}const i=new Ft;return i.setAttribute("position",new xt(n,3)),i.setAttribute("flight",new xt(t,3)),i.setAttribute("details",new xt(e,4)),i.setAttribute("delay",new xt(r,1)),i}function M8(n,t,e,r,a){k1||(k1=T8());const s=new Ue({uniforms:{age:{value:0},viewHeight:{value:900},turn:{value:a*2.39996}},transparent:!0,blending:Lr,depthWrite:!1,vertexShader:`
      attribute vec3 flight;
      attribute vec4 details;
      attribute float delay;
      uniform float age,viewHeight,turn;
      varying vec4 mark;
      varying float opacity,angle;
      void main(){
        float seconds=age-delay, life=1.18+details.z*.66;
        float t=clamp(seconds/life,0.,1.);
        vec3 f=flight;
        f.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*f.xz;
        vec3 p=position+vec3(f.x*(1.-exp(-3.*t)),f.y*(2.95*t-2.45*t*t),f.z*(1.-exp(-3.*t)));
        p.x+=.045*sin(details.y*22.+5.*t)*t;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        float flash=.68+.32*sin(13.*t+details.y*19.);
        opacity=smoothstep(-.025,.085,seconds)*(1.-smoothstep(.53,1.,t))*flash;
        float diameter=mix(.058+.065*details.w,.16+.095*details.y,details.x);
        gl_PointSize=clamp(diameter*viewHeight*projectionMatrix[1][1]/(-2.*eye.z),2.,110.);
        mark=details;
        angle=details.y*.75+(.16+t*.28)*sin(details.z*32.);
      }`,fragmentShader:`
      varying vec4 mark;
      varying float opacity,angle;
      void main(){
        if(opacity<.01) discard;
        vec2 q=(gl_PointCoord-.5)*2.;
        q=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
        float r=length(q);
        if(r>1.) discard;
        vec2 a=abs(q);
        float crossGlow=exp(-min(a.x,a.y)*46.)*pow(max(0.,1.-max(a.x,a.y)),1.8);
        float diamond=abs(q.x)+abs(q.y);
        float core=1.-smoothstep(.035,.19,diamond);
        float ray=crossGlow*(.33+1.6*mark.x);
        float haze=exp(-8.*r)*.72;
        vec3 gold=mix(vec3(1.,.43,.085),vec3(1.,.84,.55),mark.z);
        gl_FragColor=vec4(gold*(ray+haze)+vec3(1.,.91,.69)*core*2.,opacity);
      }`}),i=new Va(k1,s);i.position.y=e*.88,i.frustumCulled=!1,i.renderOrder=3,i.visible=!1,n.add(i);const o=new Oe;i.onBeforeRender=u=>{s.uniforms.viewHeight.value=u.getCurrentViewport(o).w};const c=new lt({color:12359783,roughness:.84,emissive:16757320,emissiveIntensity:0}),l=new L(new Gt(t*.97,.012,r*.97),c);return l.position.y=e*.21,n.add(l),(u,d)=>{i.visible=u&&d<2.8,s.uniforms.age.value=d;const f=Math.max(0,d-.15);c.emissiveIntensity=u?.18+1.3*Math.exp(-3.2*f):0}}const Ye=new lt({color:15252566,roughness:.2,metalness:.9}),an=new lt({color:12196900,roughness:.32,metalness:.14}),Ao=new lt({color:1793080,roughness:.36,metalness:.16});new lt({color:1982322,roughness:.34,metalness:.25});const Ma=new lt({color:16248540,roughness:.68}),Xi=new lt({color:16054010,roughness:.72}),Qn=new lt({color:1709074,roughness:.5}),nl=document.createElement("canvas");nl.width=nl.height=256;const Ga=nl.getContext("2d");Ga.fillStyle="#e7d2aa";Ga.fillRect(0,0,256,256);for(let n=0;n<112;n++){Ga.beginPath();for(let t=0;t<=48;t++){const e=256*t/48,r=n*2.35+Math.sin(t*Math.PI/24+.08*n)*(.8+2.5*Math.sin(n*.73)**2);t===0?Ga.moveTo(e,r):Ga.lineTo(e,r)}Ga.lineWidth=.45+Math.sin(n*.25)**2*.68,Ga.strokeStyle=n%4?"rgba(117,84,54,.22)":"rgba(255,240,209,.65)",Ga.stroke()}const ap=new Ae(nl);ap.colorSpace=le;const li=new Ne({map:ap,color:12090185,roughness:.5,clearcoat:.38,clearcoatRoughness:.32}),W8=new lt({color:15766180,roughness:.45});function Gn(n,t,e,r,a,s,i,o){const c=new L(new Et(1,14,9),t);return c.scale.set(s,i,o),c.position.set(e,r,a),n.add(c),c}const Di=new WeakMap;function zs(n,t,e){const r=new vt;r.position.set(...t),n.add(r);for(const a of e)a.position.sub(r.position),r.add(a);return r}function g8(){const n=new vt,t=qa(12618585),e=qa(15846298),r=new L(new Et(.11,14,14),t);r.scale.set(.95,1.1,.88),r.position.y=.12,n.add(r);const a=new L(new Et(.072,12,12),e);a.scale.set(.9,1,.5),a.position.set(0,.11,.068),n.add(a);const s=new L(new Et(.095,16,16),t);s.position.y=.28,n.add(s),[-.072,.072].forEach(l=>{const u=new L(new Et(.036,10,10),t);u.position.set(l,.355,-.005),n.add(u);const d=new L(new Et(.02,8,8),e);d.position.set(l,.355,.02),n.add(d)});const i=new L(new Et(.038,12,12),e);i.scale.set(1.1,.85,.9),i.position.set(0,.265,.082),n.add(i);const o=new L(new Et(.014,8,8),Qn);o.position.set(0,.278,.115),n.add(o),[-.032,.032].forEach(l=>{const u=new L(new Et(.012,8,8),Qn);u.position.set(l,.3,.086),n.add(u),Gn(n,Ma,l-.002,.303,.097,.0026,.0027,.0013)});const c=[-.11,.11].map(l=>{const u=new L(new _n(.028,.06,6,8),t);return u.position.set(l,.17,.02),u.rotation.z=l<0?.65:-.65,zs(n,[Math.sign(l)*.087,.202,0],[u])});return[-.065,.065].forEach(l=>{const u=new L(new _n(.032,.055,6,8),t);u.rotation.x=Math.PI/2,u.position.set(l,.04,.06),n.add(u)}),[-.026,.026].forEach(l=>{const u=new L(new En(.022,.045,5),an);u.rotation.z=l<0?-Math.PI/2:Math.PI/2,u.position.set(l,.205,.088),n.add(u)}),Di.set(n,l=>{const u=(1-Math.cos(l*7.2))*.5;c.forEach((d,f)=>{const h=f===0?-1:1;d.rotation.order="YXZ",d.rotation.x=-1.26,d.rotation.y=-h*(.36+u*.85),d.rotation.z=h*(.22-u*.65)}),n.rotation.y=.18*Math.sin(l*1.4)}),{group:n,name:"软萌泰迪小熊 🧸",color:16765312}}function H8(){const n=new vt,t=new L(new Gt(.26,.038,.11),Qn);t.position.y=.055,n.add(t);const e=new L(new Zt(.048,.048,.15,16),an);e.rotation.z=Math.PI/2,e.position.set(.035,.115,0),n.add(e),[-.01,.075].forEach(o=>{const c=new L(new fe(.049,.006,8,16),Ye);c.rotation.y=Math.PI/2,c.position.set(o,.115,0),n.add(c)});const r=new L(new Zt(.022,.015,.085,10),Ye);r.position.set(.08,.185,0),n.add(r);const a=new L(new Gt(.095,.135,.11),Ao);a.position.set(-.075,.14,0),n.add(a);const s=new L(new Gt(.115,.022,.125),an);s.position.set(-.075,.215,0),n.add(s);const i=new L(new Et(.018,10,10),new lt({color:16773296,emissive:16763989,emissiveIntensity:1.5}));return i.position.set(.112,.12,0),n.add(i),[[-.075,.058],[.065,.058],[-.075,-.058],[.065,-.058]].forEach(([o,c])=>{const l=new L(new Zt(.036,.036,.016,14),Ye);l.rotation.x=Math.PI/2,l.position.set(o,.04,c),n.add(l)}),{group:n,name:"复古发条圣诞小火车 🚂",color:16755285}}function O8(){const n=new vt,t=new lt({color:11757614,roughness:.78}),e=new L(new _n(.068,.07,8,12),t);e.scale.set(1,1,.42),e.position.y=.14,n.add(e);const r=new L(new Et(.068,14,14),t);r.scale.set(1,.96,.45),r.position.y=.265,n.add(r),[-.09,.09].forEach(s=>{const i=new L(new _n(.025,.06,6,8),t);i.scale.set(1,1,.5),i.rotation.z=s<0?1.15:-1.15,i.position.set(s,.18,0),n.add(i)}),[-.042,.042].forEach(s=>{const i=new L(new _n(.026,.065,6,8),t);i.scale.set(1,1,.5),i.rotation.z=s<0?-.22:.22,i.position.set(s,.045,0),n.add(i)}),[-.022,.022].forEach(s=>{const i=new L(new Et(.009,8,8),Ma);i.position.set(s,.28,.032),n.add(i)});const a=new L(new fe(.022,.005,6,12,Math.PI),Ma);return a.rotation.z=Math.PI,a.position.set(0,.255,.032),n.add(a),[.165,.125].forEach((s,i)=>{const o=new L(new Et(.013,8,8),i===0?an:Ao);o.position.set(0,s,.034),n.add(o)}),{group:n,name:"微笑姜饼人公仔 🍪",color:16765576}}function N8(){const n=new vt,t=new lt({color:8211498,roughness:.86}),e=new lt({color:4926488,roughness:.7}),r=new L(new _n(.055,.09,8,12),t);r.rotation.z=Math.PI/2,r.position.set(0,.12,0),n.add(r);const a=[[-.05,.032],[.05,.032],[-.05,-.032],[.05,-.032]].map(([d,f])=>{const h=new L(new Zt(.014,.012,.1,8),t);return h.position.set(d,.055,f),{joint:zs(n,[d,.103,f],[h]),phase:Math.sign(d*f)}}),s=new L(new Zt(.026,.035,.09,10),t);s.position.set(.065,.19,0),s.rotation.z=-.35,n.add(s);const i=new L(new Et(.052,12,12),t);i.scale.set(1.25,.92,.9),i.position.set(.095,.24,0),n.add(i);const o=new L(new Et(.019,10,10),new lt({color:16721960,emissive:16720418,emissiveIntensity:2}));o.position.set(.16,.24,0),n.add(o);const c=[s,i,o];[-.025,.025].forEach(d=>{const f=new L(new Zt(.006,.008,.095,6),e);f.position.set(.08,.31,d),f.rotation.x=d<0?-.35:.35,n.add(f);const h=new L(new Zt(.005,.006,.05,6),e);h.position.set(.1,.32,d*1.4),h.rotation.z=-.5,n.add(h),c.push(f,h,Gn(n,Qn,.114,.251,Math.sign(d)*.041,.006,.006,.004))});const l=zs(n,[.052,.153,0],c),u=new L(new fe(.035,.012,8,14),an);return u.rotation.x=Math.PI/2,u.position.set(.055,.175,0),n.add(u),Di.set(n,d=>{const f=Math.sin(d*7.5);for(const{joint:h,phase:p}of a)h.rotation.z=.62*f*p;l.rotation.z=.07+.15*Math.cos(d*7.5),o.material.emissiveIntensity=1.45+.87*(1+Math.cos(d*4)),n.rotation.y=-.35+.16*Math.sin(d*1.6)}),{group:n,name:"红鼻子鲁道夫小驯鹿 🦌",color:16747130}}function z8(){const n=new vt,t=new L(new Zt(.105,.105,.14,22),an);t.position.y=.09,n.add(t);const e=new L(new Zt(.108,.108,.018,22),Ma);e.position.y=.16,n.add(e),[.155,.025].forEach(r=>{const a=new L(new fe(.108,.011,8,24),Ye);a.rotation.x=Math.PI/2,a.position.y=r,n.add(a)});for(let r=0;r<8;r++){const a=r/8*Math.PI*2,s=new L(new Zt(.004,.004,.145,5),Ye);s.position.set(Math.cos(a)*.108,.09,Math.sin(a)*.108),s.rotation.z=r%2===0?.25:-.25,n.add(s)}return[-1,1].forEach(r=>{const a=new L(new Zt(.006,.005,.22,6),Ma);a.rotation.z=Math.PI/2,a.rotation.y=r*.45,a.position.set(0,.178,0),n.add(a);const s=new L(new Et(.013,8,8),Ye);s.position.set(Math.cos(r*.45)*.11,.178,-Math.sin(r*.45)*.11),n.add(s)}),{group:n,name:"圣诞红金小红鼓 🥁",color:16764006}}function X8(){const n=new vt,t=[new et(0,.22),new et(.045,.2),new et(.068,.13),new et(.095,.05),new et(.115,.025),new et(.105,.018)],e=new L(new Sn(t,24),Ye);e.position.y=.02,n.add(e);const r=new L(new Et(.026,10,10),Ye);r.position.y=.032,n.add(r);const a=new L(new fe(.028,.008,8,16),Ye);return a.position.y=.255,n.add(a),[-.045,.045].forEach(s=>{const i=new L(new fe(.03,.012,8,14),an);i.position.set(s,.23,.02),i.rotation.y=s<0?.3:-.3,n.add(i)}),{group:n,name:"金光闪闪圣诞铃铛 🔔",color:16770170}}function k8(){const n=new vt,t=s=>{const i=new We([new N(0,0,0),new N(0,.2,0),new N(s*.025,.265,0),new N(s*.075,.255,0),new N(s*.085,.205,0)]),o=new vt;o.add(new L(new Ze(i,24,.018,10,!1),Ma));for(let c=1;c<=6;c++){const l=new L(new fe(.019,.006,6,12),an);l.rotation.x=Math.PI/2+.3,l.position.copy(i.getPoint(c/7.5)),o.add(l)}return o},e=t(1);e.rotation.z=.24,e.position.x=-.02,n.add(e);const r=t(-1);r.rotation.z=-.24,r.position.x=.02,n.add(r);const a=new L(new Et(.024,10,10),an);return a.position.set(0,.13,.022),n.add(a),{group:n,name:"双支薄荷拐杖糖 🍬",color:16749736}}function L8(){const n=new vt,t=new L(new Et(.105,16,16),Xi);t.position.y=.1,n.add(t);const e=new L(new Et(.074,16,16),Xi);e.position.y=.24,n.add(e);const r=new L(new fe(.062,.018,8,16),Ao);r.rotation.x=Math.PI/2,r.position.y=.185,n.add(r);const a=new L(new En(.014,.06,8),new lt({color:15625248,roughness:.5}));a.rotation.x=Math.PI/2,a.position.set(0,.24,.088),n.add(a),[-.025,.025].forEach(c=>{const l=new L(new Et(.01,8,8),Qn);l.position.set(c,.26,.068),n.add(l)});const s=new L(new Zt(.085,.085,.014,16),Qn);s.position.y=.305,n.add(s);const i=new L(new Zt(.052,.058,.085,16),Qn);i.position.y=.35,n.add(i);const o=zs(n,[-.035,.305,0],[s,i]);return Di.set(n,c=>{const l=Math.pow(.5-.5*Math.cos(c*3.1),1.5);o.rotation.z=.42*l,o.rotation.x=-.22*l,o.position.y=.305+.043*l,n.rotation.x=.15*l,n.rotation.y=-.16*l}),{group:n,name:"戴高帽迷你雪人 ☃️",color:14676735}}function V8(){const n=new vt,t=new We([new N(-.14,.06,0),new N(0,.012,0),new N(.14,.06,0)]);[-.045,.045].forEach(c=>{const l=new L(new Ze(t,14,.01,6,!1),an);l.position.z=c,n.add(l)});const e=new L(new _n(.044,.11,8,12),li);e.rotation.z=Math.PI/2,e.position.set(0,.14,0),n.add(e),[[-.06,.032],[.06,.032],[-.06,-.032],[.06,-.032]].forEach(([c,l])=>{const u=new L(new Zt(.011,.01,.11,8),li);u.position.set(c,.08,l),n.add(u)});const r=new L(new Zt(.022,.032,.09,10),li);r.position.set(.075,.2,0),r.rotation.z=-.4,n.add(r);const a=new L(new _n(.026,.048,8,10),li);a.rotation.z=Math.PI/2+.35,a.position.set(.105,.245,0),n.add(a);const s=new L(new Gt(.065,.022,.092),an);s.position.set(0,.18,0),n.add(s);const i=new L(new En(.02,.08,6),Ma);i.position.set(-.1,.13,0),i.rotation.z=-.6,n.add(i);for(const c of[-1,1]){const l=Gn(n,li,.08,.27,c*.014,.009,.024,.006);l.rotation.z=.18,Gn(n,Qn,.101,.252,c*.026,.0062,.0062,.0025);const u=new We([new N(.13,.238,.019*c),new N(.099,.203,.028*c),new N(.048,.182,.044*c),new N(.022,.193,.049*c)]);n.add(new L(new Ze(u,14,.0026,5,!1),an))}for(let c=0;c<5;c++)Gn(n,Ma,.05+c*.005,.191+c*.014,-.001,.012,.014,.025);const o=zs(n,[0,.012,0],[...n.children]);return Di.set(n,c=>{const l=Math.sin(c*3.7);o.rotation.z=.31*l,o.position.x=.017*l,n.rotation.y=-.31}),{group:n,name:"复古木质摇摇马 🎠",color:16040568}}function q8(){const n=new vt,t=new lt({color:15911330,roughness:.6}),e=new L(new Zt(.07,.075,.022,16),Ye);e.position.y=.011,n.add(e),[-.024,.024].forEach(u=>{const d=new L(new Zt(.018,.018,.09,10),Qn);d.position.set(u,.065,0),n.add(d)});const r=new L(new Zt(.048,.056,.12,14),an);r.position.y=.165,n.add(r);const a=new L(new Zt(.054,.054,.02,14),Qn);a.position.y=.14,n.add(a);const s=new L(new Gt(.026,.024,.015),Ye);s.position.set(0,.14,.052),n.add(s);const i=new L(new Et(.046,14,14),t);i.position.y=.265,n.add(i);const o=new L(new En(.036,.065,8),Xi);o.rotation.x=Math.PI,o.position.set(0,.228,.032),n.add(o);const c=new L(new Zt(.05,.044,.095,16),Qn);c.position.y=.345,n.add(c);const l=new L(new fe(.046,.008,6,16),Ye);l.rotation.x=Math.PI/2,l.position.y=.305,n.add(l);for(const u of[-1,1]){Gn(n,Ma,u*.016,.275,.043,.009,.0055,.0027),Gn(n,Qn,u*.016,.275,.0453,.0038,.0045,.0019),Gn(n,W8,u*.028,.259,.035,.009,.006,.003);const d=Gn(n,Qn,u*.012,.252,.046,.015,.0046,.0035);d.rotation.z=u*.21,Gn(n,an,u*.054,.179,.002,.014,.043,.014),Gn(n,Ye,u*.053,.21,.002,.019,.008,.018),Gn(n,t,u*.055,.137,.002,.012,.014,.011);for(const f of[.171,.191])Gn(n,Ye,u*.019,f,.047,.004,.004,.003)}return Gn(n,t,0,.263,.047,.009,.012,.009),Gn(n,Ye,0,.349,.049,.012,.017,.003),{group:n,name:"迷你胡桃夹子士兵 💂",color:16751472}}function G8(){const n=new vt,t=new L(new Zt(.075,.09,.065,18),li);t.position.y=.032,n.add(t);const e=new L(new fe(.078,.008,8,18),Ye);e.rotation.x=Math.PI/2,e.position.y=.065,n.add(e);const r=new L(new En(.038,.095,8),Ao);r.position.y=.125,n.add(r);const a=new L(new Et(.098,20,20),new Ne({color:14677247,roughness:.06,transparent:!0,opacity:.42,clearcoat:1}));return a.position.y=.155,n.add(a),{group:n,name:"掌心水晶雪花球 🔮",color:12380415}}function R8(){const n=new vt,t=new lt({color:10902568,roughness:.82}),e=new L(new Gt(.18,.13,.15),t);e.position.y=.065,n.add(e);const r=new L(new En(.155,.105,4),Xi);r.rotation.y=Math.PI/4,r.position.y=.18,n.add(r);const a=new L(new Gt(.035,.07,.035),an);a.position.set(.045,.21,-.02),n.add(a);const s=new lt({color:16770188,emissive:16758840,emissiveIntensity:1.8}),i=new L(new Gt(.042,.065,.012),s);return i.position.set(0,.035,.075),n.add(i),[-.055,.055].forEach(o=>{const c=new L(new Gt(.03,.03,.012),s);c.position.set(o,.085,.075),n.add(c)}),{group:n,name:"发光糖霜姜饼小屋 🏠",color:16764792}}function D8(){const n=new vt,t=new L(new fe(.095,.018,10,24),Ye);t.rotation.x=Math.PI/2,t.position.y=.04,n.add(t);for(let e=0;e<6;e++){const r=e/6*Math.PI*2,a=new L(new En(.026,.095,5),Ye);a.position.set(Math.cos(r)*.092,.095,Math.sin(r)*.092),n.add(a);const s=new L(new ml(.016,0),new lt({color:e%2===0?16728664:8053503,emissive:e%2===0?13375528:3709183,emissiveIntensity:1.2,roughness:.1}));s.position.set(Math.cos(r)*.092,.148,Math.sin(r)*.092),n.add(s)}return{group:n,name:"冬日宝石小皇冠 👑",color:16770184}}function A8(){const n=new vt,t=new lt({color:1778740,roughness:.65}),e=new L(new Et(.095,16,16),t);e.scale.set(.95,1.25,.9),e.position.y=.125,n.add(e);const r=new L(new Et(.076,14,14),Xi);r.scale.set(.85,1.1,.55),r.position.set(0,.115,.052),n.add(r);const a=new L(new En(.022,.048,6),new lt({color:16029732,roughness:.45}));a.rotation.x=Math.PI/2,a.position.set(0,.195,.095),n.add(a),[-.032,.032].forEach(c=>{const l=new L(new Et(.012,8,8),Qn);l.position.set(c,.215,.075),n.add(l)});const s=[],i=[-.095,.095].map(c=>{const l=new L(new _n(.022,.07,6,8),t);l.scale.set(.5,1,.8),l.position.set(c,.13,0),l.rotation.z=Math.sign(c)*-.42;const u=Gn(n,a.material,Math.sign(c)*.039,.014,.022,.034,.014,.048);return s.push(zs(n,[Math.sign(c)*.039,.02,.001],[u])),zs(n,[Math.sign(c)*.077,.165,0],[l])}),o=new L(new fe(.072,.016,8,16),an);return o.rotation.x=Math.PI/2,o.position.y=.165,n.add(o),Di.set(n,c=>{const l=Math.sin(c*5.8);n.rotation.z=.17*l,n.rotation.y=.21*Math.cos(c*5.8);for(let u=0;u<2;u++){const d=u===0?-1:1;i[u].rotation.z=d*(.84+d*.51*l),s[u].rotation.x=-.45*Math.max(0,d*l)}}),{group:n,name:"红围巾圆滚滚小企鹅 🐧",color:11196671}}function J8(){const n=new vt,t=new L(new _n(.062,.14,10,16),an);t.position.y=.17,n.add(t);const e=new L(new En(.062,.095,16),Ye);e.position.y=.285,n.add(e);const r=new L(new fe(.028,.008,8,16),Ye);r.position.set(0,.19,.06),n.add(r);const a=new L(new Li(.024,14),new lt({color:8443135,emissive:3707112,emissiveIntensity:1}));a.position.set(0,.19,.062),n.add(a);for(let s=0;s<3;s++){const i=s/3*Math.PI*2,o=new L(new Gt(.014,.09,.065),Ye);o.position.set(Math.cos(i)*.068,.075,Math.sin(i)*.068),o.rotation.y=-i+Math.PI/2,n.add(o)}return{group:n,name:"复古铁皮星空小火箭 🚀",color:16754278}}function U8(){const n=new vt,t=new L(new fe(.105,.032,12,24),Ao);t.position.y=.14,n.add(t);for(let e=0;e<8;e++){const r=e/8*Math.PI*2,a=new L(new Et(.015,8,8),e%2===0?an:Ye);a.position.set(Math.cos(r)*.108,.14+Math.sin(r)*.108,.03),n.add(a)}return[-.038,.038].forEach(e=>{const r=new L(new fe(.028,.011,8,14),an);r.position.set(e,.25,.02),n.add(r)}),{group:n,name:"丝带浆果圣诞花环 🎀",color:8971944}}function Z8(){const n=new vt,t=new L(new Zt(.055,.05,.17,16),an);t.position.y=.13,n.add(t);const e=new L(new _n(.048,.085,8,14),an);e.rotation.z=Math.PI/2,e.position.set(.045,.048,0),n.add(e);const r=new L(new fe(.056,.022,8,18),Xi);return r.rotation.x=Math.PI/2,r.position.y=.215,n.add(r),[[-.022,.27,16734842],[.024,.285,5428874],[0,.26,16765522]].forEach(([a,s,i])=>{const o=new L(new Et(.025,10,10),new lt({color:i,roughness:.2}));o.position.set(a,s,0),n.add(o)}),{group:n,name:"满载糖果迷你圣诞靴 🧦",color:16748198}}function F8(){const n=new vt,t=new Fe;for(let a=0;a<12;a++){const s=a%2===0?.125:.052,i=a/12*Math.PI*2+Math.PI/2;a===0?t.moveTo(Math.cos(i)*s,Math.sin(i)*s):t.lineTo(Math.cos(i)*s,Math.sin(i)*s)}const e=new L(new kn(t,{depth:.036,bevelEnabled:!0,bevelThickness:.015,bevelSize:.01}),new lt({color:16773298,emissive:16761924,emissiveIntensity:1.8,roughness:.15,metalness:.6}));e.position.set(0,.16,-.018),n.add(e);const r=new L(new fe(.145,.008,8,28),Ye);return r.position.y=.16,n.add(r),{group:n,name:"流光许愿玻璃星灯 ⭐",color:16771205}}const L1=[g8,H8,O8,N8,z8,X8,k8,L8,V8,q8,G8,R8,D8,A8,J8,U8,Z8,F8];function E8(n){return L1[n%L1.length]()}function I8(n,t,e,r){const a=Di.get(t);if(a){a(e);return}t.rotation.y+=r*(e<.7?5.5:1.45),t.rotation.z=.065*Math.sin(e*3.2+n*.24)}const wr="#855e45",xa="#b79351",pd="#e3c582",C8="#9d424f",sp="#6b7761",Y8=2*Math.PI,ri=new Map;function B8(n){return()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296}function nn(n,t,e,r,a=1){const s=new Path2D(t);e&&(n.fillStyle=e,n.fill(s)),r&&(n.strokeStyle=r,n.lineWidth=a,n.stroke(s))}function rl(n,t,e,r,a){n.beginPath(),n.arc(t,e,r,0,Y8),n.fillStyle=a,n.fill()}function Ba(n,t,e,r){nn(n,t,null,e,r)}function ys(n,t,e,r,a,s){n.save(),n.translate(t,e),n.scale(r,r),n.rotate(a),s(n),n.restore()}function K8(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const r=e.getContext("2d"),a=B8(721224),s=document.createElement("canvas");s.width=s.height=192;const i=s.getContext("2d"),o=i.createImageData(192,192);for(let u=0;u<o.data.length;u+=4){const d=a(),f=Math.round((d+a()+a()-1.45)*13);o.data[u]=244+f,o.data[u+1]=226+f,o.data[u+2]=192+f,o.data[u+3]=255}i.putImageData(o,0,0),r.fillStyle=r.createPattern(s,"repeat"),r.fillRect(0,0,n,t);const c=r.createRadialGradient(n*.49,t*.46,0,n*.49,t*.46,Math.hypot(n,t)*.58);c.addColorStop(0,"rgba(255,251,233,.79)"),c.addColorStop(.63,"rgba(255,246,220,.51)"),c.addColorStop(.91,"rgba(207,161,102,.16)"),c.addColorStop(1,"rgba(136,92,55,.29)"),r.fillStyle=c,r.fillRect(0,0,n,t);const l=Math.min(n,t);for(let u=0;u<Math.min(5500,Math.ceil(n*t/155));u++){const d=a()*n,f=a()*t,h=l*(9e-4+.006*a()),p=(a()-.5)*2;r.beginPath(),r.moveTo(d,f),r.quadraticCurveTo(d+h*.45,f+p*.3,d+h,f+p),r.strokeStyle=a()<.46?"rgba(112,78,42,.105)":"rgba(255,255,246,.54)",r.lineWidth=l*(33e-5+a()*48e-5),r.stroke()}for(let u=0;u<4;u++){r.save(),u===1&&(r.translate(n,t),r.rotate(Math.PI)),u===2&&(r.translate(n,0),r.rotate(Math.PI/2)),u===3&&(r.translate(0,t),r.rotate(-Math.PI/2));const d=u<2?n:t,f=l*.021,h=r.createLinearGradient(0,0,0,f);h.addColorStop(0,"rgba(138,91,49,.23)"),h.addColorStop(.26,"rgba(177,126,72,.12)"),h.addColorStop(1,"rgba(177,126,72,0)"),r.fillStyle=h,r.fillRect(0,0,d,f),r.beginPath(),r.moveTo(0,0);for(let p=0;p<d+3;p+=2.7)r.lineTo(p,f*(.04+.2*a()+.1*Math.sin(p*.07)));r.lineTo(d,0),r.closePath(),r.fillStyle="rgba(135,94,58,.18)",r.fill(),r.restore()}return e}function V1(n){nn(n,"M0 0 Q46 -27 97 -12",null,xa,.9);for(let t=0;t<8;t++){const e=(t+1)/9,r=97*e,a=-54*e*(1-e)-12*e*e;n.save(),n.translate(r,a),n.rotate((t%2===0?-.98:.46)+e*.26);const s=13.5-5*e;n.scale(s/12,s/12),nn(n,"M0 0 Q5 -5 12 -3 Q8 3 0 0Z",t%2?"#a5a28a":"#7c8972",sp,.45),Ba(n,"M0 0 Q5 -1 10 -2",pd,.55),n.restore()}}function q1(n){const t=["M0 5 C-6 10 -13 5 -10 -1 C-14 -5 -8 -11 -4 -10 C-1 -15 6 -13 8 -8 C15 -7 15 -1 10 3 C11 9 4 11 0 5Z","M-6 2 C-8 -2 -5 -7 0 -7 C4 -9 9 -6 9 -2 C7 3 3 3 2 6 C-1 6 -5 5 -6 2Z","M-4 0 Q-3 -5 2 -4 Q7 -4 5 0 Q3 3 0 3 Q-3 3 -4 0Z"],e=["#c89488","#c07979","#aa535d"];t.forEach((r,a)=>nn(n,r,e[a],"#8b5358",.69)),Ba(n,"M-8 -4 Q-6 -8 -3 -8 M3 -10 Q6 -10 7 -7 M-6 4 Q-3 7 -1 6 M-1 -3 Q2 -5 4 -2 M1 1 Q2 -1 3 0","#ead0aa",1)}function Q8(n){nn(n,"M0 7 C-2 4 -9 0 -8 -5 C-7 -10 -2 -10 0 -6 C3 -11 8 -10 9 -6 C11 -1 4 5 0 7Z",C8,"#914b48",.85),Ba(n,"M-6 -5 Q-5 -8 -3 -7","#e6a794",.9)}function _8(n){n.lineJoin="round",n.lineCap="round";const t=(a,s=wr,i=.93)=>Ba(n,a,s,i),e=n.createLinearGradient(-25,-20,12,37);e.addColorStop(0,"#f1d4aa"),e.addColorStop(.48,"#eac09e"),e.addColorStop(1,"#cd9679"),nn(n,"M-10 2 C-29 -18 -53 -31 -84 -38 Q-70 -22 -55 -14 L-64 -17 Q-53 -5 -38 -2 L-43 -2 Q-34 5 -19 8Z","#b4b5a3","#867d67",1.05);for(const a of["M-76 -33 Q-59 -21 -37 -9","M-59 -21 Q-48 -11 -31 -6","M-59 -15 Q-48 -7 -40 -6","M-50 -11 Q-39 -2 -26 -1"])t(a,"#8a8876",.7);const r=n.createLinearGradient(-62,-56,-24,8);r.addColorStop(0,"#faf0cd"),r.addColorStop(.55,"#d6d8bc"),r.addColorStop(1,"#bbc7b7"),nn(n,"M-6 5 C-10 -9 -17 -27 -29 -37 C-44 -49 -57 -58 -66 -63 Q-66 -51 -56 -40 L-63 -43 Q-61 -31 -50 -25 L-56 -28 Q-53 -18 -40 -13 L-46 -14 Q-40 -4 -25 -2 L-30 -4 Q-23 6 -10 9Z",r,"#887b63",1.2);for(const a of["M-63 -58 Q-48 -41 -30 -26 Q-17 -15 -12 1","M-62 -53 Q-55 -42 -44 -35","M-58 -40 Q-44 -32 -31 -21","M-59 -38 Q-51 -30 -42 -27","M-52 -25 Q-43 -20 -31 -15","M-48 -21 Q-40 -15 -30 -12","M-42 -13 Q-34 -9 -24 -8","M-30 -27 Q-26 -27 -24 -22 Q-20 -23 -18 -15","M-28 -19 Q-24 -18 -22 -13 Q-16 -14 -15 -8"])t(a,"#928770",.76);t("M-59 -54 Q-45 -44 -32 -31 M-48 -24 L-39 -19 M-36 -12 L-30 -10","#fff1cc",1.3),nn(n,"M-20 15 C-25 22 -30 32 -38 31 Q-45 30 -47 24 L-51 22 C-53 23 -54 21 -51 19 Q-46 16 -42 18 Q-38 20 -37 23 Q-33 21 -29 13Z",e,wr,1.05),t("M-47 22 Q-44 21 -42 24 M-38 29 Q-33 29 -31 25 M-50 20 L-47 19","#ab866c",.64),nn(n,"M-22 14 C-31 19 -40 21 -45 16 Q-48 13 -48 9 C-52 4 -57 2 -62 3 L-65 5 Q-69 7 -69 4 Q-69 0 -63 -2 Q-60 -4 -55 -3 Q-47 -3 -40 4 Q-33 7 -24 5Z",e,wr,1.04),t("M-65 1 L-60 -1 M-65 3 Q-62 1 -59 1 M-45 11 Q-44 15 -39 15 M-42 8 Q-39 10 -34 10","#a97a65",.7),nn(n,"M1 -7 C8 -10 11 -5 14 -1 C23 -2 33 -6 43 -9 Q45 -11 48 -10 Q51 -12 52 -9 Q55 -10 55 -7 Q57 -5 53 -3 L47 -3 Q34 3 19 6 Q12 8 7 5 L1 3Z",e,wr,1.03),t("M43 -7 Q47 -6 50 -8 M49 -5 L53 -7 M20 3 Q30 2 37 -2","#ac8166",.68),nn(n,"M1 -13 Q8 -9 7 -2 C8 4 3 12 -4 18 Q-11 24 -19 25 Q-28 23 -31 18 Q-27 10 -21 3 Q-21 -4 -12 -7 L-8 -12Z","#f1ddbd",wr,1.1),nn(n,"M-11 -8 Q-10 0 -3 4 C-6 10 -16 12 -25 13 L-31 19 Q-27 25 -20 27 Q-20 23 -16 21 Q-14 27 -8 26 Q-9 22 -6 19 Q3 13 7 4 Q-5 -1 -8 -11Z","#b8c5bd","#8f8d75",.88),t("M-17 13 Q-12 14 -6 9 M-23 18 Q-19 17 -15 17 M-16 21 Q-11 17 -8 12 M-10 22 Q-7 17 -5 14 M-10 -6 Q-7 -1 -2 1","#839183",.75),nn(n,"M-25 13 Q-12 12 -5 6 L-4 9 Q-13 17 -27 17Z",xa,wr,.69),nn(n,"M-24 15 C-38 13 -44 25 -59 18 C-50 29 -42 25 -35 22 Q-30 19 -23 18Z","#a65861","#905858",.77),nn(n,"M-10 -14 Q-16 -18 -14 -29 C-14 -40 -3 -47 7 -42 Q16 -39 16 -31 L20 -26 Q21 -24 17 -24 Q18 -21 16 -20 Q17 -17 14 -17 Q12 -11 5 -13 L3 -7 Q0 -5 -6 -9 L-5 -15Z",e,wr,1.08),nn(n,"M-12 -21 Q-17 -20 -18 -25 C-23 -25 -22 -31 -19 -33 Q-22 -39 -17 -41 Q-17 -47 -10 -46 Q-6 -52 0 -48 Q4 -51 9 -47 Q16 -48 17 -42 Q22 -40 18 -36 Q16 -33 13 -34 Q12 -39 8 -37 Q6 -33 2 -35 Q2 -29 -4 -29 Q-4 -23 -8 -22Z","#b08a57",wr,1.04);for(const a of["M-17 -36 Q-21 -39 -17 -41 Q-13 -43 -12 -39 Q-12 -37 -15 -37","M-10 -44 Q-10 -49 -5 -48 Q-1 -45 -5 -42","M0 -44 Q3 -48 7 -45 Q9 -42 6 -40","M9 -42 Q12 -46 15 -42 Q17 -39 14 -38","M-14 -30 Q-18 -34 -13 -36 Q-9 -35 -10 -31","M-7 -38 Q-4 -43 0 -40 Q3 -37 -1 -35","M-8 -25 Q-12 -29 -8 -32 Q-5 -34 -3 -31"])t(a,"#835f3e",.9);t("M-13 -42 Q-11 -45 -8 -44 M0 -48 Q4 -49 5 -47 M9 -44 Q13 -45 14 -43","#ead2a0",1.1),nn(n,"M-6 -25 Q-9 -28 -10 -24 Q-11 -19 -7 -19 Q-4 -21 -5 -24",e,wr,.7),t("M8 -30 Q11 -32 14 -30 M9 -27 Q11 -26 14 -28 M14 -21 L16 -21 M5 -14 Q8 -12 12 -15","#85614f",.85),rl(n,12.6,-27.3,1,"#624a39"),rl(n,11,-22,1.8,"rgba(174,94,84,.28)"),t("M57 -44 L9 -18 L62 22","#9e825b",.75),nn(n,"M-9 -8 C-16 -8 -19 -3 -17 1 Q-14 5 -9 2 Q-3 -2 3 -6 L13 -15 Q15 -16 14 -18 Q16 -20 14 -21 L8 -19 Q5 -18 5 -15 L-5 -9 Q-7 -7 -9 -8Z",e,wr,.98),t("M6 -16 L11 -19 M9 -15 L13 -17 M-15 0 Q-12 1 -10 -1","#ae8066",.75),t("M57 -44 C56 -39 65 -37 62 -29 C60 -22 53 -17 51 -9 C48 0 54 6 60 10 C65 14 65 20 62 22","#865c35",2.8),t("M57 -44 C57 -39 65 -38 62 -30 C60 -22 55 -19 52 -12 M52 -2 Q52 4 59 9","#e0bb72",1.3),t("M5 -19 L75 -3","#966e43",1.35),nn(n,"M76 -6 L82 -1 L74 -1 L71 -4Z",xa,wr,.54),t("M4 -20 L0 -23 M8 -19 L4 -24 M5 -18 L0 -16","#a47455",1)}function $8(n){ys(n,-107,6,1.2,Math.PI+.29,V1),ys(n,105,8,1.2,-.26,V1);for(const t of[-1,1])n.save(),n.scale(t,1),Ba(n,"M104 11 C129 26 158 33 181 16 C190 9 189 1 183 1 C177 1 177 8 182 9",xa,.85),ys(n,139,3,.89,-.12,q1),ys(n,155,-3,.39,.4,q1),n.restore();ys(n,0,8,1,.03,_8)}function tP(n){Ba(n,"M0 63 C1 38 4 23 21 18 C31 14 34 8 31 5 C28 1 23 5 25 9 C27 13 34 11 40 8 Q48 4 59 4",xa,1.2),Ba(n,"M5 43 Q8 25 21 24 M9 18 L18 9 M13 14 Q10 8 12 6 Q19 7 17 12",xa,.7),nn(n,"M3 3 Q10 4 10 10 Q4 9 3 3Z",pd,xa,.7),rl(n,18,20,1.25,xa)}function eP(n,t){const e=n+"x"+t;return ri.has(e)||(ri.size>=3&&ri.delete(ri.keys().next().value),ri.set(e,K8(n,t))),ri.get(e)}function ip(n,t,e,{page:r=1,pages:a=1}={}){n.save(),n.drawImage(eP(t,e),0,0,t,e),n.lineJoin="round",n.lineCap="round";const s=Math.min(t/720,e/690),i=t*.0415,o=e*.026,c=t-i,l=e-o;n.strokeStyle="rgba(155,115,65,.57)",n.lineWidth=Math.max(.7,s*.85),n.strokeRect(i,o,t-2*i,e-2*o),n.strokeStyle="rgba(183,146,87,.67)",n.lineWidth=Math.max(.5,s*.48),n.strokeRect(i+4*s,o+4*s,t-2*i-8*s,e-2*o-8*s);for(const[d,f,h,p]of[[i,o,1,1],[c,o,-1,1],[i,l,1,-1],[c,l,-1,-1]])n.save(),n.translate(d+4*s*h,f+4*s*p),n.scale(s*h,s*p),tP(n),n.restore();const u=Math.min(t/560,e/690);ys(n,t/2,e*.125,u,0,$8),n.save(),n.translate(t*.5,e*.9),n.scale(s,s),Ba(n,"M-94 2 C-68 4 -44 -8 -22 -2 Q-13 1 -8 1 M94 2 C68 4 44 -8 22 -2 Q13 1 8 1",xa,.85);for(const d of[-1,1]){n.save(),n.scale(d,1);for(let f=0;f<4;f++){const h=29+10*f;nn(n,"M"+h+" -4 q5 -7 10 -7 q-2 6 -10 7Z","#929378",sp,.45)}rl(n,84,2,1.6,pd),n.restore()}ys(n,0,0,.69,-.1,Q8),n.restore(),a>1&&(n.textAlign="center",n.textBaseline="middle",n.font=Math.max(10,s*11)+"px Georgia,serif",n.fillStyle="#866b56",n.fillText(r+" / "+a,t/2,e*.947)),n.restore()}function nP(){const n=document.createElement("canvas");return n.width=768,n.height=1024,ip(n.getContext("2d"),n.width,n.height),n}const Hs=Math.PI*2,go=(...n)=>new N(...n),Oc=new Ne({color:10234183,metalness:.17,roughness:.29,clearcoat:.72,clearcoatRoughness:.2}),Dr=new lt({color:14660215,metalness:.67,roughness:.29}),ws=new lt({color:11635540,metalness:.55,roughness:.34}),G1=new lt({color:6367039,roughness:.9}),R1=new Ne({color:12876164,roughness:.88,sheen:.74,sheenColor:16764089}),rP=new lt({color:16771780,roughness:.89}),O0=new Ne({color:12070982,roughness:.41,clearcoat:.27}),D1=new lt({color:15965063,roughness:.47});function Nn(n,t,e,r=0,a=0,s=0){const i=new L(t,e);return i.position.set(r,a,s),i.castShadow=!0,i.receiveShadow=!0,n.add(i),i}function Er(n,t,e,r,a,s,i,o,c=.002){return Nn(n,new Fa(s,i,o,2,Math.min(c,s/3,i/3,o/3)),t,e,r,a)}function Nc(n,t,e,r,a,s,i,o){const c=Nn(n,new Et(1,12,8),t,e,r,a);return c.scale.set(s,i,o),c}function Zc(n,t,e,r){const a=new We(e.map(s=>go(...s)));return Nn(n,new Ze(a,Math.max(8,e.length*4),r,5,!1),t)}function al(n=.154,t=.132){const e=new Fe,r=(a,s,i,o,c,l)=>e.bezierCurveTo(a*n,s*t,i*n,o*t,c*n,l*t);return e.moveTo(0,.52*t),r(.29,1,.92,1.04,.99,.49),r(1.12,-.03,.55,-.47,.017,-.97),r(.009,-.976,-.009,-.976,-.017,-.97),r(-.55,-.47,-1.12,-.03,-.99,.49),r(-.92,1.04,-.29,1,0,.52),e}function na(n,t,e,r,a=1,s=0,i=8e-4){const o=al(.154*a,.132*a);if(s){const l=al(.154*s,.132*s);o.holes.push(new Ta(l.getPoints(24).reverse()))}const c=new kn(o,{depth:r,curveSegments:24,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:2});return c.rotateX(-Math.PI/2),Nn(n,c,t,0,e,0)}function op(n,t,e,r,a,s,i){const o=new kn(al(s,i),{depth:8e-4,curveSegments:13,bevelEnabled:!1});return o.rotateX(-Math.PI/2),Nn(n,o,t,e,r,a)}function A1(n,t,e,r,a,s){const i=al(e,r).getSpacedPoints(100).slice(0,-1).map(o=>go(o.x,t,-o.y));return Nn(n,new Ze(new We(i,!0),125,s,6,!0),a)}function cp(n=512){const t=document.createElement("canvas");return t.width=t.height=n,[t,t.getContext("2d")]}function xd(n){const t=new Ae(n);return t.colorSpace=le,t.anisotropy=4,t}function aP(n,t,e,r,a){n.save(),n.translate(t,e),n.scale(r,a),n.beginPath(),n.moveTo(0,-.36),n.bezierCurveTo(.54,-1.04,1.2,-.49,.78,.12),n.bezierCurveTo(.53,.48,.21,.7,0,.91),n.bezierCurveTo(-.21,.7,-.53,.48,-.78,.12),n.bezierCurveTo(-1.2,-.49,-.54,-1.04,0,-.36),n.closePath(),n.fill(),n.restore()}function sP(){const[n,t]=cp();t.translate(256,256);const e=t.createRadialGradient(-46,-62,12,0,0,256);e.addColorStop(0,"#ffffdc"),e.addColorStop(.7,"#edcd99"),e.addColorStop(1,"#ae7658"),t.fillStyle=e,t.fillRect(-256,-256,512,512);for(const[r,a,s]of[[243,10,"#77533e"],[231,6,"#fff0ba"],[216,3,"#a37548"]])t.strokeStyle=s,t.lineWidth=a,t.beginPath(),t.arc(0,0,r,0,Hs),t.stroke();for(const r of[-1,1]){t.save(),t.scale(r,1),t.beginPath(),t.moveTo(0,163),t.bezierCurveTo(105,165,188,60,173,-58),t.lineWidth=5,t.strokeStyle="#89723c",t.stroke();for(let a=0;a<8;a++){const s=.14+a*.15,i=169*Math.sin(s),o=155*Math.cos(s)-5;for(const c of[-1,1])t.save(),t.translate(i,o),t.rotate(-s+.24*c),t.fillStyle=c>0?"#8b985f":"#687a55",t.beginPath(),t.ellipse(0,c*9,16,5,c*.9,0,Hs),t.fill(),t.restore()}t.fillStyle="#edebd8",t.strokeStyle="#876c55",t.lineWidth=4,t.beginPath(),t.moveTo(-18,-14),t.bezierCurveTo(-25,-39,-48,-37,-55,-20),t.bezierCurveTo(-62,-13,-83,-7,-97,-19),t.bezierCurveTo(-118,-40,-123,-65,-146,-82),t.bezierCurveTo(-145,-45,-143,-22,-118,3),t.lineTo(-162,-6),t.lineTo(-136,17),t.lineTo(-158,14),t.quadraticCurveTo(-130,46,-87,41),t.bezierCurveTo(-50,47,-27,29,-16,3),t.lineTo(-3,-4),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-126,-51),t.quadraticCurveTo(-111,-3,-76,5),t.stroke(),t.fillStyle="#594536",t.beginPath(),t.arc(-28,-18,3.5,0,Hs),t.fill(),t.restore()}return t.fillStyle="#af4852",aP(t,0,-58,21,21),t.fillStyle="#b27d52",t.font="italic 28px Georgia",t.textAlign="center",t.fillText("Toujours",0,99),xd(n)}function iP(n,t,e){const r=n.createLinearGradient(0,0,0,e);r.addColorStop(0,"#283b5b"),r.addColorStop(.67,"#a899a5"),r.addColorStop(1,"#e5c6b4"),n.fillStyle=r,n.fillRect(0,0,t,e),n.save(),n.scale(t/640,e/400),n.fillStyle="#ffdfb3",n.beginPath(),n.arc(470,85,36,0,Hs),n.fill();for(let a=0;a<58;a++){const s=(a*117+3)%640,i=(a*71+8)%234;n.fillStyle="#e7dcc4",n.fillRect(s,i,2,2)}for(let a=0;a<3;a++){n.fillStyle=["#75869b","#526b79","#365761"][a],n.beginPath(),n.moveTo(0,400);for(let s=0;s<=640;s+=4){const i=150+44*a+21*Math.sin(s*.012+a*2)+14*Math.cos(s*.022+a);n.lineTo(s,i)}n.lineTo(640,400),n.closePath(),n.fill()}n.fillStyle="#eadccc",n.beginPath(),n.moveTo(0,287),n.quadraticCurveTo(80,241,241,274),n.bezierCurveTo(405,299,485,230,640,248),n.lineTo(640,400),n.lineTo(0,400),n.fill();for(let a=0;a<19;a++){const s=a*34+4,i=269+16*Math.sin(a*.57);if(s>190&&s<440)continue;const o=26+20*Math.cos(a);n.fillStyle="#3c6265";for(let c=0;c<3;c++)n.beginPath(),n.moveTo(s,i-o+c*5),n.lineTo(s-(c+1)*4,i-o+15+c*6),n.lineTo(s+(c+1)*4,i-o+15+c*6),n.fill()}for(const[a,s,i,o]of[[289,255,"#a5474f","#68464c"],[322,250,"#2f5b64","#b77e5c"]])n.fillStyle=i,n.beginPath(),n.ellipse(a,s+19,12,26,-.05,0,Hs),n.fill(),n.strokeStyle="#624e52",n.lineWidth=5,n.beginPath(),n.moveTo(a-5,s+37),n.lineTo(a-8,s+53),n.moveTo(a+5,s+37),n.lineTo(a+7,s+52),n.stroke(),n.fillStyle="#d9b7a2",n.beginPath(),n.arc(a,s-8,8,0,Hs),n.fill(),n.fillStyle=o,n.beginPath(),n.arc(a,s-10,9,Math.PI,0),n.fill(),n.fillRect(a-10,s-12,20,4);n.strokeStyle="#874c50",n.lineWidth=4,n.beginPath(),n.moveTo(298,271),n.lineTo(305,280),n.lineTo(314,269),n.stroke(),n.restore()}function oP(n){const[t,e]=cp();t.width=640,t.height=400;const r=xd(t),a=new tn({map:r,color:16774892,toneMapped:!1}),s=-.003;Er(n,Dr,0,-.0028,s,.164,.006,.102),Er(n,rP,0,-.0065,s,.157,.002,.097,.001);const i=Nn(n,new De(.147,.09),a,0,-.0081,s);i.rotation.x=Math.PI/2;for(const o of[-.072,.072])for(const c of[-.044,.044]){const l=Er(n,ws,o,-.0084,s+c,.013,.0019,.003);l.rotation.y=o*c>0?-.62:.62}return o=>{if(e.fillStyle="#eee1c9",e.fillRect(0,0,t.width,t.height),o&&(o.naturalWidth||o.width)&&(o.naturalHeight||o.height)){const c=o.naturalWidth||o.width,l=o.naturalHeight||o.height,u=Math.min(t.width/c,t.height/l);e.drawImage(o,(t.width-c*u)/2,(t.height-l*u)/2,c*u,l*u)}else iP(e,t.width,t.height);r.needsUpdate=!0}}function Ho(n){const t=new Map;for(const e of[...n.children]){if(!e.isMesh)continue;e.updateMatrix();const r=e.geometry.clone().applyMatrix4(e.matrix),a=r.index?r.toNonIndexed():r;r!==a&&r.dispose(),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(a),n.remove(e),e.geometry.dispose()}for(const[e,r]of t)Nn(n,tr(r),e),r.forEach(a=>a.dispose())}const N0=.062,cP=.14,lP=1.85;function ps(n,t,e){const r=Qt.clamp((n-t)/(e-t),0,1);return r*r*(3-2*r)}function Mu(n,t,e,r=0){const a=new Fe(t.map(([i,o])=>new et(i,-o))),s=new Ls(a);return s.rotateX(-Math.PI/2),Nn(n,s,e,0,r,0)}function uP(n){const t=new De(cP,N0,16,7);t.translate(0,N0/2,0);const e=t.attributes.position,r=t.attributes.uv;for(let a=0;a<r.count;a++){const s=r.getX(a),i=r.getY(a),o=(n+i)/3;r.setY(a,o);const c=Math.abs(2*s-1)**12,l=Math.sin(o*47)*33e-5+Math.sin(o*108)*19e-5;e.setX(a,e.getX(a)+c*l),e.setZ(a,3e-4*Math.sin(s*Math.PI)*Math.sin(i*Math.PI))}return t.computeVertexNormals(),t}function dP(){const n=new vt;n.name="Cupid love letter";const t=new vt;t.name="Ivory envelope",n.add(t);const e=new lt({color:14003581,roughness:.92,side:Bt}),r=new lt({color:16046251,roughness:.91,side:Bt}),a=new lt({color:10714976,roughness:.94,side:Bt});Er(t,e,0,0,-.001,.162,.0018,.084,6e-4);for(const y of[-1,1])Er(t,e,y*.079,.003,-.002,.0028,.0052,.078,6e-4);Er(t,e,0,.003,-.041,.158,.0052,.003,7e-4),Mu(t,[[-.08,-.042],[.08,-.042],[.08,.039],[.068,.038],[.013,.006],[0,.004],[-.013,.006],[-.068,.038],[-.08,.039]],r,.0062);for(const y of[-1,1])Zc(t,e,[[y*.077,.00645,-.039],[y*.054,.00645,-.022],[y*.023,.00645,5e-4]],36e-5),Zc(t,e,[[y*.077,.00645,.037],[y*.049,.00645,.026],[y*.014,.00645,.006]],32e-5);const i=new vt;i.name="Wax seal flap",i.position.set(0,.0073,.039),t.add(i);const o=[[-.08,0],[.08,0],[.079,-.002],[.016,-.044],[.009,-.048],[0,-.05],[-.009,-.048],[-.016,-.044],[-.079,-.002]];Mu(i,o,a,0),Mu(i,o,r,38e-5);for(const y of[-1,1])Zc(i,ws,[[y*.074,52e-5,-.003],[y*.043,52e-5,-.022],[y*.011,52e-5,-.043]],29e-5);const c=new vt;c.name="Rose heart wax seal",c.position.set(0,8e-4,-.041),i.add(c);const l=[];for(let y=0;y<64;y++){const w=Hs*y/64,g=1+.065*Math.sin(5*w)+.045*Math.sin(8*w+.35);l.push(new et(.0144*g*Math.cos(w),.0133*g*Math.sin(w)))}const u=new kn(new Fe(l),{depth:.0023,bevelEnabled:!0,bevelSize:8e-4,bevelThickness:65e-5,bevelSegments:2});u.rotateX(-Math.PI/2),Nn(c,u,O0);const d=Nn(c,new fe(.0099,65e-5,6,32),D1,0,.0029,0);d.rotation.x=-Math.PI/2,d.scale.y=.93,op(c,D1,0,.0029,0,.0064,.0056),Ho(t),Ho(i),Ho(c);const f=new vt;f.name="Parchment lower fold",n.add(f);const h=new lt({color:15124121,side:Dn,roughness:1}),p=new lt({color:15785151,roughness:.97});let b,m,x=null;function P(y=""){const w=String(y||"");if(w===x)return;if(!b){if(!w&&!f.visible)return;b=nP(),m=document.createElement("canvas"),m.width=b.width,m.height=b.height,p.map=xd(m),p.needsUpdate=!0}x=w;const g=m.getContext("2d"),V=m.width,q=m.height;g.drawImage(b,0,0),g.font='600 37px Georgia, "Songti SC", SimSun, serif',g.fillStyle="#502d23",g.textBaseline="middle",g.textAlign="left";const J=[],R=V*.69,A=8;let U="",G=!1;for(const _ of w.replace(/\r\n?/g,`
`)){if(_===`
`||U&&g.measureText(U+_).width>R){if(J.push(U),J.length===A){G=!0;break}if(U="",_===`
`)continue}U+=_}if(J.length<A&&U&&J.push(U),G){const _=Array.from(J[A-1]);for(;_.length&&g.measureText(_.join("")+"…").width>R;)_.pop();J[A-1]=_.join("")+"…"}const B=q*.063,ut=q*.52-(J.length-1)*B/2;J.forEach((_,Q)=>g.fillText(_,V*.155,ut+Q*B)),p.map.needsUpdate=!0}const S=[f];for(let y=0;y<3;y++){if(y){const V=new vt;V.name="Parchment fold "+(y+1),V.position.y=N0,S[y-1].add(V),S.push(V)}const w=uP(y),g=Nn(S[y],w,p);g.name="Stationery front "+(y+1),Nn(S[y],w,h)}function v(y){const w=ps(y,.015,.29)*(1-ps(y,.625,.94)),g=ps(y,0,.3);if(t.position.set(-.002,.0318+.076*w,-.006),t.rotation.x=T*w,i.rotation.x=2.86*g,f.visible=y>=.29,!f.visible)return;b||P("");const V=ps(y,.29,.635);f.position.set(0,.0031,.03+.131*V),f.position.applyAxisAngle(j,T),f.position.add(M);const q=ps(y,.64,.94);f.position.lerp(W,q),f.rotation.x=Qt.lerp(-Math.PI/2+T,-.29,q),f.scale.setScalar(1+.06*q),S[1].rotation.x=Qt.lerp(Math.PI-.021,.035,ps(y,.676,.89)),S[2].rotation.x=Qt.lerp(-Math.PI+.038,-.045,ps(y,.772,1))}const T=-.24,j=go(1,0,0),M=go(-.002,.1078,-.006),W=go(-.022,.149,.121);return v(0),{assembly:n,pose:v,setText:P}}function fP(n,t,e){const r=new vt;r.name="Rose enamel heart keepsake",r.position.set(.475,t-.0075,.277),r.rotation.y=-.11,n.add(r);for(const[m,x]of[[-.074,-.023],[.074,-.023],[0,.075]])Nc(r,ws,m,.009,x,.01,.009,.01);na(r,Dr,.01,.012,.975),na(r,Oc,.02,.07,1,.878),na(r,ws,.025,.003,1.009,.984),na(r,Dr,.09,.0018,1.006,.89,0),na(r,G1,.023,.059,.88,.83,0),na(r,R1,.025,.004,.873),A1(r,.03,.129,.108,R1,.0017);const a=new vt;a.name="Lid hinge",a.position.set(0,.092,-.124),r.add(a);const s=new vt;s.position.z=.124,a.add(s),na(s,Oc,7e-4,.016,1),na(s,Dr,.002,.003,1.013,.979),na(s,G1,-.001,.001,.948,0,3e-4),A1(s,.0179,.142,.121,Dr,.0014);const i=oP(s);i(null);const o=new lt({map:sP(),roughness:.36}),c=Nn(s,new Li(.061,64),o,0,.018,-.012);c.rotation.x=-Math.PI/2,c.scale.y=.91;const l=Nn(s,new fe(.062,.0028,8,64),Dr,0,.018,-.012);l.rotation.x=-Math.PI/2,l.scale.y=.91;for(const m of[-1,1]){for(const[P,S,v]of[[.104,-.003,.72],[.113,-.033,.5],[.092,.036,.66]]){const T=Nc(s,ws,m*P,.019,S,.005*v,.0017,.013*v);T.rotation.y=m*.58}Zc(s,Dr,[[m*.067,.019,.039],[m*.084,.019,.032],[m*.105,.019,.004],[m*.117,.019,-.042]],.0015),Nc(s,O0,m*.107,.02,-.021,.006,.003,.006);const x=Nn(r,new Zt(.006,.006,.032,20),Dr,m*.074,.092,-.124);x.rotation.z=Math.PI/2,Er(r,ws,m*.074,.078,-.118,.022,.023,.004),Er(s,Dr,m*.074,.005,-.112,.02,.01,.018)}Er(s,ws,0,.021,.064,.077,.008,.026);for(const[m,x]of["heart","sun","star"].entries()){const P=(m-1)*.022;if(Nn(s,new Zt(.009,.01,.005,20),Dr,P,.026,.064),x==="heart"&&op(s,O0,P,.0288,.064,.0055,.005),x==="sun"&&Nc(s,Oc,P,.029,.064,.0037,.001,.0037),x==="star")for(let S=0;S<3;S++){const v=Er(s,Oc,P,.029,.064,.01,.001,.0018,3e-4);v.rotation.y=S*Math.PI/3}}Ho(r),Ho(s),e(r,{type:"heartbox",isTableProp:!0,label:"轻点双鸽爱心密码盒，打开珍藏的信与照片"});const u=dP();r.add(u.assembly),e(u.assembly,{type:"loveletter",isTableProp:!0,label:"轻触玫瑰蜡封，展开情书"});let d=!1,f=0,h=!1,p=0;const b=typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)");return{group:r,setPhoto:i,setLetterText:u.setText,get open(){return d},get letterReady(){return d&&h&&p===1},setLetterOpen(m){h=d&&!!m},setOpen(m){d=!!m,d||(h=!1,p=0,u.pose(0),u.setText(""))},update(m){const x=d?1:0,P=b?.matches,S=Math.min(m,.1);f!==x&&(f=P?x:Qt.damp(f,x,5.7,S),Math.abs(x-f)<3e-4&&(f=x),a.rotation.x=-1.7*f*f*(3-2*f));const v=h&&f>=.85?1:0;p!==v&&(p=P?v:Qt.clamp(p+(v?1:-1)*S/lP,0,1),u.pose(p))}}}const ca=Math.PI*2,hP=(...n)=>new N(...n),vn=(n,t=.44,e=.08)=>new lt({color:n,roughness:t,metalness:e}),pi=vn(11544374),Wu=vn(2186325),J1=vn(2504014),ra=vn(2629155),ai=vn(16049864,.6),Bn=vn(14791002,.3,.53),pP=vn(10777919,.43,.34),po=vn(15711633,.65),gu=vn(13004389,.64);function da(n,t=0,e=0,r=0){const a=new vt;return a.position.set(t,e,r),n.add(a),a}function ts(n,t,e,r=0,a=0,s=0){const i=new L(t,e);return i.position.set(r,a,s),i.castShadow=i.receiveShadow=!0,n.add(i),i}function Wn(n,t,e,r,a,s,i,o){const c=ts(n,new Et(1,16,12),t,e,r,a);return c.scale.set(s,i,o),c}function xs(n,t,e,r,a,s,i,o,c=.0014){return ts(n,new Fa(s,i,o,2,Math.min(c,s*.25,i*.25,o*.25)),t,e,r,a)}function Zn(n,t,e,r,a,s,i=36){return ts(n,new Sn(s.map(([o,c])=>new et(o,c)),i),t,e,r,a)}function la(n,t,e,r,a=22,s=!1){const i=new We(e.map(o=>hP(...o)),s);return ts(n,new Ze(i,a,r,6,s),t)}function ua(n){const t=new Fe(n.map(([e,r])=>new et(e,r)));return t.closePath(),t}function js(n,t,e,r,a,s,i,o=.001){return ts(n,new kn(e,{depth:r,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:2,curveSegments:10}),t,a,s,i)}function Oo(n,t,e,r,a,s,i){const o=ts(n,new fe(s,i,6,48),t,e,r,a);return o.rotation.x=Math.PI/2,o}function sl(n,t,e,r=Math.PI/2){return Array.from({length:n*2},(a,s)=>{const i=r+s*Math.PI/n,o=s%2?e:t;return[o*Math.cos(i),o*Math.sin(i)]})}const Hu=new Map;function md(n){const t=new Map;for(const e of n.children.slice()){if(e.isGroup){md(e);continue}if(!e.isMesh||e.material.map||e.material.transparent)continue;const r=e.material,a=[r.roughness,r.metalness,r.side].join("/");Hu.has(a)||Hu.set(a,new lt({vertexColors:!0,roughness:r.roughness,metalness:r.metalness,side:r.side})),e.updateMatrix();const s=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();s.applyMatrix4(e.matrix),s.deleteAttribute("uv");const i=new Float32Array(s.attributes.position.count*3);for(let o=0;o<i.length;o+=3)r.color.toArray(i,o);s.setAttribute("color",new Se(i,3)),t.has(a)||t.set(a,[]),t.get(a).push(s),n.remove(e),e.geometry.dispose()}for(const[e,r]of t){const a=tr(r);ts(n,a,Hu.get(e)),r.forEach(s=>s.dispose())}}function xP(n,t,e){const r=da(n,.565,t,-.155);r.rotation.y=-.22,r.scale.setScalar(1.05),Zn(r,Wu,0,0,0,[[0,0],[.07,.001],[.079,.007],[.079,.015],[.074,.023],[.064,.029],[0,.029]]),Oo(r,Bn,0,.014,0,.077,.0023);for(const p of[-1,1]){const b=p*.025;Zn(r,J1,b,.029,0,[[0,0],[.018,.001],[.02,.051],[.024,.09],[.018,.114],[0,.114]],20),Zn(r,ra,b,.028,0,[[.019,0],[.018,.019],[.015,.046],[.02,.053],[.021,.062],[.017,.067]],22);const m=Wn(r,ra,b,.039,.016,.021,.013,.033);m.rotation.y=p*.13,xs(r,Bn,b,.055,.019,.016,.006,.003),la(r,Bn,[[b+p*.018,.093,0],[b+p*.019,.113,.001],[b+p*.016,.137,0]],.0018)}Zn(r,pi,0,.127,0,[[0,0],[.042,0],[.053,.007],[.057,.022],[.046,.054],[.049,.087],[.055,.107],[.059,.116],[.052,.125],[.034,.129],[0,.129]],44).scale.z=.83,Zn(r,ra,0,.15,0,[[.058,0],[.058,.002],[.056,.01],[.054,.016]],40).scale.z=.86,xs(r,Bn,0,.159,.049,.021,.015,.005),xs(r,ra,0,.159,.052,.012,.008,.002);for(const p of[.184,.202,.22])for(const b of[-1,1])la(r,Bn,[[b*.003,p+.004,.042],[b*.019,p-.001,.042],[b*.035,p+.003,.036],[b*.033,p+.008,.038]],.0028),Wn(r,Bn,b*.035,p+.008,.037,.0043,.0043,.003);Zn(r,Wu,0,.246,0,[[.033,0],[.031,.011],[.03,.016]],32);const a=[];for(const p of[-1,1]){const b=da(r,p*.061,.24,.001);a.push(b),Zn(b,pi,0,-.086,0,[[.014,0],[.016,.004],[.014,.028],[.017,.055],[.022,.069],[.02,.083],[.011,.089]],22),Zn(b,Wu,0,-.083,0,[[.016,0],[.017,.003],[.017,.018],[.015,.021]],22),Oo(b,Bn,0,-.064,0,.016,.0018),Wn(b,po,0,-.092,.002,.013,.015,.013),Wn(b,po,p*.009,-.089,.011,.005,.009,.006),Wn(r,Bn,p*.061,.243,0,.028,.011,.023);for(let m=0;m<8;m++){const x=m*Math.PI/7,P=p*(.06+.023*Math.sin(x)),S=.02*Math.cos(x);la(r,Bn,[[P,.244,S],[P+p*.001,.237,S],[P+p*.002,.23,S]],.0017,5)}}const s=a[1],i=da(s,.001,-.091,.017);i.rotation.z=-.1,Zn(i,pP,0,0,0,[[.0035,-.072],[.0045,-.068],[.003,.108],[.006,.11],[.004,.115]],16),js(i,Bn,ua(sl(6,.014,.007)),.003,0,.122,-.001),Zn(r,po,0,.249,0,[[.024,0],[.039,.007],[.044,.02],[.047,.051],[.044,.074],[.038,.088],[.026,.09]],40),xs(r,ra,0,.27,.043,.048,.029,.009);const o=da(r,0,.255,.044);xs(o,gu,0,.007,.002,.044,.018,.008);for(let p=0;p<6;p++)xs(r,ai,(p-2.5)*.0071,.277,.049,.0064,.007,.003,6e-4),xs(o,ai,(p-2.5)*.0071,.012,.008,.0064,.007,.003,6e-4);const c=ua([[-.023,.002],[-.02,-.014],[-.015,-.024],[-.008,-.022],[0,-.034],[.006,-.026],[.012,-.03],[.019,-.017],[.023,.002]]);js(o,ai,c,.006,0,0,.001);const l=vn(4351095);for(const p of[-1,1]){Wn(r,po,p*.045,.294,0,.009,.015,.009),Wn(r,gu,p*.03,.29,.034,.01,.006,.0036).rotation.y=p*.48,Wn(r,ai,p*.018,.31,.0425,.011,.0072,.0038).rotation.y=p*.24,Wn(r,l,p*.018,.31,.046,.0056,.006,.0024),Wn(r,ra,p*.018,.31,.0476,.0027,.0038,.0013),Wn(r,ai,p*.018-.0015,.312,.049,.0015,.0015,6e-4),la(r,ra,[[p*.006,.319,.045],[p*.023,.325,.04],[p*.034,.323,.031]],.003,12);const b=new Fe;b.moveTo(0,0),b.bezierCurveTo(.008,.011,.02,.006,.025,.002),b.bezierCurveTo(.032,-.003,.038,.002,.04,.008),b.bezierCurveTo(.043,-.009,.031,-.012,.02,-.007),b.quadraticCurveTo(.009,-.003,0,-.003);const m=js(r,ra,b,.002,0,.288,.048);m.scale.x=p;for(let x=0;x<4;x++){const P=.89+x*.39,S=Wn(r,ai,p*.045*Math.sin(P),.288-x*.001,.039*Math.cos(P)-.01,.01,.024,.009);S.rotation.z=p*(.1+x*.06)}}Wn(r,po,0,.3,.047,.007,.012,.01);const u=Zn(r,J1,0,.327,0,[[0,0],[.046,0],[.051,.007],[.048,.016],[.053,.067],[.059,.08],[.059,.091],[.055,.096],[0,.096]],48);u.scale.z=.93;for(const[p,b]of[[.336,.05],[.409,.058],[.417,.058]])Oo(r,Bn,0,p,0,b,.0023).scale.y=.93;const d=Wn(r,ra,0,.331,.031,.049,.006,.033);d.rotation.x=-.1;const f=js(r,Bn,ua(sl(8,.018,.009)),.003,0,.369,.047);f.rotation.x=-.08,Wn(r,pi,0,.37,.051,.006,.006,.002);for(const p of[-1,1])la(r,Bn,[[p*.041,.364,.021],[p*.035,.35,.04],[p*.015,.343,.048],[0,.342,.05]],.0018);const h=new Fe;h.moveTo(0,0),h.bezierCurveTo(-.022,.009,-.026,.038,-.023,.064),h.bezierCurveTo(-.012,.059,.012,.026,0,0),js(r,pi,h,.004,-.012,.413,.004);for(let p=0;p<7;p++){const b=p/7;la(r,gu,[[-.011-.017*b,.419+.048*b,.009],[-.018-.014*b,.425+.049*b,.008]],.0011,5)}return md(r),e(r,{type:"nutcracker",isTableProp:!0,label:"点击胡桃夹子，听牙床开合，看卫兵举杖敬礼"}),{group:r,armR:s,jaw:o,saluteTimer:0}}function mP(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const r=new Ae(e);return r.colorSpace=le,r.anisotropy=4,r}function bP(){return mP(512,(n,t)=>{n.translate(t/2,t/2),n.fillStyle="#ede3ca",n.fillRect(-256,-256,512,512);for(const[e,r,a]of[[250,5,"#b89a5b"],[237,3,"#386463"],[207,2,"#b09c77"],[172,1,"#ceba92"]])n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.arc(0,0,e,0,ca),n.stroke();for(let e=0;e<14;e++){n.save(),n.rotate(ca*e/14),n.translate(0,-222),n.strokeStyle="#456457",n.lineWidth=2,n.beginPath(),n.moveTo(-14,4),n.quadraticCurveTo(0,-3,15,2),n.stroke();for(const r of[-1,1])n.save(),n.scale(r,1),n.fillStyle="#3c645a",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(5,-10,16,-8),n.lineTo(13,-5),n.lineTo(17,-3),n.lineTo(12,-2),n.quadraticCurveTo(6,2,0,0),n.fill(),n.restore();for(const[r,a]of[[-3,2],[2,2],[0,5]])n.fillStyle="#a13f43",n.beginPath(),n.arc(r,a,2.5,0,ca),n.fill();n.restore()}})}function vP(){const n=new Fe;return n.moveTo(-.011,.014),n.bezierCurveTo(-.027,.022,-.036,.012,-.028,.004),n.lineTo(-.018,-.002),n.lineTo(-.021,-.026),n.bezierCurveTo(-.022,-.04,-.011,-.041,-.006,-.031),n.lineTo(0,-.018),n.lineTo(.007,-.032),n.bezierCurveTo(.013,-.041,.023,-.038,.021,-.028),n.lineTo(.016,-.002),n.lineTo(.028,.004),n.bezierCurveTo(.039,.012,.026,.022,.012,.014),n.lineTo(.007,.017),n.bezierCurveTo(.029,.034,.008,.052,-.007,.044),n.bezierCurveTo(-.019,.039,-.022,.024,-.009,.018),n.closePath(),n}function PP(n,t,e){const r=da(n,-.33,t,.222),a=[],s=vn(12550477,.83),i=vn(14133104,.82),o=vn(15983815,.69),c=vn(6916969,.64),l=vn(9908295,.23),u=vn(15320936,.5),d=vn(15326922,.27),f=vn(16771794,.26);Zn(r,d,0,0,0,[[0,.002],[.096,.002],[.099,.005],[.104,.006],[.13,.012],[.149,.021],[.149,.024],[.145,.025],[.128,.02],[.109,.014],[.09,.012],[0,.012]],72);const h=new lt({map:bP(),roughness:.27,metalness:.04}),p=new Sn([[0,.0124],[.09,.0124],[.109,.0144],[.128,.0204],[.144,.0253]].map(([y,w])=>new et(y,w)),80),b=p.attributes.position;for(let y=0;y<b.count;y++)p.attributes.uv.setXY(y,.5+b.getX(y)/.292,.5+b.getZ(y)/.292);h.side=Bt,ts(r,p,h),Oo(r,Bn,0,.024,0,.147,.0016);const m=[[-.059,.06,-.32],[.045,.053,.38],[-.063,-.043,.23],[.048,-.043,-.15]],x=(y,w,g,V,q=0,J=.0013)=>{const R=js(y,w,g,V,0,q,0,J);return R.rotation.x=-Math.PI/2,R},P=(y,w,g=.0018,V=.014,q=o)=>la(y,q,w.map(([J,R])=>[J,V,-R]),g),S=(y,w,g,V,q,J)=>Wn(y,w,g,q,-V,J,J*.55,J);for(let y=0;y<4;y++){const[w,g,V]=m[y],q=da(r,w,.015,g);if(q.rotation.y=V,a.push(q),y===0){x(q,s,vP(),.009);for(const J of[-1,1])S(q,o,J*.0058,.034,.011,.0023),P(q,[[J*.019,.012],[J*.024,.008],[J*.025,.004]],.0015,.011),P(q,[[J*.01,-.025],[J*.014,-.027],[J*.02,-.026]],.0014,.011);P(q,[[-.006,.029],[0,.026],[.006,.029]],.0011,.011);for(const J of[.01,.002,-.007])S(q,pi,0,J,.011,.0024)}else if(y===1){const J=[[-.006,-.039],[.006,-.039],[.006,-.031],[.033,-.031],[.017,-.009],[.028,-.009],[.012,.012],[.021,.012],[0,.043],[-.021,.012],[-.012,.012],[-.028,-.009],[-.017,-.009],[-.033,-.031],[-.006,-.031]];x(q,s,ua(J),.01),x(q,c,ua(J.map(([R,A])=>[R*.84,A*.85])),.0015,.011,.001);for(const[R,A]of[[.01,.012],[-.004,.017],[-.021,.023]])P(q,[[-A,R+.001],[0,R-.003],[A,R+.002]],.0014,.014);for(const[R,A]of[[-.012,-.016],[.008,.008],[.014,-.024]])S(q,l,R,A,.014,.0028);S(q,u,0,.026,.014,.0029)}else if(y===2){const J=Array.from({length:80},(G,B)=>{const ut=ca*B/80,_=.032+.0024*Math.cos(ut*10);return[_*Math.cos(ut),_*Math.sin(ut)]});x(q,i,ua(J),.006);const R=js(q,l,ua(J.map(([G,B])=>[G*.95,B*.95])),.002,0,.007,0);R.rotation.x=-Math.PI/2;const A=ua(J),U=sl(5,.017,.008).reverse();A.holes.push(new Ta(U.map(([G,B])=>new et(G,B)))),x(q,i,A,.004,.009);for(let G=0;G<24;G++){const B=G*2.39996,ut=.021+.007*Math.sin(G*8.11);S(q,o,Math.cos(B)*ut,Math.sin(B)*ut,.014,8e-4)}}else{const J=sl(6,.04,.025);x(q,s,ua(J),.011);for(let R=0;R<6;R++){const A=ca*R/6+Math.PI/2,U=Math.cos(A),G=Math.sin(A);P(q,[[0,0],[.033*U,.033*G]],.0017,.013);for(const B of[-1,1])P(q,[[.019*U,.019*G],[.024*U-B*.006*G,.024*G+B*.006*U]],.0014,.013)}S(q,u,0,0,.014,.0034)}}const v=da(r,.207,0,-.04),T=new Ne({color:15330785,transparent:!0,opacity:.26,roughness:.12,metalness:.04,clearcoat:1,depthWrite:!1,side:Bt}),j=Zn(v,T,0,0,0,[[0,.002],[.03,.002],[.036,.005],[.039,.014],[.043,.09],[.046,.135],[.044,.137],[.042,.135],[.039,.091],[.034,.017],[0,.014]],48);j.castShadow=!1,j.renderOrder=2,Oo(v,T,0,.136,0,.044,.0019);for(let y=0;y<12;y++){const w=ca*y/12,g=Math.cos(w),V=Math.sin(w),q=la(v,T,[[.035*g,.008,.035*V],[.038*g,.02,.038*V],[.039*g,.052,.039*V]],.0015,8);q.castShadow=!1}const M=da(v,0,.055,0);Zn(M,f,0,0,0,[[0,-.047],[.033,-.047],[.036,-.035],[.04,.045],[.04,.048],[.038,.046],[0,.045]],48);for(let y=0;y<12;y++){const w=ca*y/12,g=.031+.004*Math.cos(y*.96);Wn(M,f,Math.cos(w)*g,.046,Math.sin(w)*g,.0018,8e-4,.0018)}const W=da(v,.01,.104,0);W.rotation.z=-.23,Zn(W,o,0,0,0,[[.0045,-.067],[.0045,.086],[.003,.086],[.003,.078]],18);for(let y=0;y<42;y++){const w=ca*y/6,g=ca*(y+1)/6;la(W,pi,[[.0045*Math.cos(w),-.01+y*.0022,.0045*Math.sin(w)],[.0045*Math.cos((w+g)*.5),-.009+(y+.23)*.0022,.0045*Math.sin((w+g)*.5)],[.0045*Math.cos(g),-.01+(y+1)*.0022,.0045*Math.sin(g)]],.00115,4)}return md(r),e(r,{type:"cookies",isTableProp:!0,label:"点一点手绘冬青瓷盘，尝一块圣诞曲奇"}),{group:r,cookies:a,milkFill:M,eatenCount:0}}function SP(n,t,e){return{cookieState:PP(n,t,e),nutcrackerState:xP(n,t,e),heartBoxState:fP(n,t,e)}}function yP(n,t){const r=[],a=new lt({color:15123867,emissive:16761466,emissiveIntensity:0,metalness:.08,roughness:.29}),s=new ja(new Et(1,10,8),a,30),i=new Re;for(let b=0;b<30;b++){const m=(b+.5)*Math.PI*2/30,x=(b%3+.5)/3,P=.265-.022*Math.sin(x*Math.PI)**2;i.position.set(.185*Math.sin(m),P,.185*Math.cos(m)),i.scale.set(.0031,.0043,.0031),i.updateMatrix(),s.setMatrixAt(b,i.matrix),r.push(i.position.x,P,i.position.z)}n.add(s);const o=document.createElement("canvas");o.width=o.height=64;const c=o.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,240,203,.95)"),l.addColorStop(.17,"rgba(255,210,146,.56)"),l.addColorStop(.52,"rgba(255,172,80,.13)"),l.addColorStop(1,"rgba(255,150,60,0)"),c.fillStyle=l,c.fillRect(0,0,64,64);const u=new Ae(o);u.colorSpace=le;const d=new Lh({size:.041,map:u,transparent:!0,opacity:0,blending:Lr,depthWrite:!1}),f=new Ft;f.setAttribute("position",new xt(r,3));const h=new Va(f,d);n.add(h);let p=0;return(b,m)=>{p=Qt.damp(p,b?1:0,b?2.5:1.6,m),a.emissiveIntensity=.035+3.4*p,d.opacity=.69*p,h.visible=p>.004,t.intensity=.011+.026*p}}const cn=Math.PI*2,Fc=(n,t,e)=>new N(n,t,e),jr=(n,t=.4)=>new Ne({color:n,roughness:t,clearcoat:.21,clearcoatRoughness:.34});function en(n,t,e,r=0,a=0,s=0){const i=new L(t,e);return i.position.set(r,a,s),n.add(i),i}function bn(n,t,e,r,a,s,i,o){const c=en(n,new Et(1,14,10),t,e,r,a);return c.scale.set(s,i,o),c}function Aa(n,t,e){return en(n,new Sn(e.map(r=>new et(...r)),64),t)}function Hn(n,t,e,r,a=16){const s=new We(e.map(i=>Fc(...i)));return en(n,new Ze(s,a,r,6,!1),t)}function Ja(n,t,e,r,a,s,i,o=!1){const c=en(n,new fe(s,i,7,48),t,e,r,a);return o&&(c.rotation.x=Math.PI/2),c}function zc(n,t,e,r,a=4,s=1.3){const i=new Fe;return e.forEach((o,c)=>{c===0?i.moveTo(...o):o.length===2?i.lineTo(...o):i.bezierCurveTo(...o)}),i.closePath(),en(n,new kn(i,{depth:a,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:7}),t,0,0,r)}function xo(n,t,e){const r=new We(e.map(([d,f,h])=>Fc(d,f,h))),a=new We(e.map(d=>Fc(d[3],d[4],0)),!1,"catmullrom",.38),s=e.length*3,i=14,o=[],c=[],l=[];for(let d=0;d<=s;d++){const f=d/s,h=r.getPoint(f),p=r.getTangent(f),b=Fc(-p.y,p.x,0).normalize(),m=p.clone().cross(b).normalize(),x=a.getPoint(f);for(let P=0;P<=i;P++){const S=cn*P/i,v=h.clone().addScaledVector(b,Math.cos(S)*Math.max(.1,x.x)).addScaledVector(m,Math.sin(S)*Math.max(.1,x.y));if(o.push(...v.toArray()),c.push(f,P/i),d<s&&P<i){const T=d*(i+1)+P,j=T+i+1;l.push(T,T+1,j,T+1,j+1,j)}}}const u=new Ft;return u.setAttribute("position",new xt(o,3)),u.setAttribute("uv",new xt(c,2)),u.setIndex(l),u.computeVertexNormals(),en(n,u,t)}function wP(n,t,e,r,a,s,i,o,c){const l=new vt;l.scale.setScalar(88e-5),n.add(l),xo(l,t,[[-55,14,0,.4,.4],[-49,16,0,16,12],[-34,15,0,22,16],[-17,14,0,20,15],[2,11,0,18,13],[19,12,0,20,15],[33,15,0,19,13],[43,20,0,6,6],[45,21,0,.3,.3]]),xo(l,t,[[27,1,0,4,4],[32,17,0,17,13],[39,31,0,14,12],[43,46,0,11,9],[48,58,0,10,9],[56,66,0,9,9],[62,66,0,.3,.3]]),xo(l,t,[[47,67,0,.4,.4],[54,68,0,10,9],[63,65,0,12,12],[69,57,0,10,10],[76,51,0,7.6,8.8],[83,46,0,7.9,9],[89,46,0,5,6],[92,45,0,.4,.4]]);for(const p of[-1,1]){xo(l,t,[[54,70,p*5,3.1,2.5],[55,77,p*7,4.4,3.5],[55,85,p*9,2.9,2.3],[56,91,p*10,.35,.34]]);const b=bn(l,r,57.2,81,p*8.4,1.5,5.6,1.6);b.rotation.x=p*.26}[[[-39,16,-8,12,8],[-43,-2,-9,7.4,5.7],[-49,-16,-10,4.2,4.1],[-64,-29,-10,4.9,4],[-67,-43,-10,2.8,3.2],[-65,-50,-10,3.4,3.6],[-66,-54,-10,3.6,3.5]],[[29,19,-8,10,7.4],[40,4,-10,7,5.2],[44,-6,-10,4.4,4.2],[59,-5,-10,3.7,3.5],[70,-1,-10,4.5,3.8],[69,-12,-10,3,3.3],[60,-23,-10,3.5,3.9]],[[-32,18,8,12,7.5],[-30,-1,10,9,6.1],[-34,-12,10,5.5,4.8],[-42,-25,10,5.6,4.6],[-34,-37,10,3.1,3.6],[-26,-45,10,3.9,4],[-24,-49,10,4.1,4.1]],[[25,18,8,10,7],[31,4,10,8.2,5.6],[25,-13,10,5.2,4.7],[21,-22,10,4.7,4.4],[31,-32,10,3,3.3],[41,-39,10,3.4,3.7],[45,-43,10,3.7,4]]].forEach(p=>xo(l,t,p)),zc(l,r,[[-46,27],[-55,42,-69,39,-75,28],[-79,21,-76,8,-88,5],[-83,3,-78,4,-74,6],[-80,-4,-87,-11,-96,-12],[-84,-18,-68,-16,-60,-6],[-65,-15,-64,-18,-65,-20],[-53,-18,-47,-6,-50,4],[-53,17,-53,21,-46,27]],-4,8);const f=[[29,30],[26,38,29,48,34,54],[22,49,24,44,18,43],[18,56,28,61,35,65],[26,64,24,61,21,61],[26,72,43,79,55,75],[58,74,59,69,57,67],[49,67,46,58,47,52],[43,56,42,56,41,56],[42,46,37,38,35,35],[35,42,35,44,34,46],[32,40,31,34,29,30]],h=[[-32,32],[-20,34,-2,33,9,27],[10,16,6,3,1,-1],[-12,0,-24,5,-30,10],[-30,19,-30,25,-32,32]];for(const p of[-1,1]){const b=p*11;zc(l,r,f,p<0?-12:9,3,.6),zc(l,e,h,p<0?-17:14,3,.8),Hn(l,a,[[-27,28,b*1.61],[-25,13,b*1.61],[-12,7,b*1.61],[-1,4,b*1.61],[5,16,b*1.61]],1.45,15),Hn(l,e,[[52,74,b],[58,60,b*1.21],[67,48,b*1.11],[83,44,b*.87]],1.8),Hn(l,e,[[69,58,b],[77,51,b],[81,45,b]],1.7),Hn(l,a,[[78,45,b],[63,33,b*1.6],[43,24,b*1.8],[13,31,b*1.57]],1.15,19),Hn(l,a,[[39,28,b*1.2],[46,9,b*1.39],[36,4,b*1.2]],1.45),Hn(l,r,[[-46,30,b*.6],[-60,29,b*.7],[-66,13,b*.6],[-76,1,b*.5]],1.55),bn(l,a,64,63,b*1.14,3.8,3.6,1.5),bn(l,s,64.4,63,b*1.26,2.7,2.5,1.2),bn(l,i,65.2,63.8,b*1.34,.7,.7,.5),bn(l,s,85.5,47,b*.81,1.35,1.2,1);for(const[m,x]of[[-20,16],[-13,12],[-6,10]])bn(l,a,m,x,b*1.63,1.35,1.9,1)}for(let p=0;p<5;p++){const b=bn(l,r,31+p*4.5,47+p*4.9,0,3.1,9-p*.5,10-p*.35);b.rotation.z=-.47-p*.05}bn(l,r,-9,31,0,17,5,13);for(const[p,b,m]of[[-66,-55,-8],[-24,-49,10],[58,-26,-8],[45,-44,10]])bn(l,i,p,b,m,5.8,3.5,4);for(const p of[-1,1]){const b=p*19,m=en(l,new Gt(2.6,17,1.5),e,-4,11,b);m.rotation.z=-.11,Hn(l,a,[[-5,3,b],[-9,-2,b],[-8,-5,b],[-1,-5,b],[0,-2,b],[-5,3,b]],.9);for(let x=0;x<3;x++)Hn(l,c,[[52-x*5,71-x*6,p*13],[45-x*5,71-x*7,p*14],[38-x*4,61-x*6,p*12]],.83);for(let x=0;x<4;x++)bn(l,c,-43+x*3,21+x%2*4,p*(13+x*.35),1.7,1.35,.65)}if(o==="unicorn"){const p=en(l,new En(4.7,25,16),c,74,84,0);p.rotation.z=-.52;const b=[];for(let m=0;m<=33;m++){const x=m/33,P=4.45*(1-x)+.1,S=x*cn*3.2;b.push([P*Math.cos(S),-12.5+x*24,P*Math.sin(S)])}Hn(p,a,b,.68,38)}else if(o==="pegasus")for(const p of[-1,1]){const b=new vt;b.position.set(-21,23,p*15),b.rotation.x=p*.25,l.add(b),zc(b,c,[[4,-3],[2,7,-2,13,-8,18],[-13,22,-19,24,-25,29],[-26,24,-22,20,-19,17],[-25,18,-28,19,-31,19],[-28,14,-23,11,-19,10],[-24,9,-26,9,-28,8],[-23,2,-13,2,-10,2],[-5,-2,1,-4,4,-3]],p<0?-2:0,2,.65);for(let x=0;x<3;x++)Hn(b,a,[[1,1,p*2.8],[-8,4+x*2,p*2.8],[-19-x,6+x*6,p*2.8]],.72)}}function U1(n){const t=document.createElement("canvas");t.width=256,t.height=384;const e=t.getContext("2d");e.fillStyle=n?"#415c83":"#9cb8c1",e.fillRect(0,0,t.width,t.height);const r=e.createLinearGradient(0,0,t.width,0);r.addColorStop(0,"rgba(60,32,25,.11)"),r.addColorStop(.48,"rgba(255,244,219,.12)"),r.addColorStop(1,"rgba(60,32,25,.15)"),e.fillStyle=r,e.fillRect(0,0,t.width,t.height);for(let i=0;i<t.height;i+=4)e.fillStyle="rgba(255,242,205,.06)",e.fillRect(0,i,t.width,.65);for(let i=0;i<t.width;i+=3)e.fillStyle="rgba(92,56,45,.046)",e.fillRect(i,0,.6,t.height);e.fillStyle=n?"#26374f":"#465e73",e.fillRect(0,0,256,77),e.strokeStyle="#e3bf7e",e.lineWidth=3,e.beginPath(),e.moveTo(0,66),e.quadraticCurveTo(128,4,256,66),e.stroke(),e.lineWidth=1.35,e.beginPath(),e.moveTo(0,70),e.quadraticCurveTo(128,14,256,70),e.stroke(),e.fillStyle="#eed2a2";const a=(i,o,c)=>{e.beginPath();for(let l=0;l<8;l++){const u=l*Math.PI/4,d=l%2?.23:1,f=i+Math.sin(u)*c*d,h=o+Math.cos(u)*c*d;l?e.lineTo(f,h):e.moveTo(f,h)}e.closePath(),e.fill()};a(128,21,11),a(91,30,5),a(165,30,5),[66,98,132,172,220,262,304].forEach((i,o)=>{a(128+Math.sin(o*2.4)*66,i,3.8+o%3)});const s=new Ae(t);return s.colorSpace=le,s.anisotropy=5,new Ne({map:s,side:Bt,roughness:.63,sheen:.7,sheenRoughness:.58,sheenColor:n?10053751:13089699})}function Xc(n){n.updateMatrixWorld(!0);const t=n.matrixWorld.clone().invert(),e=new Map,r=[];n.traverse(a=>{if(!a.isMesh)return;const s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();s.applyMatrix4(t.clone().multiply(a.matrixWorld)),s.clearGroups();const i=e.get(a.material)??[];i.push(s),e.set(a.material,i),r.push(a)}),r.forEach(a=>{a.removeFromParent(),a.geometry.dispose()}),e.forEach((a,s)=>{const i=tr(a,!1);a.forEach(o=>o.dispose()),i&&en(n,i,s)})}function jP(n,t){const{crimson:e,cream:r,gold:a}=t,s=10,i=10,o=8;for(let c=0;c<s;c++){const l=[],u=[],d=[],f=v=>.266-.022*Math.sin(v*Math.PI)**2;for(let v=0;v<=o+1;v++)for(let T=0;T<=i;T++){const j=T/i,M=cn*(c+j)/s,W=v/o,y=v>o?.183:.014+.168*W+.006*Math.sin(Math.PI*W)*Math.sin(Math.PI*j),w=v>o?f(j):.359-.092*W**.82+.004*Math.sin(Math.PI*W)*Math.sin(Math.PI*j);if(l.push(Math.sin(M)*y,w,Math.cos(M)*y),u.push(j,v>o?1:W*.8),v<=o&&T<i){const g=v*(i+1)+T;d.push(g,g+1,g+i+1,g+1,g+i+2,g+i+1)}}const h=new Ft;h.setAttribute("position",new xt(l,3)),h.setAttribute("uv",new xt(u,2)),h.setIndex(d),h.computeVertexNormals();const p=c%2?r:e;en(n,h,p);const b=[],m=[];for(let v=0;v<=i;v++){const T=v/i,j=cn*(c+T)/s;b.push([.184*Math.sin(j),f(T),.184*Math.cos(j)])}for(let v=0;v<=8;v++){const T=v/8,j=cn*c/s,M=.014+.168*T;m.push([M*Math.sin(j),.36-.092*T**.82,M*Math.cos(j)])}Hn(n,a,b,.0017,16),Hn(n,a,m,.00135,14);const x=(c+.5)*cn/s,P=Math.sin(x),S=Math.cos(x);bn(n,a,.184*P,.254,.184*S,.004,.006,.004),bn(n,a,.1835*P,.239,.1835*S,.0026,.005,.0026)}}function Z1(n,t,e,r,a,s,i){const o=new Fe;for(let l=0;l<i*4;l++){const u=l*cn/(i*4),d=l%4===0||l%4===3?s*.84:s;l?o.lineTo(Math.cos(u)*d,Math.sin(u)*d):o.moveTo(Math.cos(u)*d,Math.sin(u)*d)}o.closePath();const c=new Ta;c.absarc(0,0,s*.28,0,cn,!0),o.holes.push(c),en(n,new kn(o,{depth:.002,bevelEnabled:!1}),t,e,r,a)}function lp(n,t,e,r,a,s,i){const o=new vt;o.rotation.y=r,o.position.set(e*Math.sin(r),a,e*Math.cos(r)),n.add(o);const c=[[-s/2,0],[-s/2,i*.54],[-s*.34,i*.79],[0,i],[s*.34,i*.79],[s/2,i*.54],[s/2,0]],l=new Fe;c.forEach(([u,d],f)=>f?l.lineTo(u,d):l.moveTo(u,d)),l.closePath(),en(o,new Ls(l),t.lamp,0,0,36e-5),Hn(o,t.gold,[...c,c[0]].map(([u,d])=>[u,d,8e-4]),82e-5,20),Hn(o,t.gold,[[0,.001,.001],[0,i-.001,.001]],42e-5,2),Hn(o,t.gold,[[-s*.46,i*.37,.001],[s*.46,i*.37,.001]],42e-5,2)}function F1(n,t,e,r,a,s,i,o){const c=new vt;c.position.set(e,a,r),n.add(c),Aa(c,t.ivory,[[0,0],[s,0],[s,i*.65],[s*1.07,i*.7],[s*1.07,i*.74],[0,i*.74]]);const l=o?8:6;for(let d=0;d<l;d++){const f=cn*d/l;lp(c,t,s+25e-5,f,i*.3,o?.013:.007,i*.31)}for(const d of[.24,.7])Ja(c,t.gold,0,i*d,0,s*1.01,o?.0015:9e-4,!0);const u=[[0,i*.72],[s*1.22,i*.72],[s*1.2,i*.77],[s*.97,i*.8],[s*.81,i*.86],[s*.51,i*.99],[s*.28,i*1.1],[s*.12,i*1.19],[6e-4,i*1.25],[0,i*1.26]];Aa(c,t.blue,u),Ja(c,t.gold,0,i*.74,0,s*1.21,o?.0016:9e-4,!0);for(let d=0;d<l;d++){const f=d*cn/l;Hn(c,t.gold,u.slice(2,-1).map(([h,p])=>[h*Math.sin(f),p,h*Math.cos(f)]),o?73e-5:48e-5,15)}if(bn(c,t.gold,0,i*1.26,0,.0024,.0035,.0024),o){const d=en(c,new Zt(85e-5,.0016,.034,10),t.gold,0,i*1.26+.014,0),f=[0,.013,0,.015,.017,.003,.034,.012,0,.026,.007,-.001,.034,.002,-.002,.015,.006,.003,0,.002,0],h=new Ft;h.setAttribute("position",new xt(f,3)),h.setIndex([0,1,5,0,5,6,1,2,3,1,3,5,3,4,5]),h.computeVertexNormals(),h.setAttribute("uv",new xt(new Array(14).fill(0),2)),en(d,h,t.flag),bn(d,t.gold,0,.019,0,.0032,.0037,.0032)}}function TP(n,t){F1(n,t,0,0,.336,.028,.08,!0);for(let e=0;e<4;e++){const r=.52+e*cn/4;F1(n,t,.089*Math.sin(r),.089*Math.cos(r),.299,.0128,.049,!1)}for(let e=0;e<10;e++){const r=(e+.5)*cn/10,a=new vt;a.rotation.y=r,a.position.set(.184*Math.sin(r),.255,.184*Math.cos(r)),n.add(a);const s=Ja(a,t.gold,0,0,0,.0076,.0011);s.scale.y=.83,bn(a,e%2?t.jewel:t.pearl,0,0,5e-4,.0069,.0055,.0022)}}function MP(n,t){Aa(n,t.blue,[[0,.027],[.045,.027],[.049,.032],[.045,.038],[.04,.045],[.04,.171],[.044,.179],[.049,.185],[.049,.19],[.042,.194],[0,.194]]);for(const[e,r]of[[.048,.034],[.042,.047],[.042,.167],[.048,.187]])Ja(n,t.gold,0,r,0,e,.0014,!0);for(let e=0;e<8;e++){const r=cn*e/8;lp(n,t,.0406,r,.063,.021,.072);const a=Math.sin(r+cn/16),s=Math.cos(r+cn/16),i=en(n,new Zt(.0022,.0024,.115,10),t.ivory,a*.041,.106,s*.041);for(const o of[-.054,.054])bn(i,t.gold,0,o,0,.0034,.003,.0034)}}function WP(n,t,e){const r=new vt;r.position.set(-.535,t,-.14),n.add(r);const a=new vt;r.add(a);const s=new lt({color:12751182,metalness:.75,roughness:.31}),i=new lt({color:9066026,metalness:.73,roughness:.4}),o=jr(6305571),c=jr(2379339),l=jr(9645884),u=jr(15522732),d=jr(3221289),f=jr(8411186),h=jr(12086335),p=jr(3230832,.34),b=jr(16772568,.36),m=jr(13549275),x=jr(9140628),P=new Ne({color:11421788,metalness:.26,roughness:.21,clearcoat:.7}),S=new lt({color:16767389,emissive:16750407,emissiveIntensity:.54,roughness:.27}),v={ivory:u,gold:s,blue:p,flag:l,jewel:P,pearl:b,lamp:S};u.side=Bt,l.side=Bt,Aa(a,o,[[0,0],[.147,0],[.165,.007],[.166,.015],[.161,.021],[.157,.025]]),Aa(a,c,[[.153,.061],[.167,.066],[.169,.076],[.163,.082],[0,.082]]),Aa(a,d,[[0,.025],[.106,.025],[.106,.063],[0,.063]]),en(a,new Zt(.154,.157,.048,64,1,!0,.81,cn-1.62),c,0,.044,0);for(const[Q,nt]of[[.161,.015],[.157,.025],[.16,.065],[.168,.074]])Ja(a,s,0,nt,0,Q,.0026,!0);const T=en(a,new Zt(.014,.014,.092,24),i,-.025,.044,.118);T.rotation.z=Math.PI/2;for(let Q=0;Q<19;Q++){const nt=-.068+Q*.005,E=en(a,new Gt(.0027,9e-4,.018-Q*45e-5),s,nt,.035,.139);E.rotation.x=-.35;const st=Q*1.73;bn(a,s,nt,.044+.014*Math.sin(st),.118+.014*Math.cos(st),.0018,.0018,.0018)}Z1(a,s,.06,.045,.119,.018,15),Z1(a,i,.086,.037,.111,.011,11);for(const Q of[-1,1]){const nt=en(a,new Zt(.003,.003,.044,10),s,Q*.112,.045,.109);nt.rotation.z=Q*.05}const j=new vt;j.position.set(.109,.043,.123),j.rotation.y=.6,r.add(j);const M=en(j,new Zt(.004,.004,.031,10),i,0,0,.012);M.rotation.x=Math.PI/2;for(const Q of[-1,1])Ja(j,s,Q*.01,0,.029,.009,.0025).scale.set(1.15,.77,1);Xc(a),Xc(j);const W=new vt;W.position.y=.084,r.add(W);const y=new vt;W.add(y),Aa(y,o,[[0,0],[.16,0],[.169,.006],[.166,.012],[.153,.016],[0,.016]]),Ja(y,s,0,.014,0,.15,.0018,!0);for(let Q=0;Q<16;Q++){const nt=en(y,new rd(.047,.153,6,1,cn*Q/16,cn/16),Q%2?c:p,0,.0164,0);nt.rotation.x=-Math.PI/2}for(const Q of[.055,.131,.151])Ja(y,s,0,.0168,0,Q,7e-4,!0);Aa(y,c,[[.032,.014],[.039,.025],[.031,.033],[.023,.044],[.024,.21],[.033,.225],[.037,.232],[.022,.24],[.018,.348],[0,.351]]),MP(y,v);const w=[];for(let Q=0;Q<4;Q++){const nt=cn*Q/4+.28,E=.117*Math.sin(nt),st=.117*Math.cos(nt);en(y,new Zt(.0028,.0028,.282,10),s,E,.157,st);for(const dt of[.023,.291])bn(y,i,E,dt,st,.006,.005,.006);const yt=[];for(let dt=0;dt<=72;dt++){const rt=dt/72,K=rt*8*cn;yt.push([E+.003*Math.cos(K),.032+.204*rt,st+.003*Math.sin(K)])}Hn(y,u,yt,75e-5,72);const ft=new vt;ft.position.set(E,.09+.016*Math.sin(nt),st),ft.rotation.y=nt,W.add(ft),wP(ft,[b,h,m,u][Q],[l,c,p,l][Q],[x,d,x,f][Q],s,d,Q%2?u:d,["unicorn","stallion","pegasus","stallion"][Q],b),Xc(ft),w.push({group:ft,phase:nt})}jP(y,{crimson:U1(!0),cream:U1(!1),gold:s}),TP(y,v),Xc(y);const g=new gn(16765331,.011,.54,2);g.position.set(0,.278,0),r.add(g);const V=yP(W,g);function q(Q,nt){V(Q,nt),S.emissiveIntensity=Qt.damp(S.emissiveIntensity,Q?1.8:.54,2.5,nt)}e(r,{type:"carousel",isTableProp:!0,label:"🎠 点击放大观看并上发条旋转木马音乐盒"});const J=.055,R=.32,A=.72;let U=J,G=null,B=!1;const ut={group:r,rotor:W,windKey:j,ponies:w,light:g,setLamps:q,speed:J,boostTimer:0,wind(Q){ut.advance(Q),B=!0,ut.boostTimer=16},advance(Q){const nt=performance.now()*.001,E=G===null?0:nt-G;if(G=nt,E<0||E>.4)return;const st=E,yt=Math.min(st,ut.boostTimer);yt>0&&_(yt,R),st>yt&&_(st-yt,B&&Q?R:J),ut.boostTimer=Math.max(0,ut.boostTimer-st);const ft=W.rotation.y;j.rotation.z=-1.4*ft;for(const dt of w)dt.group.position.y=.09+.016*Math.sin(4*ft+dt.phase)}};function _(Q,nt){const E=Math.exp(-A*Q),st=-Math.expm1(-A*Q)/A,yt=U-nt,ft=ut.speed-nt;W.rotation.y+=nt*Q+ft*st+yt*(st-Q*E),ut.speed=nt+(ft+yt*A*Q)*E,U=nt+yt*E}return document.addEventListener("visibilitychange",()=>{G=null}),ut}function gP(n,t){const e=t==="village"?[[248,211,137]]:t==="sky"?[[245,213,144],[238,212,157],[234,209,148]]:null;if(!e)return null;const r=n.width,a=n.height,s=document.createElement("canvas");s.width=r,s.height=a;const i=s.getContext("2d"),o=n.getContext("2d").getImageData(0,0,r,a).data,c=i.createImageData(r,a);for(let f=0;f<o.length;f+=4){if(o[f+3]<150||t==="sky"&&f/(4*r)>a*.6)continue;let h=0;for(const[p,b,m]of e){const x=Math.max(Math.abs(o[f]-p),Math.abs(o[f+1]-b),Math.abs(o[f+2]-m));h=Math.max(h,1-Qt.smoothstep(x,3,18))}c.data[f]=255,c.data[f+1]=t==="sky"?222:198,c.data[f+2]=t==="sky"?159:112,c.data[f+3]=Math.round(h*o[f+3])}i.putImageData(c,0,0);const l=document.createElement("canvas");l.width=r,l.height=a;const u=l.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,r,a),u.filter=t==="sky"?"blur(9px)":"blur(5px)",u.globalAlpha=.54,u.drawImage(s,0,0),u.globalAlpha=1,u.filter="none",u.drawImage(s,0,0);const d=new Ae(l);return d.colorSpace=le,d.anisotropy=5,d}const Ea=Math.PI,ma={green:"#355751",snow:"#f7e8c7",gold:"#e3b573",paper:"#f4e6bd"},Hr=(n,t,e,r=1)=>{n.strokeStyle=e,n.lineWidth=r,n.stroke(new Path2D(t))},hn=(n,t,e)=>{n.fillStyle=e,n.fill(new Path2D(t))};function rr(n,t,e,r,a,s,i=0){n.fillStyle=s,n.beginPath(),n.ellipse(t,e,r,a,i,0,2*Ea),n.fill()}function il(n,t,e,r,a){hn(n,"M "+t+" "+(e-r)+" Q "+(t+.12*r)+" "+(e-.13*r)+" "+(t+.81*r)+" "+e+" Q "+(t+.13*r)+" "+(e+.1*r)+" "+t+" "+(e+r)+" Q "+(t-.09*r)+" "+(e+.12*r)+" "+(t-.8*r)+" "+e+" Q "+(t-.1*r)+" "+(e-.14*r)+" "+t+" "+(e-r),a)}function Pl(n,t,e,r,a,s){let i=a>>>0;const o=()=>(i=1664525*i+1013904223>>>0)/4294967296;for(let c=0;c<t;c++)s(o()*e,o()*r,o(),o())}function es(n,t,e){const r=document.createElement("canvas");r.width=n,r.height=t;const a=r.getContext("2d");return a.save(),a.lineJoin="round",a.lineCap="round",e(a,n,t),a.restore(),a.globalCompositeOperation="source-atop",Pl(a,n*t/105,n,t,8621,(s,i,o,c)=>{a.fillStyle=c>.52?"rgba(255,242,196,.18)":"rgba(62,49,29,.13)",a.fillRect(s,i,.5+o*1.6,1.2+o*2.2)}),r}function yo(n){const t=new Ae(n);return t.colorSpace=le,t.anisotropy=8,t}function Ia(n,t,e,r,a,s=!1){n.save(),n.translate(t,e),n.scale(r/100,r/100),hn(n,"M -2 1 L 1 -99 L 3 0 Z","#735d48");for(let i=1;i<=8;i++){const o=i/8,c=-100+86*o,l=o*23;for(const u of[-1,1])n.save(),n.scale(u,1),n.beginPath(),n.moveTo(0,c-20),n.bezierCurveTo(l*.28,c-14,l*.6,c-4,l,c-7),n.quadraticCurveTo(l*.86,c-4,l*.72,c-4),n.lineTo(l*.89,c-2),n.quadraticCurveTo(l*.45,c+2,l*.38,c+1),n.lineTo(l*.52,c+3),n.quadraticCurveTo(l*.22,c+4,0,c+3),n.fillStyle=a,n.fill(),s&&(n.beginPath(),n.moveTo(1,c-13),n.quadraticCurveTo(l*.42,c-5,l*.85,c-7),n.lineWidth=1.8,n.strokeStyle="#d7d9be",n.stroke()),n.restore()}n.restore()}function ol(n,t,e,r,a,s,i=!1){n.save(),n.translate(t,e),n.scale(r,r);const o=i?65:46;n.fillStyle=a,n.fillRect(-33,-o,65,o),hn(n,"M 29 -46 L 52 -58 L 52 -5 L 32 0 Z","#87634d"),n.fillStyle="#845e4d",n.fillRect(17,-o-28,8,19),n.fillStyle=ma.snow,n.fillRect(15,-o-29,12,4),hn(n,"M -43 "+(-o+2)+" L 0 "+(-o-35)+" L 43 "+(-o+2)+" L 35 "+(-o+6)+" L 0 "+(-o-23)+" L -37 "+(-o+6)+" Z",s),hn(n,"M -43 "+(-o+1)+" Q -31 "+(-o-12)+" 0 "+(-o-37)+" L 43 "+(-o+1)+" Q 31 "+(-o-1)+" 18 "+(-o-13)+" Q 14 "+(-o-10)+" 8 "+(-o-18)+" L -1 "+(-o-26)+" L -16 "+(-o-14)+" Q -23 "+(-o-8)+" -26 "+(-o-9)+" Q -34 "+(-o-1)+" -43 "+(-o+1),ma.snow),n.fillStyle="#6d4c3f",n.beginPath(),n.roundRect(-6,-21,12,23,[6,6,0,0]),n.fill();for(const c of[-20,18])n.fillStyle="#795a43",n.fillRect(c-6,-o+11,13,18),n.fillStyle="#f8d389",n.fillRect(c-4,-o+13,9,14),n.fillStyle="#906a47",n.fillRect(c-1,-o+12,1.5,15),n.fillRect(c-4,-o+19,9,1.5),n.fillStyle=ma.snow,n.fillRect(c-7,-o+27,15,3);for(let c=0;c<6;c++)n.fillStyle="#ae8765",n.fillRect((c%2?-27:7)+c,-5-c*3,5,1);i&&(n.fillStyle="#414e4c",n.beginPath(),n.arc(0,-o-7,7,0,2*Ea),n.fill(),Hr(n,"M 0 -76 L 0 -72 L 3 -70",ma.gold,1.3)),n.restore()}function HP(){return es(480,622,(n,t,e)=>{const r=n.createLinearGradient(0,0,t,e);r.addColorStop(0,"#481e2a"),r.addColorStop(.45,"#823b45"),r.addColorStop(1,"#502738"),n.fillStyle=r,n.fillRect(0,0,t,e);const a="#e7bf7c";n.strokeStyle=a,n.lineWidth=2,n.strokeRect(19,19,t-38,e-38),n.lineWidth=.9,n.strokeRect(27,27,t-54,e-54),n.save(),n.beginPath(),n.ellipse(240,280,157,162,0,0,2*Ea),n.clip();const s=n.createLinearGradient(0,120,0,420);s.addColorStop(0,"#1d3746"),s.addColorStop(1,"#799486"),n.fillStyle=s,n.fillRect(65,105,350,340),rr(n,281,201,40,40,"#e9c883"),Pl(n,115,375,315,740,(i,o,c)=>{c>.8?il(n,i+50,o+98,c*4+1,a):rr(n,i+50,o+90,1.2,1.2,"#dfd8aa")}),hn(n,"M 55 351 Q 159 272 258 314 Q 332 331 430 279 L 440 448 L 44 452 Z","#739389");for(let i=0;i<24;i++)Ia(n,65+i*16,349+9*Math.sin(i),35+18*Math.cos(i*3),"#42655f");hn(n,"M 52 388 Q 166 334 245 345 Q 340 352 425 317 L 435 452 L 43 452 Z",ma.snow),ol(n,245,364,.83,"#b96f52","#814641"),ol(n,302,351,.49,"#c4946b","#90645a",!0);for(const[i,o,c]of[[99,396,160],[126,415,103],[370,398,121],[386,393,152],[338,419,60]])Ia(n,i,o,c,ma.green,!0);hn(n,"M 222 374 Q 195 384 230 391 Q 260 398 195 414 Q 211 415 222 416 Q 287 400 250 389 Q 216 382 241 372 Z","#bdcbbc"),n.restore(),n.strokeStyle=a,n.lineWidth=3,n.beginPath(),n.ellipse(240,280,157,162,0,0,2*Ea),n.stroke();for(const i of[-1,1]){n.save(),n.translate(240,0),n.scale(i,1);for(let o=0;o<12;o++){const c=-.95+o*.165,l=169*Math.cos(c),u=278+173*Math.sin(c);rr(n,l,u,3,8,a,c+.58)}for(const o of[52,569])n.beginPath(),n.moveTo(185,o),n.bezierCurveTo(167,o-6,176,o-15,187,o-9),n.bezierCurveTo(198,o-4,194,o+9,207,o+12),n.stroke();n.restore()}n.fillStyle=a,n.textAlign="center",n.font="italic 24px Georgia",n.fillText("A pop-up tale",240,82),n.font="bold 46px Georgia",n.fillText("CHRISTMAS EVE",240,501),n.font="italic 23px Georgia",n.fillText("The Last Lantern",240,542),il(n,240,574,9,a)})}function E1(n){return es(480,605,(t,e,r)=>{t.fillStyle=ma.paper,t.fillRect(0,0,e,r),t.strokeStyle="#b4905b",t.lineWidth=1.6,t.strokeRect(14,16,e-28,r-32);const a=t.createLinearGradient(n<0?425:55,0,n<0?480:0,0);a.addColorStop(0,"rgba(115,79,52,0)"),a.addColorStop(1,"rgba(115,79,52,.22)"),t.fillStyle=a,t.fillRect(0,0,e,r),t.save(),t.beginPath(),t.rect(24,28,e-48,396),t.clip();const s=n<0?0:480;t.translate(-s,0);const i=t.createLinearGradient(0,20,0,420);i.addColorStop(0,"#638481"),i.addColorStop(1,"#d6d4b3"),t.fillStyle=i,t.fillRect(0,18,960,407),Pl(t,230,960,300,123,(c,l,u)=>{u>.8?il(t,c,l,4*u+1,"#f0d69c"):rr(t,c,l,u+1,u+1,"#faf1c8")});for(let c=0;c<57;c++)Ia(t,c*18,288+23*Math.sin(c*.19),48+22*Math.sin(c*2.07),"#78918a");hn(t,"M 0 294 Q 143 249 298 282 T 564 284 T 810 272 T 970 284 L 970 440 L -3 440 Z","#ced3b9");for(let c=0;c<20;c++)Ia(t,c*49,337+18*Math.cos(c*.48),45+25*Math.sin(c*1.8),ma.green);hn(t,"M -10 374 Q 104 313 303 345 Q 490 363 619 329 Q 747 311 984 351 L 985 449 L 0 442 Z","#ebdfbd");for(const[c,l,u,d]of[[140,352,.67,"#b9765c"],[207,350,.55,"#bf9b72"],[730,338,.6,"#aa6351"],[803,343,.49,"#c69a73"]])ol(t,c,l,u,d,"#86554d");for(const c of[34,65,292,695,903,936])Ia(t,c,382,81+24*Math.cos(c),ma.green,!0);t.restore(),t.textAlign="center",t.fillStyle="#805139",t.font="italic 25px Georgia",t.fillText(n<0?"Across the snow":"A light in the window",240,474),t.font="18px Georgia",(n<0?["Over the little sleeping town,","one lantern crossed the snow."]:["Santa found the open door","and left a parcel in its glow."]).forEach((c,l)=>t.fillText(c,240,508+l*27)),t.font="14px Georgia",t.fillText(n<0?"4":"5",240,576)})}function OP(){return es(720,392,(n,t,e)=>{const r="M 5 392 L 5 244 Q 8 199 50 187 Q 55 141 99 137 Q 121 96 164 98 Q 193 53 240 59 Q 278 20 326 33 Q 361 -13 399 33 Q 446 20 479 63 Q 526 51 555 96 Q 605 88 626 134 Q 669 134 677 176 Q 712 186 715 231 L 715 392 Z";n.save(),n.clip(new Path2D(r));const a=n.createLinearGradient(0,18,t*.75,e);a.addColorStop(0,"#224957"),a.addColorStop(1,"#668e8a"),n.fillStyle=a,n.fillRect(0,0,t,e),rr(n,471,101,34,34,"#f5d590"),n.save(),n.translate(471,101);for(let s=0;s<16;s++)n.rotate(Ea/8),Hr(n,"M 0 -43 L 0 -50","#ead194",1);n.restore(),Pl(n,190,t,e,835,(s,i,o,c)=>{o>.74?il(n,s,i,c*5+2,"#eed49d"):rr(n,s,i,c+1,c+1,"#cfdbc4")}),hn(n,"M -7 291 Q 87 237 180 263 T 357 260 Q 409 220 495 247 T 724 225 L 724 395 L -7 395 Z","#8ca89a");for(let s=0;s<49;s++)Ia(n,s*15+3,320+Math.sin(s*.28)*12,47+25*Math.sin(s*2.3),"#53736c");hn(n,"M 0 348 Q 170 282 365 326 T 720 295 L 722 395 L 0 395 Z","#c9d3b8"),n.restore(),Hr(n,r,"#d9be8b",4)})}function NP(){return es(740,262,(n,t,e)=>{hn(n,"M 0 204 Q 84 169 173 187 Q 253 208 348 185 T 571 180 Q 680 152 740 180 L 740 264 L 0 264 Z","#d8dfc8");for(const[r,a,s,i,o]of[[97,184,1.04,"#bf8970",!1],[188,188,.76,"#c79a77",!1],[364,174,1.34,"#d4b895",!0],[478,194,.99,"#bd7963",!1],[550,187,.81,"#c1a17e",!1]])ol(n,r,a,s,i,"#794d4d",o);for(const[r,a,s]of[[32,211,108],[67,206,75],[243,207,87],[288,183,140],[420,194,84],[634,189,93],[687,205,141],[719,213,101]])Ia(n,r,a,s,"#416b60",!0);hn(n,"M 0 225 Q 112 210 197 230 T 405 222 Q 504 194 616 216 T 746 201 L 745 269 L 0 269 Z","#f1e5c8");for(let r=0;r<16;r++){const a=25+r*44,s=231+5*Math.sin(r*2);Hr(n,"M "+a+" "+s+" q 6 -2 11 -1","#a9bbb0",1.6)}})}function zP(n){return es(230,254,(t,e,r)=>{hn(t,"M 1 239 Q 57 215 115 227 T 229 213 L 230 255 L 0 255 Z","#eee4c7");for(const[a,s,i]of n<0?[[35,242,219],[90,238,150],[144,245,93]]:[[178,244,200],[121,244,145],[77,247,95]])Ia(t,a,s,i,"#355a51",!0);for(let a=0;a<18;a++){const s=23+a*10,i=243+3*Math.sin(a);Hr(t,"M "+s+" "+i+" l 5 -1","#b1c4b3",1)}})}function XP(){return es(288,348,n=>{const t=(e,r)=>hn(n,e,r);t("M 119 246 Q 136 242 151 255 L 144 310 L 119 314 Q 113 300 119 246 Z","#735a49"),t("M 157 247 Q 175 245 182 258 L 192 310 L 167 317 L 152 275 Z","#6d5041"),t("M 116 301 Q 123 307 143 302 L 145 321 Q 120 331 91 327 Q 80 318 98 313 Z","#344345"),t("M 166 304 Q 177 309 188 301 L 195 313 Q 217 315 218 325 Q 199 330 168 325 Z","#344345"),t("M 130 148 Q 100 132 67 163 Q 54 186 45 225 Q 25 258 50 277 Q 79 295 114 279 L 141 208 Z","#8f8159"),t("M 63 166 L 55 147 L 73 151 L 82 136 L 87 158 L 96 159 L 94 171 Z","#b59c6d"),Hr(n,"M 58 174 Q 72 164 88 169 M 66 176 Q 57 204 63 217","#695d44",3),t("M 136 138 Q 108 142 98 164 Q 100 201 84 241 L 80 261 Q 128 281 203 260 Q 190 223 191 175 Q 180 146 156 142 Z","#a84642"),t("M 100 176 Q 89 196 80 208 Q 72 220 61 212 L 59 204 Q 68 193 78 173 Q 85 155 106 154 Z","#b75649"),t("M 60 198 Q 59 195 54 200 L 46 209 Q 40 221 54 224 Q 67 222 70 207 Z","#6c7860"),t("M 77 254 Q 132 275 201 251 L 205 263 Q 134 288 77 266 Z","#f3ddba"),t("M 96 203 Q 135 216 190 201 L 192 212 Q 141 228 94 214 Z","#574c40"),n.strokeStyle="#dab378",n.lineWidth=3,n.strokeRect(141,209,17,11),Hr(n,"M 116 232 Q 108 241 107 251 M 132 237 L 129 254 M 178 225 Q 181 233 181 242","#cb7561",2),rr(n,150,112,39,42,"#e8b58e"),rr(n,119,120,10,13,"#d99a7a"),t("M 111 122 Q 98 121 99 142 Q 90 161 102 163 Q 94 179 107 177 Q 102 188 113 186 Q 112 199 125 194 Q 130 206 142 194 Q 156 203 158 190 Q 177 196 175 183 Q 191 185 187 168 Q 197 160 187 143 Q 182 134 179 128 Q 176 142 166 143 Q 151 133 138 141 Q 120 152 111 122 Z","#e9d5b3"),t("M 130 141 Q 139 128 153 135 Q 160 130 171 134 Q 183 135 187 144 Q 176 148 159 142 Q 144 150 130 149 Z","#fff0d0"),Hr(n,"M 107 155 Q 108 170 118 170 M 123 173 Q 121 182 130 186 M 146 167 Q 140 178 143 184 M 170 155 Q 174 168 167 175","#c4b294",1.9),rr(n,153,127,9,6,"#d58c72"),rr(n,135,116,2.7,3.4,"#4d4940"),rr(n,168,114,2.4,3.2,"#4d4940"),rr(n,174,126,6,3,"#df9b80"),Hr(n,"M 129 111 Q 136 105 140 109 M 164 109 Q 168 105 173 108","#a88468",1.8),t("M 108 107 Q 100 83 81 83 Q 66 92 62 103 Q 58 74 78 54 Q 103 28 133 33 Q 170 35 182 82 L 181 95 Z","#a84742"),t("M 70 88 Q 82 57 113 49 Q 94 62 90 81 Z","#c86a56"),t("M 103 97 Q 134 77 183 83 Q 190 88 188 101 Q 141 96 111 117 Q 103 113 103 97 Z","#f6e4c3"),rr(n,60,103,11,13,"#ecdcbe");for(const[e,r]of[[116,103],[125,100],[137,96],[149,93],[164,91],[179,90]])Hr(n,"M "+e+" "+r+" l 3 -2","#cdbda3",1.25);Hr(n,"M 104 262 Q 144 272 185 260","#d0af92",1.3)})}function kP(){return es(128,175,n=>{hn(n,"M 32 153 Q 18 140 35 119 Q 52 100 72 72 L 94 81 Q 87 108 60 146 Q 47 165 32 153 Z","#aa4742"),hn(n,"M 69 72 L 84 52 L 104 66 L 95 85 Z","#f6e6c7"),hn(n,"M 80 57 Q 78 49 79 37 Q 80 26 86 31 L 88 43 Q 94 30 97 20 Q 99 16 102 18 Q 107 21 105 30 Q 112 21 115 28 Q 118 33 109 45 Q 109 56 99 65 Z","#687a62")})}function Or(n,t,e,r=0,a=0,s=0){const i=new L(t,e);return i.position.set(r,a,s),n.add(i),i}function kc(n,t,e,r,a,s,i,o){return Or(n,new Fa(t,e,r,2,.0018),a,s,i,o)}function mo(n,t,e){const r=new Ft;return r.setAttribute("position",new xt(e.flat(),3)),r.setAttribute("uv",new xt([0,1,1,1,0,0,1,0],2)),r.setIndex([0,2,1,1,2,3]),r.computeVertexNormals(),Or(n,r,new lt({map:t,roughness:.86,side:Bt}))}function Lc(n,t,e){const r=yo(n),a=new lt({map:r,roughness:.92,alphaTest:.43});t&&(a.emissiveMap=gP(n,t),a.emissive.setHex(16777215),a.emissiveIntensity=.83,e.push(a));const s=new lt({map:r,roughness:.97,alphaTest:.43,side:Dn,color:13681836});return{art:n,front:a,reverse:s}}const LP=new lt({color:14338473,roughness:.94,side:Bt});function bo(n,t,e,r,a,s,i=0,o=1){const c=(T,j)=>[(T-.5)*e,j*r,0],l=[...c(i,1),...c(o,1),...c(i,0),...c(o,0)],u=new Ft;u.setAttribute("position",new xt(l,3)),u.setAttribute("uv",new xt([i,1,o,1,i,0,o,0],2)),u.setIndex([0,2,1,1,2,3]),u.computeVertexNormals();const d=new vt;d.position.set(a,s,0),n.add(d),Or(d,u,t.front).castShadow=!0,Or(d,u,t.reverse,0,0,-48e-5);const f=t.art.getContext("2d").getImageData(0,0,t.art.width,t.art.height),h=f.width-1,p=f.height-1,b=(T,j)=>f.data[(Math.round(j*p)*f.width+Math.round(T*h))*4+3],m=[],x=(T,j)=>{const M=c(T[0],1-T[1]),W=c(j[0],1-j[1]),y=[M[0],M[1],-48e-5],w=[W[0],W[1],-48e-5];m.push(...M,...W,...y,...W,...w,...y)},P=Math.ceil(175*(o-i)),S=Math.ceil(175*f.height/f.width);for(let T=0;T<S;T++)for(let j=0;j<P;j++){const M=i+(o-i)*j/P,W=i+(o-i)*(j+1)/P,y=T/S,w=(T+1)/S,g=[[M,y],[W,y],[W,w],[M,w]],V=g.map(J=>b(...J)),q=[];for(let J=0;J<4;J++){const R=(J+1)%4,A=V[J],U=V[R];if(A>110==U>110)continue;const G=(110-A)/(U-A);q.push([Qt.lerp(g[J][0],g[R][0],G),Qt.lerp(g[J][1],g[R][1],G)])}q.length>=2&&x(q[0],q[1]),q.length===4&&x(q[2],q[3])}for(let T=0;T<P;T++){const j=i+(o-i)*T/P,M=i+(o-i)*(T+1)/P;b((M+j)*.5,1)>110&&x([M,1],[j,1]),b((M+j)*.5,0)>110&&x([j,0],[M,0])}const v=new Ft;return v.setAttribute("position",new xt(m,3)),v.computeVertexNormals(),Or(d,v,LP),d}const vo=.34,si=.035,aa=.005;function VP(n,t,e){const r=new vt;r.position.set(.015,t,-.085),r.rotation.y=.065,n.add(r);const a=new lt({color:6500666,roughness:.58}),s=new lt({color:14931118,roughness:.95}),i=new lt({color:13014614,roughness:.42,metalness:.55}),o=.263,c=.333,l=.004,u=o+.006,d=si-aa;kc(r,u,.01,c+.015,a,l+u/2,.005,0),kc(r,o-.006,.0192,c-.004,s,.006+(o-.006)/2,.02,0);const f=es(512,48,(dt,rt,K)=>{dt.fillStyle="#dcc9a5",dt.fillRect(0,0,rt,K);for(let pt=1;pt<K;pt+=2.8)dt.strokeStyle=pt%3<2?"#b59e7c":"#f8dfb5",dt.lineWidth=.6,dt.beginPath(),dt.moveTo(0,pt),dt.bezierCurveTo(140,pt-1.5,350,pt+1,512,pt-.1),dt.stroke()}),h=yo(f);mo(r,h,[[.008,.028,c/2-.0018],[o-.002,.028,c/2-.0018],[.008,.012,c/2-.0018],[o-.002,.012,c/2-.0018]]),mo(r,h,[[o+2e-4,.028,c/2-.003],[o+2e-4,.028,-c/2+.003],[o+2e-4,.012,c/2-.003],[o+2e-4,.012,-c/2+.003]]),mo(r,yo(E1(1)),[[.006,d,-c/2+.003],[o-.001,d,-c/2+.003],[.006,d,c/2-.003],[o-.001,d,c/2-.003]]);const p=new vt;p.position.y=si,r.add(p),kc(p,u,.01,c+.015,a,l+u/2,.03,0),kc(p,o-.006,.0194,c-.004,s,.006+(o-.006)/2,.015,0),mo(p,yo(HP()),[[.005,.0352,-c/2-.004],[o+.01,.0352,-c/2-.004],[.005,.0352,c/2+.004],[o+.01,.0352,c/2+.004]]),mo(p,yo(E1(-1)),[[o-.001,aa,-c/2+.003],[.006,aa,-c/2+.003],[o-.001,aa,c/2-.003],[.006,aa,c/2-.003]]);const b=new lt({color:12557682,roughness:.94,side:Bt}),m=new De(1,1),x=Or(r,m,b),P=m.attributes.position,S=[],v=a.clone();v.side=Bt;const T=i.clone();T.side=Bt;function j(dt,rt,K,pt){const D=new Ft,z=[];D.setAttribute("position",new xt(new Float32Array(102),3));for(let Mt=0;Mt<16;Mt++){const ht=Mt*2;z.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3)}D.setIndex(z),Or(r,D,K).frustumCulled=!1,S.push({geo:D,segments:16,z0:dt,z1:rt,raised:pt})}j(-c/2-.006,c/2+.006,v,0);for(const dt of[-.127,-.115,.115,.127])j(dt-.001,dt+.001,T,25e-5);const M=new Fe;M.moveTo(-.008,0),M.lineTo(.008,0),M.lineTo(.011,-.048),M.lineTo(.003,-.043),M.lineTo(-.005,-.051),M.closePath();const W=Or(r,new Ls(M),new lt({color:7879746,side:Bt}),.043,.018,c/2-.013);W.rotation.x=-Ea/2+.13;const y=new vt;r.add(y);const w=[],g=[];function V(dt,rt,K){const pt=new vt;return pt.matrixAutoUpdate=!1,y.add(pt),w.push({root:pt,side:dt,z:rt,separation:K}),pt}function q(dt,rt,K,pt,X,D){const z=Lc(dt,D,g);bo(V(-1,pt,X),z,rt,K,0,0,0,.5),bo(V(1,pt,X),z,rt,K,0,0,.5,1)}q(OP(),.444,.204,-.073,.00415,"sky"),q(NP(),.428,.138,-.022,.00303,"village");for(const dt of[-1,1]){const rt=Lc(zP(dt),null,g);bo(V(dt,.064,46e-5),rt,dt<0?.106:.1,dt<0?.118:.11,dt*.17,0)}const J=V(1,.021,.00196),R=new vt;R.position.set(.072,-.01,0),J.add(R);const A=Lc(XP(),null,g);bo(R,A,.146,.177,-.01,0);const U=new vt;U.position.set(.014,.079,8e-4),R.add(U);const G=Lc(kP(),null,g);bo(U,G,.062,.085,.014,-.015);const B=Or(R,new Et(.00115,10,6),i,.014,.079,84e-5);B.scale.z=.1;const ut=new lt({color:13943457,roughness:.95,side:Bt}),_=[];for(const[dt,rt,K,pt]of[[-1,-.073,.00415,[-.207,-.018]],[1,-.073,.00415,[.018,.207]],[-1,-.022,.00303,[-.188,-.023]],[1,-.022,.00303,[.023,.19]],[-1,.064,46e-5,[-.215,-.133]],[1,.064,46e-5,[.132,.215]],[1,.021,.00196,[.058,.092]]]){const X=new Ft;X.setAttribute("position",new xt(new Float32Array(12),3)),X.setIndex([0,1,2,2,1,3]),Or(y,X,ut).frustumCulled=!1,_.push({side:dt,z:rt,sep:K,interval:pt,geo:X})}const Q=new N,nt=new N,E=new N;let st=-1;function yt(dt,rt){if(dt<4e-5?dt=0:dt>.99996&&(dt=1),dt!==st){const pt=dt*Ea,X=pt/2,D=Math.cos(pt),z=Math.sin(pt),Mt=Math.cos(X),ht=Math.sin(X),Wt=Math.hypot(Mt,vo);nt.set(Mt*vo/Wt,ht*vo/Wt,Mt/Wt),p.rotation.z=pt;for(const{root:H,side:Y,z:it,separation:mt}of w){const ot=Y<0,Lt=aa-mt;Q.set(ot?-D:1,ot?-z:0,-Y*vo),E.crossVectors(Q,nt).normalize(),H.matrix.makeBasis(Q,nt,E),H.matrix.setPosition(ot?-z*Lt:0,si+(ot?D*Lt:-Lt),it),H.matrixWorldNeedsUpdate=!0}const wt=.006*D-aa*z,It=si+.006*z+aa*D;P.setXYZ(0,wt,It-25e-5,-c/2+.004),P.setXYZ(1,.006,d-25e-5,-c/2+.004),P.setXYZ(2,wt,It-25e-5,c/2-.004),P.setXYZ(3,.006,d-25e-5,c/2-.004),P.needsUpdate=!0,m.computeVertexNormals(),x.frustumCulled=!1;const Ot=.006*D-.0338*z,k=si+.006*z+.0338*D;for(const{segments:H,z0:Y,z1:it,raised:mt,geo:ot}of S){const Lt=ot.attributes.position;for(let Ht=0;Ht<=H;Ht++){const Nt=Ht/H,te=(.022*Mt+.001)*Math.sin(Ea*Nt)+mt,St=Qt.lerp(.006,Ot,Nt)-Mt*te,Vt=Math.max(25e-5,Qt.lerp(.0012,k,Nt)-ht*te)-mt*.15;Lt.setXYZ(2*Ht,St,Vt,Y),Lt.setXYZ(2*Ht+1,St,Vt,it)}Lt.needsUpdate=!0,ot.computeVertexNormals()}for(const{side:H,z:Y,sep:it,interval:mt,geo:ot}of _){const[Lt,Ht]=mt,Nt=ot.attributes.position;for(let te=0;te<4;te++){const St=te%2===0?Lt:Ht,Vt=aa-(te<2?it:22e-5),Yt=H<0?-D*St-z*Vt:St,$t=si+(H<0?-z*St+D*Vt:-Vt);Nt.setXYZ(te,Yt,$t,Y-vo*Math.abs(St)-(te<2?0:.005))}Nt.needsUpdate=!0,ot.computeVertexNormals()}st=dt}const K=Qt.smoothstep(dt,.64,1);U.rotation.z=Math.sin(rt*4.2)*.16*K}yt(1,0);const ft=new gn(16764794,0,1.2,2);return ft.position.set(0,.25,.1),r.add(ft),Or(r,new Gt(.48,.235,.34),new tn({visible:!1}),.018,.108,0),e(r,{type:"santabook",isTableProp:!0,label:"📖 点击打开 / 合上圣诞老人 3D 立体书！"}),{group:r,frontCoverPivot:p,popup:y,santaChar:R,santaArmR:U,light:ft,paperLightMaterials:g,pose:yt,open:!0,openProgress:1,storyIndex:0}}function qP(n,t,e){const{matMahogany:r,matDarkWood:a,matBrass:s}=t,i=new vt;i.position.set(2.4,.0255,1.12),i.scale.setScalar(.87),i.rotation.y=.45,n.add(i);const o=1.66,c=.88,l=.62,u=new Ne({map:r.map,color:8014381,roughness:.46,metalness:.04,clearcoat:.18,clearcoatRoughness:.38}),d=new L(new Fa(o,.055,c,3,.019),u);d.position.y=l,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const f=new L(new Fa(o-.06,.05,c-.06,2,.014),a);f.position.y=l-.048,i.add(f),[-.38,.38].forEach(W=>{const y=new L(new Et(.018,12,12),s);y.position.set(W,l-.052,c*.5-.02),i.add(y)});const h=new L(new Gt(o-.2,.032,c-.18),r);h.position.y=.19,h.receiveShadow=!0,i.add(h);const p=[new et(.022,0),new et(.036,.05),new et(.024,.13),new et(.046,.22),new et(.03,.34),new et(.044,.48),new et(.048,.59)],b=new Sn(p,16),m=o*.5-.12,x=c*.5-.11;[[-m,-x],[m,-x],[-m,x],[m,x]].forEach(([W,y])=>{const w=new L(b,r);w.position.set(W,0,y),w.castShadow=!0,i.add(w)});const P=new lt({map:f5(),color:11113076,roughness:.96,metalness:0}),S=new L(new Gt(o+.02,.008,.44),P);S.position.y=l+.031,S.receiveShadow=!0,i.add(S),[-1,1].forEach(W=>{const y=new L(new Gt(.01,.14,.44),P);y.position.set(W*(o*.5+.008),l-.04,0),i.add(y)});const v=l+.035,T=WP(i,v,e),j=VP(i,v,e),M=SP(i,v,e);return{tableGroup:i,carouselState:T,santaBookState:j,...M}}const Ka=Math.PI*2,xi=(n,t,e)=>new N(n,t,e);function up(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Ou(n){const t=up(n==="velour"?901:712),e=document.createElement("canvas");e.width=e.height=256;const r=e.getContext("2d");if(r.fillStyle=n==="weave"?"#c3bdb3":"#d4cfc3",r.fillRect(0,0,256,256),r.lineCap="round",n==="weave")for(let s=0;s<256;s+=3)r.fillStyle=s%2?"#dad4ca":"#aaa597",r.fillRect(s,0,1.2,256),r.fillStyle="rgba(255,253,241,.30)",r.fillRect(0,s,256,1.6);for(let s=0;s<5e3;s++){const i=t()*262-3,o=t()*266-5,c=1.5*Math.sin(i/256*Ka)*Math.cos(o/256*Ka),l=n==="weave"?2.4:3+t()*6,u=c+(t()-.5)*2,d=n==="velour"?.8:1.9;r.strokeStyle=t()>.48?"rgba(255,251,237,.44)":"rgba(66,49,34,.22)",r.lineWidth=.35+t()*.75,r.beginPath(),r.moveTo(i,o),r.quadraticCurveTo(i+u+d,o+l*.44,i+u,o+l),r.stroke()}const a=new Ae(e);return a.wrapS=a.wrapT=Xn,a.repeat.set(2,1.5),a.colorSpace=le,a.anisotropy=4,a}function GP(n){const t=Ou("mohair"),e=Ou("velour"),r=Ou("weave");function a(s,i,o=.7,c=.0015){return new Ne({color:s,map:i,bumpMap:i,bumpScale:c,roughness:.92,metalness:0,sheen:o,sheenColor:new At(s).lerp(new At(16767148),.29),sheenRoughness:.67})}return{honey:a(12354892,t),oat:a(14994602,t),biscuit:a(13477495,e),mane:a(9654825,t),maneLight:a(12024126,t),ginger:a(14396516,e),ivory:a(15260095,e),blush:a(12489604,r),rose:a(9380916,e,.9),forest:a(3233609,r),felt:a(4797995,r),rosewater:a(15644844,e,.45),roseThread:a(11168355,r,.3),sage:a(8627068,r),carrot:a(16097881,e),carrotThread:a(12678727,r,.25),cocoa:a(6639684,e,.12),softGlint:a(14007456,e,.18),thread:a(5191979,r,.23),linen:a(13807493,r,.3),glass:new Ne({color:2366230,roughness:.17,clearcoat:1,clearcoatRoughness:.09}),amber:new Ne({color:8409911,roughness:.28,clearcoat:.8}),glint:new tn({color:16769709}),brass:n,pile:new $x({vertexColors:!0,side:Bt})}}class bd{constructor(t,e,r){this.group=t,this.materials=e,this.random=up(r),this.batches=new Map,this.furVertices=[],this.furColors=[],this.furNormals=[]}put(t,e){this.batches.has(e)||this.batches.set(e,[]),this.batches.get(e).push(t)}shape(t,e,r,a=[0,0,0],s=0,i=0){const o=new Et(1,26,19),c=o.attributes.position;for(let u=0;u<c.count;u++){const d=c.getX(u),f=c.getY(u),h=c.getZ(u),p=Math.atan2(h,d),b=1-.014*Math.pow(Math.cos(p*2),18)*(1-f*f),m=1+.013*Math.sin(f*5+p*3)*(1-f*f);c.setXYZ(u,d*(1-s*f)*b*m+.018*(1-f*f)*f,f,h*(1-s*f*.64)*b*m)}o.computeVertexNormals(),o.scale(...r);const l=new xe().makeRotationFromEuler(new $n(...a));return l.setPosition(...e),o.applyMatrix4(l),this.put(o,t),i&&this.addPile(o,t.color,i,Math.min(.012,Math.max(...r)*.06)),o}wire(t,e,r,a=12){const s=new We(e.map(i=>xi(...i)));return this.put(new Ze(s,a,r,5,!1),t),s}seam(t,e=.0026,r=12){const a=new We(t.map(s=>xi(...s)));for(let s=0;s<r;s++){const i=a.getPointAt((s+.12)/r),o=a.getPointAt((s+.74)/r),c=o.clone().sub(i),l=new Zt(e,e,c.length(),5,1);l.applyQuaternion(new Qa().setFromUnitVectors(xi(0,1,0),c.normalize())),l.translate((i.x+o.x)/2,(i.y+o.y)/2,(i.z+o.z)/2),this.put(l,this.materials.linen)}}addPile(t,e,r,a){const s=this.random,i=t.attributes.position,o=t.attributes.normal,c=t.index,l=Math.floor(c.count/3);for(let u=0;u<r;u++){const d=Math.floor(s()*l)*3,f=c.getX(d),h=c.getX(d+1),p=c.getX(d+2);let b=s(),m=s();b+m>1&&(b=1-b,m=1-m);const x=new N().fromBufferAttribute(i,f).multiplyScalar(1-b-m).addScaledVector(new N().fromBufferAttribute(i,h),b).addScaledVector(new N().fromBufferAttribute(i,p),m),P=new N().fromBufferAttribute(o,f),S=xi(.3*Math.sin(18*x.x+x.y*7)+(s()-.5)*.6,-1,.25*Math.sin(x.y*9));S.addScaledVector(P,-P.dot(S)).normalize();const v=P.clone().cross(S).normalize().multiplyScalar(5e-4+s()*8e-4),T=a*(.45+s()*.65),j=x.clone().addScaledVector(P,-4e-4),M=x.clone().addScaledVector(P,T*.5).addScaledVector(S,T*.88),W=j.clone().sub(v),y=j.clone().add(v);this.furVertices.push(...W.toArray(),...y.toArray(),...M.toArray());const w=.52+s()*.3;for(const g of[.9,.9,1.03])this.furColors.push(e.r*g*w,e.g*g*w,e.b*g*w),this.furNormals.push(P.x,P.y,P.z)}}finish(){for(const[t,e]of this.batches){const r=tr(e),a=new L(r,t);a.castShadow=!0,a.receiveShadow=!0,this.group.add(a),e.forEach(s=>s.dispose())}if(this.furVertices.length){const t=new Ft;t.setAttribute("position",new xt(this.furVertices,3)),t.setAttribute("color",new xt(this.furColors,3)),t.setAttribute("normal",new xt(this.furNormals,3)),this.group.add(new L(t,this.materials.pile))}}}function dp(n,t,e,r,a){const s=n.materials;for(const i of[-1,1])n.shape(s.felt,[i*e,t,r-.005],[a*1.33,a*1.17,a*.57]),n.shape(s.amber,[i*e,t,r],[a,a,a*.8]),n.shape(s.glass,[i*e,t+.001,r+a*.47],[a*.75,a*.86,a*.51]),n.shape(s.glint,[i*e-a*.3,t+a*.32,r+a*.89],[a*.17,a*.17,a*.1])}function fp(n,t,e){const[r,a,s]=t,i=n.materials;n.shape(i.felt,t,[e,e*.66,e*.52],[0,0,.03],-.29);for(let o=-4;o<=4;o++){const c=o/5,l=Math.sqrt(1-c*c);n.wire(i.thread,[[r+c*e*.84,a+e*.37*l,s+e*.25*l],[r+c*e*.72,a,s+e*.53*l],[r+c*e*.6,a-e*.43*l,s+e*.33*l]],.0018,5)}}function vd(n,t,e,r,a,s=n.materials.thread){const[i,o,c]=t;n.materials,n.shape(r,t,[e,e*.85,e*1.43],[.14,0,i*.48],.1,180);const l=c+e*1.32;n.shape(a,[i,o-.012,l],[e*.76,e*.57,e*.22],[.12,0,0],.03);const u=[];for(let d=0;d<=12;d++){const f=Ka*d/12;u.push([i+Math.cos(f)*e*.605,o-.012+Math.sin(f)*e*.46,l+e*.132])}n.seam(u,.00175,13);for(const d of[-1,1])n.wire(s,[[i+d*e*.3,o+e*.55,c+e*.84],[i+d*e*.3,o+e*.43,c+e*1.15],[i+d*e*.28,o+e*.3,l]],.0021,5)}function RP(n,t,e,r,a){const s=n.materials;for(const i of[-1,1]){const o=new De(1,1,18,5),c=o.attributes.position;for(let l=0;l<c.count;l++){const u=c.getX(l)+.5,d=c.getY(l)*2,f=Math.sin(Math.PI*u);c.setXYZ(l,t+i*(.012+.145*f)*a,e+(.015+f*.025+d*(.012+f*.044))*a,r+(.033*Math.sin(Ka*u)-d*d*.015)*a)}o.computeVertexNormals(),s.rose.side=Bt,n.put(o,s.rose),n.shape(s.rose,[t+i*.04*a,e-.06*a,r+.006],[.025*a,.085*a,.012*a],[0,0,i*.39],-.1)}n.shape(s.rose,[t,e,r+.02*a],[.034*a,.03*a,.023*a])}function cl(n,t,e,r){const a=new vt,s=new vt;return a.name=t,a.position.set(...e),s.position.copy(a.position).negate(),a.add(s),n.group.add(a),{joint:a,parts:new bd(s,n.materials,r)}}function DP(n){const t=n.materials,e=[];n.shape(t.honey,[0,.355,-.015],[.294,.339,.246],[-.12,.02,-.06],.19,1650),n.shape(t.oat,[.007,.32,.16],[.196,.24,.092],[-.14,0,-.04],.17,520);for(const r of[-1,1]){vd(n,[r*.205,.108,.179],.119,t.honey,t.biscuit);const{joint:a,parts:s}=cl(n,"bear-shoulder",[r*.218,.521,.026],81+r);s.shape(t.honey,[r*.25,.39,.078],[.111,.185,.101],[-.58,r*.19,r*.43],.19,430),s.shape(t.oat,[r*.286,.26,.158],[.066,.056,.061],[-.42,0,r*.24],.04,95),s.finish(),e.push({joint:a,side:r}),n.shape(t.honey,[r*.199,.952,-.03],[.103,.102,.067],[-.17,0,-r*.14],.1,235),n.shape(t.biscuit,[r*.199,.956,.018],[.068,.064,.032],[-.14,0,-r*.16],.1,70)}n.shape(t.honey,[0,.762,.008],[.254,.247,.22],[-.03,0,-.04],.13,1400),n.shape(t.biscuit,[0,.706,.194],[.127,.089,.092],[0,0,-.035],.1,280),dp(n,.792,.087,.208,.032),fp(n,[0,.738,.276],.045);for(const r of[-1,1])n.wire(t.thread,[[0,.719,.284],[0,.693,.287],[r*.033,.681,.278],[r*.056,.69,.271]],.0036,9);return n.seam([[.003,.986,.092],[.005,.95,.154],[.004,.898,.195],[.002,.848,.218]],.0021,12),n.seam([[.005,.51,.225],[.006,.4,.25],[.006,.29,.251],[.009,.17,.23]],.0024,14),RP(n,.026,.551,.173,1),n.shape(t.brass,[.026,.502,.19],[.027,.03,.02]),r=>{const a=On(0,.9,r)*(1-On(1.12,1.92,r)),s=On(1.02,1.9,r)*(1-On(2.62,3.4,r));for(const{joint:i,side:o}of e)i.rotation.order="YXZ",i.rotation.z=o*(.89*a+.2*s),i.rotation.x=-.42*a-1.14*s,i.rotation.y=-o*.73*s}}function I1(n,t,e){const r=n.random,a=e?.141:.155,s=e?.236+.025*r():.295+.042*r(),i=e?.124:.035,o=e?.064:-.041,c=(r()-.4)*.25,l=.617,u=[],d=[],f=[],h=8,p=9;for(let x=0;x<=h;x++){const P=x/h,S=t+c*P+.055*Math.sin(P*Math.PI),v=a+(s-a)*P,T=(e?.038:.044)*(.015+.985*Math.sin(Math.PI*(.13+.87*P))**.64);for(let j=0;j<=p;j++){const M=Ka*j/p,W=T*Math.cos(M);if(u.push(v*Math.cos(S)-W*Math.sin(S),l+v*Math.sin(S)+W*Math.cos(S)-.038*P*P,i+(o-i)*P+T*.56*Math.sin(M)+.025*Math.sin(Math.PI*P)),d.push(j/p,x/h),x<h&&j<p){const y=x*(p+1)+j;f.push(y,y+1,y+p+1,y+1,y+p+2,y+p+1)}}}const b=new Ft;b.setIndex(f),b.setAttribute("position",new xt(u,3)),b.setAttribute("uv",new xt(d,2)),b.computeVertexNormals();const m=e&&r()>.3?n.materials.maneLight:n.materials.mane;m.side=Bt,n.put(b,m),n.addPile(b,m.color,36,.012)}function AP(n){let t=n;const e=t.materials;t.shape(e.ginger,[0,.264,0],[.202,.244,.171],[-.12,0,-.02],.21,1020),t.shape(e.oat,[0,.258,.148],[.131,.159,.042],[-.09,0,0],.16,300);for(const i of[-1,1])vd(t,[i*.139,.08,.164],.089,e.ginger,e.biscuit),t.shape(e.ginger,[i*.166,.25,.109],[.067,.134,.071],[-.36,0,i*.19],.13,280);t.wire(e.ginger,[[.143,.13,-.065],[.25,.073,-.114],[.3,.074,-.055],[.322,.116,.056]],.027,16),t.shape(e.mane,[.322,.127,.056],[.041,.059,.04],[0,0,-.24],-.1,130);const r=new fe(.138,.024,9,28);r.rotateX(Math.PI*.49),r.translate(0,.431,.01),t.put(r,e.forest);const a=cl(n,"lion-neck",[0,.457,.015],935);t=a.parts;const s=cl(t,"lion-mane",[0,.612,.025],1015);for(let i=0;i<28;i++)I1(s.parts,Ka*(i+(s.parts.random()-.5)*.26)/28,!1);for(let i=0;i<23;i++)I1(s.parts,Ka*(i+.43+(s.parts.random()-.5)*.22)/23,!0);s.parts.finish();for(const i of[-1,1])t.shape(e.ginger,[i*.157,.75,.08],[.058,.06,.038],[0,0,i*-.3],0,130),t.shape(e.biscuit,[i*.156,.756,.108],[.033,.038,.018]);t.shape(e.ginger,[0,.611,.088],[.177,.169,.138],[-.04,.04,-.06],.15,850);for(const i of[-1,1]){t.shape(e.oat,[i*.048,.57,.207],[.066,.057,.057],[0,0,i*.2],.06,150);for(const[o,c]of[[.044,.574],[.064,.575],[.052,.559]])t.shape(e.thread,[i*o,c,.261],[.0033,.0036,.0022])}dp(t,.642,.071,.207,.022),fp(t,[.002,.591,.253],.032);for(const i of[-1,1])t.wire(e.thread,[[0,.581,.26],[0,.555,.252],[i*.024,.545,.245],[i*.039,.55,.25]],.0028,8);return t.seam([[0,.775,.122],[.002,.75,.175],[.003,.707,.203],[.001,.672,.221]],.0021,10),t.finish(),i=>{const o=On(0,.52,i)*(1-On(2.7,3.4,i)),c=d=>On(d,d+.31,i)*(1-On(d+.35,d+.72,i)),l=c(.58)+.77*c(1.52);a.joint.rotation.x=-.15*o+.55*l,a.joint.rotation.y=.16*o,a.joint.rotation.z=-.1*o+.06*l;const u=On(.53,.85,i)*(1-On(2.5,3.35,i));s.joint.rotation.x=.145*u*Math.sin((i-.54)*7.1),s.joint.rotation.z=.085*u*Math.sin((i-.6)*8.4)}}function JP(n,t,e){const r=new vt;r.name="rabbit-ear",r.position.set(e*.105,.586,.011),n.add(r);const a=new bd(r,t,129+e),s=e<0?[[0,0,0],[-.038,.061,.001],[-.092,.057,.016],[-.126,.017,.036],[-.142,-.054,.052],[-.133,-.116,.062]]:[[0,0,0],[.045,.047,.012],[.091,.027,.038],[.111,-.047,.069],[.116,-.116,.094],[.108,-.175,.107]],i=new We(s.map(c=>xi(...c)));function o(c,l,u=0){const d=i.getTangentAt(c),f=d.clone().cross(xi(0,0,1)).normalize(),h=f.clone().cross(d).normalize(),p=.014+Math.pow(Math.sin(Math.PI*(.085+.915*c)),.48);return i.getPointAt(c).addScaledVector(f,.058*p*Math.cos(l)).addScaledVector(h,.028*p*Math.sin(l)+u).toArray()}for(const c of[!1,!0]){const l=[],u=[],d=[],f=c?12:20,h=30;for(let m=0;m<=h;m++)for(let x=0;x<=f;x++){const P=m/h,S=x/f,v=.03+.86*Math.pow(Math.sin(Math.PI*P),.35),T=c?Math.PI*.5+(S-.5)*1.95*v:S*Ka;if(l.push(...o(c?.1+P*.8:P,T,c?.0015:0)),u.push(S,P),m<h&&x<f){const j=m*(f+1)+x;d.push(j,j+f+1,j+1,j+1,j+f+1,j+f+2)}}const p=new Ft;p.setIndex(d),p.setAttribute("position",new xt(l,3)),p.setAttribute("uv",new xt(u,2)),p.computeVertexNormals();const b=c?t.rosewater:t.ivory;b.side=Bt,a.put(p,b)}return a.seam(Array.from({length:13},(c,l)=>o(.12+l*.063,.65,.0015)),.0013,16),a.finish(),{pivot:r,side:e}}function UP(n){const t=n.materials;n.shape(t.ivory,[.002,.216,-.012],[.192,.188,.154],[-.12,0,.04],.22,1100),n.shape(t.oat,[.147,.106,-.115],[.073,.071,.068],[.28,0,.07],.12,320);for(const u of[-1,1])vd(n,[u*.117,.063,.127],.079,t.ivory,t.rosewater,t.linen);n.shape(t.carrot,[-.038,.238,.166],[.051,.103,.045],[.22,-.02,.46],-.56,150);for(const[u,d,f]of[[-.025,.251,.212],[-.023,.219,.198],[-.001,.188,.199]])n.wire(t.carrotThread,[[u-.012,d+.001,f-.002],[u,d-.003,f],[u+.011,d+.001,f-.002]],.0016,6);for(const[u,d,f]of[[-.1,.346,.7],[-.083,.351,.16],[-.066,.344,-.53]])n.shape(t.sage,[u,d,.18],[.012,.034,.01],[.18,.25,f],-.18);n.shape(t.ivory,[-.13,.259,.122],[.052,.083,.056],[-.7,-.35,-.41],.1,220),n.shape(t.ivory,[-.089,.243,.181],[.049,.037,.042],[-.1,-.3,.33],.08,75);const e=cl(n,"rabbit-waving-paw",[.144,.33,.074],619);e.parts.shape(t.ivory,[.151,.241,.109],[.05,.079,.053],[-.61,.1,.3],.12,200),e.parts.shape(t.rosewater,[.164,.216,.161],[.026,.025,.013],[-.23,.13,.12],.04),e.parts.finish();const r=new fe(.119,.017,9,32);r.rotateX(Math.PI*.5),r.rotateZ(-.06),r.translate(0,.35,.016),n.put(r,t.sage);const a=t.ivory.clone();a.vertexColors=!0;const s=n.shape(a,[0,.485,.024],[.187,.151,.151],[.018,.02,-.042],.23,380),i=s.attributes.position,o=[],c=new At(15180702);for(let u=0;u<i.count;u++){const d=(Math.abs(i.getX(u))-.106)/.045,f=(i.getY(u)-.463)/.029,h=.83*Math.exp(-d*d-f*f)*On(.08,.129,i.getZ(u));o.push(1+(c.r-1)*h,1+(c.g-1)*h,1+(c.b-1)*h)}s.setAttribute("color",new xt(o,3));for(const u of[-1,1])n.shape(t.cocoa,[u*.068,.501,.161],[.012,.014,.009],[0,u*.3,0],.05),n.shape(t.softGlint,[u*.068-.002,.506,.168],[.0024,.0024,.0015]);n.shape(t.rosewater,[0,.471,.175],[.017,.0105,.01],[0,0,.045],-.34),n.wire(t.roseThread,[[0,.466,.183],[0,.459,.18],[0,.452,.177]],.0017,6);for(const u of[-1,1])n.wire(t.roseThread,[[0,.452,.177],[u*.009,.449,.176],[u*.019,.454,.174]],.0018,7);const l=[-1,1].map(u=>JP(n.group,t,u));return u=>{const d=On(.27,.94,u)*(1-On(2.47,3.3,u)),f=On(.86,1.18,u)*(1-On(2.35,2.66,u))*Math.sin((u-.91)*10.5);e.joint.rotation.order="ZXY",e.joint.rotation.z=2.34*d+.34*f,e.joint.rotation.x=-.14*d,e.joint.rotation.y=-.22*d;for(const{pivot:h,side:p}of l){const b=p<0?.11:0,m=On(.39+b,.8+b,u)*(1-On(2.49+b,3.23+b,u));h.rotation.z=p*m*(.14+.12*Math.sin((u-b)*7.3)),h.rotation.x=-m*.08*Math.cos((u-b)*6.4)}}}function On(n,t,e){const r=Math.max(0,Math.min(1,(e-n)/(t-n)));return r*r*(3-2*r)}function ZP(n,t,e){const r=GP(t);return[{make:DP,position:[3.28,.02,-.5],yaw:-.52,size:.88,name:"泰迪熊张开双臂，给你一个拥抱 🧸",label:"🧸 抱抱窗边的马海毛泰迪熊",heartColor:16750762},{make:AP,position:[-2.96,.025,1.57],yaw:.62,size:.66,name:"小狮子认真点点头，鬃毛也跟着晃了晃 🦁",label:"🦁 跟毛线鬃毛小狮子打招呼",heartColor:16764006},{make:UP,position:[-.49,.02,.49],yaw:.28,size:.74,name:"奶油兔抱紧小胡萝卜，向你挥挥爪 🐰",label:"🐰 和垂耳奶油兔挥挥爪",heartColor:16757452}].map(({make:s,position:i,yaw:o,size:c,name:l,label:u,heartColor:d},f)=>{const h=new vt;h.position.set(...i),h.rotation.y=o,h.scale.setScalar(c);const p=new bd(h,r,2704+f),b=s(p);p.finish(),n.add(h),e(h,{type:"plush",index:f,label:u});let m=-1,x=!1;return{group:h,size:c,name:l,heartColor:d,greet(){m<0?m=0:x=!0},animate(P){m<0||(m=Math.min(3.42,m+P),b(m),m>=3.42&&(m=x?0:-1,x=!1))}}})}function FP(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");t.fillStyle="#fff9f2",t.fillRect(0,0,256,256),t.fillStyle="#c81622";for(let r=-256;r<512;r+=64)t.beginPath(),t.moveTo(r,0),t.lineTo(r+28,0),t.lineTo(r+28+256,256),t.lineTo(r+256,256),t.closePath(),t.fill();t.fillStyle="#1d6b3c";for(let r=-216;r<512;r+=64)t.beginPath(),t.moveTo(r,0),t.lineTo(r+6,0),t.lineTo(r+6+256,256),t.lineTo(r+256,256),t.closePath(),t.fill();const e=new Ae(n);return e.wrapS=Xn,e.wrapT=Xn,e.repeat.set(6,1),e.colorSpace=le,e}function EP(n,t,e){const{matBrass:r,matDarkWood:a}=t,s=FP(),i=new Ne({map:s,roughness:.14,metalness:.04,clearcoat:1,clearcoatRoughness:.08}),o=new lt({color:12065316,roughness:.58}),c=new lt({color:1446159,roughness:.25}),l=new lt({color:16032426,roughness:.55}),u=new lt({color:16315370,roughness:.88}),d=[],f=(U=1)=>{const G=new vt,B=new We([new N(0,0,0),new N(0,.72*U,0),new N(.06*U,.9*U,0),new N(.2*U,.88*U,0),new N(.24*U,.71*U,0)]),ut=new L(new Ze(B,36,.042*U,14,!1),i);ut.castShadow=!0,G.add(ut);const _=new vt;return _.position.set(0,.54*U,.04*U),[-.065,.065].forEach(Q=>{const nt=new L(new fe(.045*U,.015*U,8,14),o);nt.position.x=Q*U,_.add(nt)}),_.add(new L(new Et(.025*U,8,8),o)),G.add(_),G};[{pos:[-.62,.02,-1.06],rot:[.14,.38,-.18],sc:1.05},{pos:[2.04,.02,-1.08],rot:[.16,-.45,.22],sc:.98},{pos:[-2.72,.02,.15],rot:[-.18,.72,.24],sc:.7}].forEach((U,G)=>{const B=f(U.sc);B.position.set(...U.pos),B.rotation.set(...U.rot),n.add(B),d.push({group:B,baseRotZ:U.rot[2],wobble:0}),e(B,{type:"candycane",index:G,label:"🍬 轻点经典超大薄荷拐杖糖"})});const h=new vt;h.position.set(-.2,.13,-1.25),n.add(h);const p=new Fe;p.moveTo(-.11,0),p.lineTo(.11,0),p.lineTo(.11,.14),p.absarc(0,.14,.11,0,Math.PI,!1),p.lineTo(-.11,0);const b=new L(new Ls(p),new tn({color:1839112}));b.position.z=.012,h.add(b);const m=new L(new Li(.085,16),new tn({color:16758866,transparent:!0,opacity:.42}));m.position.set(0,.11,.015),h.add(m);const x=new L(new fe(.115,.016,8,20,Math.PI),a);x.position.set(0,.14,.015),h.add(x);const P=new L(new _n(.02,.045,6,8),o);P.position.set(-.145,.15,.022),P.rotation.z=-.18,h.add(P);const S=new L(new Zt(.024,.024,.018,10),u);S.position.set(-.14,.182,.022),h.add(S);const v=new Fe;v.moveTo(0,0),v.lineTo(.11,.03),v.lineTo(.03,.09),v.closePath();const T=new L(new kn(v,{depth:.055,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004}),new lt({color:16041026,roughness:.52}));T.rotation.x=-Math.PI/2,T.position.set(.14,.005,.15),h.add(T);const j=new vt;j.position.set(0,.06,-.04),h.add(j);const M=new lt({color:10249784,roughness:.85}),W=new L(new Et(.052,14,14),M);W.scale.set(.95,1.12,1),j.add(W);const y=new L(new Et(.042,14,14),M);y.position.set(0,.062,.022),j.add(y),[-.038,.038].forEach(U=>{const G=new L(new Zt(.026,.026,.01,14),M);G.rotation.x=Math.PI/2,G.position.set(U,.095,.018),j.add(G);const B=new L(new Zt(.017,.017,.012,12),l);B.rotation.x=Math.PI/2,B.position.set(U,.095,.02),j.add(B)});const w=new L(new Et(.009,8,8),c);w.position.set(0,.058,.065),j.add(w);const g=new L(new En(.03,.06,10),o);g.position.set(0,.118,.02),g.rotation.z=-.22,j.add(g);const V=new L(new Et(.011,8,8),u);V.position.set(.012,.148,.02),j.add(V);const q=new L(new Gt(.46,.36,.36),new tn({visible:!1}));q.position.set(.02,.16,.1),h.add(q),e(h,{type:"mousehole",label:"🐭 敲敲墙角的小老鼠洞（猫和老鼠彩蛋！）"});const J=ZP(n,r,e),R=new gn(16763297,.59,2.5,2);R.position.set(3.16,1.45,.28),n.add(R);const A=new gn(16763804,.52,2.4,2);return A.position.set(-2.77,1.26,2.05),n.add(A),{candyCanes:d,mouseHoleState:{group:h,mouseChar:j,peekTimer:0},plushToys:J}}const z0=Math.PI*2;function IP(){const t=document.createElement("canvas");t.width=t.height=384;const e=t.getContext("2d"),r=e.createImageData(384,384);let a=20619;for(let i=0;i<384;i++)for(let o=0;o<384;o++){a=Math.imul(a,1664525)+1013904223>>>0;const c=o/384*z0,l=i/384*z0,u=Math.sin(5*l+1.4*Math.sin(c)+.4*Math.cos(2*c-l)),d=Math.pow(Math.max(0,Math.cos(7*l-2*c+1.5*Math.sin(2*c+l))),14),f=u*3.4+d*3+(a/4294967296-.5)*9,h=4*(i*384+o);r.data[h]=196+f,r.data[h+1]=174+f,r.data[h+2]=141+f,r.data[h+3]=255}e.putImageData(r,0,0);const s=new Ae(t);return s.wrapS=s.wrapT=Xn,s.colorSpace=le,new lt({map:s,color:12432553,roughness:.75,metalness:.015})}function X0(n,t,e){const r=tr(e),a=new L(r,t);return e.forEach(s=>s.dispose()),n.add(a),a}function CP(n,t,e){const r=[],a=[];function s(i,o,c,l,u,d,f){i.push(new Gt(u,d,f).translate(o,c,l))}for(const i of[-1,1]){const o=i*1.13;for(const[c,l,u,d]of[[.2,.14,.47,.089],[.293,.045,.43,.079],[1.55,.078,.45,.09],[1.63,.08,.49,.1],[1.72,.11,.52,.102]])s(r,o,c,.376,u,l,d);for(let c=-3;c<=3;c++){const l=new Zt(.015,.02,1.21,9);r.push(l.translate(o+c*.05,.923,.389))}s(r,i*.805,.805,.365,.05,1.32,.075)}s(r,0,1.433,.373,1.65,.064,.084);for(const[i,o,c,l,u]of[[3.28,1.976,.038,.428,.14],[3.32,2.052,.04,.451,.14],[3.43,2.22,.036,.463,.2],[3.24,1.918,.026,.412,.1]])s(r,0,o,l,i,c,u);for(let i=-17;i<=17;i++)s(r,i*.089,1.946,.438,.052,.054,.074);s(a,0,2.074,.507,3.28,.008,.012),X0(n,t,r).receiveShadow=!0,X0(n,e,a)}function YP(n,t){const e=[],r=new Et(1,9,6);for(const a of[-1,1]){for(let i=-17;i<=17;i++)e.push(r.clone().scale(.012,.01,.009).translate(i*.034,a*.787,.094));for(let i=-22;i<=22;i++)e.push(r.clone().scale(.01,.012,.009).translate(a*.611,i*.034,.094));const s=[[0,.918],[.073,.964],[.14,.958],[.187,.91],[.236,.895],[.283,.912],[.277,.94],[.246,.94]].map(([i,o])=>new N(i*a,o,.083));e.push(new Ze(new We(s),25,.012,8,!1));for(let i=0;i<5;i++){const o=.037+i*.033;e.push(r.clone().scale(.015,.062-i*.006,.012).rotateZ(-a*(.43+i*.12)).translate(o*a,.909+Math.sin(i*.9)*.018,.088))}}r.dispose(),X0(n,t,e)}function BP(n,t,e){const r=new Ne({map:e,roughness:.91,sheen:.55,sheenColor:10248020,sheenRoughness:.92}),a=new lt({color:15062199,roughness:.98}),s=[[0,-.105,.122,.079],[.002,-.15,.118,.072],[-.01,-.23,.116,.069],[-.033,-.37,.103,.064],[-.059,-.47,.096,.064],[-.064,-.53,.101,.065],[-.034,-.585,.136,.072],[.028,-.62,.161,.074],[.05,-.659,.137,.062],[.073,-.69,.081,.045],[.08,-.697,.003,.002]];function i(o,c){const l=[],u=[],d=[];for(let b=0;b<o.length;b++){const[m,x,P,S]=o[b];for(let v=0;v<=36;v++){const T=z0*v/36,j=.95+.05*Math.sin(3*T+b*.44+t*.3);l.push(m+Math.cos(T)*P*j,x+Math.sin(T+t)*.013,Math.sin(T)*S*j+.048),u.push(v/36,1-b/(o.length-1))}}for(let b=0;b<o.length-1;b++)for(let m=0;m<36;m++){const x=b*37+m;d.push(x,x+1,x+36+1,x+1,x+36+2,x+36+1)}const h=new Ft;h.setAttribute("position",new xt(l,3)),h.setAttribute("uv",new xt(u,2)),h.setIndex(d),h.computeVertexNormals();const p=new L(h,c);p.receiveShadow=!0,n.add(p)}i(s,r),i([[0,-.044,.094,.04],[0,-.036,.128,.082],[0,-.052,.139,.09],[-.001,-.14,.136,.087],[0,-.161,.131,.084],[0,-.163,.115,.077]],a)}function KP(n,t){const e=document.createElement("canvas");e.width=e.height=96;const r=e.getContext("2d"),a=48,s=r.createRadialGradient(a,a,0,a,a,a);s.addColorStop(0,"rgba(31,16,8,.60)"),s.addColorStop(.42,"rgba(31,16,8,.40)"),s.addColorStop(.7,"rgba(31,16,8,.15)"),s.addColorStop(1,"rgba(31,16,8,0)"),r.fillStyle=s,r.fillRect(0,0,96,96);const i=new Ae(e);i.colorSpace=le;const o=new tn({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}),c=[[-1.91,-.73,3.6,2.65],[.62,-.24,1.25,.92],[2.4,1.12,2.2,1.52],[-2.55,.96,1.76,.97],[-2.96,1.57,.64,.48],[-.67,.23,.47,.42],[3.28,-.5,.81,.67],[.75,-1.4,3.9,1.6]];for(const d of t)d.y||c.push([d.x,d.z,d.w*1.8,d.d*1.8]);const l=new ja(new De(1,1),o,c.length),u=new Re;c.forEach(([d,f,h,p],b)=>{u.position.set(d,.029+b*6e-5,f),u.rotation.x=-Math.PI/2,u.scale.set(h,p,1),u.updateMatrix(),l.setMatrixAt(b,u.matrix)}),l.renderOrder=-4,n.add(l)}function QP(n,t,e){const o=document.createElement("canvas");o.width=768,o.height=3*384;const c=o.getContext("2d"),l=["CAROLS","WINTER","POEMS","NOËL","BOTANY","LETTERS","STORIES","MUSIC"],u=["I","V","III","XII","II","IV","IX","VI"];let d=6316;function f(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}for(let S=0;S<3;S++)for(let v=0;v<8;v++){c.save(),c.translate(v*96,S*384);const T="#"+e[v].toString(16).padStart(6,"0");c.fillStyle=T,c.fillRect(0,0,96,384);const j=c.createLinearGradient(0,0,96,0);j.addColorStop(0,"rgba(14,8,4,.48)"),j.addColorStop(.15,"rgba(240,182,120,.08)"),j.addColorStop(.4,"rgba(240,182,120,0)"),j.addColorStop(.85,"rgba(14,8,4,.08)"),j.addColorStop(1,"rgba(12,7,3,.54)"),c.fillStyle=j,c.fillRect(0,0,96,384);for(let y=0;y<950;y++)c.fillStyle=y%4?"rgba(200,164,114,.064)":"rgba(15,8,3,.17)",c.fillRect(f()*96,f()*384,1+f()*3,1+f()*4);const M=70+S*12,W=331+v%3*4;for(const y of[18,M-14,M+78,W,366])c.fillStyle="rgba(11,7,4,.52)",c.fillRect(3,y+2,90,4),c.fillStyle="#a58657",c.fillRect(5,y,86,1.8),c.fillStyle="rgba(224,198,144,.4)",c.fillRect(5,y+5,86,1);c.fillStyle=["#4b3026","#3e3932","#483321"][S],c.fillRect(8,M,80,57),c.strokeStyle="#ae905c",c.lineWidth=1.4,c.strokeRect(9,M+1,78,55),c.textAlign="center",c.fillStyle="#e0c593",c.font="small-caps 12px Georgia",c.fillText(l[(v+S*3)%8],96/2,M+24,73),c.font="italic 10px Georgia",c.fillText(u[(v+S)%8],96/2,M+42);for(const y of[49,223,291]){c.save(),c.translate(96/2,y),c.strokeStyle="#b49865",c.lineWidth=1.4;for(const w of[-1,1])c.beginPath(),c.moveTo(0,8),c.quadraticCurveTo(w*14,4,w*11,-7),c.quadraticCurveTo(w*7,-4,w*8,0),c.stroke();c.beginPath(),c.moveTo(0,-8),c.lineTo(3,-2),c.lineTo(0,2),c.lineTo(-3,-2),c.closePath(),c.stroke(),c.restore()}c.restore()}const h=new Ae(o);h.colorSpace=le,h.anisotropy=4;const p=[],b=[],m=[];function x(S,v,T,j){const M=new At(T),W=new Float32Array(v.attributes.position.count*3);for(let y=0;y<v.attributes.position.count;y++)M.toArray(W,3*y);v.setAttribute("color",new Se(W,3)),S.push(v.applyMatrix4(j))}t.forEach((S,v)=>{const{w:T,h:j,d:M,x:W,y,z:w,lean:g,col:V}=S,q=new xe().makeRotationZ(g).setPosition(W,y,w);x(b,new Gt(T*.84,j*.968,M*.94),[12035473,10720379,12892064][v%3],q);for(const B of[-1,1]){const ut=new Gt(T*.085,j,M).translate(B*T*.462,0,0);x(p,ut,e[V],q)}const J=v%3,R=[],A=[],U=[];for(let B=0;B<=10;B++){const ut=B/10,_=(ut-.5)*Math.PI,Q=Math.sin(_)*T*.5,nt=M*.48+Math.cos(_)*T*.24;R.push(Q,-j*.5,nt,Q,j*.5,nt);const E=(V+(ut*.975+.0125))/8;A.push(E,1-(J+.996)/3,E,1-(J+.004)/3),B<10&&U.push(2*B,2*B+2,2*B+1,2*B+2,2*B+3,2*B+1)}const G=new Ft;G.setAttribute("position",new xt(R,3)),G.setAttribute("uv",new xt(A,2)),G.setIndex(U),G.computeVertexNormals(),m.push(G.applyMatrix4(q))});const P=[[m,new lt({map:h,roughness:.52,metalness:.085})],[p,new lt({vertexColors:!0,roughness:.63})],[b,new lt({vertexColors:!0,roughness:.95})]];for(const[S,v]of P){const T=tr(S);S.forEach(j=>j.dispose()),n.add(new L(T,v))}}function Nu(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _P(n){const t=Nu(1225),e=[],r=(Z,jt)=>{Z.traverse(gt=>{gt.isMesh&&(gt.userData.interact=jt,e.push(gt))})},a=o5(1.8,1.4),s=c5(),i=U5(s),o=l5(),c=new Zh,l=c.load(E5),u=c.load(I5);for(const Z of[l,u])Z.colorSpace=le,Z.anisotropy=8;const d=w1("#3d2115"),f=w1("#29150d"),h=d5(),p=new lt({map:d,roughness:.36,metalness:.08}),b=new lt({map:f,roughness:.44,metalness:.06}),m=new lt({color:14857564,roughness:.18,metalness:.92}),x=new lt({color:13935688,roughness:.24,metalness:.88}),P=new lt({color:1710361,roughness:.52,metalness:.78}),S=new lt({map:o.map,bumpMap:o.bumpMap,bumpScale:.028,roughnessMap:o.roughnessMap,roughness:.67,metalness:.025}),v=new L(new De(16,12),S);v.rotation.x=-Math.PI/2,v.position.set(0,0,1.5),v.receiveShadow=!0,n.add(v);const T=new L(new Gt(4.8,6,.2),i.wall);T.position.set(-1.6,3,-2.25),T.receiveShadow=!1,n.add(T);const j=new Fe;j.moveTo(-1.45,0),j.lineTo(1.35,0),j.lineTo(1.35,6),j.lineTo(-1.45,6),j.closePath();const M=new Ta,W=.85,y=.86,w=3.34;M.moveTo(-W,y),M.lineTo(W,y),M.lineTo(W,w),M.absarc(0,w,W,0,Math.PI,!1),M.lineTo(-W,y),j.holes.push(M);const g=new L(new kn(j,{depth:.24,bevelEnabled:!1}),i.wall);g.position.set(3.12,0,-2.28),g.receiveShadow=!1,n.add(g);const V=new L(new Gt(4.6,.92,.06),p);V.position.set(-1.65,.46,-2.12),n.add(V);const q=new L(new Gt(2.8,.84,.06),p);q.position.set(3.12,.42,-2.02),n.add(q),Pu(n,i,[{x:-2.31,y:3.06,z:-2.148,w:2.79,h:3.68,ear:.105}]);const J=new L(new Gt(8.6,.22,.24),b);J.position.set(.22,5.25,-2.06),n.add(J);const R=(Z,jt)=>{const gt=new vt;gt.position.set(Z,0,1.4),n.add(gt);const ne=new L(new De(7.6,5.8),i.wall);ne.rotation.y=jt>0?Math.PI/2:-Math.PI/2,ne.position.y=2.9,gt.add(ne),Pu(gt,i,[-2.47,0,2.47].map(Ie=>({x:jt*.003,y:3.04,z:Ie,w:2.24,h:3.68,turn:jt*Math.PI/2})));const ae=new L(new Gt(.08,.96,7.6),p);ae.position.set(jt*.04,.48,0),gt.add(ae);const se=new L(new Gt(.12,.07,7.6),b);se.position.set(jt*.05,.98,0),gt.add(se);const Pe=new L(new Gt(.11,.2,7.6),b);Pe.position.set(jt*.05,.1,0),gt.add(Pe);const Ve=new L(new Gt(.18,.22,7.6),b);if(Ve.position.set(jt*.08,5.25,0),gt.add(Ve),jt<0){const Ie=new vt;Ie.position.set(jt*.08,2.75,-.35),gt.add(Ie);const Cn=new L(new Zt(.085,.085,.03,16),m);Cn.rotation.z=Math.PI/2,Ie.add(Cn);const Tn=new L(new Zt(.012,.014,.22,8),m);Tn.rotation.z=Math.PI/2,Tn.position.set(jt*.11,-.02,0),Ie.add(Tn);const Mn=new L(new Zt(.055,.095,.16,16),new lt({color:16773324,emissive:16758866,emissiveIntensity:1.4,roughness:.4}));Mn.position.set(jt*.22,.08,0),Ie.add(Mn);const ga=new gn(16757868,.43,3.8,2);ga.position.set(jt*.35,.12,0),Ie.add(ga)}const Ee=new L(new Gt(.06,.92,.72),x);Ee.position.set(jt*.04,2.1,.85),gt.add(Ee);const Qe=new L(new Gt(.07,.78,.58),new lt({map:u,roughness:.45}));Qe.position.set(jt*.045,2.1,.85),gt.add(Qe)};R(-3.92,1),R(4.36,-1);const A=new L(new De(8.6,8.6),i.ceiling);A.rotation.x=Math.PI/2,A.position.set(.22,5.4,1.4),n.add(A);const U=new L(new Gt(8.4,.22,.08),b);U.position.set(.22,.11,-2.08),n.add(U);const G=new vt;G.position.set(.22,.013,1.98),n.add(G);const B=new L(new Gt(6.6,.025,3.45),new lt({map:l,roughness:.9,metalness:.02}));B.receiveShadow=!0,G.add(B);const ut=G.position.y+B.geometry.parameters.height/2;function _(Z,jt){const gt=Math.abs(Z-G.position.x),ne=Math.abs(jt-G.position.z);return gt<=3.3&&ne<=1.725?ut:gt<=3.38&&ne<=1.7?.015:0}const Q=new lt({color:14470064,roughness:.95});[-3.34,3.34].forEach(Z=>{const jt=new L(new Gt(.08,.012,3.4),Q);jt.position.set(Z,-.004,0),G.add(jt)});const nt=new vt;nt.position.set(.75,0,-1.62),n.add(nt);const E=IP(),st=new lt({map:a.map,bumpMap:a.bumpMap,bumpScale:.062,color:9404537,roughness:.92}),yt=new L(new Gt(.68,1.4,.72),E);yt.position.set(-1.12,.7,0),yt.castShadow=!1,yt.receiveShadow=!1,nt.add(yt);const ft=new L(new Gt(.68,1.4,.72),E);ft.position.set(1.12,.7,0),ft.castShadow=!1,ft.receiveShadow=!1,nt.add(ft);const dt=new L(new Gt(2.92,.68,.72),E);dt.position.set(0,1.74,0),dt.castShadow=!1,dt.receiveShadow=!1,nt.add(dt),[-1.44,1.44].forEach(Z=>{const jt=new L(new Gt(.16,2.02,.82),E);jt.position.set(Z,1.01,.02),nt.add(jt);const gt=new L(new Gt(.22,.1,.88),E);gt.position.set(Z,1.98,.03),nt.add(gt);const ne=new L(new Gt(.22,.16,.88),E);ne.position.set(Z,.08,.03),nt.add(ne)});const rt=new L(new Gt(1.62,1.48,.14),st);rt.position.set(0,.74,-.34),rt.receiveShadow=!0,nt.add(rt);const K=new L(new Gt(.14,1.48,.7),st);K.position.set(-.77,.74,-.02),K.rotation.y=.12,nt.add(K);const pt=new L(new Gt(.14,1.48,.7),st);pt.position.set(.77,.74,-.02),pt.rotation.y=-.12,nt.add(pt);const X=new L(new Gt(3.34,.13,1.18),new lt({map:E.map,color:6116167,roughness:.49}));X.position.set(0,.065,.25),X.receiveShadow=!0,nt.add(X);const D=new vt;D.position.set(1.24,.13,.56),nt.add(D);const z=new L(new Zt(.11,.13,.035,16),P);z.position.y=.018,D.add(z);const Mt=new L(new Zt(.012,.015,.72,10),P);Mt.position.y=.38,D.add(Mt);const ht=new L(new Et(.032,12,12),m);ht.position.y=.75,D.add(ht),[-.055,.055].forEach(Z=>{const jt=new L(new Zt(.006,.006,.58,6),P);jt.position.set(Z,.36,.02),D.add(jt);const gt=new L(new Zt(.014,.012,.08,10),m);gt.position.set(Z,.65,.02),D.add(gt)});const Wt=new L(new Gt(2.94,3.48,.68),i.chimney);Wt.position.set(0,3.84,-.02),Wt.receiveShadow=!1,nt.add(Wt),J5(Wt),Pu(nt,i,[{x:0,y:3.8,z:.321,w:2.65,h:2.83,ear:.14}]);const wt=new L(new Gt(3.22,.2,.86),b);wt.position.set(0,5.45,.02),nt.add(wt);const It=new L(new Gt(3.32,.16,.96),E);It.position.set(0,2.16,.09),It.castShadow=!1,It.receiveShadow=!0,nt.add(It);const Ot=new L(new Gt(3.14,.1,.86),E);Ot.position.set(0,2.04,.05),nt.add(Ot),[-1.24,1.24].forEach(Z=>{const jt=new L(new Gt(.18,.28,.26),E);jt.position.set(Z,1.88,.38),nt.add(jt)}),CP(nt,E,x);const k=new vt;k.position.set(0,.15,-.04),nt.add(k);for(let Z=-3;Z<=3;Z++){const jt=new L(new Gt(.028,.028,.44),P);jt.position.set(Z*.13,.08,0),k.add(jt)}const H=new L(new Gt(.95,.032,.032),P);H.position.set(0,.08,.21),k.add(H),[-.56,.56].forEach(Z=>{const jt=new L(new Zt(.022,.032,.48,12),P);jt.position.set(Z,.24,.28),k.add(jt);const gt=new L(new Et(.052,16,16),m);gt.position.set(Z,.5,.28),k.add(gt)});const Y=x5(),it=new L(new Et(.38,22,12),Y);it.scale.set(1.12,.24,.56),it.position.set(0,.21,-.06),nt.add(it);const mt=new Zt(.068,.082,.82,14);[{pos:[0,.28,-.05],rot:[.06,.18,Math.PI/2-.12]},{pos:[-.07,.34,-.1],rot:[-.1,-.35,Math.PI/2+.18]},{pos:[.09,.32,.01],rot:[.15,.42,Math.PI/2-.22]}].forEach(Z=>{const jt=new L(mt,Y);jt.position.set(...Z.pos),jt.rotation.set(...Z.rot),nt.add(jt)});const ot=[];[{pos:[0,.28,0],rotY:0,w:.92,h:1.05,seed:0},{pos:[-.14,.26,.06],rotY:.38,w:.72,h:.92,seed:3.1},{pos:[.15,.26,.04],rotY:-.42,w:.72,h:.92,seed:6.4},{pos:[0,.27,-.08],rotY:.14,w:.86,h:1.08,seed:9.7}].forEach(Z=>{const jt=p5(Z.seed);ot.push(jt);const gt=new De(Z.w,Z.h,8,12);gt.translate(0,Z.h*.5,0);const ne=new L(gt,jt);ne.position.set(...Z.pos),ne.rotation.y=Z.rotY,nt.add(ne)});const Lt=new L(new Gt(1.52,1.32,.6),new tn({visible:!1}));Lt.position.set(0,.76,.1),nt.add(Lt),r(Lt,{type:"fireplace",label:"🔥 拖拽上下或滑块调节壁炉火焰"});const Ht=85,Nt=new Float32Array(Ht*3),te=new Float32Array(Ht),St=new Float32Array(Ht),Vt=[];for(let Z=0;Z<Ht;Z++)Vt.push({x:(t()-.5)*.65,y:t()*1.15,z:(t()-.5)*.3,vy:.32+t()*.65,phase:t()*Math.PI*2}),te[Z]=.45+t()*.85,St[Z]=.8;const Yt=new Ft;Yt.setAttribute("position",new Se(Nt,3)),Yt.setAttribute("aScale",new Se(te,1)),Yt.setAttribute("aAlpha",new Se(St,1));const $t=new Va(Yt,co(16751672,4.5,!0));$t.position.set(0,.3,.02),nt.add($t);const Dt=new vt;Dt.position.set(0,3.59,.365),Dt.scale.setScalar(1.12),nt.add(Dt);const he=new L(new De(1.16,1.52),new lt({map:u,roughness:.42,metalness:.05}));he.position.z=.03,Dt.add(he);const ee=1.36,me=1.72,F=.095;[{size:[ee,F,.095],pos:[0,me/2-F/2,.04]},{size:[ee,F,.095],pos:[0,-me/2+F/2,.04]},{size:[F,me,.095],pos:[-ee/2+F/2,0,.04]},{size:[F,me,.095],pos:[ee/2-F/2,0,.04]},{size:[ee-.16,.032,.065],pos:[0,me/2-.105,.055]},{size:[ee-.16,.032,.065],pos:[0,-me/2+.105,.055]},{size:[.032,me-.16,.065],pos:[-ee/2+.105,0,.055]},{size:[.032,me-.16,.065],pos:[ee/2-.105,0,.055]}].forEach(Z=>{const jt=new L(new Gt(...Z.size),x);jt.position.set(...Z.pos),Dt.add(jt)}),YP(Dt,x);window.__PARLOUR_FP__={group:Dt,painting:he,frameMat:x,fireplace:nt};const zt=[];[-1.08,1.08].forEach((Z,jt)=>{const gt=new vt;gt.position.set(Z,2.24,.43),nt.add(gt);const ne=[new et(0,0),new et(.082,0),new et(.072,.025),new et(.028,.06),new et(.036,.11),new et(.02,.16),new et(.052,.21),new et(.032,.22)],ae=new L(new Sn(ne,20),m);gt.add(ae);const se=new L(new Zt(.024,.027,.34,16),new lt({color:16182486,roughness:.32}));se.position.y=.38,gt.add(se);const Pe=new L(new Zt(.003,.003,.025,6),new tn({color:1709328}));Pe.position.y=.56,gt.add(Pe);const Ve=b5();Ve.uniforms.uSeed.value=jt*4.7;const Ee=new L(new De(.11,.18),Ve);Ee.position.y=.64,gt.add(Ee);const Qe=Ee.clone();Qe.rotation.y=Math.PI/2,gt.add(Qe);const Ie=new gn(16757844,1.45,4.4,1.8);Ie.position.set(0,.68,.08),gt.add(Ie);const Cn=new tn({color:14212326,transparent:!0,opacity:0,depthWrite:!1}),Tn=new L(new Et(.045,10,10),Cn);Tn.position.set(0,.6,0),gt.add(Tn);const Mn=new L(new Zt(.14,.14,.78,8),new tn({visible:!1}));Mn.position.y=.4,gt.add(Mn),zt.push({group:gt,flameMat:Ve,light:Ie,lit:!0,smokeTimer:0,smokeMesh:Tn,smokeMat:Cn}),r(gt,{type:"candle",index:jt,label:"🕯️ 点击吹灭 / 重新点燃蜡烛"})});const at=new vt;at.position.set(.56,2.43,.42),nt.add(at);const bt=new L(new Zt(.19,.2,.14,28),p);bt.rotation.x=Math.PI/2,at.add(bt);const Rt=new L(new fe(.175,.018,12,30),m);Rt.position.z=.07,at.add(Rt);const qt=new L(new Li(.165,28),new lt({map:h.texture,roughness:.3}));qt.position.z=.072,at.add(qt);const ie=new L(new Gt(.42,.06,.18),p);ie.position.y=-.16,at.add(ie);const ye=new vt;ye.position.set(-.56,2.24,.44),nt.add(ye);const ln=new L(new Zt(.105,.13,.09,22),b);ln.position.y=.045,ye.add(ln);const we=new L(new fe(.11,.01,8,22),m);we.rotation.x=Math.PI/2,we.position.y=.088,ye.add(we);const In=new L(new En(.048,.12,10),new lt({color:2055222,roughness:.7}));In.position.set(0,.16,0),ye.add(In);const or=new L(new Zt(.095,.095,.025,18),new lt({color:16054271,roughness:.8}));or.position.y=.1,ye.add(or);const Ji=new L(new Et(.135,24,24),new Ne({color:14676735,roughness:.04,metalness:.05,transparent:!0,opacity:.36,clearcoat:1}));Ji.position.y=.21,ye.add(Ji);const rs=55,Yr=new Float32Array(rs*3),Vs=new Float32Array(rs),Ui=new Float32Array(rs),Zi=[];for(let Z=0;Z<rs;Z++)Zi.push({angle:t()*Math.PI*2,rad:t()*.1,y:(t()-.5)*.18,speed:1.4+t()*2.5}),Vs[Z]=.45+t()*.6,Ui[Z]=.9;const qr=new Ft;qr.setAttribute("position",new Se(Yr,3)),qr.setAttribute("aScale",new Se(Vs,1)),qr.setAttribute("aAlpha",new Se(Ui,1));const qs=new Va(qr,co(15660799,9,!0));qs.position.y=.21,ye.add(qs);const Gs={group:ye,swirlEnergy:.2,data:Zi,geo:qr,points:qs};r(ye,{type:"snowglobe",label:"🔮 摇晃圣诞水晶雪花球"}),N5(nt),[{x:-.82,w:.15,h:.17,d:.13,s:0},{x:-.18,w:.19,h:.15,d:.14,s:2},{x:.12,w:.14,h:.2,d:.13,s:1},{x:.84,w:.16,h:.16,d:.13,s:4}].forEach(Z=>{const jt=new L(new Gt(Z.w,Z.h,Z.d),new lt({map:mu(Z.s),roughness:.5}));jt.position.set(Z.x,2.24+Z.h*.5,.42),jt.rotation.y=(t()-.5)*.3,nt.add(jt)});const Fi=[];[{x:-1.05,height:2.12,scale:.91,angle:-.16},{x:-.48,height:2.08,scale:1.02,angle:.1},{x:.41,height:2.12,scale:.88,angle:-.1},{x:.99,height:2.1,scale:1.06,angle:.17}].forEach(({x:Z,height:jt,scale:gt,angle:ne},ae)=>{const se=new vt;se.position.set(Z,jt,.54),se.scale.setScalar(gt),nt.add(se);const Pe=new L(new fe(.025,.007,6,12),m);se.add(Pe),BP(se,ae,u5(ae));const Ve=new vt;Ve.position.set(0,-.05,.04),Ve.visible=!1,se.add(Ve);const Ee=[16730955,16765266,13204280,16770180],Qe=new L(ae===0?new fe(.045,.016,8,16,Math.PI*1.2):new ml(.055,0),new lt({color:Ee[ae],emissive:Ee[ae],emissiveIntensity:.45,roughness:.25,metalness:.5}));Ve.add(Qe),r(se,{type:"stocking",index:ae,label:"🧦 点击圣诞袜，让彩带从袜口飞出来"}),Fi.push({pivot:se,angle:ne,vel:0,restAngle:ne,treatGroup:Ve,treatTimer:0,ribbons:j8(se,ae)})});const mr=new vt;mr.position.set(-3.6,0,-.75),mr.rotation.y=Math.PI/2,mr.scale.set(.97,.85,.92),n.add(mr);const Jo=new L(new Gt(2.35,5.2,.08),b);Jo.position.set(0,2.6,-.25),mr.add(Jo);for(const[Z,jt,gt,ne]of[[2.47,.09,.63,5.18],[2.52,.045,.68,5.246],[2.47,.11,.63,.076]]){const ae=new L(new Gt(Z,jt,gt),p);ae.position.y=ne,mr.add(ae)}[-1.14,0,1.14].forEach(Z=>{const jt=new L(new Gt(.09,5.2,.56),p);jt.position.set(Z,2.6,0),mr.add(jt)});const Uo=[7215904,1718313,1977412,8145954,4924468,3032379,9200171,3874584],Zo=[],Fo=[.22,.96,1.72,2.48,3.24,4,4.76];Fo.forEach((Z,jt)=>{const gt=new L(new Gt(2.38,.075,.58),p);gt.position.set(0,Z,0),mr.add(gt),jt<Fo.length-1&&[-.56,.56].forEach(ne=>{let ae=ne-.46;for(;ae<ne+.42;){const se=.055+t()*.055,Pe=.38+t()*.22,Ve=.28+t()*.1,Ee=Math.floor(t()*Uo.length),Qe=t()>.85?(t()-.5)*.2:0,Ie=.04+(t()-.5)*.05;Zo.push({w:se,h:Pe,d:Ve,x:ae+se*.5,y:Z+.038+Pe*.5,z:Ie,lean:Qe,col:Ee}),ae+=se+.012+(t()>.82?.04:0)}})}),QP(mr,Zo,Uo);const An=new vt;An.position.set(3.12,0,-2.06),n.add(An);const O=v5(),I=new L(new De(2.6,4.1),O);I.position.set(0,2.55,-.68),An.add(I),C5(An);const{sleighGroup:$,animateSleigh:tt}=n8(An),C=260,Tt=new Float32Array(C*3),Xt=new Float32Array(C),Jt=new Float32Array(C),Ut=[];for(let Z=0;Z<C;Z++)Ut.push({x:(t()-.5)*2.2,y:.7+t()*3.8,z:-.18-t()*.35,vy:.35+t()*.55,vx:-.08+(t()-.5)*.2,phase:t()*Math.PI*2}),Xt[Z]=.55+t()*1,Jt[Z]=.55+t()*.45;const _t=new Ft;_t.setAttribute("position",new Se(Tt,3)),_t.setAttribute("aScale",new Se(Xt,1)),_t.setAttribute("aAlpha",new Se(Jt,1));const re=new Va(_t,co(14477551,2.8,!1));An.add(re),s8(An),l8(An),x8(An,m),m8(An,m);const Ct=new vt;Ct.position.set(.02,4.226,.055),An.add(Ct);const pe=new L(new Zt(.043,.043,.034,24),m);pe.rotation.x=Math.PI/2,pe.position.z=.015,Ct.add(pe);const je=new We([new N(0,0,.018),new N(0,.025,.094),new N(0,.018,.194),new N(0,-.042,.251)]),Ke=new L(new Ze(je,18,.013,8,!1),m);Ct.add(Ke);const Le=S8();Le.root.position.copy(je.getPoint(1)),Le.root.scale.setScalar(.88),Ct.add(Le.root),r(Le.root,{type:"bell",label:"轻点铜铃，听圣诞双铃应和"});const be=new gn(16768425,1.8,1.8,2);be.position.set(-.67,4.29,1.04),An.add(be);const Kt=new L(new Gt(1.8,3.3,.3),new tn({visible:!1}));Kt.position.set(0,2.5,.05),An.add(Kt),r(Kt,{type:"window",label:"❄️ 点击窗户切换雪景/极光 & 召唤圣诞雪橇"});const ve=new vt;ve.position.set(-1.91,0,-.73),ve.rotation.y=-.19,ve.scale.setScalar(1.04),n.add(ve);const Te=new L(new Zt(.11,.17,1.4,14),b);Te.position.y=.7,ve.add(Te);const yn=new L(new Zt(.65,1.48,.06,32),new lt({color:7477534,roughness:.92}));yn.position.y=.035,yn.receiveShadow=!0,ve.add(yn);const cr=.54,un=3.44;R5(ve,cr,un);const Ge=Nu(18091224),ze=[],wn=[],jn=[],sn=[],dn=[],Gr=[15357766,16499042,7784083,8169684,16768935].map(Z=>new At(Z)),Br=new kh({color:3750445}),Od=[];for(let Z=0;Z<13;Z++){const jt=Math.round(14-.8*Z);for(let gt=0;gt<jt;gt++){const ne=.055+Z*.066+(Ge()-.5)*.08,ae=(gt+Ge()*.72)/jt*Math.PI*2+Z*2.4,se=(Ge()-.48)*1.13,Pe=(Ge()-.48)*.158,Ve=.013+Ge()*.045,Ee=Ge()*Math.PI*2,Qe=.795+Ge()*.085,Ie=3+Math.floor(Ge()*6);let Cn;for(let Tn=0;Tn<Ie;Tn++){const Mn=(Tn+.2+.55*Ge())/(Ie-.04),ga=ae+se*Mn+.047*Math.sin(Mn*5+Ee),br=Qt.clamp(ne+Pe*Mn-Ve*Math.sin(Mn*Math.PI)+.014*(Ge()-.5),.052,.977),Ki=Math.min(1.059,Qe+.224*Math.sin(Math.PI*Mn)+.062*Math.cos(Mn*4.7+Ee)+.082*(Ge()-.5)),Qi=ya(br,ga)*Ki,_i=Math.cos(ga)*Qi,Rr=Math.sin(ga)*Qi,Ln=cr+br*un,fn=new N(_i,Ln,Rr);Cn&&Od.push(Cn,fn),Cn=fn,ze.push(_i,Ln-.008-Ge()*.015,Rr),wn.push(Ge()*Math.PI*2),jn.push(.59+.62*Ge()+.26*Ge()**3),sn.push(br);const os=Gr[(Tn+Z+gt)%Gr.length];dn.push(os.r,os.g,os.b)}}}ve.add(new Sx(new Ft().setFromPoints(Od),Br));for(let Z=0;Z<286;Z++){const jt=.075+.865*(1-Math.sqrt(Ge())),gt=-.66+4.47*((Z*.61803399+Ge()*.07)%1),ne=ya(jt,gt)*(.971+.078*Ge());ze.push(Math.cos(gt)*ne,cr+jt*un,Math.sin(gt)*ne),wn.push(Ge()*Math.PI*2),jn.push(.69+.51*Ge()+.22*Ge()**3),sn.push(jt);const ae=Gr[Z%Gr.length];dn.push(ae.r,ae.g,ae.b)}const Rs=Nu(12241908);for(let Z=0;Z<860;Z++){const jt=.035+.945*(1-Math.sqrt(Rs())),gt=Z*2.39996+Rs()*.71,ne=ya(jt,gt)*(.91+.2*Rs());ze.push(Math.cos(gt)*ne,cr+jt*un,Math.sin(gt)*ne),sn.push(jt),wn.push(Rs()*Math.PI*2),jn.push(.27+.24*Rs()+.14*Rs()**3);const ae=Gr[Z%Gr.length];dn.push(ae.r,ae.g,ae.b)}const Ds=new Ft;Ds.setAttribute("position",new xt(ze,3)),Ds.setAttribute("aPhase",new xt(wn,1)),Ds.setAttribute("aSize",new xt(jn,1)),Ds.setAttribute("aHeightNorm",new xt(sn,1)),Ds.setAttribute("aAltColor",new xt(dn,3));const jl=m5(),Nd=new Va(Ds,jl),zd=new Oe;Nd.onBeforeRender=Z=>{Z.getCurrentViewport(zd),jl.uniforms.uScreenHeight.value=zd.w},ve.add(Nd);const Wa=new vt;Wa.position.set(0,cr+un+.14,0),ve.add(Wa);const Xd=new lt({color:13673048,metalness:.78,roughness:.27}),as=new Fe;as.moveTo(0,.025),as.quadraticCurveTo(-.047,.08,-.029,.114),as.lineTo(0,.251),as.lineTo(.029,.114),as.quadraticCurveTo(.047,.08,0,.025);const As=new Ta;As.moveTo(0,.057),As.quadraticCurveTo(.027,.088,.017,.113),As.lineTo(0,.19),As.lineTo(-.017,.113),As.quadraticCurveTo(-.027,.088,0,.057),as.holes.push(As);const kd=new ja(new kn(as,{depth:.014,bevelEnabled:!0,bevelSegments:1,bevelThickness:.0026,bevelSize:.0024,curveSegments:8}),Xd,8),Eo=new Re;for(let Z=0;Z<8;Z++)Eo.rotation.z=Z*Math.PI/4,Eo.scale.set(Z%2?.82:1,Z%2?.71:1,1),Eo.updateMatrix(),kd.setMatrixAt(Z,Eo.matrix);Wa.add(kd);const Ld=new L(new fe(.053,.009,8,32),Xd);Ld.position.z=.022,Wa.add(Ld);const Vd=new lt({color:16771765,emissive:16763763,emissiveIntensity:1.4,roughness:.16,metalness:.23,flatShading:!0}),Tl=new L(new xl(.059,0),Vd);Tl.scale.z=.68,Tl.position.z=.024,Wa.add(Tl);const Ml=new gn(16765560,1.5,5.2,1.7);Ml.position.set(0,0,.2),Wa.add(Ml);const qd=new L(new Et(.32,10,10),new tn({visible:!1}));Wa.add(qd),r(qd,{type:"treestar",label:"⭐ 点击树顶星触发星光魔法雨"});const Wl=new L(new En(1.32,3.6,10),new tn({visible:!1}));Wl.position.y=2.25,ve.add(Wl),r(Wl,{type:"tree",label:"🎄 点击圣诞树切换璀璨灯光模式"});const Gd=[],Rd=[0,1,2,3,4,5].map(Z=>mu(Z)),Dd=[14068300,11016224,15918276,2123836,13183530,15254632],Ad=["愿这个圣诞夜，炉火温暖，心愿皆成真 ✨","拆开了一份好运！新的一年平安喜乐、万事胜意 🎄","圣诞老人偷偷把最可爱的礼物塞进了你的礼盒里 🎁","壁炉劈啪作响，窗外大雪纷飞，愿你永远被温柔包围 ❄️","收获一份满载童心的圣诞惊喜，今夜好梦连连 🌟","愿你永远保有拆开礼物那一刻的雀跃与光亮 ✨"],Jd=[{x:-2.06,z:1.77,w:.48,h:.4,d:.39,rot:.18,style:0,rib:0},{x:1.64,z:-.32,w:.45,h:.37,d:.38,rot:-.13,style:2,rib:1},{x:-1.42,z:1.96,w:.49,h:.42,d:.4,rot:.1,style:1,rib:0},{x:.16,z:.59,w:.44,h:.4,d:.36,rot:-.19,style:4,rib:1},{x:-.67,z:.88,w:.26,h:.28,d:.27,rot:-.21,style:3,rib:5},{x:-.73,z:1.41,w:.36,h:.28,d:.33,rot:.23,style:5,rib:2},{x:-1.64,z:1.33,w:.37,h:.24,d:.31,rot:-.23,style:2,rib:3},{x:-.18,z:.15,w:.29,h:.29,d:.28,rot:-.38,style:3,rib:0},{x:-.28,z:.91,w:.26,h:.2,d:.26,rot:.13,style:5,rib:0},{x:-1.1,z:.79,w:.35,h:.22,d:.3,rot:-.32,style:0,rib:2},{x:-1.17,z:1.42,w:.32,h:.18,d:.26,rot:.19,style:4,rib:4},{x:2.8,z:-.89,w:.44,h:.43,d:.38,rot:-.25,style:5,rib:0},{x:2.17,z:-.47,w:.34,h:.28,d:.29,rot:.2,style:2,rib:0},{x:2.64,z:-.26,w:.29,h:.24,d:.32,rot:.14,style:1,rib:2},{x:3.57,z:.31,w:.34,h:.35,d:.31,rot:-.16,style:0,rib:5},{x:3.58,z:.83,w:.38,h:.27,d:.32,rot:.24,style:4,rib:1},{x:3.24,z:1.46,w:.33,h:.22,d:.27,rot:.31,style:3,rib:2},{x:1.57,z:.48,w:.3,h:.17,d:.22,rot:-.2,style:2,rib:1}];KP(n,Jd),Jd.forEach((Z,jt)=>{const gt=new vt,ne=Math.cos(Z.rot),ae=Math.sin(Z.rot);let se=_(Z.x,Z.z);for(const Ln of[-Z.w/2,Z.w/2])for(const fn of[-Z.d/2,Z.d/2])se=Math.max(se,_(Z.x+Ln*ne+fn*ae,Z.z-Ln*ae+fn*ne));const Pe=ve.position.x-Z.x,Ve=ve.position.z-Z.z,Ee=Math.hypot(Math.max(0,Math.abs(ne*Pe-ae*Ve)-Z.w/2),Math.max(0,Math.abs(ae*Pe+ne*Ve)-Z.d/2))/ve.scale.x,Qe=yn.geometry.parameters;if(Ee<Qe.radiusBottom){const Ln=Math.min(1,(Qe.radiusBottom-Ee)/(Qe.radiusBottom-Qe.radiusTop)),fn=ve.scale.y*(yn.position.y+Qe.height*(Ln-.5));se=Math.max(se,ve.position.y+fn+3e-4)}gt.position.set(Z.x,se,Z.z),gt.rotation.y=Z.rot,n.add(gt);const Ie=new lt({map:Rd[Z.style%Rd.length],roughness:Z.style===4?.28:.56,metalness:Z.style===4?.5:.08}),Cn=new lt({color:Dd[(Z.rib??Z.style)%Dd.length],roughness:.28,metalness:.44}),Tn=new Gt(Z.w,Z.h*.84,Z.d);Tn.setIndex([...Tn.index.array].filter((Ln,fn)=>fn<12||fn>=18)),Tn.clearGroups(),Ie.side=Bt;const Mn=new L(Tn,Ie);Mn.position.y=Z.h*.42,Mn.castShadow=!0,Mn.receiveShadow=!0,gt.add(Mn);const ga=new De(.055,Z.h*.84);for(let Ln=0;Ln<4;Ln++){const fn=Ln*Math.PI/2,os=new L(ga,Cn);os.rotation.y=fn,os.position.set(Math.sin(fn)*(Z.w/2+.001),Z.h*.42,Math.cos(fn)*(Z.d/2+.001)),gt.add(os)}const br=new vt;br.position.set(0,Z.h*.84,-Z.d*.5),gt.add(br);const Ki=new L(new Gt(Z.w+.03,Z.h*.2,Z.d+.03),Ie);Ki.position.set(0,Z.h*.09,Z.d*.5),Ki.castShadow=!0,br.add(Ki);const Qi=new L(new Gt(Z.w+.04,Z.h*.21,.058),Cn);Qi.position.set(0,Z.h*.09,Z.d*.5),br.add(Qi);const _i=new L(new Gt(.058,Z.h*.21,Z.d+.04),Cn);_i.position.set(0,Z.h*.09,Z.d*.5),br.add(_i);for(let Ln=0;Ln<4;Ln++){const fn=new L(new fe(.055,.018,8,16),Cn);fn.position.set(0,Z.h*.23,Z.d*.5),fn.rotation.y=Ln*Math.PI/2+Math.PI/4,fn.rotation.x=.5,br.add(fn)}const Rr=E8(jt);Rr.group.position.set(0,Z.h*.3,0),Rr.group.scale.setScalar(.01),Rr.group.visible=!1,gt.add(Rr.group),Gd.push({group:gt,starlight:M8(gt,Z.w,Z.h,Z.d,jt),lidGroup:br,toyGroup:Rr.group,toyName:Rr.name,toyColor:Rr.color,boxHeight:Z.h,halfWidth:Z.w/2,baseY:se,toyTravel:0,open:!1,openProgress:0,jumpTime:0,wiggle:0,blessing:Ad[jt%Ad.length]}),r(gt,{type:"gift",index:jt,label:"🎁 点击拆开礼盒，看看什么礼物跳出来！"})});const ss=new vt;ss.position.set(.62,.028,-.24),ss.rotation.y=.055,n.add(ss);const gl=new Sn([[0,.013],[.32,.005],[.434,.015],[.478,.031],[.49,.057],[.482,.079],[.458,.092],[.407,.113],[.34,.127],[.2,.119],[0,.108]].map(([Z,jt])=>new et(Z,jt)),80),Ei=gl.attributes.position;for(let Z=0;Z<Ei.count;Z++){const jt=Ei.getX(Z),gt=Ei.getZ(Z),ne=Math.hypot(jt,gt),ae=Math.atan2(gt,jt),se=1+.014*Math.sin(ae*19+.4*Math.sin(ae*4))*Qt.smoothstep(ne,.31,.48);Ei.setXYZ(Z,jt*se,Ei.getY(Z),gt*se)}gl.computeVertexNormals();const Hl=new L(gl,new Ne({color:7877434,roughness:.96,sheen:.4,sheenColor:12284272,sheenRoughness:.82}));Hl.scale.set(1.12,1,.83),Hl.receiveShadow=!0,ss.add(Hl);const Io=new L(new fe(.49,.0065,6,80),new lt({color:11107425,roughness:.85}));Io.rotation.x=Math.PI/2,Io.scale.set(1.12,.83,1),Io.position.y=.056,ss.add(Io);const Rp=T5(ss);r(ss,{type:"cat",label:"🐱 摸摸炉边打盹的虎斑猫"});const Je=new vt;Je.position.set(-2.55,.027,.96),Je.rotation.order="YXZ",Je.rotation.y=Math.PI*.625,Je.scale.setScalar(.96),n.add(Je);const Ol=new lt({map:mu(0),color:12954013,roughness:.98}),Dp=new lt({color:15787215,roughness:.92}),Ud=[];[-.3,.3].forEach(Z=>{const jt=new We([new N(Z,.15,-.78),new N(Z,.025,-.05),new N(Z,.15,.72)]),gt=new Ze(jt,22,.025,10,!1);Je.add(new L(gt,p));const ne=gt.attributes.position;for(let Pe=0;Pe<ne.count;Pe++)Ud.push(new N().fromBufferAttribute(ne,Pe));const ae=new We([new N(Z,.98,-.68),new N(Z,.56,-.26),new N(Z,.38,.08),new N(Z,.46,.48),new N(Z,.36,.74)]);Je.add(new L(new Ze(ae,26,.026,10,!1),p));const se=new We([new N(Z,.72,-.44),new N(Z,.65,-.05),new N(Z,.58,.28)]);Je.add(new L(new Ze(se,14,.022,8,!1),p)),[[-.48,.08,.62],[-.08,.03,.42],[.44,.08,.44]].forEach(([Pe,Ve,Ee])=>{const Qe=Ee-Ve,Ie=new L(new Zt(.02,.022,Qe,8),p);Ie.position.set(Z,Ve+Qe*.5,Pe),Je.add(Ie)})});const Co=new L(new Fa(.56,.085,.66,3,.039),Ol);Co.position.set(0,.74,-.44),Co.rotation.x=.72,Co.castShadow=!0,Je.add(Co);const Yo=new L(new Fa(.56,.09,.52,3,.04),Ol);Yo.position.set(0,.43,.02),Yo.rotation.x=-.14,Yo.castShadow=!0,Je.add(Yo);const Bo=new L(new Fa(.56,.08,.44,3,.037),Ol);Bo.position.set(0,.43,.48),Bo.rotation.x=.22,Bo.castShadow=!0,Je.add(Bo);const Nl=new L(new Zt(.072,.072,.48,16),Dp);Nl.rotation.z=Math.PI/2,Nl.position.set(0,.93,-.58),Je.add(Nl),A5(Je);const Ap=O5(Je,b),Zd=new L(new Gt(.82,1.12,1.55),new tn({visible:!1}));Zd.position.set(0,.58,0),Je.add(Zd);const Fd=new gn(16763802,.52,3,2);Fd.position.set(-2.25,1.55,1.68),n.add(Fd);const Ed=Math.cos(Je.rotation.y),Id=Math.sin(Je.rotation.y);function Cd(Z){Je.rotation.x=Z;const jt=Math.cos(Z),gt=Math.sin(Z),ne=Je.scale.x;let ae=-1/0;for(const se of Ud){const Pe=(se.y*jt-se.z*gt)*ne,Ve=(se.y*gt+se.z*jt)*ne,Ee=Je.position.x+se.x*ne*Ed+Ve*Id,Qe=Je.position.z-se.x*ne*Id+Ve*Ed;ae=Math.max(ae,_(Ee,Qe)-Pe)}Je.position.y=ae}const Jp={pivot:Je,subject:Ap,rockAt:Cd,angle:0,vel:.18};Cd(0),r(Je,{type:"rocker",label:"⛄ 轻推圣诞树前躺椅上的小雪人"});const Up=qP(n,{matMahogany:p,matDarkWood:b,matBrass:m},r),Zp=EP(n,{matDarkWood:b,matBrass:m},r),Ii=260,Yd=new Float32Array(Ii*3),Ko=new Float32Array(Ii),zl=new Float32Array(Ii),Xl=[];for(let Z=0;Z<Ii;Z++)Xl.push({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1}),Yd[Z*3+1]=-10,Ko[Z]=1,zl[Z]=0;const Ci=new Ft;Ci.setAttribute("position",new Se(Yd,3)),Ci.setAttribute("aScale",new Se(Ko,1)),Ci.setAttribute("aAlpha",new Se(zl,1));const Bd=co(16768128,22,!0);n.add(new Va(Ci,Bd));function Fp(Z,jt=42,gt=16768128,ne=1.35){Bd.uniforms.uColor.value.setHex(gt);let ae=0;for(let se=0;se<Ii&&ae<jt;se++){const Pe=Xl[se];if(!Pe.active){Pe.active=!0,Pe.x=Z.x+(Math.random()-.5)*.22,Pe.y=Z.y+(Math.random()-.5)*.22,Pe.z=Z.z+(Math.random()-.5)*.22;const Ve=Math.random()*Math.PI*2,Ee=(.32+Math.random()*1.05)*ne;Pe.vx=Math.cos(Ve)*Ee,Pe.vy=.65+Math.random()*1.4,Pe.vz=Math.sin(Ve)*Ee,Pe.life=0,Pe.maxLife=1.1+Math.random()*1.1,Ko[se]=.6+Math.random()*1.05,ae++}}}const Qo=85,Ep=new Float32Array(Qo*3),Kd=new Float32Array(Qo),Qd=new Float32Array(Qo),_d=[];for(let Z=0;Z<Qo;Z++)_d.push({x:(t()-.5)*8.5,y:.4+t()*4.4,z:-1.4+t()*4.5,phase:t()*Math.PI*2,spd:.15+t()*.3}),Kd[Z]=.45+t()*.6,Qd[Z]=.2+t()*.28;const Yi=new Ft;Yi.setAttribute("position",new Se(Ep,3)),Yi.setAttribute("aScale",new Se(Kd,1)),Yi.setAttribute("aAlpha",new Se(Qd,1)),n.add(new Va(Yi,co(16768936,4.2,!0))),n.add(new sm(9084590,5716267,.12));const is=new gn(16743718,8.2,13.8,1.55);is.position.set(.75,.78,-.88),is.castShadow=!0,is.shadow.mapSize.set(1024,1024),is.shadow.bias=-6e-4,is.shadow.normalBias=.045,n.add(is);const kl=new gn(16759928,4.8,4.2,1.7);kl.position.set(.75,.68,-1.68),n.add(kl);const Ll=new gn(16760405,3.4,8.8,1.7);Ll.position.set(-1.75,2.15,.55),n.add(Ll);const Bi=new id(9875928,.88,7.5,Math.PI/3.6,.86,1.8);Bi.position.set(3.85,3.35,-2.55),Bi.target.position.set(2.35,.2,1.25),n.add(Bi),n.add(Bi.target);const $d=new gn(16758381,.34,3.5,2);$d.position.set(.75,3.55,-.35),n.add($d);const tf=new gn(16760974,.42,3.2,2);tf.position.set(2.5,1.78,1.67),n.add(tf);const ef=new gn(16760197,.2,3.1,2);ef.position.set(-2.68,2.5,-.2),n.add(ef);const nf=new gn(15121300,.23,3.8,2);nf.position.set(3.85,2.6,-.2),n.add(nf);const Ip=[],rf=j1(16748082,.16),Vl=new L(new De(3.4,2.6),rf);Vl.rotation.x=-Math.PI/2,Vl.position.set(.75,.042,-.05),n.add(Vl);const af=[];[-1.08,1.08].forEach(Z=>{const jt=j1(16763758,.14),gt=new L(new De(.48,.48),jt);gt.position.set(Z,2.86,.435),nt.add(gt),af.push(jt)});const Cp=[],sf=new Ft;return sf.setAttribute("position",new Se(new Float32Array(0),3)),{setWallPalette:i.setPalette,solsticeBell:Le,interactables:e,fireMats:ot,emberBedMat:Y,emberData:Vt,emberGeo:Yt,fireMainLight:is,fireInnerLight:kl,treeGroup:ve,treeLightsMat:jl,treeGlowLight:Ll,starGroup:Wa,starMat:Vd,starLight:Ml,candles:zt,clockFace:h,stockings:Fi,giftBoxes:Gd,snowGlobeState:Gs,catState:Rp,rockerState:Jp,tableProps:Up,cozyExtras:Zp,winterSkyMat:O,snowData:Ut,snowGeo:_t,sleighGroup:$,animateSleigh:tt,moonLight:Bi,burstParticles:Xl,burstGeo:Ci,burstAlphas:zl,burstScales:Ko,dustData:_d,dustGeo:Yi,lightBeams:Ip,hearthFloorHaloMat:rf,candleHalos:af,bokehData:Cp,bokehGeo:sf,spawnMagicBurst:Fp}}function $P(n){const t=new vt;t.position.set(-3.34,0,.45),n.add(t);const e=new lt({color:8413501,metalness:.73,roughness:.31}),r=new lt({color:11702356,metalness:.78,roughness:.23}),a=[[.195,.009],[.205,.018],[.201,.034],[.174,.052],[.165,.078],[.088,.095],[.065,.148],[.04,.162],[.026,.19],[.026,1.58],[.042,1.59],[.051,1.62],[.043,1.66],[.06,1.7],[.073,1.76],[.045,1.83],[.023,1.91]],s=new L(new Sn(a.map(([p,b])=>new et(p,b)),48),e);s.castShadow=!0,t.add(s);const i=new lt({vertexColors:!0,side:Bt,roughness:.88,emissive:16759923,emissiveIntensity:.15}),o=[],c=[],l=[],u=144;for(const[p,[b,m]]of[[1.79,.33],[1.804,.334],[1.96,.25],[2.15,.164],[2.17,.161]].entries())for(let x=0;x<=u;x++){const P=x/u*Math.PI*2,S=Math.cos(36*P),v=m+(.005+.004*m/.33)*S;o.push(Math.cos(P)*v,b,Math.sin(P)*v);const T=1-Math.min(1,Math.abs(b-1.96)/.3),j=new At(16771271).multiplyScalar((.47+.3*T)*(.87+.13*S));if(l.push(j.r,j.g,j.b),p>0&&x<u){const M=p*(u+1)+x,W=M-u-1;c.push(W,M,W+1,W+1,M,M+1)}}const d=new Ft;d.setAttribute("position",new xt(o,3)),d.setAttribute("color",new xt(l,3)),d.setIndex(c),d.computeVertexNormals(),t.add(new L(d,i));for(const[p,b]of[[1.794,.332],[2.169,.162]]){const m=new L(new fe(b,.006,6,96),r);m.rotation.x=Math.PI/2,m.position.y=p,t.add(m)}const f=new L(new Et(.032,18,12),r);f.scale.y=1.65,f.position.y=2.213,t.add(f);const h=new gn(16761227,.91,3.1,2);h.position.set(.075,1.97,0),t.add(h)}class tS{constructor(){this.ctx=null,this.masterGain=null,this.fireGain=null,this.windGain=null,this.musicGain=null,this.enabled=!1,this.musicEnabled=!1,this.flameIntensity=.68,this.crackleTimer=null,this.musicTimer=null,this.noteIdx=0,this.melody=[[392,.75],[440,.25],[392,.5],[329.63,1.3],[392,.75],[440,.25],[392,.5],[329.63,1.3],[587.33,.9],[587.33,.45],[493.88,1.3],[523.25,.9],[523.25,.45],[392,1.3],[440,.9],[440,.45],[523.25,.7],[493.88,.25],[440,.5],[392,.75],[440,.25],[392,.5],[329.63,1.5],[0,.8],[392,.42],[523.25,.42],[523.25,.22],[587.33,.22],[523.25,.22],[493.88,.22],[440,.42],[440,.42],[440,.42],[587.33,.42],[587.33,.22],[659.25,.22],[587.33,.22],[523.25,.22],[493.88,.42],[392,.42],[392,.42],[659.25,.42],[659.25,.22],[698.46,.22],[659.25,.22],[587.33,.22],[523.25,.42],[440,.42],[392,.22],[392,.22],[440,.42],[587.33,.42],[493.88,.42],[523.25,1.2],[0,1.2]]}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.72,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*3,r=this.ctx.createBuffer(1,e,this.ctx.sampleRate),a=r.getChannelData(0);let s=0;for(let u=0;u<e;u++){const d=Math.random()*2-1;a[u]=(s+.03*d)/1.03,s=a[u],a[u]*=3.2}const i=this.ctx.createBufferSource();i.buffer=r,i.loop=!0;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=185,this.fireGain=this.ctx.createGain(),this.fireGain.gain.value=0,i.connect(o),o.connect(this.fireGain),this.fireGain.connect(this.masterGain),i.start();const c=this.ctx.createBufferSource();c.buffer=r,c.loop=!0;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=420,l.Q.value=3.2,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,c.connect(l),l.connect(this.windGain),this.windGain.connect(this.masterGain),c.start(),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.24,this.musicGain.connect(this.masterGain),this.scheduleCrackle()}setEnabled(t){this.enabled=t,t?(this.init(),this.updateFlameVolume(),this.windGain&&this.ctx&&this.windGain.gain.setTargetAtTime(.035,this.ctx.currentTime,.4)):this.ctx&&(this.fireGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25),this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.25))}setMusicEnabled(t){this.musicEnabled=t,t?(this.init(),this.musicTimer||this.playNextMusicNote()):this.musicTimer&&(clearTimeout(this.musicTimer),this.musicTimer=null)}setFlameIntensity(t){this.flameIntensity=t,this.updateFlameVolume()}updateFlameVolume(){if(!this.ctx||!this.fireGain)return;const t=this.enabled?.04+this.flameIntensity*.26:0;this.fireGain.gain.setTargetAtTime(t,this.ctx.currentTime,.15)}scheduleCrackle(){const t=()=>{this.enabled&&this.ctx&&this.flameIntensity>.06&&this.playWoodPop();const e=Math.max(85,580-this.flameIntensity*430)*(.4+Math.random()*1.4);this.crackleTimer=setTimeout(t,e)};t()}playWoodPop(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),r=this.ctx.createGain(),a=this.ctx.createBiquadFilter();e.type="triangle";const s=900+Math.random()*2600;e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(160,t+.025),a.type="highpass",a.frequency.value=600;const i=(.015+Math.random()*.055)*(.25+this.flameIntensity*.85);r.gain.setValueAtTime(i,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.028),e.connect(a),a.connect(r),r.connect(this.masterGain),e.start(t),e.stop(t+.032)}playNextMusicNote(){if(!this.musicEnabled||!this.ctx){this.musicTimer=null;return}const[t,e]=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,t>0&&(this.playCelestaNote(t*2,e*1.6,.16),this.playCelestaNote(t,e*1.4,.08)),this.musicTimer=setTimeout(()=>this.playNextMusicNote(),e*680)}playCelestaNote(t,e=1.1,r=.14){if(!this.ctx)return;const a=this.ctx.currentTime,s=this.ctx.createOscillator(),i=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,a),i.type="triangle",i.frequency.setValueAtTime(t*2,a);const c=this.ctx.createGain();c.gain.value=.12,o.gain.setValueAtTime(1e-4,a),o.gain.linearRampToValueAtTime(r,a+.015),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o),i.connect(c),c.connect(o),o.connect(this.musicGain||this.masterGain),s.start(a),i.start(a),s.stop(a+e+.05),i.stop(a+e+.05)}playSparkleChime(t=!0){if(this.init(),!this.ctx)return;(t?[523.25,659.25,783.99,1046.5,1318.5,1567.98]:[1046.5,783.99,659.25,523.25]).forEach((r,a)=>{setTimeout(()=>this.playCelestaNote(r,.85,.11),a*65)})}playBellJingle(){this.init(),this.ctx&&[1396.9,1760,2093].forEach((t,e)=>{setTimeout(()=>this.playCelestaNote(t,.55,.09),e*45)})}playWindowBell(){if(this.init(),!this.ctx)return;const t=this.ctx.currentTime;if(this.windowBellVoice){const o=this.windowBellVoice.gain;o.cancelScheduledValues(t),o.setTargetAtTime(1e-4,t,.035)}const e=this.ctx.createGain();e.connect(this.masterGain),this.windowBellVoice=e;const r=[[220,.078,2.55],[440,.13,1.95],[523.5,.061,1.52],[656,.044,1.12],[883,.041,.82],[1214,.023,.38],[1737,.012,.18]],a=Math.pow(2,4/12),s=[{delay:.12,pitch:1,level:.92,sustain:1},{delay:.235,pitch:a,level:.72,sustain:.78},{delay:.49,pitch:1,level:.23,sustain:.68},{delay:.59,pitch:a,level:.17,sustain:.61}];let i=r.length*s.length;for(const{delay:o,pitch:c,level:l,sustain:u}of s){const d=t+o;for(const[f,h,p]of r){const b=this.ctx.createOscillator(),m=this.ctx.createGain();b.frequency.value=f*c,m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(h*l,d+.008),m.gain.exponentialRampToValueAtTime(1e-4,d+p*u),b.connect(m),m.connect(e),b.onended=()=>{b.disconnect(),m.disconnect(),--i===0&&(e.disconnect(),this.windowBellVoice===e&&(this.windowBellVoice=null))},b.start(d),b.stop(d+p*u+.02)}}}playCatPurr(){if(this.init(),!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),r=this.ctx.createOscillator(),a=this.ctx.createGain(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(52,t);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=140,r.frequency.value=24,a.gain.value=.06,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.11,t+.25),s.gain.linearRampToValueAtTime(.09,t+.95),s.gain.exponentialRampToValueAtTime(1e-4,t+1.45),r.connect(a),a.connect(s.gain),e.connect(i),i.connect(s),s.connect(this.masterGain),e.start(t),r.start(t),e.stop(t+1.5),r.stop(t+1.5)}playCandlePuff(){if(this.init(),!this.ctx)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.22),r=this.ctx.createBuffer(1,e,this.ctx.sampleRate),a=r.getChannelData(0);for(let c=0;c<e;c++)a[c]=(Math.random()*2-1)*(1-c/e);const s=this.ctx.createBufferSource();s.buffer=r;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=950;const o=this.ctx.createGain();o.gain.setValueAtTime(.16,t),o.gain.exponentialRampToValueAtTime(.001,t+.22),s.connect(i),i.connect(o),o.connect(this.masterGain),s.start(t)}}const zu=1e3,Xu=1400,Ec=133,ku=867,eS=389,nS=64,C1=12,rS="#442f2b",hp='43px Georgia, "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", serif',Y1=typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function B1(n){if(Y1)return Array.from(Y1.segment(n),e=>e.segment);const t=[];for(const e of n)t.length&&(/^[\p{M}\u200d\ufe0f\p{Emoji_Modifier}]$/u.test(e)||t.at(-1).endsWith("‍"))?t[t.length-1]+=e:t.push(e);return t}function aS(n){const t=document.createElement("canvas").getContext("2d");t.font=hp;const e=[];for(const a of n.replace(/\r\n?/g,`
`).split(`
`)){let s="";const i=[];for(const o of B1(a))/^[a-zA-Z0-9'’\-]$/.test(o)&&i.length&&/^[a-zA-Z0-9'’\-]+$/.test(i.at(-1))?i[i.length-1]+=o:i.push(o);for(const o of i){if(t.measureText(s+o).width<=ku-Ec){s+=o;continue}if(s&&(e.push(s),s=""),t.measureText(o).width<=ku-Ec){s=o;continue}for(const c of B1(o))s&&t.measureText(s+c).width>ku-Ec&&(e.push(s),s=""),s+=c}e.push(s)}const r=[];for(let a=0;a<e.length;a+=C1)r.push(e.slice(a,a+C1));return r}function pp(n,t,e,r,a=null){n.width=zu,n.height=Xu;const s=n.getContext("2d");if(ip(s,zu,Xu,{page:e,pages:r}),s.save(),a){const i=Math.min(655/a.naturalWidth,620/a.naturalHeight),o=a.naturalWidth*i,c=a.naturalHeight*i;s.translate(zu/2,Xu*.52),s.rotate(-.032),s.fillStyle="#fff8e7",s.shadowColor="#57372460",s.shadowBlur=18,s.shadowOffsetY=7,s.fillRect(-o/2-12,-c/2-12,o+24,c+45),s.shadowColor="transparent",s.drawImage(a,-o/2,-c/2,o,c)}else{s.font=hp,s.textBaseline="alphabetic",s.fillStyle=rS;for(let i=0;i<t.length;i++)s.fillText(t[i],Ec,eS+i*nS)}s.restore()}async function sS(n,t,e){const r=n.length+(t?1:0),a=[],s=document.createElement("canvas");try{for(let i=0;i<r;i++){if(!e())return null;pp(s,n[i]||[],i+1,r,i===n.length?t:null);const o=await new Promise((l,u)=>s.toBlob(d=>d?l(d):u(new Error("信笺图片未能生成。")),"image/png"));if(!e())return null;const c=r===1?"":"-"+String(i+1).padStart(3,"0");a.push(new File([o],"冬夜情书"+c+".png",{type:"image/png"}))}return a}finally{s.width=s.height=0}}const iS=Uint32Array.from({length:256},(n,t)=>{let e=t;for(let r=0;r<8;r++)e=e>>>1^(e&1?3988292384:0);return e});function Lu(n,t){const e=new Uint8Array(n),r=new DataView(e.buffer),a=(i,o)=>r.setUint16(i,o,!0),s=(i,o)=>r.setUint32(i,o,!0);return s(0,t),{bytes:e,u16:a,u32:s}}async function oS(n,t){if(n.length===1)return n[0];const e=[],r=[],a=new TextEncoder;let s=0,i=0;for(const c of n){if(!t())return null;const l=new Uint8Array(await c.arrayBuffer()),u=a.encode(c.name);let d=4294967295;for(const p of l)d=d>>>8^iS[(d^p)&255];d=(d^4294967295)>>>0;const f=Lu(30,67324752);f.u16(4,20),f.u16(6,2048),f.u16(12,33),f.u32(14,d),f.u32(18,c.size),f.u32(22,c.size),f.u16(26,u.length),e.push(f.bytes,u,c);const h=Lu(46,33639248);h.u16(4,20),h.u16(6,20),h.u16(8,2048),h.u16(14,33),h.u32(16,d),h.u32(20,c.size),h.u32(24,c.size),h.u16(28,u.length),h.u32(42,s),r.push(h.bytes,u),i+=46+u.length,s+=30+u.length+c.size}const o=Lu(22,101010256);return o.u16(8,n.length),o.u16(10,n.length),o.u32(12,i),o.u32(16,s),new File([...e,...r,o.bytes],"冬夜情书.zip",{type:"application/zip"})}const cS=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>达文西圣诞平安夜</title>
  <link rel="stylesheet" href="./src/style.css" />
</head>
<body>
  <div id="canvas-wrap"></div>

  \x3C!-- Optional Aesthetic Wallpaper Clock Overlay (Toggleable, Ref Image 1 Vibe) -->
  <div id="wallpaper-clock" class="wallpaper-clock">
    <div id="clock-date" class="clock-date">Friday, December 25</div>
    <div class="clock-row">
      <div id="clock-time" class="clock-time">20:25</div>
    </div>
  </div>

  <div id="wall-palette" role="group" aria-label="墙壁颜色">
    <span class="paint-caption">墙色</span>
    <label title="冬青绿"><input type="radio" name="paint" value="holly" aria-label="冬青绿" checked><i style="--sample:#547c70"></i></label>
    <label title="玫瑰陶土"><input type="radio" name="paint" value="clay" aria-label="玫瑰陶土"><i style="--sample:#ae786d"></i></label>
    <label title="燕麦奶油"><input type="radio" name="paint" value="oat" aria-label="燕麦奶油"><i style="--sample:#d3c3a3"></i></label>
  </div>

  \x3C!-- Floating 3D Hover Tooltip -->
  <div id="hover-tip" class="hover-tip hidden"></div>

  \x3C!-- Blessing / Easter Egg Toast Notification -->
  <div id="toast" class="toast hidden"></div>

  \x3C!-- Easter Egg Discovery Drawer -->
  <aside id="egg-drawer" class="egg-drawer hidden">
    <div class="drawer-header">
      <div>
        <h3>🎁 圣诞屋可爱彩蛋清单</h3>
        <p>点击或拖拽 3D 场景中的物件探索互动（已发现 <span id="egg-count">0</span>/<span id="egg-total">14</span>）</p>
      </div>
      <button id="btn-close-drawer" class="icon-btn" title="关闭">✕</button>
    </div>
    <ul id="egg-list" class="egg-list">
      <li data-egg="tree"><span>🎄</span><div><strong>一键点亮圣诞树</strong><small>点击圣诞树或底部按钮，星光流瀑点亮并切换 3 种灯效</small></div></li>
      <li data-egg="star"><span>⭐</span><div><strong>树顶星魔法雨</strong><small>点击圣诞树顶端八芒星，召唤满屋璀璨星尘雨</small></div></li>
      <li data-egg="fire"><span>🔥</span><div><strong>壁炉火焰无极调节</strong><small>拖动滑块或直接在壁炉上上下拖拽，无极控制火势与炉火光影</small></div></li>
      <li data-egg="gift"><span>🎁</span><div><strong>礼盒里的星光</strong><small>打开礼盒，一簇金色小星星会随着玩具升起。合上再开，星光会再亮一次。</small></div></li>
      <li data-egg="santabook"><span>📖</span><div><strong>《平安夜的提灯》立体书</strong><small>点桌上的书，近看两页纸间的小镇和松林。再点一次合上红金封面，还可以重新翻开。</small></div></li>
      <li data-egg="carousel"><span>🎠</span><div><strong>童话城堡木马八音盒</strong><small>点击拉近至茶几特写，给发条木马上劲旋转并奏响圣诞八音盒</small></div></li>
      <li data-egg="cookies"><span>🍪</span><div><strong>圣诞老人曲奇与牛奶</strong><small>点击茶几曲奇盘偷吃一口，吃完还会贴心烤出全新一盘！</small></div></li>
      <li data-egg="nutcracker"><span>💂</span><div><strong>胡桃夹子木偶士兵</strong><small>点击茶几上的皇家红衣胡桃夹子，它会举起权杖敬礼并咔嗒张嘴报时</small></div></li>
      <li data-egg="cat"><span>🐈</span><div><strong>穿圣诞外套的虎斑猫</strong><small>轻点炉边的小猫，它会抬起下巴让你摸摸。点返回或按 Esc 回到全景。</small></div></li>
      <li data-egg="stocking"><span>🧦</span><div><strong>圣诞袜里的彩带</strong><small>点点壁炉上的四只针织袜，每只都会抖出不同的彩带和小礼物</small></div></li>
      <li data-egg="window"><span>❄️</span><div><strong>林梢上的极光</strong><small>用「窗外极光」开关看光带起舞。点拱窗可以换雪景，驯鹿会拉着雪橇经过。</small></div></li>
      <li data-egg="heartbox"><span>💌</span><div><strong>两个人的爱心密码盒</strong><small>为照片和信设置纪念日密码，点「打包送给对方」。收到小屋的人输入密码，就能展开丘比特情书。</small></div></li>
      <li data-egg="bell"><span>🔔</span><div><strong>拱窗上的圣诞双铃</strong><small>酒红丝带系着一对黄铜铃。轻点其中一只，两只铃会一起摇动，一低一高地应和。</small></div></li>
      <li data-egg="cozy"><span>🧸</span><div><strong>炉边的毛绒伙伴</strong><small>熊会张臂拥抱，狮子摇鬃点头，抱胡萝卜的兔子会挥爪。墙角的鼠洞和拐杖糖也可以轻点。</small></div></li>
    </ul>
  </aside>

  \x3C!-- Floating Compact Glassmorphic Control Bar (Auto-hideable in Wallpaper Mode) -->
  <div id="control-dock" class="control-dock">
    <button id="btn-tree-toggle" class="dock-btn primary active" title="一键点亮或熄灭圣诞树">
      <span class="btn-ico">🎄</span>
      <span id="tree-btn-text">星光璀璨</span>
    </button>

    <button id="btn-tree-mode" class="dock-btn" title="切换圣诞树灯效模式">
      <span class="btn-ico">✨</span>
      <span id="tree-mode-text">暖金星芒</span>
    </button>

    <div class="flame-control" title="无极调节壁炉火焰大小（也可直接在壁炉上拖拽）">
      <span class="flame-ico">🔥</span>
      <input id="flame-slider" type="range" min="0" max="100" step="0.5" value="68" aria-label="壁炉火焰大小" />
      <span id="flame-val" class="flame-val">68%</span>
    </div>

    <div class="dock-divider"></div>

    <button id="btn-starburst" class="dock-btn" title="释放星光魔法雨">
      <span class="btn-ico">🌟</span>
      <span class="hide-sm">星光魔法</span>
    </button>

    <button id="btn-aurora" class="dock-btn active" title="打开或收起窗外极光" aria-label="窗外极光" aria-pressed="true">
      <span class="btn-ico">🌌</span><span class="hide-sm">窗外极光</span>
    </button>
    <button id="btn-sleigh" class="dock-btn" title="召唤窗外圣诞老人雪橇飞过">
      <span class="btn-ico">🦌</span>
      <span class="hide-sm">圣诞雪橇</span>
    </button>

    <button id="btn-audio" class="dock-btn" title="开启壁炉劈啪声与冬夜白噪音">
      <span class="btn-ico">🔊</span>
      <span class="hide-sm">炉火声</span>
    </button>
    <button id="btn-music" class="dock-btn" title="播放柔和圣诞八音盒">
      <span class="btn-ico">🎵</span>
      <span class="hide-sm">八音盒</span>
    </button>

    <div class="dock-divider"></div>

    <button id="btn-eggs" class="dock-btn" title="查看全部互动彩蛋">
      <span class="btn-ico">🎁</span>
      <span id="egg-badge" class="badge">0/14</span>
    </button>
    <button id="btn-clock" class="dock-btn active" title="显示或隐藏桌面时钟">
      <span class="btn-ico">🕒</span>
    </button>
    <button id="btn-snapshot" class="dock-btn" title="保存当前画面为高清壁纸图片">
      <span class="btn-ico">📷</span>
    </button>
    <button id="btn-clean" class="dock-btn" title="纯净壁纸模式（按 H 键或点击右下角恢复）">
      <span class="btn-ico">🖼️</span>
    </button>
  </div>

  \x3C!-- Subtle Corner Restore Pill (Visible only in Pure Wallpaper Mode) -->
  <button id="btn-restore-ui" class="restore-pill hidden" title="显示交互控制栏 (快捷键 H)">
    ✨ 交互菜单
  </button>

  \x3C!-- Tabletop Close-Up Zoom Return Button -->
  <button id="btn-exit-table" class="exit-table-btn hidden" title="返回圣诞屋全景视角 (ESC)">
    ↩ 返回全景视角 <kbd>ESC</kbd>
  </button>
  <nav id="table-shelf" hidden aria-label="茶几上的玩具">
    <button data-view="table">整桌</button>
    <button data-view="carousel">木马</button>
    <button data-view="santabook">立体书</button>
    <button data-view="nutcracker">胡桃夹子</button>
    <button data-view="heartbox">爱心密码盒</button>
    <button data-view="cookies">曲奇</button>
  </nav>

  <script type="module" src="./src/main.js"><\/script>
</body>
</html>
`,k0="winter-parlour-letter-v1",xp=document.getElementById(k0),Mr=!!xp;function Vu(n){if(typeof n!="string")throw new Error;return Uint8Array.from(atob(n),t=>t.charCodeAt(0))}function qu(n){const t=new Uint8Array(n),e=[];for(let r=0;r<t.length;r+=16384)e.push(String.fromCharCode(...t.subarray(r,r+16384)));return btoa(e.join(""))}function lS(){try{const n=JSON.parse(xp.textContent);if(n.version!==1||n.salt?.length!==24||n.iv?.length!==16||typeof n.ciphertext!="string"||n.ciphertext.length>12*1024*1024)throw new Error;const t=Vu(n.salt),e=Vu(n.iv),r=Vu(n.ciphertext);if(t.length!==16||e.length!==12||r.length<16)throw new Error;return{version:1,salt:t,iv:e,ciphertext:r}}catch{throw new Error("礼物文件不完整。请让寄件人重新发送原始 HTML 文件。")}}async function uS(n){let t=document;const e=[...t.head.querySelectorAll('script[type="module"]:not([src])')].find(i=>i.textContent.includes(k0)),r=[...t.head.querySelectorAll("style")].find(i=>i.textContent.includes(".ks-envelope-seal"));if(!e||!r)throw new Error("请打开下载好的单文件壁纸，再打包爱心盒。");const a=new DOMParser().parseFromString(cS,"text/html");a.querySelector('link[rel="stylesheet"]').replaceWith(a.importNode(r,!0)),a.querySelector('script[type="module"]').replaceWith(a.importNode(e,!0)),a.title="给你的圣诞小屋 · 爱心密码盒";const s=a.createElement("script");return s.id=k0,s.type="application/json",s.textContent=JSON.stringify({version:1,salt:qu(n.salt),iv:qu(n.iv),ciphertext:qu(n.ciphertext)}),a.head.append(s),new File([`<!DOCTYPE html>
`,a.documentElement.outerHTML],"送给你的圣诞小屋.html",{type:"text/html"})}const dS="nocturne-keepsake-v1",L0="heart-box",fS=31e4,hS=`窗外的雪还在下。等木马再转一圈，就把今年最喜欢的那张合照放进来吧。

圣诞快乐，我最想见的人。`;let Po;function mp(){return Po||(Po=new Promise((n,t)=>{const e=indexedDB.open(dS,1);e.onupgradeneeded=()=>e.result.createObjectStore("keepsakes"),e.onsuccess=()=>{const r=e.result;r.onversionchange=()=>{r.close(),Po=void 0},n(r)},e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("请先关闭其他打开此小屋的窗口。"))}).catch(n=>{throw Po=void 0,n})),Po}async function pS(){const n=await mp();return new Promise((t,e)=>{const r=n.transaction("keepsakes","readonly"),a=r.objectStore("keepsakes").get(L0);r.oncomplete=()=>t(a.result),r.onabort=()=>e(r.error||new Error("当前浏览器无法读取爱心盒。"))})}async function xS(n,t,e){const r=await mp();return e.aborted?!1:new Promise((a,s)=>{const i=r.transaction("keepsakes","readwrite"),o=i.objectStore("keepsakes"),c=o.get(L0);let l=!1;const u=()=>{try{i.abort()}catch{}};e.addEventListener("abort",u,{once:!0}),c.onsuccess=()=>{(c.result?.revision||0)!==t?(l=!0,i.abort()):o.put(n,L0)},i.oncomplete=()=>{e.removeEventListener("abort",u),a(!0)},i.onabort=()=>{e.removeEventListener("abort",u),e.aborted?a(!1):s(new Error(l?"盒子已在另一个窗口更新，请关上盒子后重新打开。":"保存失败。可换一张较小的照片，或检查浏览器的本地储存空间后重试。"))}})}async function K1(n,t){const e=await crypto.subtle.importKey("raw",new TextEncoder().encode(n),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:t,iterations:fS,hash:"SHA-256"},e,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function mS(n,t){const e=await crypto.subtle.decrypt({name:"AES-GCM",iv:n.iv},t,n.ciphertext);try{const r=JSON.parse(new TextDecoder().decode(e));if(typeof r.letter!="string"||typeof r.photo!="string"||r.photo&&!r.photo.startsWith("data:image/jpeg;base64,"))throw new Error;return r}finally{new Uint8Array(e).fill(0)}}function bp(n){return new Promise((t,e)=>{const r=new Image;r.onload=()=>t(r),r.onerror=()=>e(new Error("照片无法打开，请选一张 JPEG、PNG 或 WebP 图片。")),r.src=n})}async function bS(n){if(n.size>12*1024*1024)throw new Error("请选一张 12 MB 以内的照片。");const t=new Uint8Array(await n.slice(0,12).arrayBuffer()),e=t[0]===255&&t[1]===216&&t[2]===255,r=[137,80,78,71,13,10,26,10].every((i,o)=>t[o]===i),a=String.fromCharCode(...t.slice(0,4))==="RIFF"&&String.fromCharCode(...t.slice(8,12))==="WEBP";if(!e&&!r&&!a)throw new Error("支持 JPEG、PNG 和 WebP 照片。");const s=URL.createObjectURL(n);try{const i=await bp(s);if(i.naturalWidth*i.naturalHeight>56e6)throw new Error("这张照片的像素过高，请先缩小再选择。");const o=Math.min(1,1200/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(i.naturalWidth*o)),c.height=Math.max(1,Math.round(i.naturalHeight*o));const l=c.getContext("2d");return l.fillStyle="#fbf4e4",l.fillRect(0,0,c.width,c.height),l.drawImage(i,0,0,c.width,c.height),c.toDataURL("image/jpeg",.86)}finally{URL.revokeObjectURL(s)}}const vS='<label class="ks-field">信封里的话<textarea name="letter" rows="4" maxlength="6000" placeholder="写给心里的那个人……"></textarea></label><div class="ks-photo-edit"><div class="ks-stamp" aria-hidden="true">♡</div><div class="ks-photo-actions"><label class="ks-file">选择照片<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label><button type="button" data-act="remove" hidden>移除照片</button></div></div>';function Q1(n){return'<div class="ks-pair"><label class="ks-field">'+(n?"新密码":"设置密码")+'<input name="pass" type="password" autocomplete="new-password" minlength="4" maxlength="128" placeholder="至少 4 个字符" '+(n?"":"required")+'></label><label class="ks-field">确认密码<input name="confirm" type="password" autocomplete="new-password" maxlength="128" '+(n?"":"required")+"></label></div>"}function PS({onOpen:n,onClose:t,onPhoto:e,onLetterChange:r}){const a=document.createElement("section");a.id="heart-keepsake-panel",a.className="ks-panel",a.hidden=!0,a.tabIndex=-1,a.setAttribute("role","dialog"),a.setAttribute("aria-labelledby","ks-title"),a.innerHTML='<header class="ks-head"><span class="ks-seal" aria-hidden="true">♥</span><h2 id="ks-title">爱心纪念盒</h2><button type="button" class="ks-x" title="合上盒子" aria-label="合上盒子" data-act="close">×</button></header><div class="ks-body"></div><p class="ks-status" role="status"></p>',document.body.append(a);const s=a.querySelector(".ks-body"),i=a.querySelector(".ks-status");let o,c="",l,u,d,f,h=!1,p=0,b,m,x,P,S,v=0,T=!1,j=0,M,W=!1,y=!1;function w(rt){return rt&&o===rt&&!rt.signal.aborted}function g(rt=""){i.textContent=rt}function V(rt){h=rt,a.setAttribute("aria-busy",String(rt)),s.querySelectorAll("fieldset").forEach(K=>{K.disabled=rt})}function q(){clearTimeout(m),clearTimeout(x),b=null}function J(rt){!rt.isTrusted||rt.target.name!=="photo"||h||!w(o)||(q(),b={expires:Date.now()+12e4,away:!1},m=setTimeout(()=>{q(),document.hidden&&G()},12e4))}function R(){if(document.hidden)b&&Date.now()<b.expires?b.away=!0:G();else if(b?.away){const rt=Date.now()>=b.expires;q(),rt&&G()}}function A(){j++,M=null,W=!1}function U(){A(),S=null,v=0,y=!1,T&&(T=!1,r?.(!1))}function G(){a.hidden||(q(),o.abort(),o=null,a.hidden=!0,U(),s.replaceChildren(),g(),V(!1),c="",delete a.dataset.mode,p++,u=l=d=f=P=null,e?.(null),t?.())}function B(){const rt=s.querySelector(".ks-stamp");if(rt){if(rt.replaceChildren(),f){const K=new Image;K.alt="将放进盒子的照片",K.src=f,rt.append(K)}else rt.textContent="♡";s.querySelector('[data-act="remove"]').hidden=!f}}function ut(rt){if(rt!=="opening"&&rt!=="read"&&U(),c=a.dataset.mode=rt,g(),V(!1),s.scrollTop=0,a.querySelector("#ks-title").textContent=rt==="read"?"冬夜情书":"爱心纪念盒",rt==="locked")s.innerHTML='<form><fieldset><p class="ks-intro">用你们的密码，打开这封冬日来信。</p><label class="ks-field">盒子密码<input type="password" name="pass" required maxlength="128" autocomplete="current-password"></label><button type="submit" class="ks-primary">打开爱心盒</button></fieldset></form>',Mr&&(s.querySelector(".ks-intro").textContent="有人为你留了一封信。输入对方设置的密码，打开这份圣诞礼物。");else if(rt==="photo")s.innerHTML='<img class="ks-gift-portrait" alt="盒子里的纪念照片"><div class="ks-row"><button type="button" class="ks-primary" data-act="back">回到信封</button></div>',s.querySelector("img").src=P.src;else if(rt==="sealed"||rt==="opening"){const K=rt==="opening";if(s.innerHTML='<div class="ks-tray"><button class="ks-envelope" type="button" data-act="reveal" aria-label="拆开信封"><i class="ks-flap"></i><span class="ks-envelope-seal" aria-hidden="true">♥</span></button></div><div class="ks-tray-caption">'+(K?"火漆轻启，信纸正在展开……":"一封写给你的冬夜来信。")+'</div><div class="ks-row">'+(Mr?"":'<button type="button" class="ks-secondary" data-act="edit">编辑信物</button>')+(K?'<button type="button" class="ks-primary" data-act="stow">收起信笺</button>':'<button type="button" class="ks-primary" data-act="reveal">拆开信封</button>')+"</div>",K&&(s.querySelector(".ks-envelope").disabled=!0),P){const pt=new Image;pt.src=P.src,pt.alt="盒子里的纪念照片";const X=document.createElement("button");X.type="button",X.className="ks-tray-photo",X.dataset.act="photo",X.setAttribute("aria-label","放大纪念照片"),X.append(pt),s.querySelector(".ks-tray").prepend(X)}!Mr&&!K&&s.insertAdjacentHTML("beforeend",'<button type="button" class="ks-gift-pack" data-act="gift">打包送给对方</button>')}else if(rt==="read"){if(s.innerHTML='<div class="ks-reader"><div class="ks-paper-surface"><canvas class="ks-page" role="img"></canvas></div><nav class="ks-pager" aria-label="信笺翻页"><button type="button" data-act="prev" aria-label="上一页">‹</button><span aria-live="polite"></span><button type="button" data-act="next" aria-label="下一页">›</button></nav></div><div class="ks-card-tools"><label class="ks-include"><input type="checkbox" name="includePhoto">将合照附在信后</label><div class="ks-card-actions"><button type="button" class="ks-primary" data-act="download">保存信笺</button><button type="button" class="ks-secondary" data-act="share">分享信笺</button></div></div><div class="ks-reader-return"><button type="button" data-act="stow">收起信笺</button>'+(Mr?"":'<button type="button" data-act="gift">打包送给对方</button><button type="button" data-act="edit">编辑信物</button>')+"</div>",s.querySelector(".ks-include").hidden=!P,Mr&&P){const K=document.createElement("button");K.type="button",K.dataset.act="photo",K.className="ks-enclosed-photo",K.setAttribute("aria-label","放大随信照片");const pt=new Image;pt.alt="随信照片",pt.src=P.src,K.append(pt),s.querySelector(".ks-paper-surface").append(K)}s.querySelector('[data-act="share"]').hidden=typeof navigator.share!="function"||typeof navigator.canShare!="function",nt(0)}else{const K=rt==="edit",pt=K?'<details class="ks-secret"><summary>更改盒子密码</summary>'+Q1(!0)+"</details>":Q1(!1);s.innerHTML='<form><fieldset><p class="ks-intro">'+(K?"换上新的合照，或在信里续上几句。":"可以把纪念日设为密码，留一封只有对方能打开的圣诞来信。")+"</p>"+(K?"":pt)+vS+(K?pt:"")+'<p class="ks-hint">信与照片加密保存在此浏览器。请记住密码。</p><div class="ks-row">'+(K?'<button type="button" class="ks-secondary" data-act="cancel">取消</button>':"")+'<button type="submit" class="ks-primary">'+(K?"保存修改":"保存并打开")+"</button></div></fieldset></form>",s.querySelector('[name="letter"]').value=K?d.letter:hS,f=K?d.photo:"",B()}}function _(){return c!=="sealed"||!w(o)||!d||h?!1:(T=!0,ut("opening"),r?.(!0,d.letter),!0)}function Q(){return c!=="opening"||!T||!w(o)?!1:(S=aS(d.letter),ut("read"),a.focus({preventScroll:!0}),!0)}function nt(rt){const K=S.length+(y?1:0);v=Math.max(0,Math.min(rt,K-1));const pt=s.querySelector(".ks-page"),X=v===S.length,D=S[v]||[];pp(pt,D,v+1,K,X?P:null);const z=s.querySelector(".ks-enclosed-photo");z&&(z.hidden=X||v!==S.length-1||D.length>4),pt.setAttribute("aria-label",X?"附在信后的合照":D.join(`
`)||"空白信笺");const Mt=s.querySelector(".ks-pager");Mt.hidden=K<=1,Mt.querySelector("span").textContent=v+1+" / "+K,Mt.querySelector('[data-act="prev"]').disabled=v===0,Mt.querySelector('[data-act="next"]').disabled=v===K-1}function E(rt){const K=document.createElement("a"),pt=URL.createObjectURL(rt);K.href=pt,K.download=rt.name,K.hidden=!0,document.body.append(K),K.click(),K.remove(),setTimeout(()=>URL.revokeObjectURL(pt),3e4)}function st(){for(const rt of["download","share"])s.querySelector('[data-act="'+rt+'"]').disabled=W}async function yt(rt){if(c!=="read"||W)return;const K=o,pt=j,X=()=>w(K)&&c==="read"&&pt===j;try{if(W=!0,st(),!M){g("正在制作信笺……");const D=await sS(S,y?P:null,X);if(!X())return;M=D}if(rt==="share"){if(!navigator.canShare?.({files:M})){g("系统无法分享这组图片，可以先保存信笺再发送。");return}if(navigator.userActivation&&!navigator.userActivation.isActive){g("信笺已备好。再点一次「分享信笺」选择收件人。");return}await navigator.share({files:M}),X()&&g()}else{const D=await oS(M,X);if(!X()||!D)return;E(D),g(M.length>1?"已生成 "+M.length+" 张 PNG，整封信已打包下载。":"已生成 PNG 信笺。")}}catch(D){X()&&g(D.name==="AbortError"?"":"未能完成操作，可以再试一次或保存信笺。")}finally{X()&&(W=!1,st())}}async function ft(){if(!a.hidden)return;const rt=new AbortController;o=rt,a.hidden=!1,c="loading",a.focus({preventScroll:!0}),g("正在取出爱心盒……");try{if(!window.crypto?.subtle||!Mr&&!window.indexedDB)throw new Error("请用浏览器打开本地 HTML，或从 HTTPS 网页进入小屋。");const K=Mr?lS():await pS();if(!w(rt))return;if(l=K,l&&(l.version!==1||!l.ciphertext||!l.salt||!l.iv))throw new Error("盒子的本地记录无法读取，原记录已保留。");ut(l?"locked":"setup")}catch(K){w(rt)&&g(K.name==="Error"?K.message:"当前浏览器无法访问本地储存。请检查浏览器的储存设置后重新打开盒子。")}}async function dt(rt){if(rt.preventDefault(),h||!["setup","locked","edit"].includes(c)||Mr&&c!=="locked")return;const K=rt.target,pt=o,X=c,D=K.elements.pass.value;if(X!=="locked"&&(X==="setup"||D||K.elements.confirm.value)&&(D.trim().length<4||D!==K.elements.confirm.value)){g("请两次输入相同的密码，至少 4 个字符。");return}const z=K.elements.letter?.value,Mt=f||"";V(!0),g(X==="locked"?"正在打开盒子……":"正在封存信物……");try{let ht,Wt,wt=l;if(X==="locked"){if(ht=await K1(D,l.salt),!w(pt))return;try{Wt=await mS(l,ht)}catch{throw new Error("密码不正确，或本地信物已损坏。请重新输入密码。")}}else{const Ot=D?crypto.getRandomValues(new Uint8Array(16)):l.salt;if(ht=D?await K1(D,Ot):u,!w(pt))return;const k=crypto.getRandomValues(new Uint8Array(12));Wt={letter:z,photo:Mt};const H=new TextEncoder().encode(JSON.stringify(Wt));let Y;try{Y=await crypto.subtle.encrypt({name:"AES-GCM",iv:k},ht,H)}finally{H.fill(0)}if(!w(pt))return;const it=l?.revision||0;if(wt={version:1,revision:it+1,salt:Ot,iv:k,ciphertext:Y},!await xS(wt,it,pt.signal))return}if(!w(pt))return;l=wt;const It=Wt.photo?await bp(Wt.photo):null;if(!w(pt))return;u=ht,d=Wt,f=null,P=It,ut("sealed"),n?.(),w(pt)&&e?.(It)}catch(ht){w(pt)&&g(ht.name==="Error"?ht.message:"未能完成操作，请确认本地储存可用后重试。")}finally{w(pt)&&V(!1)}}return a.addEventListener("submit",dt),a.addEventListener("click",J,!0),a.addEventListener("cancel",q,!0),window.addEventListener("focus",()=>{b&&!document.hidden&&(clearTimeout(x),x=setTimeout(()=>{document.hidden||q()},400))}),window.addEventListener("pointerdown",q,!0),a.addEventListener("click",rt=>{const K=rt.target.closest("[data-act]")?.dataset.act;if(K==="close")G();else{if(h)return;if(K==="reveal")_();else if(K==="stow"&&T)ut("sealed");else if(K==="edit"&&d&&!Mr)ut("edit");else if(K==="photo"&&P)ut("photo");else if(K==="back"&&c==="photo")ut("sealed");else if(K==="gift"&&!Mr&&d&&["read","sealed"].includes(c)){const pt=o,X=c;V(!0),uS(l).then(D=>{w(pt)&&c===X&&(E(D),g("把下载的「送给你的圣诞小屋.html」发给对方，用浏览器打开，输入同一个密码即可拆信。"))}).catch(D=>{w(pt)&&g(D.message)}).finally(()=>{w(pt)&&V(!1)})}else K==="prev"&&c==="read"?nt(v-1):K==="next"&&c==="read"?nt(v+1):K==="download"||K==="share"?yt(K):K==="cancel"?(p++,f=null,ut("sealed")):K==="remove"&&(p++,f="",B(),g())}}),a.addEventListener("change",async rt=>{const K=rt.target;if(K.name==="includePhoto"&&c==="read"){y=!!P&&K.checked,A(),st(),g(),nt(v);return}if(K.name!=="photo"||(q(),!K.files.length||h))return;const pt=o,X=++p,D=K.files[0];V(!0),g("正在整理照片……");try{const z=await bS(D);w(pt)&&X===p&&(f=z,B(),g())}catch(z){w(pt)&&g(z.message)}finally{w(pt)&&X===p&&(K.value="",V(!1))}}),a.addEventListener("keydown",rt=>{rt.stopPropagation(),rt.key==="Escape"&&(rt.preventDefault(),G())}),window.addEventListener("pagehide",G),document.addEventListener("visibilitychange",R),{show:ft,hide:G,revealLetter:_,finishReveal:Q}}const Os=document.getElementById("canvas-wrap"),ns=new xx;ns.background=new At(985866);const $e=new Kn(40,window.innerWidth/window.innerHeight,.1,40),ir=new Yv({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});ir.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ir.setSize(window.innerWidth,window.innerHeight);ir.shadowMap.enabled=!0;ir.shadowMap.type=oh;ir.toneMapping=J0;ir.toneMappingExposure=.8;ir.outputColorSpace=le;Os.appendChild(ir.domElement);ns.environment=i5(ir);ns.environmentIntensity=.32;const Vr=new $v(ir);Vr.addPass(new t5(ns,$e));for(const n of[Vr.renderTarget1,Vr.renderTarget2])n.depthTexture=new td(n.width,n.height,Ya);const Zr=new ud(h5);Zr.enabled=!1;Vr.addPass(Zr);const SS=new Ni(new et(Math.max(1,window.innerWidth>>1),Math.max(1,window.innerHeight>>1)),.22,.32,.89);Vr.addPass(SS);Vr.addPass(new r5);const vp=new ud(a5);Vr.addPass(vp);const Pt=_P(ns),Pd=Pt.tableProps.tableGroup,Sd=Pd.localToWorld(new N(.16,1.72,1.93)),yd=Pd.localToWorld(new N(.02,.745,0)),wo=Sd.clone(),ui=yd.clone(),No=Sd.clone(),dr=yd.clone(),Ua=new id(16768953,0,4.8,.72,.9,2);ns.add(Ua,Ua.target);$P(ns);const Pp=new lm(13552857,.105);Pp.position.set(-2.4,5.2,3.2);ns.add(Pp);Pt.fireMainLight.color.setHex(16754781);const ge=new tS,ct={flameTarget:.68,flameCurrent:.68,treeLit:!0,treeIgnite:1,treeMode:0,starburst:0,weatherMode:2,snowMode:0,auroraCurrent:1,sleighActive:!1,sleighProgress:0,cleanMode:!1,clockVisible:!0,detailView:null,zoomBlend:0,pointerNDC:new et(0,0),orbitYaw:0,orbitPitch:0,targetYaw:0,targetPitch:0,panX:0,targetPanX:0,discoveredEggs:new Set},zo=document.querySelectorAll("#egg-list li[data-egg]").length;document.getElementById("egg-total").textContent=zo;document.getElementById("egg-badge").textContent=`0/${zo}`;const _1=["暖金星芒","流光波浪","复古彩灯"],yS=["❄️ 窗外飘起静谧小雪","🌨️ 窗外下起浪漫暴风雪！","🌌 窗外绽放梦幻圣诞极光！"],$1=["书页间的小镇睡着了。一盏灯从雪地那头慢慢走来。","越过松林，圣诞老人看见最后一扇窗还亮着。","门边多了一份小小的礼物，灯光正好照在丝带上。","他举起手向你道晚安，提灯的影子落回了书页里。"],wd=document.getElementById("wallpaper-clock"),wS=document.getElementById("clock-date"),jS=document.getElementById("clock-time"),fr=document.getElementById("hover-tip"),Gu=document.getElementById("toast"),TS=document.getElementById("control-dock"),Sp=document.getElementById("btn-restore-ui"),yp=document.getElementById("flame-slider"),MS=document.getElementById("flame-val"),wp=document.getElementById("btn-tree-toggle"),WS=document.getElementById("tree-btn-text"),gS=document.getElementById("btn-tree-mode"),HS=document.getElementById("tree-mode-text"),OS=document.getElementById("btn-starburst"),NS=document.getElementById("btn-sleigh"),V0=document.getElementById("btn-aurora"),th=document.getElementById("btn-audio"),q0=document.getElementById("btn-music"),zS=document.getElementById("btn-eggs"),jd=document.getElementById("egg-drawer"),XS=document.getElementById("btn-close-drawer"),kS=document.getElementById("egg-count"),LS=document.getElementById("egg-badge"),eh=document.getElementById("btn-clock"),VS=document.getElementById("btn-snapshot"),qS=document.getElementById("btn-clean"),Td=document.getElementById("btn-exit-table"),G0=document.getElementById("table-shelf"),hr={carousel:Pt.tableProps.carouselState,santabook:Pt.tableProps.santaBookState,cookies:Pt.tableProps.cookieState,nutcracker:Pt.tableProps.nutcrackerState,heartbox:Pt.tableProps.heartBoxState},R0={carousel:{y:.255,x:0,z:0,front:[.14,.25,1],span:.66,width:.53},santabook:{y:.09,x:0,z:-.02,front:[.12,.66,1],span:.43,width:.7},nutcracker:{y:.235,x:0,z:0,front:[.21,.39,1],span:.61,width:.3},heartbox:{y:.155,x:0,z:-.008,front:[.14,.72,1],span:.47,width:.46},cookies:{y:.043,x:.045,z:-.01,front:[.18,1.46,1],span:.32,width:.48}};let ll=!1;const Pi=PS({onOpen(){hr.heartbox.setOpen(!0),rn("heartbox")},onClose(){ll=!1,hr.heartbox.setLetterText(""),hr.heartbox.setOpen(!1)},onLetterChange(n,t){ll=n,fr.classList.add("hidden"),hr.heartbox.setLetterText(n?t:""),hr.heartbox.setLetterOpen(n)},onPhoto(n){hr.heartbox.setPhoto(n)}}),jp=document.getElementById("heart-keepsake-panel"),Md=document.getElementById("wall-palette"),Tp=[...Md.querySelectorAll("input")],Mp="holly-parlour-paint-v1";try{const n=Tp.find(t=>t.value===localStorage.getItem(Mp));n&&(n.checked=!0,Pt.setWallPalette(n.value))}catch{}Md.addEventListener("change",n=>{const t=n.target;if(Tp.includes(t)){Pt.setWallPalette(t.value);try{localStorage.setItem(Mp,t.value)}catch{}He(t.getAttribute("aria-label"),1300)}});function Wp(n){if(window.__PARLOUR__&&window.__PARLOUR__.onFocus&&window.__PARLOUR__.onFocus(n))return;if(n==="table"){No.copy(Sd),dr.copy(yd);return}if(R0[n]){const f=R0[n],h=hr[n].group;h.updateWorldMatrix(!0,!1),dr.set(f.x,f.y,f.z),h.localToWorld(dr);const p=new N(...f.front).transformDirection(h.matrixWorld),m=.12+Math.max(f.span,f.width/$e.aspect)*Pd.scale.x*.55/Math.tan(Qt.degToRad($e.fov*.5));No.copy(dr).addScaledVector(p,m),Zr.uniforms.depthBand.value=n==="santabook"?.22:.16,Ua.target.position.copy(dr),Ua.position.copy(dr).addScaledVector(p,.58).add(new N(-.26,.65,.07));return}const t=n==="cat"?Pt.catState.group:n==="rocker"?Pt.rockerState.subject:Pt.cozyExtras.plushToys[Number(n.slice(6))].group;if(!t)return;t.updateWorldMatrix(!0,!0);const e=new _a().setFromObject(t,!0),r=e.getSize(new N);e.getCenter(dr);const a={cat:[.1,.53],rocker:[.95,.28],"plush-0":[.23,.61],"plush-1":[.53,.3],"plush-2":[.71,.63]},[s,i]=a[n],o=new N(Math.sin(s),i,Math.cos(s)).normalize(),c=r.y+.17*r.z,l=r.x*Math.abs(Math.cos(s))+r.z*Math.abs(Math.sin(s)),u=Math.max(c,l/$e.aspect,.4),d=.28*r.z+.61*u/Math.tan(Qt.degToRad($e.fov/2));No.copy(dr).addScaledVector(o,d),Zr.uniforms.depthBand.value=Math.max(.16,r.z*.59),Ua.target.position.copy(dr),Ua.position.copy(dr).addScaledVector(o,.93).add(new N(-.68,.9,.1))}function Ai(n){ct.detailView!==n&&(ct.detailView==="heartbox"&&Pi.hide(),ct.detailView=n,n&&(Wp(n),ct.zoomBlend<.02&&(wo.copy(No),ui.copy(dr))),wd.classList.toggle("hidden-clock",!!n||ct.cleanMode||!ct.clockVisible),Td.classList.toggle("hidden",!n||ct.cleanMode),gp())}Td.addEventListener("click",()=>Ai(null));function gp(){const n=ct.detailView;G0.hidden=ct.cleanMode||!(n==="table"||R0[n]);for(const t of G0.querySelectorAll("button"))t.setAttribute("aria-current",String(t.dataset.view===n))}G0.addEventListener("click",n=>{const t=n.target.closest("button[data-view]");if(!t)return;const e=t.dataset.view;if(e==="carousel"&&ct.detailView!==e||e==="santabook"&&(ct.detailView!==e||!hr[e].open)||e==="heartbox"){const r=hr[e].group.getWorldPosition(new N);Vp({isTableProp:!0,type:e},r)}else Ai(e)});let nh=null;function He(n,t=3400){Gu.textContent=n,Gu.classList.remove("hidden"),clearTimeout(nh),nh=setTimeout(()=>Gu.classList.add("hidden"),t)}function rn(n){if(!ct.discoveredEggs.has(n)){ct.discoveredEggs.add(n);const t=ct.discoveredEggs.size;kS.textContent=String(t),LS.textContent=`${t}/${zo}`;const e=document.querySelector(`#egg-list li[data-egg="${n}"]`);e&&e.classList.add("found"),t===zo&&setTimeout(()=>He(`你已找到圣诞屋的全部 ${zo} 类彩蛋。圣诞快乐！`,5e3),1e3)}}let Si=new N(.18,2.22,7.35),yi=new N(.08,1.98,-.5),rh=!1;function Hp(){const n=window.innerWidth,t=window.innerHeight,e=n/t;$e.aspect=e;const r=e<1.1;r?rh||(ct.targetPanX=ct.panX=.43):ct.targetPanX=ct.panX=0,rh=r,e>=1.55?($e.fov=40.5,Si.set(1.65,2.19,6.95),yi.set(-.04,1.99,-.42)):e>=1.1?($e.fov=42,Si.set(1.12,2.26,7.55),yi.set(-.08,2.04,-.5)):($e.fov=52,Si.set(.68,2.28,8.22),yi.set(-.42,2.09,-.55)),$e.updateProjectionMatrix(),ct.detailView&&Wp(ct.detailView),ir.setSize(n,t),Vr.setSize(n,t);const a=ir.getPixelRatio();vp.uniforms.resolution.value.set(1/(n*a),1/(t*a)),Zr.uniforms.aspect.value=e,Pt.treeLightsMat.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}Hp();window.addEventListener("resize",Hp);function Wd(n,t=!1){const e=Math.max(0,Math.min(1,n));ct.flameTarget=e;const r=Math.round(e*100);t||(yp.value=String(r)),MS.textContent=`${r}%`,ge.setFlameIntensity(e),rn("fire")}function Sl(n=null){ct.treeLit=n!==null?n:!ct.treeLit,wp.classList.toggle("active",ct.treeLit),WS.textContent=ct.treeLit?"星光璀璨":"点亮圣诞树",rn("tree"),ct.treeLit?(ct.starburst=1,ge.playSparkleChime(!0),Pt.spawnMagicBurst(new N(-2.05,2.7,-.2),68,16769162,1.85),He("🎄 圣诞树已一键点亮，满屋星光灿烂 ✨")):(ge.playSparkleChime(!1),He("🕯️ 圣诞树已熄灭，享受纯粹的壁炉烛光夜"))}function Op(){if(!ct.treeLit){Sl(!0);return}ct.treeMode=(ct.treeMode+1)%3,Pt.treeLightsMat.uniforms.uMode.value=ct.treeMode,HS.textContent=_1[ct.treeMode],ct.starburst=.75,ge.playSparkleChime(!0),rn("tree"),He(`✨ 圣诞树灯效切换为：${_1[ct.treeMode]}`)}function Np(){ct.treeLit||Sl(!0),ct.starburst=1.35,ge.playSparkleChime(!0);const n=new N;Pt.starGroup.getWorldPosition(n),Pt.spawnMagicBurst(n,95,16770450,2.2),rn("star"),He("⭐ 树顶星绽放星光魔法雨，许个圣诞愿望吧！")}const zp=7.15;function Xp(n){const t=n*Math.PI;Pt.sleighGroup.position.x=Qt.lerp(-2.6,2.55,n),Pt.sleighGroup.position.y=2.31+Math.sin(t)*.63,Pt.sleighGroup.rotation.z=Math.cos(t)*.105,Pt.animateSleigh(n*zp)}function kp(){ct.sleighActive=!0,ct.sleighProgress=0,Xp(0),Pt.sleighGroup.visible=!0,ge.playBellJingle(),rn("window"),He("🦌 叮叮当！圣诞老人正驾着驯鹿雪橇飞过窗外夜空！")}function Lp(n){ct.weatherMode=n,n!==2&&(ct.snowMode=n);const t=n===2;V0.classList.toggle("active",t),V0.setAttribute("aria-pressed",String(t)),He(yS[n],1700)}function Vp(n,t){if(window.__PARLOUR__&&window.__PARLOUR__.onClick&&window.__PARLOUR__.onClick(n,t))return;const e=ct.detailView,r=n.type==="loveletter"?"heartbox":n.isTableProp?n.type:n.type==="plush"?"plush-"+n.index:n.type==="rocker"||n.type==="cat"?n.type:null;switch(Ai(r),n.type){case"bell":Pt.solsticeBell.ring(),ge.playWindowBell(),rn("bell"),ct.cleanMode||He("窗边的两只铃铛一低一高地响了。",1600);break;case"tree":Op();break;case"treestar":Np();break;case"fireplace":Wd(ct.flameTarget<.85?Math.min(1,ct.flameTarget+.16):.32),Pt.spawnMagicBurst(new N(.75,.72,-1.35),24,16750648,.9),He(`🔥 添了一把柴火，壁炉火焰调至 ${Math.round(ct.flameTarget*100)}%`);break;case"cat":Pt.catState.happyTimer=3.6,ge.playCatPurr(),Pt.spawnMagicBurst(t.clone().add(new N(0,.18,0)),32,16748198,.85),rn("cat"),He("小猫从前爪上抬起头，轻轻呼噜了一声。",1600);break;case"stocking":{const a=Pt.stockings[n.index];a.vel=Qt.clamp(a.vel+(n.index%2===0?5.2:-5.2),-7,7),a.treatGroup.visible=!0,a.treatTimer=2.2,a.ribbons.burst(),ge.playBellJingle(),Pt.spawnMagicBurst(t.clone().add(new N(0,.15,.15)),26,16766832,.8),rn("stocking"),He(`🧦 ${a.ribbons.name}从袜口飞了出来！`,1600);break}case"gift":{const a=Pt.giftBoxes[n.index];a.open=!a.open,a.wiggle=1,ge.playSparkleChime(a.open),a.open?(a.jumpTime=.001,a.toyGroup.visible=!0,He(`🎁 哇！跳出了一只【${a.toyName}】！${a.blessing}`,4400)):He("🎁 礼物乖乖钻回了礼盒里，盖好丝带盖啦"),rn("gift");break}case"candle":{const a=Pt.candles[n.index];a.lit=!a.lit,a.lit?(ge.playSparkleChime(!0),Pt.spawnMagicBurst(t.clone().add(new N(0,.25,0)),18,16764006,.5),He("🕯️ 暖黄的烛火重新点亮啦")):(a.smokeTimer=2,ge.playCandlePuff(),He("🕯️ 轻轻吹灭了壁炉台蜡烛，缕缕青烟袅袅升起")),rn("cozy");break}case"snowglobe":Pt.snowGlobeState.swirlEnergy=2.8,ge.playBellJingle(),Pt.spawnMagicBurst(t.clone().add(new N(0,.12,.1)),36,15267583,1),rn("cozy"),He("🔮 轻轻摇晃水晶雪花球，雪花在玻璃球内梦幻飞舞 ❄️");break;case"window":kp(),Lp((ct.weatherMode+1)%3);break;case"rocker":Pt.rockerState.vel=Pt.rockerState.vel>=0?-1.15:1.15,ge.playBellJingle(),rn("cozy"),He("⛄ 圣诞树前躺椅上的小雪人悠闲摇晃起来，正在烤火发呆呢～");break;case"carousel":{Pt.tableProps.carouselState.wind(ge.musicEnabled),ge.musicEnabled?ge.playBellJingle():(ge.setMusicEnabled(!0),q0.classList.add("active")),Pt.spawnMagicBurst(t.clone().add(new N(0,.25,0)),34,16769672,.9),rn("carousel"),He("黄铜发条转起来了。听，木马在演奏《平安夜》。",1900);break}case"cookies":{const a=Pt.tableProps.cookieState;if(ge.playBellJingle(),a.eatenCount<a.cookies.length){a.cookies[a.eatenCount].visible=!1,a.eatenCount++;const s=Math.max(.25,1-a.eatenCount*.18);a.milkFill.scale.y=s,a.milkFill.position.y=.055*s,Pt.spawnMagicBurst(t.clone().add(new N(0,.12,0)),20,16770224,.55),He(`🍪 咔嚓！圣诞老人偷偷吃掉 1 块曲奇、喝了口热牛奶（还剩 ${a.cookies.length-a.eatenCount} 块）`)}else a.eatenCount=0,a.cookies.forEach(s=>{s.visible=!0}),a.milkFill.scale.y=1,a.milkFill.position.y=.055,Pt.spawnMagicBurst(t.clone().add(new N(0,.15,0)),28,16766340,.7),He("🍪 叮！刚出炉的星星糖霜曲奇与满杯热牛奶又补满啦 ✨");rn("cookies");break}case"santabook":{const a=Pt.tableProps.santaBookState;if(a.open=e!=="santabook"||!a.open,ge.playSparkleChime(a.open),a.open){const s=$1[a.storyIndex%$1.length];a.storyIndex++,Pt.spawnMagicBurst(t.clone().add(new N(0,.22,0)),44,16770188,.95),He(s,2100)}else He("《平安夜的提灯》合上了。",1300);rn("santabook");break}case"nutcracker":{const a=Pt.tableProps.nutcrackerState;a.saluteTimer=2.6,ge.playBellJingle(),Pt.spawnMagicBurst(t.clone().add(new N(0,.22,0)),24,16765554,.65),rn("nutcracker"),He("胡桃夹子举起金杖，向你行了个礼。",1500);break}case"heartbox":Pi.show();break;case"loveletter":hr.heartbox.open?Pi.revealLetter():Pi.show();break;case"candycane":{const a=Pt.cozyExtras.candyCanes[n.index];a.wobble=1,ge.playBellJingle(),Pt.spawnMagicBurst(t.clone().add(new N(0,.25,0)),22,16750762,.65),rn("cozy"),He("🍬 叮咚！超大薄荷拐杖糖晃呀晃，飘来甜甜的圣诞薄荷香～");break}case"mousehole":{const a=Pt.cozyExtras.mouseHoleState;a.peekTimer=3.4,ge.playBellJingle(),Pt.spawnMagicBurst(t.clone().add(new N(0,.16,.12)),26,16769154,.6),rn("cozy"),He("🐭 吱吱～戴着圣诞帽的小老鼠探出墙角小洞，偷偷瞄了一眼奶酪和拐杖糖！",4200);break}case"plush":{const a=Pt.cozyExtras.plushToys[n.index];a.greet(),ge.init(),ge.playCelestaNote([392,330,587][n.index],.65,.07),Pt.spawnMagicBurst(t.clone().add(new N(0,.12,.08)),8,a.heartColor,.32),rn("cozy"),He(a.name,2400);break}}}const ah=new dm;let Ro=!1,ul=!1,Ic={x:0,y:0},gd=0;function Hd(n,t){const e=new et(n/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);return ah.setFromCamera(e,$e),ah.intersectObjects(Pt.interactables,!1).find(a=>{for(let s=a.object;s;s=s.parent)if(!s.visible)return!1;return!0})||null}Os.addEventListener("pointerdown",n=>{Ro=!0,gd=0,Ic={x:n.clientX,y:n.clientY};const t=Hd(n.clientX,n.clientY);t&&t.object.userData.interact?.type==="fireplace"&&(ul=!0,Os.classList.add("ns-resize"))});window.addEventListener("pointermove",n=>{if(!Ro&&n.target instanceof Element&&!Os.contains(n.target)){fr.classList.add("hidden");return}if(ct.pointerNDC.x=n.clientX/window.innerWidth*2-1,ct.pointerNDC.y=-(n.clientY/window.innerHeight)*2+1,Ro){const r=n.clientX-Ic.x,a=n.clientY-Ic.y;if(gd+=Math.hypot(r,a),Ic={x:n.clientX,y:n.clientY},ul){Wd(ct.flameTarget-a*.0045),fr.textContent=`🔥 壁炉火焰：${Math.round(ct.flameTarget*100)}%`,fr.style.left=`${n.clientX}px`,fr.style.top=`${n.clientY}px`,fr.classList.remove("hidden");return}$e.aspect<1.1&&!ct.detailView?ct.targetPanX=Qt.clamp(ct.targetPanX-r*3.7/window.innerWidth,-1.28,1.82):ct.targetYaw=Qt.clamp(ct.targetYaw-r*.0014,-.24,.24),ct.targetPitch=Math.max(-.1,Math.min(.12,ct.targetPitch+a*.0012));return}const e=Hd(n.clientX,n.clientY)?.object.userData.interact;e&&(e.type!=="loveletter"||jp.dataset.mode==="sealed")?(Os.classList.add("pointer"),fr.textContent=e.label,fr.style.left=`${n.clientX}px`,fr.style.top=`${n.clientY}px`,fr.classList.remove("hidden")):(Os.classList.remove("pointer"),fr.classList.add("hidden"))});window.addEventListener("pointerup",n=>{if(!Ro)return;const t=ul;if(Ro=!1,ul=!1,Os.classList.remove("ns-resize"),gd<26){const e=Hd(n.clientX,n.clientY);e&&e.object.userData.interact?Vp(e.object.userData.interact,e.point):ct.detailView&&Ai(null)}else t&&fr.classList.add("hidden")});yp.addEventListener("input",n=>Wd(parseFloat(n.target.value)/100,!0));wp.addEventListener("click",()=>Sl());gS.addEventListener("click",()=>Op());OS.addEventListener("click",()=>Np());NS.addEventListener("click",()=>kp());V0.addEventListener("click",()=>{Lp(ct.weatherMode===2?ct.snowMode:2),rn("window")});th.addEventListener("click",()=>{const n=!ge.enabled;ge.setEnabled(n),th.classList.toggle("active",n),He(n?"🔊 已开启壁炉木柴劈啪声与冬夜微风白噪音":"🔇 已关闭环境白噪音")});q0.addEventListener("click",()=>{const n=!ge.musicEnabled;ge.setMusicEnabled(n),q0.classList.toggle("active",n),He(n?"🎵 圣诞八音盒正在轻声演奏《平安夜》":"🎵 已暂停圣诞八音盒")});zS.addEventListener("click",()=>jd.classList.toggle("hidden"));XS.addEventListener("click",()=>jd.classList.add("hidden"));eh.addEventListener("click",()=>{ct.clockVisible=!ct.clockVisible,wd.classList.toggle("hidden-clock",!ct.clockVisible||!!ct.detailView||ct.cleanMode),eh.classList.toggle("active",ct.clockVisible)});VS.addEventListener("click",()=>{Vr.render();const n=document.createElement("a");n.href=ir.domElement.toDataURL("image/png"),n.download=`cozy-christmas-wallpaper-${Date.now()}.png`,n.click(),He("📷 已保存当前 3D 圣诞场景为高清 PNG 壁纸！")});function yl(n){ct.cleanMode=n,gp(),Md.hidden=n,wd.classList.toggle("hidden-clock",n||!!ct.detailView||!ct.clockVisible),Td.classList.toggle("hidden",n||!ct.detailView),TS.classList.toggle("hidden-ui",n),Sp.classList.toggle("hidden",!n),n&&jd.classList.add("hidden")}qS.addEventListener("click",()=>yl(!0));Sp.addEventListener("click",()=>yl(!1));(document.documentElement.dataset.wallpaper==="true"||new URLSearchParams(location.search).get("wallpaper")==="1")&&yl(!0);window.addEventListener("keydown",n=>{if(!(n.defaultPrevented||n.isComposing||n.target.closest?.("input,textarea,select,[contenteditable=true]"))&&(n.key==="Escape"&&ct.detailView&&Ai(null),(n.key==="h"||n.key==="H")&&yl(!ct.cleanMode),n.key===" ")){if(n.target.closest?.("button,input"))return;n.preventDefault(),Sl()}});const GS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],RS=["January","February","March","April","May","June","July","August","September","October","November","December"];function qp(){const n=new Date;jS.textContent=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`,wS.textContent=`${GS[n.getDay()]}, ${RS[n.getMonth()]} ${n.getDate()}`,Pt.clockFace.update(n)}qp();setInterval(qp,1e3);const sh=new Fh;function Gp(){requestAnimationFrame(Gp);const n=Math.min(sh.getDelta(),.05),t=sh.elapsedTime;Pt.solsticeBell.update(t,n),ct.flameCurrent+=(ct.flameTarget-ct.flameCurrent)*Math.min(1,n*7);const e=ct.flameCurrent,r=1+Math.sin(t*3.1)*.035+Math.sin(t*5.4)*.022;Pt.fireMats.forEach(X=>{X.uniforms.uTime.value=t,X.uniforms.uIntensity.value=e}),Pt.emberBedMat.uniforms.uTime.value=t,Pt.emberBedMat.uniforms.uIntensity.value=e,Pt.fireMainLight.intensity=Math.pow(e,.85)*6.7*r,Pt.fireMainLight.position.set(.75,.74+e*.14,-.88),Pt.fireInnerLight.intensity=e*5.1*r;const a=Pt.emberGeo.attributes.position.array,s=Pt.emberGeo.attributes.aAlpha.array;for(let X=0;X<Pt.emberData.length;X++){const D=Pt.emberData[X];D.y+=D.vy*(.28+e*1.15)*n;const z=.45+e*.95;D.y>z&&(D.y=.02,D.x=(Math.random()-.5)*(.35+e*.4)),a[X*3]=D.x+Math.sin(t*3.5+D.phase)*.08,a[X*3+1]=D.y,a[X*3+2]=D.z+Math.cos(t*2.8+D.phase)*.05,s[X]=Math.max(0,(1-D.y/z)*Math.min(1,e*1.6))}Pt.emberGeo.attributes.position.needsUpdate=!0,Pt.emberGeo.attributes.aAlpha.needsUpdate=!0;const i=ct.treeLit?1:0;ct.treeIgnite+=(i-ct.treeIgnite)*Math.min(1,n*2.4),ct.starburst=Math.max(0,ct.starburst-n*.85),Pt.treeLightsMat.uniforms.uTime.value=t,Pt.treeLightsMat.uniforms.uIgnite.value=ct.treeIgnite,Pt.treeLightsMat.uniforms.uStarburst.value=ct.starburst,Pt.treeGlowLight.intensity=ct.treeIgnite*(1.69+Math.sin(t*2.4)*.085+ct.starburst*1.25),Pt.starMat.emissiveIntensity=ct.treeIgnite*(1.4+Math.sin(t*3.8)*.25+ct.starburst*1.4),Pt.starLight.intensity=ct.treeIgnite*(1.45+ct.starburst*1.5),Pt.starGroup.rotation.y=Math.sin(t*.85)*.18,Pt.candles.forEach((X,D)=>{X.flameMat.uniforms.uTime.value=t;const z=X.flameMat.uniforms.uLit.value+((X.lit?1:0)-X.flameMat.uniforms.uLit.value)*Math.min(1,n*9);if(X.flameMat.uniforms.uLit.value=z,X.light.intensity=z*(.93+Math.sin(t*3.6+D*2.4)*.036),X.smokeTimer>0){X.smokeTimer=Math.max(0,X.smokeTimer-n);const Mt=1-X.smokeTimer/2;X.smokeMesh.position.y=.58+Mt*.55,X.smokeMesh.position.x=Math.sin(Mt*8)*.04,X.smokeMesh.scale.setScalar(.8+Mt*2.2),X.smokeMat.opacity=Math.sin(Mt*Math.PI)*.34}else X.smokeMat.opacity=0}),Pt.stockings.forEach(X=>{if(X.vel=(X.vel+(X.restAngle-X.angle)*28*n)*Math.pow(.18,n),X.angle+=X.vel*n,X.pivot.rotation.z=X.angle,X.ribbons.update(n),X.treatTimer>0){X.treatTimer=Math.max(0,X.treatTimer-n);const D=1-X.treatTimer/2.2;X.treatGroup.position.y=-.02+Math.sin(D*Math.PI)*.32,X.treatGroup.rotation.y+=n*4.5,X.treatTimer<=0&&(X.treatGroup.visible=!1)}}),Pt.giftBoxes.forEach((X,D)=>{const z=X.open||X.toyTravel>.001?1:0;X.openProgress=Qt.damp(X.openProgress,z,9,n),X.lidGroup.rotation.x=-X.openProgress*1.48,X.open&&(X.jumpTime+=n),X.starlight(X.open,X.jumpTime);const Mt=X.open&&X.openProgress>.89;if(X.toyTravel=Qt.clamp(X.toyTravel+n*(Mt?2.65:-3.8),0,1),X.toyGroup.visible=X.toyTravel>.001,X.toyGroup.visible){const ht=Qt.smoothstep(X.toyTravel,0,.88),Wt=Qt.smoothstep(X.toyTravel,.2,1),wt=Math.sin(t*2.8+D)*.026*Wt;X.toyGroup.position.y=X.boxHeight*(.4+.6*ht)+ht*.14+wt,X.toyGroup.position.z=.115*Wt,X.toyGroup.scale.setScalar(.015+Wt),I8(D,X.toyGroup,X.jumpTime,n)}X.wiggle>0?(X.wiggle=Math.max(0,X.wiggle-n*2.2),X.group.rotation.z=Math.sin((1-X.wiggle)*26)*.07*X.wiggle):X.group.rotation.z=0,X.group.position.y=X.baseY+Math.abs(Math.sin(X.group.rotation.z))*X.halfWidth}),Pt.catState.advance(n,t);const o=Pt.rockerState;o.vel=(o.vel-o.angle*7.5*n)*Math.pow(.68,n),o.angle+=o.vel*n,o.rockAt(o.angle+Math.sin(t*1.1)*.015);const c=Pt.snowGlobeState;c.swirlEnergy=Math.max(.22,c.swirlEnergy*Math.pow(.52,n));const l=c.geo.attributes.position.array;for(let X=0;X<c.data.length;X++){const D=c.data[X];D.angle+=D.speed*c.swirlEnergy*n,D.y-=.035*n,D.y<-.09&&(D.y=.095);const z=D.rad*(.75+.25*Math.sin(D.y*12));l[X*3]=Math.cos(D.angle)*z,l[X*3+1]=D.y+Math.sin(t*2+D.angle)*.012*c.swirlEnergy,l[X*3+2]=Math.sin(D.angle)*z}c.geo.attributes.position.needsUpdate=!0;const u=Pt.tableProps.carouselState;u.advance(ge.musicEnabled),u.setLamps(u.boostTimer>0||ct.detailView==="carousel",n);const d=Pt.tableProps.santaBookState,f=d.open?1:0;d.openProgress=Qt.damp(d.openProgress,f,5.25,n),Math.abs(f-d.openProgress)<3e-4&&(d.openProgress=f),d.pose(d.openProgress,t);const h=Qt.smoothstep(d.openProgress,.26,.94),p=h*(ct.detailView==="santabook"?.039:.021);d.light.intensity=Qt.damp(d.light.intensity,p,4.8,n);for(const X of d.paperLightMaterials){const D=h*(ct.detailView==="santabook"?1.45:.83);X.emissiveIntensity=Qt.damp(X.emissiveIntensity,D,4.8,n)}const b=Pt.tableProps.nutcrackerState;b.saluteTimer>0?(b.saluteTimer=Math.max(0,b.saluteTimer-n),b.armR.rotation.x=-1.25+Math.sin(t*10)*.14,b.jaw.position.y=.255-Math.abs(Math.sin(t*16))*.014):(b.armR.rotation.x*=.88,b.jaw.position.y=.255),hr.heartbox.update(n),ll&&hr.heartbox.letterReady&&(ll=!1,Pi.finishReveal()),Pt.cozyExtras.candyCanes.forEach(X=>{X.wobble>0?(X.wobble=Math.max(0,X.wobble-n*1.8),X.group.rotation.z=X.baseRotZ+Math.sin(X.wobble*22)*.14*X.wobble):X.group.rotation.z=X.baseRotZ});const m=Pt.cozyExtras.mouseHoleState;if(m.peekTimer>0){m.peekTimer=Math.max(0,m.peekTimer-n);const X=1-m.peekTimer/3.4,D=Math.sin(Math.min(1,X*4)*Math.PI*.5)*Math.sin(Math.min(1,(1-X)*4)*Math.PI*.5);m.mouseChar.position.z=-.04+D*.16,m.mouseChar.rotation.y=Math.sin(t*7.5)*.35*D,m.mouseChar.position.y=.06+Math.abs(Math.sin(t*9))*.015*D}else m.mouseChar.position.z=-.04;Pt.cozyExtras.plushToys.forEach(X=>X.animate(n));const x=ct.weatherMode===2?1:0;ct.auroraCurrent+=(x-ct.auroraCurrent)*Math.min(1,n*1.8),Pt.winterSkyMat.uniforms.uTime.value=t,Pt.winterSkyMat.uniforms.uAurora.value=ct.auroraCurrent,Pt.moonLight.color.setHex(ct.weatherMode===2?7004858:8037608);const P=ct.weatherMode===1?2.4:1,S=Pt.snowGeo.attributes.position.array;for(let X=0;X<Pt.snowData.length;X++){const D=Pt.snowData[X];D.y-=D.vy*P*n,D.x+=(D.vx*P+Math.sin(t*1.4+D.phase)*.12)*n,D.y<.7&&(D.y=4.45,D.x=(Math.random()-.5)*2.2),D.x<-1.15&&(D.x=1.15),D.x>1.15&&(D.x=-1.15),S[X*3]=D.x,S[X*3+1]=D.y,S[X*3+2]=D.z}if(Pt.snowGeo.attributes.position.needsUpdate=!0,ct.sleighActive){ct.sleighProgress=Math.min(1,ct.sleighProgress+n/zp);const X=ct.sleighProgress;Xp(X),X>=1&&(ct.sleighActive=!1,Pt.sleighGroup.visible=!1)}const v=Pt.burstGeo.attributes.position.array,T=Pt.burstGeo.attributes.aAlpha.array;let j=!1;for(let X=0;X<Pt.burstParticles.length;X++){const D=Pt.burstParticles[X];D.active&&(j=!0,D.life+=n,D.life>=D.maxLife?(D.active=!1,T[X]=0,v[X*3+1]=-10):(D.x+=D.vx*n,D.y+=D.vy*n,D.z+=D.vz*n,D.vy-=1.05*n,D.vx*=.985,D.vz*=.985,v[X*3]=D.x,v[X*3+1]=D.y,v[X*3+2]=D.z,T[X]=Math.sin((1-D.life/D.maxLife)*Math.PI*.5)))}j&&(Pt.burstGeo.attributes.position.needsUpdate=!0,Pt.burstGeo.attributes.aAlpha.needsUpdate=!0);const M=Pt.dustGeo.attributes.position.array;for(let X=0;X<Pt.dustData.length;X++){const D=Pt.dustData[X];M[X*3]=D.x+Math.sin(t*D.spd+D.phase)*.25,M[X*3+1]=D.y+Math.cos(t*D.spd*.8+D.phase)*.16,M[X*3+2]=D.z+Math.sin(t*D.spd*.6+D.phase)*.18}Pt.dustGeo.attributes.position.needsUpdate=!0,Pt.hearthFloorHaloMat.uniforms.uOpacity.value=(.04+e*.15)*r,Pt.candleHalos.forEach((X,D)=>{const z=Pt.candles[D].flameMat.uniforms.uLit.value;X.uniforms.uOpacity.value=z*(.14+Math.sin(t*3+D*2.4)*.01)}),ct.orbitYaw+=(ct.targetYaw-ct.orbitYaw)*Math.min(1,n*4.5),ct.orbitPitch+=(ct.targetPitch-ct.orbitPitch)*Math.min(1,n*4.5),ct.panX+=(ct.targetPanX-ct.panX)*Math.min(1,n*7.5);const W=ct.detailView?1:0,y=1-Math.exp(-n*5.2);ct.zoomBlend+=(W-ct.zoomBlend)*y,wo.lerp(No,y),ui.lerp(dr,y);const w=ct.zoomBlend,g=w*w*(3-2*w),V=ct.detailView&&ct.detailView!=="table";Ua.intensity+=((V?2*g:0)-Ua.intensity)*y;const q=(ct.pointerNDC.x*.22+ct.orbitYaw*2.4+Math.sin(t*.28)*.06)*(1-g*.72),J=(ct.pointerNDC.y*.12+ct.orbitPitch*1.4+Math.cos(t*.35)*.04)*(1-g*.72),R=Si.x+q+ct.panX,A=Si.y+J,U=Si.z,G=yi.x+ct.orbitYaw*.45+ct.panX,B=yi.y+ct.orbitPitch*.35,ut=yi.z,_=wo.x+ct.pointerNDC.x*.065,Q=wo.y+ct.pointerNDC.y*.04,nt=wo.z,E=ui.x,st=ui.y,yt=ui.z;$e.position.set(Qt.lerp(R,_,g),Qt.lerp(A,Q,g),Qt.lerp(U,nt,g)),$e.lookAt(Qt.lerp(G,E,g),Qt.lerp(B,st,g),Qt.lerp(ut,yt,g));const ft=ct.detailView==="heartbox"&&!jp.hidden,dt=ft&&innerWidth>640?-Math.min(350,innerWidth*.36)*.48:0,rt=ft&&innerWidth<=640?innerHeight*.2:0,K=Qt.damp($e.view?.enabled?$e.view.offsetX:0,dt,7,n),pt=Qt.damp($e.view?.enabled?$e.view.offsetY:0,rt,7,n);Math.abs(K)>.25||Math.abs(pt)>.25?$e.setViewOffset(innerWidth,innerHeight,K,pt,innerWidth,innerHeight):$e.view?.enabled&&$e.clearViewOffset(),Zr.enabled=!!V&&g>.62,Zr.enabled&&(Zr.uniforms.sceneDepth.value=Vr.readBuffer.depthTexture,Zr.uniforms.focusDistance.value=$e.position.distanceTo(ui),Zr.uniforms.amount.value=Qt.smoothstep(g,.62,1)),(window.__PARLOUR__&&window.__PARLOUR__.onFrame.forEach(fn=>fn(n,t)),Vr.render())}Mr&&(Ai("heartbox"),Pi.show());window.__PARLOUR__={scene:ns,camera:$e,renderer:ir,composer:Vr,bloom:SS,vignette:vp,Pt,ge,ct,He,Ai,Hp,No,dr,Si,yi,Zr,Ua,fp:window.__PARLOUR_FP__,T:{Scene:xx,PerspectiveCamera:Kn,WebGLRenderer:Yv,Group:vt,Mesh:L,Points:Va,BufferGeometry:Ft,BufferAttribute:Se,ShaderMaterial:Ue,AdditiveBlending:Lr,BoxGeometry:Gt,PlaneGeometry:De,CylinderGeometry:Zt,SphereGeometry:Et,TubeGeometry:Ze,CatmullRomCurve3:We,mergeAdd:X0,MeshStandardMaterial:lt,MeshBasicMaterial:tn,CanvasTexture:Ae,PointLight:gn,Color:At,Vector3:N,SRGBColorSpace:le,DoubleSide:Bt},onFrame:[],onClick:null,onFocus:null};if(window.__initParlourAddons){window.__initParlourAddons(window.__PARLOUR__);}else{window.addEventListener('DOMContentLoaded',()=>window.__initParlourAddons&&window.__initParlourAddons(window.__PARLOUR__));}Gp();