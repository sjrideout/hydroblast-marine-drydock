(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ir="172",Qd=0,Jc=1,ef=2,Zu=1,Ju=2,ii=3,Fn=0,rn=1,sn=2,Pi=0,hi=1,ml=2,Qc=3,eh=4,tf=5,Ki=100,nf=101,sf=102,rf=103,of=104,af=200,lf=201,cf=202,hf=203,gl=204,_l=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,_f=212,vf=213,xf=214,vl=0,xl=1,yl=2,Fs=3,Ml=4,Sl=5,bl=6,wl=7,Qu=0,yf=1,Mf=2,Ii=0,Sf=1,bf=2,wf=3,ed=4,Tf=5,Af=6,Ef=7,th="attached",Cf="detached",td=300,Bs=301,Os=302,wr=303,Tl=304,Qo=306,jt=1e3,bn=1001,Xo=1002,on=1003,nd=1004,mr=1005,wt=1006,Bo=1007,Xn=1008,Bn=1009,id=1010,sd=1011,Tr=1012,mc=1013,Di=1014,$t=1015,li=1016,gc=1017,_c=1018,zs=1020,rd=35902,od=1021,ad=1022,Kt=1023,ld=1024,cd=1025,Ds=1026,ks=1027,vc=1028,ea=1029,hd=1030,xc=1031,yc=1033,Oo=33776,zo=33777,ko=33778,Vo=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Pl=36196,Il=37492,Dl=37496,Ll=37808,Ul=37809,Nl=37810,Fl=37811,Bl=37812,Ol=37813,zl=37814,kl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Ho=36492,Yl=36494,jl=36495,ud=36283,$l=36284,Kl=36285,Zl=36286,Ar=2300,Er=2301,la=2302,nh=2400,ih=2401,sh=2402,Rf=2500,Pf=0,dd=1,Jl=2,If=3200,Df=3201,fd=0,Lf=1,Ei="",gt="srgb",Gt="srgb-linear",qo="linear",ct="srgb",es=7680,rh=519,Uf=512,Nf=513,Ff=514,pd=515,Bf=516,Of=517,zf=518,kf=519,Ql=35044,Vf=35048,oh="300 es",ci=2e3,Yo=2001;class qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const _r=Math.PI/180,Vs=180/Math.PI;function Nn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[r&255]+Xt[r>>8&255]+Xt[r>>16&255]+Xt[r>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Oe(r,e,t){return Math.max(e,Math.min(t,r))}function Mc(r,e){return(r%e+e)%e}function Hf(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Gf(r,e,t){return r!==e?(t-r)/(e-r):0}function vr(r,e,t){return(1-t)*r+t*e}function Wf(r,e,t,n){return vr(r,e,1-Math.exp(-t*n))}function Xf(r,e=1){return e-Math.abs(Mc(r,e*2)-e)}function qf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Yf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function jf(r,e){return r+Math.floor(Math.random()*(e-r+1))}function $f(r,e){return r+Math.random()*(e-r)}function Kf(r){return r*(.5-Math.random())}function Zf(r){r!==void 0&&(ah=r);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jf(r){return r*_r}function Qf(r){return r*Vs}function ep(r){return(r&r-1)===0&&r!==0}function tp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function np(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ip(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const st={DEG2RAD:_r,RAD2DEG:Vs,generateUUID:Nn,clamp:Oe,euclideanModulo:Mc,mapLinear:Hf,inverseLerp:Gf,lerp:vr,damp:Wf,pingpong:Xf,smoothstep:qf,smootherstep:Yf,randInt:jf,randFloat:$f,randFloatSpread:Kf,seededRandom:Zf,degToRad:Jf,radToDeg:Qf,isPowerOfTwo:ep,ceilPowerOfTwo:tp,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:rt,denormalize:Ln};class re{constructor(e=0,t=0){re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,s,o,a,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],y=i[4],_=i[7],w=i[2],T=i[5],b=i[8];return s[0]=o*x+a*v+l*w,s[3]=o*m+a*y+l*T,s[6]=o*p+a*_+l*b,s[1]=c*x+h*v+u*w,s[4]=c*m+h*y+u*T,s[7]=c*p+h*_+u*b,s[2]=d*x+f*v+g*w,s[5]=d*m+f*y+g*T,s[8]=d*p+f*_+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new Ue;function md(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sp(){const r=Cr("canvas");return r.style.display="block",r}const lh={};function Es(r){r in lh||(lh[r]=!0,console.warn(r))}function rp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function op(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ap(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ch=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const r={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Gt]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),r}const Xe=lp();function ui(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ls(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ts;class cp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=Cr("canvas")),ts.width=e.width,ts.height=e.height;const n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hp=0;class gd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ha(i[o].image)):s.push(ha(i[o]))}else s=ha(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ha(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;class It extends qs{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=bn,i=bn,s=wt,o=Xn,a=Kt,l=Bn,c=It.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Nn(),this.name="",this.source=new gd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=td;It.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,i=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,w=(p+1)/2,T=(h+d)/4,b=(u+x)/4,A=(g+m)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=b/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=A/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=b/s,i=A/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends qs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends dp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _d extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fp extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),T=Math.atan2(w,p*v);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}const _=a*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new C,uh=new Vt;class Ve{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),zr.subVectors(this.max,Js),ns.subVectors(e.a,Js),is.subVectors(e.b,Js),ss.subVectors(e.c,Js),gi.subVectors(is,ns),_i.subVectors(ss,is),Fi.subVectors(ns,ss);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!da(t,ns,is,ss,zr)||(t=[1,0,0,0,1,0,0,0,1],!da(t,ns,is,ss,zr))?!1:(kr.crossVectors(gi,_i),t=[kr.x,kr.y,kr.z],da(t,ns,is,ss,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Kn=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,Or=new Ve,ns=new C,is=new C,ss=new C,gi=new C,_i=new C,Fi=new C,Js=new C,zr=new C,kr=new C,Bi=new C;function da(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Bi.fromArray(r,s);const a=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const pp=new Ve,Qs=new C,fa=new C;class Ht{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);const t=Qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(fa)),this.expandByPoint(Qs.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zn=new C,pa=new C,Vr=new C,vi=new C,ma=new C,Hr=new C,ga=new C;class Ys{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pa.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(pa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=vi.dot(this.direction),l=-vi.dot(Vr),c=vi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pa).addScaledVector(Vr,d),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,i,s){ma.subVectors(t,e),Hr.subVectors(n,e),ga.crossVectors(ma,Hr);let o=this.direction.dot(ga),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);const l=a*this.direction.dot(Hr.crossVectors(vi,Hr));if(l<0)return null;const c=a*this.direction.dot(ma.cross(vi));if(c<0||l+c>o)return null;const h=-a*vi.dot(ga);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){const i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),Gr.crossVectors(un,xi),i[0]=xi.x,i[4]=Gr.x,i[8]=un.x,i[1]=xi.y,i[5]=Gr.y,i[9]=un.y,i[2]=xi.z,i[6]=Gr.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],w=n[15],T=i[0],b=i[4],A=i[8],S=i[12],M=i[1],E=i[5],I=i[9],D=i[13],L=i[2],N=i[6],F=i[10],G=i[14],V=i[3],Z=i[7],te=i[11],de=i[15];return s[0]=o*T+a*M+l*L+c*V,s[4]=o*b+a*E+l*N+c*Z,s[8]=o*A+a*I+l*F+c*te,s[12]=o*S+a*D+l*G+c*de,s[1]=h*T+u*M+d*L+f*V,s[5]=h*b+u*E+d*N+f*Z,s[9]=h*A+u*I+d*F+f*te,s[13]=h*S+u*D+d*G+f*de,s[2]=g*T+x*M+m*L+p*V,s[6]=g*b+x*E+m*N+p*Z,s[10]=g*A+x*I+m*F+p*te,s[14]=g*S+x*D+m*G+p*de,s[3]=v*T+y*M+_*L+w*V,s[7]=v*b+y*E+_*N+w*Z,s[11]=v*A+y*I+_*F+w*te,s[15]=v*S+y*D+_*G+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,w=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,T=t*v+n*y+i*_+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return e[0]=v*b,e[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*b,e[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*b,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*b,e[4]=y*b,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*b,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*b,e[7]=(o*d*s-h*l*s+h*i*c-t*d*c-o*i*f+t*l*f)*b,e[8]=_*b,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*p-t*u*p)*b,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*b,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*b,e[12]=w*b,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*b,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*b,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*b,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=l*c,y=l*h,_=l*u,w=n.x,T=n.y,b=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+_)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+y)*b,i[9]=(m-v)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=rs.set(i[0],i[1],i[2]).length();const o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);const c=1/s,h=1/o,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=ci){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===ci)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Yo)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=ci){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-s),d=(t+e)*c,f=(n+i)*h;let g,x;if(a===ci)g=(o+s)*u,x=-2*u;else if(a===Yo)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new C,Rn=new xe,mp=new C(0,0,0),gp=new C(1,1,1),xi=new C,Gr=new C,un=new C,dh=new xe,fh=new Vt;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _p=0;const ph=new C,os=new Vt,Jn=new xe,Wr=new C,er=new C,vp=new C,xp=new Vt,mh=new C(1,0,0),gh=new C(0,1,0),_h=new C(0,0,1),vh={type:"added"},yp={type:"removed"},as={type:"childadded",child:null},_a={type:"childremoved",child:null};class ut extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new C,t=new gn,n=new Vt,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Ue}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(er,Wr,this.up):Jn.lookAt(Wr,er,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Jn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new C(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new C,Qn=new C,va=new C,ei=new C,ls=new C,cs=new C,xh=new C,xa=new C,ya=new C,Ma=new C,Sa=new Je,ba=new Je,wa=new Je;class Nt{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Pn.subVectors(i,t),Qn.subVectors(n,t),va.subVectors(e,t);const o=Pn.dot(Pn),a=Pn.dot(Qn),l=Pn.dot(va),c=Qn.dot(Qn),h=Qn.dot(va),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Sa.setScalar(0),ba.setScalar(0),wa.setScalar(0),Sa.fromBufferAttribute(e,t),ba.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Sa,s.x),o.addScaledVector(ba,s.y),o.addScaledVector(wa,s.z),o}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),Qn.subVectors(e,t),Pn.cross(Qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Pn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Nt.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;ls.subVectors(i,n),cs.subVectors(s,n),xa.subVectors(e,n);const l=ls.dot(xa),c=cs.dot(xa);if(l<=0&&c<=0)return t.copy(n);ya.subVectors(e,i);const h=ls.dot(ya),u=cs.dot(ya);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ls,o);Ma.subVectors(e,s);const f=ls.dot(Ma),g=cs.dot(Ma);if(g>=0&&f<=g)return t.copy(s);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(cs,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(xh,a);const p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Ta(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Mc(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ta(o,s,e+1/3),this.g=Ta(o,s,e),this.b=Ta(o,s,e-1/3)}return Xe.toWorkingColorSpace(this,i),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Xe.fromWorkingColorSpace(qt.copy(this),e),Math.round(Oe(qt.r*255,0,255))*65536+Math.round(Oe(qt.g*255,0,255))*256+Math.round(Oe(qt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,s=qt.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=gt){Xe.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Xr);const n=vr(yi.h,Xr.h,t),i=vr(yi.s,Xr.s,t),s=vr(yi.l,Xr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new Se;Se.NAMES=vd;let Mp=0;class qn extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=hi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==_l&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Un extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ai=Sp();function Sp(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function bp(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Oe(r,-65504,65504),ai.floatView[0]=r;const e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function wp(r){const e=r>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(r&1023)]+ai.exponentTable[e],ai.floatView[0]}const qr={toHalfFloat:bp,fromHalfFloat:wp},Et=new C,Yr=new re;class We{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=$t,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}}class xd extends We{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yd extends We{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends We{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Tp=0;const yn=new xe,Aa=new ut,hs=new C,dn=new Ve,tr=new Ve,Ut=new C;class ft extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?yd:xd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Aa.lookAt(e),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(dn.min,tr.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,tr.max),dn.expandByPoint(Ut)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),Ut.add(hs)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new C,l[A]=new C;const c=new C,h=new C,u=new C,d=new re,f=new re,g=new re,x=new C,m=new C;function p(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[A].add(x),a[S].add(x),a[M].add(x),l[A].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){const M=v[A],E=M.start,I=M.count;for(let D=E,L=E+I;D<L;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new C,_=new C,w=new C,T=new C;function b(A){w.fromBufferAttribute(i,A),T.copy(w);const S=a[A];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);const E=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,E)}for(let A=0,S=v.length;A<S;++A){const M=v[A],E=M.start,I=M.count;for(let D=E,L=E+I;D<L;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,s=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new We(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new xe,Oi=new Ys,jr=new Ht,Mh=new C,$r=new C,Kr=new C,Zr=new C,Ea=new C,Jr=new C,Sh=new C,Qr=new C;class ne extends ut{constructor(e=new ft,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Ea.fromBufferAttribute(u,e),o?Jr.addScaledVector(Ea,h):Jr.addScaledVector(Ea.sub(t),h))}t.add(Jr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),!(jr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(jr,Mh)===null||Oi.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(yh.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){const T=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);i=eo(this,p,e,n,c,h,u,T,b,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=eo(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){const T=_,b=_+1,A=_+2;i=eo(this,p,e,n,c,h,u,T,b,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=m,y=m+1,_=m+2;i=eo(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Ap(r,e,t,n,i,s,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Fn,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:r}}function eo(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,$r),r.getVertexPosition(l,Kr),r.getVertexPosition(c,Zr);const h=Ap(r,e,t,n,$r,Kr,Zr,Sh);if(h){const u=new C;Nt.getBarycoord(Sh,$r,Kr,Zr,u),i&&(h.uv=Nt.getInterpolatedAttribute(i,a,l,c,u,new re)),s&&(h.uv1=Nt.getInterpolatedAttribute(s,a,l,c,u,new re)),o&&(h.normal=Nt.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};Nt.getNormal($r,Kr,Zr,d.normal),h.face=d,h.barycoord=u}return h}class ht extends ft{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(x,m,p,v,y,_,w,T,b,A,S){const M=_/b,E=w/A,I=_/2,D=w/2,L=T/2,N=b+1,F=A+1;let G=0,V=0;const Z=new C;for(let te=0;te<F;te++){const de=te*E-D;for(let Me=0;Me<N;Me++){const Ce=Me*M-I;Z[x]=Ce*v,Z[m]=de*y,Z[p]=L,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Me/b),u.push(1-te/A),G+=1}}for(let te=0;te<A;te++)for(let de=0;de<b;de++){const Me=d+de+N*te,Ce=d+de+N*(te+1),Y=d+(de+1)+N*(te+1),Q=d+(de+1)+N*te;l.push(Me,Ce,Q),l.push(Ce,Y,Q),V+=6}a.addGroup(f,V,S),f+=V,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(r){const e={};for(let t=0;t<r.length;t++){const n=Hs(r[t]);for(const i in n)e[i]=n[i]}return e}function Ep(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Md(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Cp={clone:Hs,merge:tn};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sd extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new C,bh=new re,wh=new re;class nn extends Sd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,bh,wh),t.subVectors(wh,bh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const us=-90,ds=1;class Ip extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(us,ds,e,t);i.layers=this.layers,this.add(i);const s=new nn(us,ds,e,t);s.layers=this.layers,this.add(s);const o=new nn(us,ds,e,t);o.layers=this.layers,this.add(o);const a=new nn(us,ds,e,t);a.layers=this.layers,this.add(a);const l=new nn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new nn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bd extends It{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dp extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ht(5,5,5),s=new Ft({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Pi});s.uniforms.tEquirect.value=t;const o=new ne(i,s),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=wt),new Ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class bc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new bc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wc extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new C;class Tc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Th=new C,Ah=new Je,Eh=new Je,Up=new C,Ch=new xe,to=new C,Ca=new Ht,Rh=new xe,Ra=new Ys;class Np extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1&&(Rh.copy(i).invert(),Ra.copy(e.ray).applyMatrix4(Rh),!(this.boundingBox!==null&&Ra.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ah.fromBufferAttribute(i.attributes.skinIndex,e),Eh.fromBufferAttribute(i.attributes.skinWeight,e),Th.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Eh.getComponent(s);if(o!==0){const a=Ah.getComponent(s);Ch.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Up.copy(Th).applyMatrix4(Ch),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class wd extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Us extends It{constructor(e=null,t=1,n=1,i,s,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ph=new xe,Fp=new xe;class Ac{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Fp;Ph.multiplyMatrices(a,t[s]),Ph.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ac(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Us(t,e,e,Kt,$t);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new wd),this.bones.push(o),this.boneInverses.push(new xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ec extends We{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fs=new xe,Ih=new xe,no=[],Dh=new Ve,Bp=new xe,nr=new ne,ir=new Ht;class Hn extends ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Dh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),ir.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,fs),Ih.multiplyMatrices(n,fs),nr.matrixWorld=Ih,nr.raycast(e,no);for(let o=0,a=no.length;o<a;o++){const l=no[o];l.instanceId=s,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(i*this.count),i,this.count,vc,$t));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Pa=new C,Op=new C,zp=new Ue;class ri{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Pa.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(Pa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Ht,io=new C;class Dr{constructor(e=new ri,t=new ri,n=new ri,i=new ri,s=new ri,o=new ri){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-s,d-c,m-f,_-p).normalize(),n[1].setComponents(l+s,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+v).normalize(),n[3].setComponents(l-o,d-h,m-g,_-v).normalize(),n[4].setComponents(l-a,d-u,m-x,_-y).normalize(),t===ci)n[5].setComponents(l+a,d+u,m+x,_+y).normalize();else if(t===Yo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ia(r,e){return r-e}function kp(r,e){return r.z-e.z}function Vp(r,e){return e.z-r.z}class Hp{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const cn=new xe,Gp=new Se(1,1,1),Da=new Dr,so=new Ve,ki=new Ht,sr=new C,Lh=new C,Wp=new C,La=new Hp,Yt=new ne,ro=[];function Xp(r,e,t=0){const n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){const i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,r.getComponent(s,o))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Vi(r,e){if(r.constructor!==e.constructor){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{const t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}class qp extends ne{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new ft,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new Us(t,e,e,Kt,$t);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new Us(t,e,e,ea,Di);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new Us(t,e,e,Kt,$t);n.colorSpace=Xe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in e.attributes){const o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new We(h,l,c);t.setAttribute(s,u)}if(e.getIndex()!==null){const s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new We(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,cn),this.getBoundingBoxAt(s,so).applyMatrix4(cn),e.union(so)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,cn),this.getBoundingSphereAt(s,ki).applyMatrix4(cn),e.union(ki)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ia),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;cn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;const o=this._colorsTexture;return o&&(Gp.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ia),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const u=t.getAttribute(h),d=n.getAttribute(h);Xp(u,d,l);const f=u.itemSize;for(let g=u.count,x=c;g<x;g++){const m=l+g;for(let p=0;p<f;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,l+o.getX(d));for(let d=o.count,f=u;d<f;d++)s.setX(h+d,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){const l=i[o],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){const{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=s.index,g=f.array,x=e-u;for(let m=h;m<h+d;m++)g[m]=g[m]+x;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:h,reservedVertexCount:u}=c,d=s.attributes;for(const f in d){const g=d[f],{array:x,itemSize:m}=g;x.copyWithin(e*m,h*m,(h+u)*m),g.addUpdateRange(e*m,u*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const s=new Ve,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),s.expandByPoint(sr.fromBufferAttribute(a,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const s=new Ht;this.getBoundingBoxAt(e,so),so.getCenter(s.center);const o=n.index,a=n.attributes.position;let l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),sr.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(sr))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Ia);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),s=new Int32Array(e);Vi(this._multiDrawCounts,i),Vi(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;const o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Vi(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Vi(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Vi(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ft,this._initializeGeometry(s));const o=this.geometry;s.index&&Vi(s.index.array,o.index.array);for(const a in s.attributes)Vi(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Yt.material=this.material,Yt.geometry.index=o.index,Yt.geometry.attributes=o.attributes,Yt.geometry.boundingBox===null&&(Yt.geometry.boundingBox=new Ve),Yt.geometry.boundingSphere===null&&(Yt.geometry.boundingSphere=new Ht);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=i[c];Yt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Yt.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,Yt.geometry.boundingBox),this.getBoundingSphereAt(c,Yt.geometry.boundingSphere),Yt.raycast(e,ro);for(let u=0,d=ro.length;u<d;u++){const f=ro[u];f.object=this,f.batchId=a,t.push(f)}ro.length=0}Yt.material=null,Yt.geometry.index=null,Yt.geometry.attributes={},Yt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,g=f.image.data;d&&(cn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Da.setFromProjectionMatrix(cn,e.coordinateSystem));let x=0;if(this.sortObjects){cn.copy(this.matrixWorld).invert(),sr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(cn),Lh.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(cn);for(let v=0,y=l.length;v<y;v++)if(l[v].visible&&l[v].active){const _=l[v].geometryIndex;this.getMatrixAt(v,cn),this.getBoundingSphereAt(_,ki).applyMatrix4(cn);let w=!1;if(d&&(w=!Da.intersectsSphere(ki)),!w){const T=u[_],b=Wp.subVectors(ki.center,sr).dot(Lh);La.push(T.start,T.count,b,v)}}const m=La.list,p=this.customSort;p===null?m.sort(s.transparent?Vp:kp):p.call(this,m,n);for(let v=0,y=m.length;v<y;v++){const _=m[v];c[x]=_.start*a,h[x]=_.count,g[x]=_.index,x++}La.reset()}else for(let m=0,p=l.length;m<p;m++)if(l[m].visible&&l[m].active){const v=l[m].geometryIndex;let y=!1;if(d&&(this.getMatrixAt(m,cn),this.getBoundingSphereAt(v,ki).applyMatrix4(cn),y=!Da.intersectsSphere(ki)),!y){const _=u[v];c[x]=_.start*a,h[x]=_.count,g[x]=m,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}}class Td extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jo=new C,$o=new C,Uh=new xe,rr=new Ys,oo=new Ht,Ua=new C,Nh=new C;class Lr extends ut{constructor(e=new ft,t=new Td){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)jo.fromBufferAttribute(t,i-1),$o.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo($o);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=s,e.ray.intersectsSphere(oo)===!1)return;Uh.copy(i).invert(),rr.copy(e.ray).applyMatrix4(Uh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),v=h.getX(x+1),y=ao(this,e,rr,l,p,v);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=ao(this,e,rr,l,x,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){const p=ao(this,e,rr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=ao(this,e,rr,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ao(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(jo.fromBufferAttribute(o,i),$o.fromBufferAttribute(o,s),t.distanceSqToSegment(jo,$o,Ua,Nh)>n)return;Ua.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ua);if(!(l<e.near||l>e.far))return{distance:l,point:Nh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Fh=new C,Bh=new C;class Ec extends Lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Fh.fromBufferAttribute(t,i),Bh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fh.distanceTo(Bh);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cc extends Lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ad extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Oh=new xe,tc=new Ys,lo=new Ht,co=new C;class Rr extends ut{constructor(e=new ft,t=new Ad){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=s,e.ray.intersectsSphere(lo)===!1)return;Oh.copy(i).invert(),tc.copy(e.ray).applyMatrix4(Oh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);co.fromBufferAttribute(u,m),zh(co,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)co.fromBufferAttribute(u,g),zh(co,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zh(r,e,t,n,i,s,o){const a=tc.distanceSqToPoint(r);if(a<t){const l=new C;tc.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class vt extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}class xr extends It{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ed extends It{constructor(e,t,n,i,s,o,a,l,c,h=Ds){if(h!==Ds&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=Di),n===void 0&&h===ks&&(n=zs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new re:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],s=[],o=[],a=new C,l=new xe;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new C)}s[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Oe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Oe(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cd extends mi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yp extends Cd{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rc(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const ho=new C,Na=new Rc,Fa=new Rc,Ba=new Rc;class Rd extends mi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ho.subVectors(i[0],i[1]).add(i[0]),c=ho);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ho.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ho),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Na.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ba.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ba.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Na.calc(l),Fa.calc(l),Ba.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kh(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function jp(r,e){const t=1-r;return t*t*e}function $p(r,e){return 2*(1-r)*r*e}function Kp(r,e){return r*r*e}function yr(r,e,t,n){return jp(r,e)+$p(r,t)+Kp(r,n)}function Zp(r,e){const t=1-r;return t*t*t*e}function Jp(r,e){const t=1-r;return 3*t*t*r*e}function Qp(r,e){return 3*(1-r)*r*r*e}function em(r,e){return r*r*r*e}function Mr(r,e,t,n,i){return Zp(r,e)+Jp(r,t)+Qp(r,n)+em(r,i)}class tm extends mi{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,i.x,s.x,o.x,a.x),Mr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nm extends mi{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Mr(e,i.x,s.x,o.x,a.x),Mr(e,i.y,s.y,o.y,a.y),Mr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class im extends mi{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends mi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rm extends mi{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(yr(e,i.x,s.x,o.x),yr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends mi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(yr(e,i.x,s.x,o.x),yr(e,i.y,s.y,o.y),yr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class om extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(kh(a,l.x,c.x,h.x,u.x),kh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new re().fromArray(i))}return this}}var am=Object.freeze({__proto__:null,ArcCurve:Yp,CatmullRomCurve3:Rd,CubicBezierCurve:tm,CubicBezierCurve3:nm,EllipseCurve:Cd,LineCurve:im,LineCurve3:sm,QuadraticBezierCurve:rm,QuadraticBezierCurve3:Pd,SplineCurve:om});class Pc extends ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new C,h=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yt extends ft{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){const _=new C,w=new C;let T=0;const b=(t-e)/n;for(let A=0;A<=s;A++){const S=[],M=A/s,E=M*(t-e)+e;for(let I=0;I<=i;I++){const D=I/i,L=D*l+a,N=Math.sin(L),F=Math.cos(L);w.x=E*N,w.y=-M*n+m,w.z=E*F,u.push(w.x,w.y,w.z),_.set(N,b,F).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-M),S.push(g++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){const M=x[S][A],E=x[S+1][A],I=x[S+1][A+1],D=x[S][A+1];(e>0||S!==0)&&(h.push(M,E,D),T+=3),(t>0||S!==s-1)&&(h.push(E,I,D),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){const w=g,T=new re,b=new C;let A=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const E=g;for(let I=0;I<=i;I++){const L=I/i*l+a,N=Math.cos(L),F=Math.sin(L);b.x=S*F,b.y=m*M,b.z=S*N,u.push(b.x,b.y,b.z),d.push(0,M,0),T.x=N*.5+.5,T.y=F*.5*M+.5,f.push(T.x,T.y),g++}for(let I=0;I<i;I++){const D=w+I,L=E+I;_===!0?h.push(L,L+1,D):h.push(L+1,L,D),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ji extends yt{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ji(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new C,_=new C,w=new C;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],w),l(y,_,w,v)}function l(v,y,_,w){const T=w+1,b=[];for(let A=0;A<=T;A++){b[A]=[];const S=v.clone().lerp(_,A/T),M=y.clone().lerp(_,A/T),E=T-A;for(let I=0;I<=E;I++)I===0&&A===T?b[A][I]=S:b[A][I]=S.clone().lerp(M,I/E)}for(let A=0;A<T;A++)for(let S=0;S<2*(T-A)-1;S++){const M=Math.floor(S/2);S%2===0?(d(b[A][M+1]),d(b[A+1][M]),d(b[A][M])):(d(b[A][M+1]),d(b[A+1][M+1]),d(b[A+1][M]))}}function c(v){const y=new C;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const v=new C;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const _=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(_,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],w=o[v+4],T=Math.max(y,_,w),b=Math.min(y,_,w);T>.9&&b<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new C,y=new C,_=new C,w=new C,T=new re,b=new re,A=new re;for(let S=0,M=0;S<s.length;S+=9,M+=6){v.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),T.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),w.copy(v).add(y).add(_).divideScalar(3);const E=m(w);x(T,M+0,v,E),x(b,M+2,y,E),x(A,M+4,_,E)}}function x(v,y,_,w){w<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.vertices,e.indices,e.radius,e.details)}}class Ic extends ta{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ic(e.radius,e.detail)}}class Dc extends ta{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dc(e.radius,e.detail)}}class di extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*d-o;for(let y=0;y<c;y++){const _=y*u-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const y=v+c*p,_=v+c*(p+1),w=v+1+c*(p+1),T=v+1+c*p;f.push(y,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lc extends ft{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new C,g=new re;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const v=p+m,y=v,_=v+n+1,w=v+n+2,T=v+1;a.push(y,_,T),a.push(_,w,T)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kn extends ft{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,d=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const T=w/t;u.x=-e*Math.cos(i+T*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+T*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const y=h[p][v+1],_=h[p][v],w=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&f.push(y,_,T),(p!==n-1||l<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wn extends ft{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ko extends ft{constructor(e=new Pd(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new re;let h=new C;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);const _=o.normals[y],w=o.binormals[y];for(let T=0;T<=i;T++){const b=T/i*Math.PI*2,A=Math.sin(b),S=-Math.cos(b);l.x=S*_.x+A*w.x,l.y=S*_.y+A*w.y,l.z=S*_.z+A*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const w=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),b=(i+1)*y+_,A=(i+1)*(y-1)+_;g.push(w,T,A),g.push(T,b,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ko(new am[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class He extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jt extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lm extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cm extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function uo(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function um(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Id(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Ur{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dm extends Ur{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:s=e,a=2*t-n;break;case sh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,l=2*n-t;break;case sh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return s}}class fm extends Ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class pm extends Ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class jn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uo(t,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uo(e.times,Array),values:uo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&hm(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Er;class js extends jn{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Ar;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Dd extends jn{}Dd.prototype.ValueTypeName="color";class Gs extends jn{}Gs.prototype.ValueTypeName="number";class mm extends Ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Ws extends jn{InterpolantFactoryMethodLinear(e){return new mm(this.times,this.values,this.getValueSize(),e)}}Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class $s extends jn{constructor(e,t,n){super(e,t,n)}}$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ar;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends jn{}Xs.prototype.ValueTypeName="vector";class gm{constructor(e="",t=-1,n=[],i=Rf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(vm(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(jn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=um(l);l=Vh(l,1,h),c=Vh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const m=[],p=[];Id(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const y=d[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Gs(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(Xs,f+".position",d,"pos",i),n(Ws,f+".quaternion",d,"rot",i),n(Xs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _m(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return Dd;case"quaternion":return Ws;case"bool":case"boolean":return js;case"string":return $s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function vm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_m(r.type);if(r.times===void 0){const t=[],n=[];Id(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ci={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class xm{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const ym=new xm;class Li{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Li.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class Mm extends Error{constructor(e,t){super(e),this.response=t}}class Pr extends Li{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ci.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ti[e]!==void 0){ti[e].push({onLoad:t,onProgress:n,onError:i});return}ti[e]=[],ti[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ti[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,b=h.length;T<b;T++){const A=h[T];A.onProgress&&A.onProgress(w)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Mm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ci.add(e,c);const h=ti[e];delete ti[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete ti[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Sm extends Li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=Cr("img");function l(){h(),Ci.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class bm extends Li{constructor(e){super(e)}load(e,t,n,i){const s=this,o=new Us,a=new Pr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:bn,o.wrapT=c.wrapT!==void 0?c.wrapT:bn,o.magFilter=c.magFilter!==void 0?c.magFilter:wt,o.minFilter=c.minFilter!==void 0?c.minFilter:wt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Xn),c.mipmapCount===1&&(o.minFilter=wt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}}class Uc extends Li{constructor(e){super(e)}load(e,t,n,i){const s=new It,o=new Sm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class na extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wm extends na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Oa=new xe,Hh=new C,Gh=new C;class Nc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Tm extends Nc{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ld extends na{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Tm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Wh=new xe,or=new C,za=new C;class Am extends Nc{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),za.copy(n.position),za.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-or.x,-or.y,-or.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh)}}class Em extends na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Am}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Nr extends Sd{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cm extends Nc{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Sr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Rm extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ci.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ci.add(e,l),s.manager.itemStart(e)}}class Pm extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Im{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Xh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Xh(){return performance.now()}const Fc="\\[\\]\\.:\\/",Dm=new RegExp("["+Fc+"]","g"),Bc="[^"+Fc+"]",Lm="[^"+Fc.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Om=new RegExp("^"+Um+Nm+Fm+Bm+"$"),zm=["material","materials","bones","map"];class km{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(e){const t=Om.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);zm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=km;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const qh=new xe;class Vm{constructor(e,t,n=0,i=1/0){this.ray=new Ys(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qh),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(Yh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)nc(e[i],this,n,t);return n.sort(Yh),n}}function Yh(r,e){return r.distance-e.distance}function nc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)nc(s[o],e,t,!0)}}const jh=new C,fo=new C;class fi{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){jh.subVectors(e,this.start),fo.subVectors(this.end,this.start);const n=fo.dot(fo);let s=fo.dot(jh)/n;return t&&(s=Oe(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function $h(r,e,t,n){const i=Hm(n);switch(t){case od:return r*e;case ld:return r*e;case cd:return r*e*2;case vc:return r*e/i.components*i.byteLength;case ea:return r*e/i.components*i.byteLength;case hd:return r*e*2/i.components*i.byteLength;case xc:return r*e*2/i.components*i.byteLength;case ad:return r*e*3/i.components*i.byteLength;case Kt:return r*e*4/i.components*i.byteLength;case yc:return r*e*4/i.components*i.byteLength;case Oo:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ko:case Vo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case El:case Rl:return Math.max(r,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(r,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Yl:case jl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ud:case $l:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Kl:case Zl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hm(r){switch(r){case Bn:case id:return{byteLength:1,components:1};case Tr:case sd:case li:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case Di:case mc:case $t:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ir}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ir);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nd(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Gm(r){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define MATCAP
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
}`,l_=`#define MATCAP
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
}`,c_=`#define NORMAL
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
}`,h_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,f_=`#define STANDARD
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
}`,p_=`#define STANDARD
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
}`,m_=`#define TOON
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
}`,g_=`#define TOON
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
}`,__=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,M_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:qm,alphamap_pars_fragment:Ym,alphatest_fragment:jm,alphatest_pars_fragment:$m,aomap_fragment:Km,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Qm,begin_vertex:e0,beginnormal_vertex:t0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:l0,color_fragment:c0,color_pars_fragment:h0,color_pars_vertex:u0,color_vertex:d0,common:f0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:x0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:D0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:U0,lights_pars_begin:N0,lights_toon_fragment:B0,lights_toon_pars_fragment:O0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:Q0,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:og,normal_fragment_begin:ag,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Eg,shadowmask_pars_fragment:Cg,skinbase_vertex:Rg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Dg,specularmap_fragment:Lg,specularmap_pars_fragment:Ug,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:Bg,transmission_pars_fragment:Og,uv_pars_fragment:zg,uv_pars_vertex:kg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:jg,depth_vert:$g,depth_frag:Kg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:Qg,equirect_frag:e_,linedashed_vert:t_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:s_,meshlambert_vert:r_,meshlambert_frag:o_,meshmatcap_vert:a_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:d_,meshphysical_vert:f_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:g_,points_vert:__,points_frag:v_,shadow_vert:x_,shadow_frag:y_,sprite_vert:M_,sprite_frag:S_},oe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Gn={basic:{uniforms:tn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:tn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Se(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:tn([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:tn([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:tn([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Se(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:tn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:tn([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:tn([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:tn([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:tn([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:tn([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:tn([oe.common,oe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:tn([oe.lights,oe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Gn.physical={uniforms:tn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const po={r:0,b:0,g:0},Hi=new gn,b_=new xe;function w_(r,e,t,n,i,s,o){const a=new Se(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1;const w=g(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===Qo)?(h===void 0&&(h=new ne(new ht(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Hs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hi.copy(_.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Hi)),h.material.toneMapped=Xe.getTransfer(w.colorSpace)!==ct,(u!==w||d!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ne(new di(2,2),new Ft({name:"BackgroundMaterial",uniforms:Hs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(w.colorSpace)!==ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(po,Md(r)),n.buffers.color.setClear(po.r,po.g,po.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function T_(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(M,E,I,D,L){let N=!1;const F=u(D,I,E);s!==F&&(s=F,c(s.object)),N=f(M,D,I,L),N&&g(M,D,I,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(M,E,I,D),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,E,I){const D=I.wireframe===!0;let L=n[M.id];L===void 0&&(L={},n[M.id]=L);let N=L[E.id];N===void 0&&(N={},L[E.id]=N);let F=N[D];return F===void 0&&(F=d(l()),N[D]=F),F}function d(M){const E=[],I=[],D=[];for(let L=0;L<t;L++)E[L]=0,I[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,E,I,D){const L=s.attributes,N=E.attributes;let F=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){const te=L[V];let de=N[V];if(de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),te===void 0||te.attribute!==de||de&&te.data!==de.data)return!0;F++}return s.attributesNum!==F||s.index!==D}function g(M,E,I,D){const L={},N=E.attributes;let F=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){let te=N[V];te===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const de={};de.attribute=te,te&&te.data&&(de.data=te.data),L[V]=de,F++}s.attributes=L,s.attributesNum=F,s.index=D}function x(){const M=s.newAttributes;for(let E=0,I=M.length;E<I;E++)M[E]=0}function m(M){p(M,0)}function p(M,E){const I=s.newAttributes,D=s.enabledAttributes,L=s.attributeDivisors;I[M]=1,D[M]===0&&(r.enableVertexAttribArray(M),D[M]=1),L[M]!==E&&(r.vertexAttribDivisor(M,E),L[M]=E)}function v(){const M=s.newAttributes,E=s.enabledAttributes;for(let I=0,D=E.length;I<D;I++)E[I]!==M[I]&&(r.disableVertexAttribArray(I),E[I]=0)}function y(M,E,I,D,L,N,F){F===!0?r.vertexAttribIPointer(M,E,I,L,N):r.vertexAttribPointer(M,E,I,D,L,N)}function _(M,E,I,D){x();const L=D.attributes,N=I.getAttributes(),F=E.defaultAttributeValues;for(const G in N){const V=N[G];if(V.location>=0){let Z=L[G];if(Z===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const te=Z.normalized,de=Z.itemSize,Me=e.get(Z);if(Me===void 0)continue;const Ce=Me.buffer,Y=Me.type,Q=Me.bytesPerElement,me=Y===r.INT||Y===r.UNSIGNED_INT||Z.gpuType===mc;if(Z.isInterleavedBufferAttribute){const se=Z.data,Te=se.stride,Pe=Z.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<V.locationSize;Ne++)p(V.location+Ne,se.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)m(V.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let Ne=0;Ne<V.locationSize;Ne++)y(V.location+Ne,de/V.locationSize,Y,te,Te*Q,(Pe+de/V.locationSize*Ne)*Q,me)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,Z.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<V.locationSize;se++)m(V.location+se);r.bindBuffer(r.ARRAY_BUFFER,Ce);for(let se=0;se<V.locationSize;se++)y(V.location+se,de/V.locationSize,Y,te,de*Q,de/V.locationSize*se*Q,me)}}else if(F!==void 0){const te=F[G];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(V.location,te);break;case 3:r.vertexAttrib3fv(V.location,te);break;case 4:r.vertexAttrib4fv(V.location,te);break;default:r.vertexAttrib1fv(V.location,te)}}}}v()}function w(){A();for(const M in n){const E=n[M];for(const I in E){const D=E[I];for(const L in D)h(D[L].object),delete D[L];delete E[I]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const I in E){const D=E[I];for(const L in D)h(D[L].object),delete D[L];delete E[I]}delete n[M.id]}function b(M){for(const E in n){const I=n[E];if(I[M.id]===void 0)continue;const D=I[M.id];for(const L in D)h(D[L].object),delete D[L];delete I[M.id]}}function A(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function A_(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function E_(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Kt&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Bn&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==$t&&!A)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function C_(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new ri,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,y=v*4;let _=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function R_(r){let e=new WeakMap;function t(o,a){return a===wr?o.mapping=Bs:a===Tl&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===wr||a===Tl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Dp(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ps=4,Kh=[.125,.215,.35,.446,.526,.582],Zi=20,ka=new Nr,Zh=new Se;let Va=null,Ha=0,Ga=0,Wa=!1;const $i=(1+Math.sqrt(5))/2,ps=1/$i,Jh=[new C(-$i,ps,0),new C($i,ps,0),new C(-ps,0,$i),new C(ps,0,$i),new C(0,$i,-ps),new C(0,$i,ps),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Va=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Va,Ha,Ga),this._renderer.xr.enabled=Wa,e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Va=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:li,format:Kt,colorSpace:Gt,depthBuffer:!1},i=Qh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P_(s)),this._blurMaterial=I_(s,e,t)}return i}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,ka)}_sceneToCubeUV(e,t,n,i){const a=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zh),h.toneMapping=Ii,h.autoClear=!1;const f=new Un({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new ne(new ht,f);let x=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Zh),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;mo(i,v*y,p>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Bs||e.mapping===Os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ka)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jh[(i-s-1)%Jh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ne(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const p=[];let v=0;for(let b=0;b<Zi;++b){const A=b/x,S=Math.exp(-A*A/2);p.push(S),b===0?v+=S:b<m&&(v+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[i],w=3*_*(i>y-Ps?i-y+Ps:0),T=4*(this._cubeSize-_);mo(t,w,T,3*_,2*_),l.setRenderTarget(t),l.render(u,ka)}}function P_(r){const e=[],t=[],n=[];let i=r;const s=r-Ps+1+Kh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Ps?l=Kh[o-r+Ps-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const b=T%3*2/3-1,A=T>2?0:-1,S=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];v.set(S,x*g*T),y.set(d,m*g*T);const M=[T,T,T,T,T,T];_.set(M,p*g*T)}const w=new ft;w.setAttribute("position",new We(v,x)),w.setAttribute("uv",new We(y,m)),w.setAttribute("faceIndex",new We(_,p)),e.push(w),i>Ps&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qh(r,e,t){const n=new Yn(r,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function I_(r,e,t){const n=new Float32Array(Zi),i=new C(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function eu(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function tu(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function D_(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===wr||l===Tl,h=l===Bs||l===Os;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ic(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ic(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function L_(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function U_(r,e,t,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const w=v[y+0],T=v[y+1],b=v[y+2];d.push(w,T,T,b,b,w)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const w=y+0,T=y+1,b=y+2;d.push(w,T,T,b,b,w)}}else return;const m=new(md(d)?yd:xd)(d,1);m.version=x;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function N_(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F_(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function B_(r,e,t){const n=new WeakMap,i=new Je;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let w=a.attributes.position.count*_,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const b=new Float32Array(w*T*4*u),A=new _d(b,w,T,u);A.type=$t,A.needsUpdate=!0;const S=_*4;for(let E=0;E<u;E++){const I=p[E],D=v[E],L=y[E],N=w*T*4*E;for(let F=0;F<I.count;F++){const G=F*S;g===!0&&(i.fromBufferAttribute(I,F),b[N+G+0]=i.x,b[N+G+1]=i.y,b[N+G+2]=i.z,b[N+G+3]=0),x===!0&&(i.fromBufferAttribute(D,F),b[N+G+4]=i.x,b[N+G+5]=i.y,b[N+G+6]=i.z,b[N+G+7]=0),m===!0&&(i.fromBufferAttribute(L,F),b[N+G+8]=i.x,b[N+G+9]=i.y,b[N+G+10]=i.z,b[N+G+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new re(w,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function O_(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Fd=new It,nu=new Ed(1,1),Bd=new _d,Od=new fp,zd=new bd,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Ks(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=iu[i];if(s===void 0&&(s=new Float32Array(i),iu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Lt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ia(r,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function z_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function k_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Lt(t,e)}}function V_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Lt(t,e)}}function H_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Lt(t,e)}}function G_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;au.set(n),r.uniformMatrix2fv(this.addr,!1,au),Lt(t,n)}}function W_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;ou.set(n),r.uniformMatrix3fv(this.addr,!1,ou),Lt(t,n)}}function X_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;ru.set(n),r.uniformMatrix4fv(this.addr,!1,ru),Lt(t,n)}}function q_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Y_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Lt(t,e)}}function j_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Lt(t,e)}}function $_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Lt(t,e)}}function K_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Z_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Lt(t,e)}}function J_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Lt(t,e)}}function Q_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Lt(t,e)}}function ev(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(nu.compareFunction=pd,s=nu):s=Fd,t.setTexture2D(e||s,i)}function tv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Od,i)}function nv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zd,i)}function iv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bd,i)}function sv(r){switch(r){case 5126:return z_;case 35664:return k_;case 35665:return V_;case 35666:return H_;case 35674:return G_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return j_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Z_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(r,e){r.uniform1fv(this.addr,e)}function ov(r,e){const t=Ks(e,this.size,2);r.uniform2fv(this.addr,t)}function av(r,e){const t=Ks(e,this.size,3);r.uniform3fv(this.addr,t)}function lv(r,e){const t=Ks(e,this.size,4);r.uniform4fv(this.addr,t)}function cv(r,e){const t=Ks(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function hv(r,e){const t=Ks(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function uv(r,e){const t=Ks(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function dv(r,e){r.uniform1iv(this.addr,e)}function fv(r,e){r.uniform2iv(this.addr,e)}function pv(r,e){r.uniform3iv(this.addr,e)}function mv(r,e){r.uniform4iv(this.addr,e)}function gv(r,e){r.uniform1uiv(this.addr,e)}function _v(r,e){r.uniform2uiv(this.addr,e)}function vv(r,e){r.uniform3uiv(this.addr,e)}function xv(r,e){r.uniform4uiv(this.addr,e)}function yv(r,e,t){const n=this.cache,i=e.length,s=ia(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Fd,s[o])}function Mv(r,e,t){const n=this.cache,i=e.length,s=ia(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Od,s[o])}function Sv(r,e,t){const n=this.cache,i=e.length,s=ia(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zd,s[o])}function bv(r,e,t){const n=this.cache,i=e.length,s=ia(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bd,s[o])}function wv(r){switch(r){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return _v;case 36295:return vv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}class Tv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}}class Av{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}}class Ev{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function lu(r,e){r.seq.push(e),r.map[e.id]=e}function Cv(r,e,t){const n=r.name,i=n.length;for(Xa.lastIndex=0;;){const s=Xa.exec(n),o=Xa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){lu(t,c===void 0?new Tv(a,r,e):new Av(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Ev(a),lu(t,u)),t=u}}}class Go{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Cv(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function cu(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Rv=37297;let Pv=0;function Iv(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const hu=new Ue;function Dv(r){Xe._getMatrix(hu,Xe.workingColorSpace,r);const e=`mat3( ${hu.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(r)){case qo:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function uu(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Iv(r.getShaderSource(e),o)}else return i}function Lv(r,e){const t=Dv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uv(r,e){let t;switch(e){case Sf:t="Linear";break;case bf:t="Reinhard";break;case wf:t="Cineon";break;case ed:t="ACESFilmic";break;case Af:t="AgX";break;case Ef:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const go=new C;function Nv(){Xe.getLuminanceCoefficients(go);const r=go.x.toFixed(4),e=go.y.toFixed(4),t=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Bv(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ov(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function gr(r){return r!==""}function du(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(r){return r.replace(zv,Vv)}const kv=new Map;function Vv(r,e){let t=ke[e];if(t===void 0){const n=kv.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sc(t)}const Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(r){return r.replace(Hv,Gv)}function Gv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function mu(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Xv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Bs:case Os:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function Yv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Qu:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function jv(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $v(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Wv(t),c=Xv(t),h=qv(t),u=Yv(t),d=jv(t),f=Fv(t),g=Bv(s),x=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(m=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ke.tonemapping_pars_fragment:"",t.toneMapping!==Ii?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Lv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),o=sc(o),o=du(o,t),o=fu(o,t),a=sc(a),a=du(a,t),a=fu(a,t),o=pu(o),a=pu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+o,_=v+p+a,w=cu(i,i.VERTEX_SHADER,y),T=cu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(E){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(w).trim(),L=i.getShaderInfoLog(T).trim();let N=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,w,T);else{const G=uu(i,w,"vertex"),V=uu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+G+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||L==="")&&(F=!1);F&&(E.diagnostics={runnable:N,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:L,prefix:p}})}i.deleteShader(w),i.deleteShader(T),A=new Go(i,x),S=Ov(i,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Rv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let Kv=0;class Zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jv(e),t.set(e,n)),n}}class Jv{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}}function Qv(r,e,t,n,i,s,o){const a=new Sc,l=new Zv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,E,I,D){const L=I.fog,N=D.geometry,F=S.isMeshStandardMaterial?I.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),V=G&&G.mapping===Qo?G.image.height:null,Z=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const te=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=te!==void 0?te.length:0;let Me=0;N.morphAttributes.position!==void 0&&(Me=1),N.morphAttributes.normal!==void 0&&(Me=2),N.morphAttributes.color!==void 0&&(Me=3);let Ce,Y,Q,me;if(Z){const it=Gn[Z];Ce=it.vertexShader,Y=it.fragmentShader}else Ce=S.vertexShader,Y=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),me=l.getFragmentShaderID(S);const se=r.getRenderTarget(),Te=r.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Qe=!!S.map,Fe=!!S.matcap,lt=!!G,B=!!S.aoMap,_n=!!S.lightMap,qe=!!S.bumpMap,Ye=!!S.normalMap,we=!!S.displacementMap,pt=!!S.emissiveMap,be=!!S.metalnessMap,U=!!S.roughnessMap,R=S.anisotropy>0,H=S.clearcoat>0,$=S.dispersion>0,J=S.iridescence>0,j=S.sheen>0,ye=S.transmission>0,ce=R&&!!S.anisotropyMap,pe=H&&!!S.clearcoatMap,$e=H&&!!S.clearcoatNormalMap,ie=H&&!!S.clearcoatRoughnessMap,ge=J&&!!S.iridescenceMap,Re=J&&!!S.iridescenceThicknessMap,Ie=j&&!!S.sheenColorMap,_e=j&&!!S.sheenRoughnessMap,je=!!S.specularMap,ze=!!S.specularColorMap,dt=!!S.specularIntensityMap,O=ye&&!!S.transmissionMap,ae=ye&&!!S.thicknessMap,q=!!S.gradientMap,K=!!S.alphaMap,ue=S.alphaTest>0,he=!!S.alphaHash,Be=!!S.extensions;let Mt=Ii;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=r.toneMapping);const Wt={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:Y,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?r.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Gt,alphaToCoverage:!!S.alphaToCoverage,map:Qe,matcap:Fe,envMap:lt,envMapMode:lt&&G.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:_n,bumpMap:qe,normalMap:Ye,displacementMap:d&&we,emissiveMap:pt,normalMapObjectSpace:Ye&&S.normalMapType===Lf,normalMapTangentSpace:Ye&&S.normalMapType===fd,metalnessMap:be,roughnessMap:U,anisotropy:R,anisotropyMap:ce,clearcoat:H,clearcoatMap:pe,clearcoatNormalMap:$e,clearcoatRoughnessMap:ie,dispersion:$,iridescence:J,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:j,sheenColorMap:Ie,sheenRoughnessMap:_e,specularMap:je,specularColorMap:ze,specularIntensityMap:dt,transmission:ye,transmissionMap:O,thicknessMap:ae,gradientMap:q,opaque:S.transparent===!1&&S.blending===hi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ue,alphaHash:he,combine:S.combine,mapUv:Qe&&x(S.map.channel),aoMapUv:B&&x(S.aoMap.channel),lightMapUv:_n&&x(S.lightMap.channel),bumpMapUv:qe&&x(S.bumpMap.channel),normalMapUv:Ye&&x(S.normalMap.channel),displacementMapUv:we&&x(S.displacementMap.channel),emissiveMapUv:pt&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:U&&x(S.roughnessMap.channel),anisotropyMapUv:ce&&x(S.anisotropyMap.channel),clearcoatMapUv:pe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:$e&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(S.sheenRoughnessMap.channel),specularMapUv:je&&x(S.specularMap.channel),specularColorMapUv:ze&&x(S.specularColorMap.channel),specularIntensityMapUv:dt&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:ae&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ye||R),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Qe||K),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Qe&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&S.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)M.push(E),M.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=g[S.type];let E;if(M){const I=Gn[M];E=Cp.clone(I.uniforms)}else E=S.uniforms;return E}function w(S,M){let E;for(let I=0,D=h.length;I<D;I++){const L=h[I];if(L.cacheKey===M){E=L,++E.usedTimes;break}}return E===void 0&&(E=new $v(r,M,S,s),h.push(E)),E}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:A}}function ex(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function tx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function gu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function _u(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||tx),n.length>1&&n.sort(d||gu),i.length>1&&i.sort(d||gu)}function h(){for(let u=e,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function nx(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new _u,r.set(n,[o])):i>=s.length?(o=new _u,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ix(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Se};break;case"SpotLight":t={position:new C,direction:new C,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function sx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let rx=0;function ox(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ax(r){const e=new ix,t=sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new xe,o=new xe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,w=0,T=0,b=0;c.sort(ox);for(let S=0,M=c.length;S<M;S++){const E=c[S],I=E.color,D=E.intensity,L=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],D);b++}else if(E.isDirectionalLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const G=E.shadow,V=t.get(E);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=F,f++}else if(E.isSpotLight){const F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(I).multiplyScalar(D),F.distance=L,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[x]=F;const G=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,G.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=G.matrix,E.castShadow){const V=t.get(E);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=N,_++}x++}else if(E.isRectAreaLight){const F=e.get(E);F.color.copy(I).multiplyScalar(D),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=F,m++}else if(E.isPointLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){const G=E.shadow,V=t.get(E);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=F,g++}else if(E.isHemisphereLight){const F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(D),F.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=F,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=b,n.version=rx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function vu(r){const e=new ax(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function lx(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new vu(r),e.set(i,[a])):s>=o.length?(a=new vu(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(r,e,t){let n=new Dr;const i=new re,s=new re,o=new Je,a=new lm({depthPacking:Df}),l=new cm,c={},h=t.maxTextureSize,u={[Fn]:rn,[rn]:Fn,[sn]:sn},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ft;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let p=this.type;this.render=function(T,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Pi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==ii&&this.type===ii,L=p===ii&&this.type!==ii;for(let N=0,F=T.length;N<F;N++){const G=T[N],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const Z=V.getFrameExtents();if(i.multiply(Z),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,V.mapSize.y=s.y)),V.map===null||D===!0||L===!0){const de=this.type!==ii?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(i.x,i.y,de),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const te=V.getViewportCount();for(let de=0;de<te;de++){const Me=V.getViewport(de);o.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),I.viewport(o),V.updateMatrices(G,de),n=V.getFrustum(),_(b,A,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===ii&&v(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,E)};function v(T,b){const A=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(b,null,A,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(b,null,A,f,x,null)}function y(T,b,A,S){let M=null;const E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const I=M.uuid,D=b.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let N=L[D];N===void 0&&(N=M.clone(),L[D]=N,b.addEventListener("dispose",w)),M=N}if(M.visible=b.visible,M.wireframe=b.wireframe,S===ii?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=r.properties.get(M);I.light=A}return M}function _(T,b,A,S,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const D=e.update(T),L=T.material;if(Array.isArray(L)){const N=D.groups;for(let F=0,G=N.length;F<G;F++){const V=N[F],Z=L[V.materialIndex];if(Z&&Z.visible){const te=y(T,Z,S,M);T.onBeforeShadow(r,T,b,A,D,te,V),r.renderBufferDirect(A,null,D,te,T,V),T.onAfterShadow(r,T,b,A,D,te,V)}}}else if(L.visible){const N=y(T,L,S,M);T.onBeforeShadow(r,T,b,A,D,N,null),r.renderBufferDirect(A,null,D,N,T,null),T.onAfterShadow(r,T,b,A,D,N,null)}}const I=T.children;for(let D=0,L=I.length;D<L;D++)_(I[D],b,A,S,M)}function w(T){T.target.removeEventListener("dispose",w);for(const A in c){const S=c[A],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const dx={[vl]:xl,[yl]:bl,[Ml]:wl,[Fs]:Sl,[xl]:vl,[bl]:yl,[wl]:Ml,[Sl]:Fs};function fx(r,e){function t(){let O=!1;const ae=new Je;let q=null;const K=new Je(0,0,0,0);return{setMask:function(ue){q!==ue&&!O&&(r.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){O=ue},setClear:function(ue,he,Be,Mt,Wt){Wt===!0&&(ue*=Mt,he*=Mt,Be*=Mt),ae.set(ue,he,Be,Mt),K.equals(ae)===!1&&(r.clearColor(ue,he,Be,Mt),K.copy(ae))},reset:function(){O=!1,q=null,K.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,q=null,K=null,ue=null;return{setReversed:function(he){if(ae!==he){const Be=e.get("EXT_clip_control");ae?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const Mt=ue;ue=null,this.setClear(Mt)}ae=he},getReversed:function(){return ae},setTest:function(he){he?se(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(he){q!==he&&!O&&(r.depthMask(he),q=he)},setFunc:function(he){if(ae&&(he=dx[he]),K!==he){switch(he){case vl:r.depthFunc(r.NEVER);break;case xl:r.depthFunc(r.ALWAYS);break;case yl:r.depthFunc(r.LESS);break;case Fs:r.depthFunc(r.LEQUAL);break;case Ml:r.depthFunc(r.EQUAL);break;case Sl:r.depthFunc(r.GEQUAL);break;case bl:r.depthFunc(r.GREATER);break;case wl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=he}},setLocked:function(he){O=he},setClear:function(he){ue!==he&&(ae&&(he=1-he),r.clearDepth(he),ue=he)},reset:function(){O=!1,q=null,K=null,ue=null,ae=!1}}}function i(){let O=!1,ae=null,q=null,K=null,ue=null,he=null,Be=null,Mt=null,Wt=null;return{setTest:function(it){O||(it?se(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(it){ae!==it&&!O&&(r.stencilMask(it),ae=it)},setFunc:function(it,An,$n){(q!==it||K!==An||ue!==$n)&&(r.stencilFunc(it,An,$n),q=it,K=An,ue=$n)},setOp:function(it,An,$n){(he!==it||Be!==An||Mt!==$n)&&(r.stencilOp(it,An,$n),he=it,Be=An,Mt=$n)},setLocked:function(it){O=it},setClear:function(it){Wt!==it&&(r.clearStencil(it),Wt=it)},reset:function(){O=!1,ae=null,q=null,K=null,ue=null,he=null,Be=null,Mt=null,Wt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,w=null,T=null,b=new Se(0,0,0),A=0,S=!1,M=null,E=null,I=null,D=null,L=null;const N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=G>=2);let Z=null,te={};const de=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),Ce=new Je().fromArray(de),Y=new Je().fromArray(Me);function Q(O,ae,q,K){const ue=new Uint8Array(4),he=r.createTexture();r.bindTexture(O,he),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<q;Be++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(ae+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return he}const me={};me[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),me[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),me[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(r.DEPTH_TEST),o.setFunc(Fs),qe(!1),Ye(Jc),se(r.CULL_FACE),B(Pi);function se(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function Te(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Pe(O,ae){return u[O]!==ae?(r.bindFramebuffer(O,ae),u[O]=ae,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ae),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ne(O,ae){let q=f,K=!1;if(O){q=d.get(ae),q===void 0&&(q=[],d.set(ae,q));const ue=O.textures;if(q.length!==ue.length||q[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Be=ue.length;he<Be;he++)q[he]=r.COLOR_ATTACHMENT0+he;q.length=ue.length,K=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,K=!0);K&&r.drawBuffers(q)}function Qe(O){return g!==O?(r.useProgram(O),g=O,!0):!1}const Fe={[Ki]:r.FUNC_ADD,[nf]:r.FUNC_SUBTRACT,[sf]:r.FUNC_REVERSE_SUBTRACT};Fe[rf]=r.MIN,Fe[of]=r.MAX;const lt={[af]:r.ZERO,[lf]:r.ONE,[cf]:r.SRC_COLOR,[gl]:r.SRC_ALPHA,[mf]:r.SRC_ALPHA_SATURATE,[ff]:r.DST_COLOR,[uf]:r.DST_ALPHA,[hf]:r.ONE_MINUS_SRC_COLOR,[_l]:r.ONE_MINUS_SRC_ALPHA,[pf]:r.ONE_MINUS_DST_COLOR,[df]:r.ONE_MINUS_DST_ALPHA,[gf]:r.CONSTANT_COLOR,[_f]:r.ONE_MINUS_CONSTANT_COLOR,[vf]:r.CONSTANT_ALPHA,[xf]:r.ONE_MINUS_CONSTANT_ALPHA};function B(O,ae,q,K,ue,he,Be,Mt,Wt,it){if(O===Pi){x===!0&&(Te(r.BLEND),x=!1);return}if(x===!1&&(se(r.BLEND),x=!0),O!==tf){if(O!==m||it!==S){if((p!==Ki||_!==Ki)&&(r.blendEquation(r.FUNC_ADD),p=Ki,_=Ki),it)switch(O){case hi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ml:r.blendFunc(r.ONE,r.ONE);break;case Qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case eh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ml:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case eh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,w=null,T=null,b.set(0,0,0),A=0,m=O,S=it}return}ue=ue||ae,he=he||q,Be=Be||K,(ae!==p||ue!==_)&&(r.blendEquationSeparate(Fe[ae],Fe[ue]),p=ae,_=ue),(q!==v||K!==y||he!==w||Be!==T)&&(r.blendFuncSeparate(lt[q],lt[K],lt[he],lt[Be]),v=q,y=K,w=he,T=Be),(Mt.equals(b)===!1||Wt!==A)&&(r.blendColor(Mt.r,Mt.g,Mt.b,Wt),b.copy(Mt),A=Wt),m=O,S=!1}function _n(O,ae){O.side===sn?Te(r.CULL_FACE):se(r.CULL_FACE);let q=O.side===rn;ae&&(q=!q),qe(q),O.blending===hi&&O.transparent===!1?B(Pi):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const K=O.stencilWrite;a.setTest(K),K&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(O){M!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),M=O)}function Ye(O){O!==Qd?(se(r.CULL_FACE),O!==E&&(O===Jc?r.cullFace(r.BACK):O===ef?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),E=O}function we(O){O!==I&&(F&&r.lineWidth(O),I=O)}function pt(O,ae,q){O?(se(r.POLYGON_OFFSET_FILL),(D!==ae||L!==q)&&(r.polygonOffset(ae,q),D=ae,L=q)):Te(r.POLYGON_OFFSET_FILL)}function be(O){O?se(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function U(O){O===void 0&&(O=r.TEXTURE0+N-1),Z!==O&&(r.activeTexture(O),Z=O)}function R(O,ae,q){q===void 0&&(Z===null?q=r.TEXTURE0+N-1:q=Z);let K=te[q];K===void 0&&(K={type:void 0,texture:void 0},te[q]=K),(K.type!==O||K.texture!==ae)&&(Z!==q&&(r.activeTexture(q),Z=q),r.bindTexture(O,ae||me[O]),K.type=O,K.texture=ae)}function H(){const O=te[Z];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $e(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(O){Ce.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Ce.copy(O))}function _e(O){Y.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function je(O,ae){let q=c.get(ae);q===void 0&&(q=new WeakMap,c.set(ae,q));let K=q.get(O);K===void 0&&(K=r.getUniformBlockIndex(ae,O.name),q.set(O,K))}function ze(O,ae){const K=c.get(ae).get(O);l.get(ae)!==K&&(r.uniformBlockBinding(ae,K,O.__bindingPointIndex),l.set(ae,K))}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,te={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,w=null,T=null,b=new Se(0,0,0),A=0,S=!1,M=null,E=null,I=null,D=null,L=null,Ce.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:Te,bindFramebuffer:Pe,drawBuffers:Ne,useProgram:Qe,setBlending:B,setMaterial:_n,setFlipSided:qe,setCullFace:Ye,setLineWidth:we,setPolygonOffset:pt,setScissorTest:be,activeTexture:U,bindTexture:R,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:ge,texImage3D:Re,updateUBOMapping:je,uniformBlockBinding:ze,texStorage2D:$e,texStorage3D:ie,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Ie,viewport:_e,reset:dt}}function px(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,R){return f?new OffscreenCanvas(U,R):Cr("canvas")}function x(U,R,H){let $=1;const J=be(U);if((J.width>H||J.height>H)&&($=H/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const j=Math.floor($*J.width),ye=Math.floor($*J.height);u===void 0&&(u=g(j,ye));const ce=R?g(j,ye):u;return ce.width=j,ce.height=ye,ce.getContext("2d").drawImage(U,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+ye+")."),ce}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){r.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(U,R,H,$,J=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=R;if(R===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),R===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),R===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),R===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),R===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),R===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),R===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),R===r.RGBA){const ye=J?qo:Xe.getTransfer($);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=ye===ct?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(U,R){let H;return U?R===null||R===Di||R===zs?H=r.DEPTH24_STENCIL8:R===$t?H=r.DEPTH32F_STENCIL8:R===Tr&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Di||R===zs?H=r.DEPTH_COMPONENT24:R===$t?H=r.DEPTH_COMPONENT32F:R===Tr&&(H=r.DEPTH_COMPONENT16),H}function w(U,R){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==wt?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function T(U){const R=U.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&h.delete(R)}function b(U){const R=U.target;R.removeEventListener("dispose",b),M(R)}function A(U){const R=n.get(U);if(R.__webglInit===void 0)return;const H=U.source,$=d.get(H);if($){const J=$[R.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(U),Object.keys($).length===0&&d.delete(H)}n.remove(U)}function S(U){const R=n.get(U);r.deleteTexture(R.__webglTexture);const H=U.source,$=d.get(H);delete $[R.__cacheKey],o.memory.textures--}function M(U){const R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let J=0;J<R.__webglFramebuffer[$].length;J++)r.deleteFramebuffer(R.__webglFramebuffer[$][J]);else r.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)r.deleteFramebuffer(R.__webglFramebuffer[$]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const H=U.textures;for(let $=0,J=H.length;$<J;$++){const j=n.get(H[$]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[$])}n.remove(U)}let E=0;function I(){E=0}function D(){const U=E;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),E+=1,U}function L(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function N(U,R){const H=n.get(U);if(U.isVideoTexture&&we(U),U.isRenderTargetTexture===!1&&U.version>0&&H.__version!==U.version){const $=U.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,U,R);return}}t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+R)}function F(U,R){const H=n.get(U);if(U.version>0&&H.__version!==U.version){Y(H,U,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+R)}function G(U,R){const H=n.get(U);if(U.version>0&&H.__version!==U.version){Y(H,U,R);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+R)}function V(U,R){const H=n.get(U);if(U.version>0&&H.__version!==U.version){Q(H,U,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+R)}const Z={[jt]:r.REPEAT,[bn]:r.CLAMP_TO_EDGE,[Xo]:r.MIRRORED_REPEAT},te={[on]:r.NEAREST,[nd]:r.NEAREST_MIPMAP_NEAREST,[mr]:r.NEAREST_MIPMAP_LINEAR,[wt]:r.LINEAR,[Bo]:r.LINEAR_MIPMAP_NEAREST,[Xn]:r.LINEAR_MIPMAP_LINEAR},de={[Uf]:r.NEVER,[kf]:r.ALWAYS,[Nf]:r.LESS,[pd]:r.LEQUAL,[Ff]:r.EQUAL,[zf]:r.GEQUAL,[Bf]:r.GREATER,[Of]:r.NOTEQUAL};function Me(U,R){if(R.type===$t&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===wt||R.magFilter===Bo||R.magFilter===mr||R.magFilter===Xn||R.minFilter===wt||R.minFilter===Bo||R.minFilter===mr||R.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,Z[R.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,Z[R.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,Z[R.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,te[R.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,te[R.minFilter]),R.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,de[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===on||R.minFilter!==mr&&R.minFilter!==Xn||R.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(U,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(U,R){let H=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",T));const $=R.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const j=L(R);if(j!==U.__cacheKey){J[j]===void 0&&(J[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),J[j].usedTimes++;const ye=J[U.__cacheKey];ye!==void 0&&(J[U.__cacheKey].usedTimes--,ye.usedTimes===0&&S(R)),U.__cacheKey=j,U.__webglTexture=J[j].texture}return H}function Y(U,R,H){let $=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=r.TEXTURE_3D);const J=Ce(U,R),j=R.source;t.bindTexture($,U.__webglTexture,r.TEXTURE0+H);const ye=n.get(j);if(j.version!==ye.__version||J===!0){t.activeTexture(r.TEXTURE0+H);const ce=Xe.getPrimaries(Xe.workingColorSpace),pe=R.colorSpace===Ei?null:Xe.getPrimaries(R.colorSpace),$e=R.colorSpace===Ei||ce===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ie=x(R.image,!1,i.maxTextureSize);ie=pt(R,ie);const ge=s.convert(R.format,R.colorSpace),Re=s.convert(R.type);let Ie=y(R.internalFormat,ge,Re,R.colorSpace,R.isVideoTexture);Me($,R);let _e;const je=R.mipmaps,ze=R.isVideoTexture!==!0,dt=ye.__version===void 0||J===!0,O=j.dataReady,ae=w(R,ie);if(R.isDepthTexture)Ie=_(R.format===ks,R.type),dt&&(ze?t.texStorage2D(r.TEXTURE_2D,1,Ie,ie.width,ie.height):t.texImage2D(r.TEXTURE_2D,0,Ie,ie.width,ie.height,0,ge,Re,null));else if(R.isDataTexture)if(je.length>0){ze&&dt&&t.texStorage2D(r.TEXTURE_2D,ae,Ie,je[0].width,je[0].height);for(let q=0,K=je.length;q<K;q++)_e=je[q],ze?O&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,Re,_e.data):t.texImage2D(r.TEXTURE_2D,q,Ie,_e.width,_e.height,0,ge,Re,_e.data);R.generateMipmaps=!1}else ze?(dt&&t.texStorage2D(r.TEXTURE_2D,ae,Ie,ie.width,ie.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ie.width,ie.height,ge,Re,ie.data)):t.texImage2D(r.TEXTURE_2D,0,Ie,ie.width,ie.height,0,ge,Re,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ze&&dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ae,Ie,je[0].width,je[0].height,ie.depth);for(let q=0,K=je.length;q<K;q++)if(_e=je[q],R.format!==Kt)if(ge!==null)if(ze){if(O)if(R.layerUpdates.size>0){const ue=$h(_e.width,_e.height,R.format,R.type);for(const he of R.layerUpdates){const Be=_e.data.subarray(he*ue/_e.data.BYTES_PER_ELEMENT,(he+1)*ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,he,_e.width,_e.height,1,ge,Be)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ie.depth,ge,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Ie,_e.width,_e.height,ie.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ie.depth,ge,Re,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,q,Ie,_e.width,_e.height,ie.depth,0,ge,Re,_e.data)}else{ze&&dt&&t.texStorage2D(r.TEXTURE_2D,ae,Ie,je[0].width,je[0].height);for(let q=0,K=je.length;q<K;q++)_e=je[q],R.format!==Kt?ge!==null?ze?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,q,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?O&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,Re,_e.data):t.texImage2D(r.TEXTURE_2D,q,Ie,_e.width,_e.height,0,ge,Re,_e.data)}else if(R.isDataArrayTexture)if(ze){if(dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ae,Ie,ie.width,ie.height,ie.depth),O)if(R.layerUpdates.size>0){const q=$h(ie.width,ie.height,R.format,R.type);for(const K of R.layerUpdates){const ue=ie.data.subarray(K*q/ie.data.BYTES_PER_ELEMENT,(K+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ge,Re,ue)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Re,ie.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,ie.width,ie.height,ie.depth,0,ge,Re,ie.data);else if(R.isData3DTexture)ze?(dt&&t.texStorage3D(r.TEXTURE_3D,ae,Ie,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Re,ie.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,ie.width,ie.height,ie.depth,0,ge,Re,ie.data);else if(R.isFramebufferTexture){if(dt)if(ze)t.texStorage2D(r.TEXTURE_2D,ae,Ie,ie.width,ie.height);else{let q=ie.width,K=ie.height;for(let ue=0;ue<ae;ue++)t.texImage2D(r.TEXTURE_2D,ue,Ie,q,K,0,ge,Re,null),q>>=1,K>>=1}}else if(je.length>0){if(ze&&dt){const q=be(je[0]);t.texStorage2D(r.TEXTURE_2D,ae,Ie,q.width,q.height)}for(let q=0,K=je.length;q<K;q++)_e=je[q],ze?O&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,ge,Re,_e):t.texImage2D(r.TEXTURE_2D,q,Ie,ge,Re,_e);R.generateMipmaps=!1}else if(ze){if(dt){const q=be(ie);t.texStorage2D(r.TEXTURE_2D,ae,Ie,q.width,q.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,Re,ie)}else t.texImage2D(r.TEXTURE_2D,0,Ie,ge,Re,ie);m(R)&&p($),ye.__version=j.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Q(U,R,H){if(R.image.length!==6)return;const $=Ce(U,R),J=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+H);const j=n.get(J);if(J.version!==j.__version||$===!0){t.activeTexture(r.TEXTURE0+H);const ye=Xe.getPrimaries(Xe.workingColorSpace),ce=R.colorSpace===Ei?null:Xe.getPrimaries(R.colorSpace),pe=R.colorSpace===Ei||ye===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const $e=R.isCompressedTexture||R.image[0].isCompressedTexture,ie=R.image[0]&&R.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!$e&&!ie?ge[K]=x(R.image[K],!0,i.maxCubemapSize):ge[K]=ie?R.image[K].image:R.image[K],ge[K]=pt(R,ge[K]);const Re=ge[0],Ie=s.convert(R.format,R.colorSpace),_e=s.convert(R.type),je=y(R.internalFormat,Ie,_e,R.colorSpace),ze=R.isVideoTexture!==!0,dt=j.__version===void 0||$===!0,O=J.dataReady;let ae=w(R,Re);Me(r.TEXTURE_CUBE_MAP,R);let q;if($e){ze&&dt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ae,je,Re.width,Re.height);for(let K=0;K<6;K++){q=ge[K].mipmaps;for(let ue=0;ue<q.length;ue++){const he=q[ue];R.format!==Kt?Ie!==null?ze?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,he.width,he.height,Ie,he.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,je,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,he.width,he.height,Ie,_e,he.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,je,he.width,he.height,0,Ie,_e,he.data)}}}else{if(q=R.mipmaps,ze&&dt){q.length>0&&ae++;const K=be(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ae,je,K.width,K.height)}for(let K=0;K<6;K++)if(ie){ze?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Ie,_e,ge[K].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,ge[K].width,ge[K].height,0,Ie,_e,ge[K].data);for(let ue=0;ue<q.length;ue++){const Be=q[ue].image[K].image;ze?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Be.width,Be.height,Ie,_e,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,je,Be.width,Be.height,0,Ie,_e,Be.data)}}else{ze?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ie,_e,ge[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,je,Ie,_e,ge[K]);for(let ue=0;ue<q.length;ue++){const he=q[ue];ze?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Ie,_e,he.image[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,je,Ie,_e,he.image[K])}}}m(R)&&p(r.TEXTURE_CUBE_MAP),j.__version=J.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function me(U,R,H,$,J,j){const ye=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),pe=y(H.internalFormat,ye,ce,H.colorSpace),$e=n.get(R),ie=n.get(H);if(ie.__renderTarget=R,!$e.__hasExternalTextures){const ge=Math.max(1,R.width>>j),Re=Math.max(1,R.height>>j);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,j,pe,ge,Re,R.depth,0,ye,ce,null):t.texImage2D(J,j,pe,ge,Re,0,ye,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,U),Ye(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,J,ie.__webglTexture,0,qe(R)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,J,ie.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function se(U,R,H){if(r.bindRenderbuffer(r.RENDERBUFFER,U),R.depthBuffer){const $=R.depthTexture,J=$&&$.isDepthTexture?$.type:null,j=_(R.stencilBuffer,J),ye=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=qe(R);Ye(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,j,R.width,R.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,j,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,U)}else{const $=R.textures;for(let J=0;J<$.length;J++){const j=$[J],ye=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),pe=y(j.internalFormat,ye,ce,j.colorSpace),$e=qe(R);H&&Ye(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e,pe,R.width,R.height):Ye(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e,pe,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,pe,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);const J=$.__webglTexture,j=qe(R);if(R.depthTexture.format===Ds)Ye(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(R.depthTexture.format===ks)Ye(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pe(U){const R=n.get(U),H=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const $=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){const J=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),R.__depthDisposeCallback=J}R.__boundDepthTexture=$}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Te(R.__webglFramebuffer,U)}else if(H){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=r.createRenderbuffer(),se(R.__webglDepthbuffer[$],U,!1);else{const J=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,j)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),se(R.__webglDepthbuffer,U,!1);else{const $=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(U,R,H){const $=n.get(U);R!==void 0&&me($.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Pe(U)}function Qe(U){const R=U.texture,H=n.get(U),$=n.get(R);U.addEventListener("dispose",b);const J=U.textures,j=U.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=R.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let pe=0;pe<R.mipmaps.length;pe++)H.__webglFramebuffer[ce][pe]=r.createFramebuffer()}else H.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)H.__webglFramebuffer[ce]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ye)for(let ce=0,pe=J.length;ce<pe;ce++){const $e=n.get(J[ce]);$e.__webglTexture===void 0&&($e.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&Ye(U)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<J.length;ce++){const pe=J[ce];H.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const $e=s.convert(pe.format,pe.colorSpace),ie=s.convert(pe.type),ge=y(pe.internalFormat,$e,ie,pe.colorSpace,U.isXRRenderTarget===!0),Re=qe(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Re,ge,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),se(H.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Me(r.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)me(H.__webglFramebuffer[ce][pe],U,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else me(H.__webglFramebuffer[ce],U,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(R)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ce=0,pe=J.length;ce<pe;ce++){const $e=J[ce],ie=n.get($e);t.bindTexture(r.TEXTURE_2D,ie.__webglTexture),Me(r.TEXTURE_2D,$e),me(H.__webglFramebuffer,U,$e,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,0),m($e)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ce=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),Me(ce,R),R.mipmaps&&R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)me(H.__webglFramebuffer[pe],U,R,r.COLOR_ATTACHMENT0,ce,pe);else me(H.__webglFramebuffer,U,R,r.COLOR_ATTACHMENT0,ce,0);m(R)&&p(ce),t.unbindTexture()}U.depthBuffer&&Pe(U)}function Fe(U){const R=U.textures;for(let H=0,$=R.length;H<$;H++){const J=R[H];if(m(J)){const j=v(U),ye=n.get(J).__webglTexture;t.bindTexture(j,ye),p(j),t.unbindTexture()}}}const lt=[],B=[];function _n(U){if(U.samples>0){if(Ye(U)===!1){const R=U.textures,H=U.width,$=U.height;let J=r.COLOR_BUFFER_BIT;const j=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(U),ce=R.length>1;if(ce)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const $e=n.get(R[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$e,0)}r.blitFramebuffer(0,0,H,$,0,0,H,$,J,r.NEAREST),l===!0&&(lt.length=0,B.length=0,lt.push(r.COLOR_ATTACHMENT0+pe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(lt.push(j),B.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const $e=n.get(R[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,$e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const R=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function qe(U){return Math.min(i.maxSamples,U.samples)}function Ye(U){const R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function we(U){const R=o.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function pt(U,R){const H=U.colorSpace,$=U.format,J=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||H!==Gt&&H!==Ei&&(Xe.getTransfer(H)===ct?($!==Kt||J!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function be(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Ne,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=_n,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ye}function mx(r,e){function t(n,i=Ei){let s;const o=Xe.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===gc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return r.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return r.BYTE;if(n===sd)return r.SHORT;if(n===Tr)return r.UNSIGNED_SHORT;if(n===mc)return r.INT;if(n===Di)return r.UNSIGNED_INT;if(n===$t)return r.FLOAT;if(n===li)return r.HALF_FLOAT;if(n===od)return r.ALPHA;if(n===ad)return r.RGB;if(n===Kt)return r.RGBA;if(n===ld)return r.LUMINANCE;if(n===cd)return r.LUMINANCE_ALPHA;if(n===Ds)return r.DEPTH_COMPONENT;if(n===ks)return r.DEPTH_STENCIL;if(n===vc)return r.RED;if(n===ea)return r.RED_INTEGER;if(n===hd)return r.RG;if(n===xc)return r.RG_INTEGER;if(n===yc)return r.RGBA_INTEGER;if(n===Oo||n===zo||n===ko||n===Vo)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Cl||n===Rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pl||n===Il)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ll)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Yl||n===jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ho)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ud||n===$l||n===Kl||n===Zl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const gx={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new It,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:_x,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yx extends qs{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new xx,m=t.getContextAttributes();let p=null,v=null;const y=[],_=[],w=new re;let T=null;const b=new nn;b.viewport=new Je;const A=new nn;A.viewport=new Je;const S=[b,A],M=new Pm;let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=y[Y];return Q===void 0&&(Q=new qa,y[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=y[Y];return Q===void 0&&(Q=new qa,y[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=y[Y];return Q===void 0&&(Q=new qa,y[Y]=Q),Q.getHandSpace()};function D(Y){const Q=_.indexOf(Y.inputSource);if(Q===-1)return;const me=y[Q];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",N);for(let Y=0;Y<y.length;Y++){const Q=_[Y];Q!==null&&(_[Y]=null,y[Y].disconnect(Q))}E=null,I=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",L),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let me=null,se=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?ks:Ds,se=m.stencil?zs:Di);const Pe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Yn(d.textureWidth,d.textureHeight,{format:Kt,type:Bn,depthTexture:new Ed(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Kt,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(Y){for(let Q=0;Q<Y.removed.length;Q++){const me=Y.removed[Q],se=_.indexOf(me);se>=0&&(_[se]=null,y[se].disconnect(me))}for(let Q=0;Q<Y.added.length;Q++){const me=Y.added[Q];let se=_.indexOf(me);if(se===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=_.length){_.push(me),se=Pe;break}else if(_[Pe]===null){_[Pe]=me,se=Pe;break}if(se===-1)break}const Te=y[se];Te&&Te.connect(me)}}const F=new C,G=new C;function V(Y,Q,me){F.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(me.matrixWorld);const se=F.distanceTo(G),Te=Q.projectionMatrix.elements,Pe=me.projectionMatrix.elements,Ne=Te[14]/(Te[10]-1),Qe=Te[14]/(Te[10]+1),Fe=(Te[9]+1)/Te[5],lt=(Te[9]-1)/Te[5],B=(Te[8]-1)/Te[0],_n=(Pe[8]+1)/Pe[0],qe=Ne*B,Ye=Ne*_n,we=se/(-B+_n),pt=we*-B;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pt),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Te[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const be=Ne+we,U=Qe+we,R=qe-pt,H=Ye+(se-pt),$=Fe*Qe/U*be,J=lt*Qe/U*be;Y.projectionMatrix.makePerspective(R,H,$,J,be,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Q=Y.near,me=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(me=x.depthFar)),M.near=A.near=b.near=Q,M.far=A.far=b.far=me,(E!==M.near||I!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,I=M.far),b.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,M.layers.mask=b.layers.mask|A.layers.mask;const se=Y.parent,Te=M.cameras;Z(M,se);for(let Pe=0;Pe<Te.length;Pe++)Z(Te[Pe],se);Te.length===2?V(M,b,A):M.projectionMatrix.copy(b.projectionMatrix),te(Y,M,se)};function te(Y,Q,me){me===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let de=null;function Me(Y,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let se=!1;me.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let Pe=0;Pe<me.length;Pe++){const Ne=me[Pe];let Qe=null;if(f!==null)Qe=f.getViewport(Ne);else{const lt=u.getViewSubImage(d,Ne);Qe=lt.viewport,Pe===0&&(e.setRenderTargetTextures(v,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(v))}let Fe=S[Pe];Fe===void 0&&(Fe=new nn,Fe.layers.enable(Pe),Fe.viewport=new Je,S[Pe]=Fe),Fe.matrix.fromArray(Ne.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ne.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Pe===0&&(M.matrix.copy(Fe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(Fe)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Pe=u.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(e,Pe,i.renderState)}}for(let me=0;me<y.length;me++){const se=_[me],Te=y[me];se!==null&&Te!==void 0&&Te.update(se,Q,c||o)}de&&de(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ce=new Nd;Ce.setAnimationLoop(Me),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}}const Gi=new gn,Mx=new xe;function Sx(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Md(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Gi.copy(_),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Gi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bx(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(v,w);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function h(v){const y=u();v.__bindingPointIndex=y;const _=r.createBuffer(),w=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],_=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,b=_.length;T<b;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=A.length;S<M;S++){const E=A[S];if(f(E,T,S,w)===!0){const I=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let L=0;for(let N=0;N<D.length;N++){const F=D[N],G=x(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,I+L,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,_,w){const T=v.value,b=y+"_"+_;if(w[b]===void 0)return typeof T=="number"||typeof T=="boolean"?w[b]=T:w[b]=T.clone(),!0;{const A=w[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(v){const y=v.uniforms;let _=0;const w=16;for(let b=0,A=y.length;b<A;b++){const S=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,E=S.length;M<E;M++){const I=S[M],D=Array.isArray(I.value)?I.value:[I.value];for(let L=0,N=D.length;L<N;L++){const F=D[L],G=x(F),V=_%w,Z=V%G.boundary,te=V+Z;_+=Z,te!==0&&w-te<G.storage&&(_+=w-te),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=G.storage}}}const T=_%w;return T>0&&(_+=w-T),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class wx{constructor(e={}){const{canvas:t=sp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=Ii,this.toneMappingExposure=1;const _=this;let w=!1,T=0,b=0,A=null,S=-1,M=null;const E=new Je,I=new Je;let D=null;const L=new Se(0);let N=0,F=t.width,G=t.height,V=1,Z=null,te=null;const de=new Je(0,0,F,G),Me=new Je(0,0,F,G);let Ce=!1;const Y=new Dr;let Q=!1,me=!1;this.transmissionResolutionScale=1;const se=new xe,Te=new xe,Pe=new C,Ne=new Je,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function lt(){return A===null?V:1}let B=n;function _n(P,z){return t.getContext(P,z)}try{const P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ir}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),B===null){const z="webgl2";if(B=_n(z,P),B===null)throw _n(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let qe,Ye,we,pt,be,U,R,H,$,J,j,ye,ce,pe,$e,ie,ge,Re,Ie,_e,je,ze,dt,O;function ae(){qe=new L_(B),qe.init(),ze=new mx(B,qe),Ye=new E_(B,qe,e,ze),we=new fx(B,qe),Ye.reverseDepthBuffer&&d&&we.buffers.depth.setReversed(!0),pt=new F_(B),be=new ex,U=new px(B,qe,we,be,Ye,ze,pt),R=new R_(_),H=new D_(_),$=new Gm(B),dt=new T_(B,$),J=new U_(B,$,pt,dt),j=new O_(B,J,$,pt),Ie=new B_(B,Ye,U),ie=new C_(be),ye=new Qv(_,R,H,qe,Ye,dt,ie),ce=new Sx(_,be),pe=new nx,$e=new lx(qe),Re=new w_(_,R,H,we,j,f,l),ge=new ux(_,j,Ye),O=new bx(B,pt,Ye,we),_e=new A_(B,qe,pt),je=new N_(B,qe,pt),pt.programs=ye.programs,_.capabilities=Ye,_.extensions=qe,_.properties=be,_.renderLists=pe,_.shadowMap=ge,_.state=we,_.info=pt}ae();const q=new yx(_,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=qe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=qe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(F,G,!1))},this.getSize=function(P){return P.set(F,G)},this.setSize=function(P,z,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,G=z,t.width=Math.floor(P*V),t.height=Math.floor(z*V),W===!0&&(t.style.width=P+"px",t.style.height=z+"px"),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(F*V,G*V).floor()},this.setDrawingBufferSize=function(P,z,W){F=P,G=z,V=W,t.width=Math.floor(P*W),t.height=Math.floor(z*W),this.setViewport(0,0,P,z)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(de)},this.setViewport=function(P,z,W,X){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,z,W,X),we.viewport(E.copy(de).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(Me)},this.setScissor=function(P,z,W,X){P.isVector4?Me.set(P.x,P.y,P.z,P.w):Me.set(P,z,W,X),we.scissor(I.copy(Me).multiplyScalar(V).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){we.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(P=!0,z=!0,W=!0){let X=0;if(P){let k=!1;if(A!==null){const ee=A.texture.format;k=ee===yc||ee===xc||ee===ea}if(k){const ee=A.texture.type,le=ee===Bn||ee===Di||ee===Tr||ee===zs||ee===gc||ee===_c,fe=Re.getClearColor(),ve=Re.getClearAlpha(),De=fe.r,Le=fe.g,Ae=fe.b;le?(g[0]=De,g[1]=Le,g[2]=Ae,g[3]=ve,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=De,x[1]=Le,x[2]=Ae,x[3]=ve,B.clearBufferiv(B.COLOR,0,x))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT),W&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Re.dispose(),pe.dispose(),$e.dispose(),be.dispose(),R.dispose(),H.dispose(),j.dispose(),dt.dispose(),O.dispose(),ye.dispose(),q.dispose(),q.removeEventListener("sessionstart",Xc),q.removeEventListener("sessionend",qc),Ui.stop()};function K(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=pt.autoReset,z=ge.enabled,W=ge.autoUpdate,X=ge.needsUpdate,k=ge.type;ae(),pt.autoReset=P,ge.enabled=z,ge.autoUpdate=W,ge.needsUpdate=X,ge.type=k}function he(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Be(P){const z=P.target;z.removeEventListener("dispose",Be),Mt(z)}function Mt(P){Wt(P),be.remove(P)}function Wt(P){const z=be.get(P).programs;z!==void 0&&(z.forEach(function(W){ye.releaseProgram(W)}),P.isShaderMaterial&&ye.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,W,X,k,ee){z===null&&(z=Qe);const le=k.isMesh&&k.matrixWorld.determinant()<0,fe=Yd(P,z,W,X,k);we.setMaterial(X,le);let ve=W.index,De=1;if(X.wireframe===!0){if(ve=J.getWireframeAttribute(W),ve===void 0)return;De=2}const Le=W.drawRange,Ae=W.attributes.position;let Ke=Le.start*De,et=(Le.start+Le.count)*De;ee!==null&&(Ke=Math.max(Ke,ee.start*De),et=Math.min(et,(ee.start+ee.count)*De)),ve!==null?(Ke=Math.max(Ke,0),et=Math.min(et,ve.count)):Ae!=null&&(Ke=Math.max(Ke,0),et=Math.min(et,Ae.count));const At=et-Ke;if(At<0||At===1/0)return;dt.setup(k,X,fe,W,ve);let St,Ze=_e;if(ve!==null&&(St=$.get(ve),Ze=je,Ze.setIndex(St)),k.isMesh)X.wireframe===!0?(we.setLineWidth(X.wireframeLinewidth*lt()),Ze.setMode(B.LINES)):Ze.setMode(B.TRIANGLES);else if(k.isLine){let Ee=X.linewidth;Ee===void 0&&(Ee=1),we.setLineWidth(Ee*lt()),k.isLineSegments?Ze.setMode(B.LINES):k.isLineLoop?Ze.setMode(B.LINE_LOOP):Ze.setMode(B.LINE_STRIP)}else k.isPoints?Ze.setMode(B.POINTS):k.isSprite&&Ze.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ze.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Ze.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ee=k._multiDrawStarts,zt=k._multiDrawCounts,tt=k._multiDrawCount,En=ve?$.get(ve).bytesPerElement:1,Qi=be.get(X).currentProgram.getUniforms();for(let hn=0;hn<tt;hn++)Qi.setValue(B,"_gl_DrawID",hn),Ze.render(Ee[hn]/En,zt[hn])}else if(k.isInstancedMesh)Ze.renderInstances(Ke,At,k.count);else if(W.isInstancedBufferGeometry){const Ee=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,zt=Math.min(W.instanceCount,Ee);Ze.renderInstances(Ke,At,zt)}else Ze.render(Ke,At)};function it(P,z,W){P.transparent===!0&&P.side===sn&&P.forceSinglePass===!1?(P.side=rn,P.needsUpdate=!0,Br(P,z,W),P.side=Fn,P.needsUpdate=!0,Br(P,z,W),P.side=sn):Br(P,z,W)}this.compile=function(P,z,W=null){W===null&&(W=P),p=$e.get(W),p.init(z),y.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),P!==W&&P.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ee=k.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const fe=ee[le];it(fe,W,k),X.add(fe)}else it(ee,W,k),X.add(ee)}),y.pop(),p=null,X},this.compileAsync=function(P,z,W=null){const X=this.compile(P,z,W);return new Promise(k=>{function ee(){if(X.forEach(function(le){be.get(le).currentProgram.isReady()&&X.delete(le)}),X.size===0){k(P);return}setTimeout(ee,10)}qe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let An=null;function $n(P){An&&An(P)}function Xc(){Ui.stop()}function qc(){Ui.start()}const Ui=new Nd;Ui.setAnimationLoop($n),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(P){An=P,q.setAnimationLoop(P),P===null?Ui.stop():Ui.start()},q.addEventListener("sessionstart",Xc),q.addEventListener("sessionend",qc),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,z,A),p=$e.get(P,y.length),p.init(z),y.push(p),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(Te),me=this.localClippingEnabled,Q=ie.init(this.clippingPlanes,me),m=pe.get(P,v.length),m.init(),v.push(m),q.enabled===!0&&q.isPresenting===!0){const ee=_.xr.getDepthSensingMesh();ee!==null&&oa(ee,z,-1/0,_.sortObjects)}oa(P,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,te),Fe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Fe&&Re.addToRenderList(m,P),this.info.render.frame++,Q===!0&&ie.beginShadows();const W=p.state.shadowsArray;ge.render(W,P,z),Q===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ee=z.cameras;if(k.length>0)for(let le=0,fe=ee.length;le<fe;le++){const ve=ee[le];jc(X,k,P,ve)}Fe&&Re.render(P);for(let le=0,fe=ee.length;le<fe;le++){const ve=ee[le];Yc(m,P,ve,ve.viewport)}}else k.length>0&&jc(X,k,P,z),Fe&&Re.render(P),Yc(m,P,z);A!==null&&b===0&&(U.updateMultisampleRenderTarget(A),U.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,z),dt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Q===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function oa(P,z,W,X){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)W=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){X&&Ne.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Te);const le=j.update(P),fe=P.material;fe.visible&&m.push(P,le,fe,W,Ne.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const le=j.update(P),fe=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ne.copy(P.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ne.copy(le.boundingSphere.center)),Ne.applyMatrix4(P.matrixWorld).applyMatrix4(Te)),Array.isArray(fe)){const ve=le.groups;for(let De=0,Le=ve.length;De<Le;De++){const Ae=ve[De],Ke=fe[Ae.materialIndex];Ke&&Ke.visible&&m.push(P,le,Ke,W,Ne.z,Ae)}}else fe.visible&&m.push(P,le,fe,W,Ne.z,null)}}const ee=P.children;for(let le=0,fe=ee.length;le<fe;le++)oa(ee[le],z,W,X)}function Yc(P,z,W,X){const k=P.opaque,ee=P.transmissive,le=P.transparent;p.setupLightsView(W),Q===!0&&ie.setGlobalState(_.clippingPlanes,W),X&&we.viewport(E.copy(X)),k.length>0&&Fr(k,z,W),ee.length>0&&Fr(ee,z,W),le.length>0&&Fr(le,z,W),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function jc(P,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Yn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?li:Bn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const ee=p.state.transmissionRenderTarget[X.id],le=X.viewport||E;ee.setSize(le.z*_.transmissionResolutionScale,le.w*_.transmissionResolutionScale);const fe=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(L),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Fe&&Re.render(W);const ve=_.toneMapping;_.toneMapping=Ii;const De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&ie.setGlobalState(_.clippingPlanes,X),Fr(P,W,X),U.updateMultisampleRenderTarget(ee),U.updateRenderTargetMipmap(ee),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ae=0,Ke=z.length;Ae<Ke;Ae++){const et=z[Ae],At=et.object,St=et.geometry,Ze=et.material,Ee=et.group;if(Ze.side===sn&&At.layers.test(X.layers)){const zt=Ze.side;Ze.side=rn,Ze.needsUpdate=!0,$c(At,W,X,St,Ze,Ee),Ze.side=zt,Ze.needsUpdate=!0,Le=!0}}Le===!0&&(U.updateMultisampleRenderTarget(ee),U.updateRenderTargetMipmap(ee))}_.setRenderTarget(fe),_.setClearColor(L,N),De!==void 0&&(X.viewport=De),_.toneMapping=ve}function Fr(P,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ee=P.length;k<ee;k++){const le=P[k],fe=le.object,ve=le.geometry,De=X===null?le.material:X,Le=le.group;fe.layers.test(W.layers)&&$c(fe,z,W,ve,De,Le)}}function $c(P,z,W,X,k,ee){P.onBeforeRender(_,z,W,X,k,ee),P.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(_,z,W,X,P,ee),k.transparent===!0&&k.side===sn&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,P,ee),k.side=Fn,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,P,ee),k.side=sn):_.renderBufferDirect(W,z,X,k,P,ee),P.onAfterRender(_,z,W,X,k,ee)}function Br(P,z,W){z.isScene!==!0&&(z=Qe);const X=be.get(P),k=p.state.lights,ee=p.state.shadowsArray,le=k.state.version,fe=ye.getParameters(P,k.state,ee,z,W),ve=ye.getProgramCacheKey(fe);let De=X.programs;X.environment=P.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(P.isMeshStandardMaterial?H:R).get(P.envMap||X.environment),X.envMapRotation=X.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,De===void 0&&(P.addEventListener("dispose",Be),De=new Map,X.programs=De);let Le=De.get(ve);if(Le!==void 0){if(X.currentProgram===Le&&X.lightsStateVersion===le)return Zc(P,fe),Le}else fe.uniforms=ye.getUniforms(P),P.onBeforeCompile(fe,_),Le=ye.acquireProgram(fe,ve),De.set(ve,Le),X.uniforms=fe.uniforms;const Ae=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),Zc(P,fe),X.needsLights=$d(P),X.lightsStateVersion=le,X.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.lightProbe.value=k.state.probe,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.directionalShadowMap.value=k.state.directionalShadowMap,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotShadowMap.value=k.state.spotShadowMap,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMap.value=k.state.pointShadowMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Le,X.uniformsList=null,Le}function Kc(P){if(P.uniformsList===null){const z=P.currentProgram.getUniforms();P.uniformsList=Go.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Zc(P,z){const W=be.get(P);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Yd(P,z,W,X,k){z.isScene!==!0&&(z=Qe),U.resetTextureUnits();const ee=z.fog,le=X.isMeshStandardMaterial?z.environment:null,fe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gt,ve=(X.isMeshStandardMaterial?H:R).get(X.envMap||le),De=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Le=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ae=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,et=!!W.morphAttributes.color;let At=Ii;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(At=_.toneMapping);const St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ze=St!==void 0?St.length:0,Ee=be.get(X),zt=p.state.lights;if(Q===!0&&(me===!0||P!==M)){const Qt=P===M&&X.id===S;ie.setState(X,P,Qt)}let tt=!1;X.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==zt.state.version||Ee.outputColorSpace!==fe||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==ve||X.fog===!0&&Ee.fog!==ee||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ie.numPlanes||Ee.numIntersection!==ie.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==Le||Ee.morphTargets!==Ae||Ee.morphNormals!==Ke||Ee.morphColors!==et||Ee.toneMapping!==At||Ee.morphTargetsCount!==Ze)&&(tt=!0):(tt=!0,Ee.__version=X.version);let En=Ee.currentProgram;tt===!0&&(En=Br(X,z,k));let Qi=!1,hn=!1,Zs=!1;const _t=En.getUniforms(),vn=Ee.uniforms;if(we.useProgram(En.program)&&(Qi=!0,hn=!0,Zs=!0),X.id!==S&&(S=X.id,hn=!0),Qi||M!==P){we.buffers.depth.getReversed()?(se.copy(P.projectionMatrix),op(se),ap(se),_t.setValue(B,"projectionMatrix",se)):_t.setValue(B,"projectionMatrix",P.projectionMatrix),_t.setValue(B,"viewMatrix",P.matrixWorldInverse);const ln=_t.map.cameraPosition;ln!==void 0&&ln.setValue(B,Pe.setFromMatrixPosition(P.matrixWorld)),Ye.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,hn=!0,Zs=!0)}if(k.isSkinnedMesh){_t.setOptional(B,k,"bindMatrix"),_t.setOptional(B,k,"bindMatrixInverse");const Qt=k.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),_t.setValue(B,"boneTexture",Qt.boneTexture,U))}k.isBatchedMesh&&(_t.setOptional(B,k,"batchingTexture"),_t.setValue(B,"batchingTexture",k._matricesTexture,U),_t.setOptional(B,k,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",k._indirectTexture,U),_t.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",k._colorsTexture,U));const xn=W.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ie.update(k,W,En),(hn||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,_t.setValue(B,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=ve,vn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),hn&&(_t.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ee.needsLights&&jd(vn,Zs),ee&&X.fog===!0&&ce.refreshFogUniforms(vn,ee),ce.refreshMaterialUniforms(vn,X,V,G,p.state.transmissionRenderTarget[P.id]),Go.upload(B,Kc(Ee),vn,U)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Go.upload(B,Kc(Ee),vn,U),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(B,"center",k.center),_t.setValue(B,"modelViewMatrix",k.modelViewMatrix),_t.setValue(B,"normalMatrix",k.normalMatrix),_t.setValue(B,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Qt=X.uniformsGroups;for(let ln=0,aa=Qt.length;ln<aa;ln++){const Ni=Qt[ln];O.update(Ni,En),O.bind(Ni,En)}}return En}function jd(P,z){P.ambientLightColor.needsUpdate=z,P.lightProbe.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function $d(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,z,W){be.get(P.texture).__webglTexture=z,be.get(P.depthTexture).__webglTexture=W;const X=be.get(P);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,z){const W=be.get(P);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const Kd=B.createFramebuffer();this.setRenderTarget=function(P,z=0,W=0){A=P,T=z,b=W;let X=!0,k=null,ee=!1,le=!1;if(P){const ve=be.get(P);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(ve.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(ve.__hasExternalTextures)U.rebindTextures(P,be.get(P.texture).__webglTexture,be.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ae=P.depthTexture;if(ve.__boundDepthTexture!==Ae){if(Ae!==null&&be.has(Ae)&&(P.width!==Ae.image.width||P.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const De=P.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(le=!0);const Le=be.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?k=Le[z][W]:k=Le[z],ee=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?k=be.get(P).__webglMultisampledFramebuffer:Array.isArray(Le)?k=Le[W]:k=Le,E.copy(P.viewport),I.copy(P.scissor),D=P.scissorTest}else E.copy(de).multiplyScalar(V).floor(),I.copy(Me).multiplyScalar(V).floor(),D=Ce;if(W!==0&&(k=Kd),we.bindFramebuffer(B.FRAMEBUFFER,k)&&X&&we.drawBuffers(P,k),we.viewport(E),we.scissor(I),we.setScissorTest(D),ee){const ve=be.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,W)}else if(le){const ve=be.get(P.texture),De=z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,W,De)}else if(P!==null&&W!==0){const ve=be.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(P,z,W,X,k,ee,le){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe){we.bindFramebuffer(B.FRAMEBUFFER,fe);try{const ve=P.texture,De=ve.format,Le=ve.type;if(!Ye.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-X&&W>=0&&W<=P.height-k&&B.readPixels(z,W,X,k,ze.convert(De),ze.convert(Le),ee)}finally{const ve=A!==null?be.get(A).__webglFramebuffer:null;we.bindFramebuffer(B.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(P,z,W,X,k,ee,le){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=be.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&le!==void 0&&(fe=fe[le]),fe){const ve=P.texture,De=ve.format,Le=ve.type;if(!Ye.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=P.width-X&&W>=0&&W<=P.height-k){we.bindFramebuffer(B.FRAMEBUFFER,fe);const Ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.bufferData(B.PIXEL_PACK_BUFFER,ee.byteLength,B.STREAM_READ),B.readPixels(z,W,X,k,ze.convert(De),ze.convert(Le),0);const Ke=A!==null?be.get(A).__webglFramebuffer:null;we.bindFramebuffer(B.FRAMEBUFFER,Ke);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rp(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ee),B.deleteBuffer(Ae),B.deleteSync(et),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,z=null,W=0){P.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,P=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(P.image.width*X),ee=Math.floor(P.image.height*X),le=z!==null?z.x:0,fe=z!==null?z.y:0;U.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,le,fe,k,ee),we.unbindTexture()};const Zd=B.createFramebuffer(),Jd=B.createFramebuffer();this.copyTextureToTexture=function(P,z,W=null,X=null,k=0,ee=null){P.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1],z=arguments[2],ee=arguments[3]||0,W=null),ee===null&&(k!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=k,k=0):ee=0);let le,fe,ve,De,Le,Ae,Ke,et,At;const St=P.isCompressedTexture?P.mipmaps[ee]:P.image;if(W!==null)le=W.max.x-W.min.x,fe=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,Le=W.min.y,Ae=W.isBox3?W.min.z:0;else{const xn=Math.pow(2,-k);le=Math.floor(St.width*xn),fe=Math.floor(St.height*xn),P.isDataArrayTexture?ve=St.depth:P.isData3DTexture?ve=Math.floor(St.depth*xn):ve=1,De=0,Le=0,Ae=0}X!==null?(Ke=X.x,et=X.y,At=X.z):(Ke=0,et=0,At=0);const Ze=ze.convert(z.format),Ee=ze.convert(z.type);let zt;z.isData3DTexture?(U.setTexture3D(z,0),zt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(U.setTexture2DArray(z,0),zt=B.TEXTURE_2D_ARRAY):(U.setTexture2D(z,0),zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const tt=B.getParameter(B.UNPACK_ROW_LENGTH),En=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Qi=B.getParameter(B.UNPACK_SKIP_PIXELS),hn=B.getParameter(B.UNPACK_SKIP_ROWS),Zs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,De),B.pixelStorei(B.UNPACK_SKIP_ROWS,Le),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ae);const _t=P.isDataArrayTexture||P.isData3DTexture,vn=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){const xn=be.get(P),Qt=be.get(z),ln=be.get(xn.__renderTarget),aa=be.get(Qt.__renderTarget);we.bindFramebuffer(B.READ_FRAMEBUFFER,ln.__webglFramebuffer),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,aa.__webglFramebuffer);for(let Ni=0;Ni<ve;Ni++)_t&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(P).__webglTexture,k,Ae+Ni),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(z).__webglTexture,ee,At+Ni)),B.blitFramebuffer(De,Le,le,fe,Ke,et,le,fe,B.DEPTH_BUFFER_BIT,B.NEAREST);we.bindFramebuffer(B.READ_FRAMEBUFFER,null),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||be.has(P)){const xn=be.get(P),Qt=be.get(z);we.bindFramebuffer(B.READ_FRAMEBUFFER,Zd),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jd);for(let ln=0;ln<ve;ln++)_t?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,k,Ae+ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,k),vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,ee,At+ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,ee),k!==0?B.blitFramebuffer(De,Le,le,fe,Ke,et,le,fe,B.COLOR_BUFFER_BIT,B.NEAREST):vn?B.copyTexSubImage3D(zt,ee,Ke,et,At+ln,De,Le,le,fe):B.copyTexSubImage2D(zt,ee,Ke,et,De,Le,le,fe);we.bindFramebuffer(B.READ_FRAMEBUFFER,null),we.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(zt,ee,Ke,et,At,le,fe,ve,Ze,Ee,St.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,ee,Ke,et,At,le,fe,ve,Ze,St.data):B.texSubImage3D(zt,ee,Ke,et,At,le,fe,ve,Ze,Ee,St):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ee,Ke,et,le,fe,Ze,Ee,St.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ee,Ke,et,St.width,St.height,Ze,St.data):B.texSubImage2D(B.TEXTURE_2D,ee,Ke,et,le,fe,Ze,Ee,St);B.pixelStorei(B.UNPACK_ROW_LENGTH,tt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,En),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qi),B.pixelStorei(B.UNPACK_SKIP_ROWS,hn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Zs),ee===0&&z.generateMipmaps&&B.generateMipmap(zt),we.unbindTexture()},this.copyTextureToTexture3D=function(P,z,W=null,X=null,k=0){return P.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,P=arguments[2],z=arguments[3],k=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,z,W,X,k)},this.initRenderTarget=function(P){be.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),we.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,we.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const kd=0,Tx=1,Ax=2,xu=2,Ya=1.25,yu=1,mn=32,Ct=mn/4,Vd=65535,Wo=Math.pow(2,-24),zc=Symbol("SKIP_GENERATION"),Hd={strategy:kd,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[zc]:!1};function bt(r,e,t){return t.min.x=e[r],t.min.y=e[r+1],t.min.z=e[r+2],t.max.x=e[r+3],t.max.y=e[r+4],t.max.z=e[r+5],t}function rc(r){let e=-1,t=-1/0;for(let n=0;n<3;n++){const i=r[n+3]-r[n];i>t&&(t=i,e=n)}return e}function Mu(r,e,t){for(let n=0;n<3;n++){const i=e[r+2*n],s=e[r+2*n+1],o=i-s,a=i+s;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function ja(r){const e=r[3]-r[0],t=r[4]-r[1],n=r[5]-r[2];return 2*(e*t+t*n+n*e)}function Tt(r,e){return e[r+15]===Vd}function Bt(r,e){return e[r+6]}function Zt(r,e){return e[r+14]}function Rt(r){return r+Ct}function Pt(r,e){const t=e[r+6];return r+t*Ct}function kc(r,e){return e[r+7]}function $a(r,e,t,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,g=-1/0,x=-1/0,m=-1/0;const p=r.offset||0;for(let v=(e-p)*6,y=(e+t-p)*6;v<y;v+=6){const _=r[v+0],w=r[v+1],T=_-w,b=_+w;T<s&&(s=T),b>l&&(l=b),_<u&&(u=_),_>g&&(g=_);const A=r[v+2],S=r[v+3],M=A-S,E=A+S;M<o&&(o=M),E>c&&(c=E),A<d&&(d=A),A>x&&(x=A);const I=r[v+4],D=r[v+5],L=I-D,N=I+D;L<a&&(a=L),N>h&&(h=N),I<f&&(f=I),I>m&&(m=I)}n[0]=s,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=u,i[1]=d,i[2]=f,i[3]=g,i[4]=x,i[5]=m}const Vn=8,Vc=8,Ka=new Int32Array(Vn),zn=new Float32Array(Vn*6),ms=new Float32Array(Vn*6),In=new Float32Array(6),_o=new Float32Array(6),Si=new Int32Array(Vc),Su=new Float32Array(Vc*6);function Ex(r,e,t,n){for(let i=0;i<3;i++){const s=e[r+2*i],o=e[r+2*i+1],a=s-o,l=s+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function bu(r,e){const t=r[e+3]-r[e],n=r[e+4]-r[e+1],i=r[e+5]-r[e+2];return 2*(t*n+n*i+i*t)}function Cx(r,e,t,n,i,s){let o=-1,a=0;if(s===kd)o=rc(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===Tx)o=rc(r),o!==-1&&(a=Rx(t,n,i,o));else if(s===Ax){const l=ja(r);let c=Ya*i;const h=t.offset||0,u=(n-h)*6,d=(n+i-h)*6;for(let f=0;f<3;f++){const g=e[f],p=(e[f+3]-g)/Vn;if(i<Vc){for(let v=0;v<i;v++){const y=u+v*6,_=t[y+2*f];let w=v;for(;w>0&&t[Si[w-1]+2*f]>_;)Si[w]=Si[w-1],w--;Si[w]=y}for(let v=0;v<3;v++)In[v]=1/0,In[v+3]=-1/0,_o[v]=1/0,_o[v+3]=-1/0;for(let v=i-1;v>=0;v--)Mu(Si[v],t,_o),Su.set(_o,v*6);for(let v=0;v<i-1;v++){Mu(Si[v],t,In);const y=t[Si[v+1]+2*f];if(t[Si[v]+2*f]===y)continue;const _=v+1,w=i-_,T=ja(In)/l,b=bu(Su,_*6)/l,A=yu+Ya*(T*_+b*w);A<c&&(o=f,c=A,a=y)}}else{for(let _=0;_<Vn;_++){Ka[_]=0;for(let w=0;w<3;w++)zn[_*6+w]=1/0,zn[_*6+w+3]=-1/0}for(let _=u;_<d;_+=6){let b=~~((t[_+2*f]-g)/p);b>=Vn&&(b=Vn-1),Ka[b]++,Ex(_,t,zn,b*6)}const v=(Vn-1)*6;for(let _=0;_<6;_++)ms[v+_]=zn[v+_];for(let _=Vn-2;_>=0;_--){const w=_*6,T=w+6;for(let b=0;b<3;b++)ms[w+b]=Math.min(zn[w+b],ms[T+b]),ms[w+b+3]=Math.max(zn[w+b+3],ms[T+b+3])}let y=0;for(let _=0;_<Vn-1;_++){const w=_*6,T=Ka[_];if(T!==0)for(let E=0;E<3;E++)y===0?(In[E]=zn[w+E],In[E+3]=zn[w+E+3]):(In[E]=Math.min(In[E],zn[w+E]),In[E+3]=Math.max(In[E+3],zn[w+E+3]));y+=T;let b=0,A=0;y!==0&&(b=ja(In)/l);const S=i-y;S!==0&&(A=bu(ms,w+6)/l);const M=yu+Ya*(b*y+A*S);M<c&&(o=f,c=M,a=g+p+_*p)}}}}else typeof s=="function"?{axis:o,pos:a}=s(r,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Rx(r,e,t,n){let i=0;const s=r.offset;for(let o=e,a=e+t;o<a;o++)i+=r[(o-s)*6+n*2];return i/t}function Px(r,e,t,n,i,s){let o=n,a=n+i-1;const l=s.pos,c=s.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let d=r[o*e+u];r[o*e+u]=r[a*e+u],r[a*e+u]=d}for(let u=0;u<6;u++){const d=o-h,f=a-h,g=t[d*6+u];t[d*6+u]=t[f*6+u],t[f*6+u]=g}o++,a--}else return o}}const Ix=Math.pow(2,32),gs=new Float32Array(6),vo=new Float32Array(6);function Dx(r,e,t,n,i,s){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=i,f=r.primitiveBuffer,g=r.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,m=new x(mn*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),v=new Uint32Array(m),y=new Uint16Array(m);let _=0,w=!1;return $a(e,t,n,gs,vo),A(t,n,0),m.slice(0,_*mn);function T(S){u&&u((S-s.offset)/s.count)}function b(S,M,E){const I=S*2;v[S+6]=M,y[I+14]=E,y[I+15]=Vd,T(M+E)}function A(S,M,E){const I=_++,D=I*Ct;p.set(gs,D),!w&&E>=o&&(w=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const L=M>c;if(M<=l&&!L||E>=o){b(D,S,M);return}const N=Cx(gs,vo,e,S,M,h);let F=N.axis===-1?-1:Px(f,g,e,S,M,N);if(N.axis===-1||F===S||F===S+M){if(!L){b(D,S,M);return}N.axis=Math.max(0,rc(gs)),F=S+Math.max(1,Math.floor(M/2))}v[D+7]=N.axis;const G=F-S;$a(e,S,G,gs,vo),A(S,G,E+1);const V=_-I;if(V>Ix)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[D+6]=V;const Z=M-G;$a(e,F,Z,gs,vo),A(F,Z,E+1)}}function Lx(r,e){const t=r.getRootRanges(e.range),n=t[0],i=t[t.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=t.map(a=>Dx(r,o,a.offset,a.count,e,s))}class Hc{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}class Ux{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const e=[];let t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}}const at=new Ux;let Ri,Is;const _s=[],xo=new Hc(()=>new Ve);function Nx(r,e,t,n,i,s){Ri=xo.getPrimitive(),Is=xo.getPrimitive(),_s.push(Ri,Is),at.setBuffer(r._roots[e]);const o=oc(0,r.geometry,t,n,i,s);at.clearBuffer(),xo.releasePrimitive(Ri),xo.releasePrimitive(Is),_s.pop(),_s.pop();const a=_s.length;return a>0&&(Is=_s[a-1],Ri=_s[a-2]),o}function oc(r,e,t,n,i=null,s=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=at;let h=r*2;if(Tt(h,l)){const g=Bt(r,c),x=Zt(h,l);return bt(r,a,Ri),n(g,x,!1,o,s+r/Ct,Ri)}else{let I=function(L){const{uint16Array:N,uint32Array:F}=at;let G=L*2;for(;!Tt(G,N);)L=Rt(L),G=L*2;return Bt(L,F)},D=function(L){const{uint16Array:N,uint32Array:F}=at;let G=L*2;for(;!Tt(G,N);)L=Pt(L,F),G=L*2;return Bt(L,F)+Zt(G,N)};var d=I,f=D;const g=Rt(r),x=Pt(r,c);let m=g,p=x,v,y,_,w;if(i&&(_=Ri,w=Is,bt(m,a,_),bt(p,a,w),v=i(_),y=i(w),y<v)){m=x,p=g;const L=v;v=y,y=L,_=w}_||(_=Ri,bt(m,a,_));const T=Tt(m*2,l),b=t(_,T,v,o+1,s+m/Ct);let A;if(b===xu){const L=I(m),F=D(m)-L;A=n(L,F,!0,o+1,s+m/Ct,_)}else A=b&&oc(m,e,t,n,i,s,o+1);if(A)return!0;w=Is,bt(p,a,w);const S=Tt(p*2,l),M=t(w,S,y,o+1,s+p/Ct);let E;if(M===xu){const L=I(p),F=D(p)-L;E=n(L,F,!0,o+1,s+p/Ct,w)}else E=M&&oc(p,e,t,n,i,s,o+1);return!!E}}const br=new at.constructor,Zo=new at.constructor,Ai=new Hc(()=>new Ve),vs=new Ve,xs=new Ve,Za=new Ve,Ja=new Ve;let Qa=!1;function Fx(r,e,t,n){if(Qa)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Qa=!0;const i=r._roots,s=e._roots;let o,a=0,l=0;const c=new xe().copy(t).invert();for(let h=0,u=i.length;h<u;h++){br.setBuffer(i[h]),l=0;const d=Ai.getPrimitive();bt(0,br.float32Array,d),d.applyMatrix4(c);for(let f=0,g=s.length;f<g&&(Zo.setBuffer(s[f]),o=Dn(0,0,t,c,n,a,l,0,0,d),Zo.clearBuffer(),l+=s[f].byteLength/mn,!o);f++);if(Ai.releasePrimitive(d),br.clearBuffer(),a+=i[h].byteLength/mn,o)break}return Qa=!1,o}function Dn(r,e,t,n,i,s=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Zo,d=br):(u=br,d=Zo);const f=u.float32Array,g=u.uint32Array,x=u.uint16Array,m=d.float32Array,p=d.uint32Array,v=d.uint16Array,y=r*2,_=e*2,w=Tt(y,x),T=Tt(_,v);let b=!1;if(T&&w)h?b=i(Bt(e,p),Zt(e*2,v),Bt(r,g),Zt(r*2,x),l,o+e/Ct,a,s+r/Ct):b=i(Bt(r,g),Zt(r*2,x),Bt(e,p),Zt(e*2,v),a,s+r/Ct,l,o+e/Ct);else if(T){const A=Ai.getPrimitive();bt(e,m,A),A.applyMatrix4(t);const S=Rt(r),M=Pt(r,g);bt(S,f,vs),bt(M,f,xs);const E=A.intersectsBox(vs),I=A.intersectsBox(xs);b=E&&Dn(e,S,n,t,i,o,s,l,a+1,A,!h)||I&&Dn(e,M,n,t,i,o,s,l,a+1,A,!h),Ai.releasePrimitive(A)}else{const A=Rt(e),S=Pt(e,p);bt(A,m,Za),bt(S,m,Ja);const M=c.intersectsBox(Za),E=c.intersectsBox(Ja);if(M&&E)b=Dn(r,A,t,n,i,s,o,a,l+1,c,h)||Dn(r,S,t,n,i,s,o,a,l+1,c,h);else if(M)if(w)b=Dn(r,A,t,n,i,s,o,a,l+1,c,h);else{const I=Ai.getPrimitive();I.copy(Za).applyMatrix4(t);const D=Rt(r),L=Pt(r,g);bt(D,f,vs),bt(L,f,xs);const N=I.intersectsBox(vs),F=I.intersectsBox(xs);b=N&&Dn(A,D,n,t,i,o,s,l,a+1,I,!h)||F&&Dn(A,L,n,t,i,o,s,l,a+1,I,!h),Ai.releasePrimitive(I)}else if(E)if(w)b=Dn(r,S,t,n,i,s,o,a,l+1,c,h);else{const I=Ai.getPrimitive();I.copy(Ja).applyMatrix4(t);const D=Rt(r),L=Pt(r,g);bt(D,f,vs),bt(L,f,xs);const N=I.intersectsBox(vs),F=I.intersectsBox(xs);b=N&&Dn(S,D,n,t,i,o,s,l,a+1,I,!h)||F&&Dn(S,L,n,t,i,o,s,l,a+1,I,!h),Ai.releasePrimitive(I)}}return b}const el=new class{constructor(){let r=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=t=new Uint16Array(r),this.uint32Array=e=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let o=s*2;for(;!Tt(o,t);)s=Rt(s),o=s*2;return Bt(s,e)},this.getRangeEnd=s=>{let o=s*2;for(;!Tt(o,t);)s=Pt(s,e),o=s*2;return Bt(s,e)+Zt(o,t)};const i=(s,o,a)=>{const l=o*2,c=Tt(l,t);if(!s(a,c,o)&&!c){const u=Rt(o),d=Pt(o,e);i(s,u,a+1),i(s,d,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,h=e[l+6],u=t[c+14];return s(o,a,new Float32Array(r,l*4,6),h,u)}else{const c=kc(l,e);return s(o,a,new Float32Array(r,l*4,6),c)}})}}},Bx="0.10.1",wu=new Ve,ys=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Bx);class Ox{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Hd,...e},Lx(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,d=e+t;u<d;u++){this.writePrimitiveBounds(u,ys,0);const[f,g,x,m,p,v]=ys;f<s&&(s=f),m>l&&(l=m),g<o&&(o=g),p>c&&(c=p),x<a&&(a=x),v>h&&(h=v)}return n[i+0]=s,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(e,t,n){const i=n.offset||0;for(let s=e,o=e+t;s<o;s++){this.writePrimitiveBounds(s,ys,0);const[a,l,c,h,u,d]=ys,f=(a+h)/2,g=(l+u)/2,x=(c+d)/2,m=(h-a)/2,p=(u-l)/2,v=(d-c)/2,y=(s-i)*6;n[y+0]=f,n[y+1]=m+(Math.abs(f)+m)*Wo,n[y+2]=g,n[y+3]=p+(Math.abs(g)+p)*Wo,n[y+4]=x,n[y+5]=v+(Math.abs(x)+v)*Wo}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){const n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{const n=this._roots;for(let i=0;i<n.length;i++){const s=n[i],o=new Uint32Array(s),a=new Uint16Array(s),l=s.byteLength/mn;for(let c=0;c<l;c++){const h=Ct*c,u=2*h;Tt(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){el.setBVH(this,t),el.traverse(e),el.reset()}refit(){const e=this._roots;for(let t=0,n=e.length;t<n;t++){const i=e[t],s=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/mn;for(let c=l-1;c>=0;c--){const h=c*Ct,u=h*2;if(Tt(u,o)){const f=Bt(h,s),g=Zt(u,o);this.writePrimitiveRangeBounds(f,g,ys,0),a.set(ys,h)}else{const f=Rt(h),g=Pt(h,s);for(let x=0;x<3;x++){const m=a[f+x],p=a[f+x+3],v=a[g+x],y=a[g+x+3];a[h+x]=m<v?m:v,a[h+x+3]=p>y?p:y}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{bt(0,new Float32Array(n),wu),e.union(wu)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=e;if(i&&s){const u=i;i=(d,f,g,x,m)=>u(d,f,g,x,m)?!0:a(d,f,this,s,g,x,o)}else i||(s?i=(u,d,f,g)=>a(u,d,this,s,f,g,o):i=(u,d,f)=>f);let l=!1,c=0;const h=this._roots;for(let u=0,d=h.length;u<d;u++){const f=h[u];if(l=Nx(this,u,n,i,t,c),l)break;c+=f.byteLength/mn}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return Fx(this,e,t,i)}}function zx(){return typeof SharedArrayBuffer<"u"}function Gc(r){return r.index?r.index.count:r.attributes.position.count}function sa(r){return Gc(r)/3}function kx(r,e=ArrayBuffer){return r>65535?new Uint32Array(new e(4*r)):new Uint16Array(new e(2*r))}function Vx(r,e){if(!r.index){const t=r.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=kx(t,n);r.setIndex(new We(i,1));for(let s=0;s<t;s++)i[s]=s}}function Hx(r,e,t){const n=Gc(r)/t,i=e||r.drawRange,s=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,s),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Gx(r,e){return r.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Tu(r,e,t){const n=Hx(r,e,t),i=Gx(r,t);if(!i.length)return[n];const s=[],o=n.offset,a=n.offset+n.count,l=Gc(r)/t,c=[];for(const d of i){const{offset:f,count:g}=d,x=f,m=isFinite(g)?g:l-f,p=f+m;x<a&&p>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(const d of c){const f=d.pos;h!==0&&f!==u&&s.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return s}function Wx(r,e){const t=r[r.length-1],n=t.offset+t.count>2**16,i=r.reduce((c,h)=>c+h.count,0),s=n?4:2,o=e?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<r.length;c++){const{offset:h,count:u}=r[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}class Xx extends Ox{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!zx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Hd,...t},t[zc]||this.init(t)}init(e){const{geometry:t,primitiveStride:n}=this;if(e.indirect){const i=Tu(t,e.range,n),s=Wx(i,e.useSharedArrayBuffer);this._indirectBuffer=s}else Vx(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ve))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Tu(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class pi{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let s=0,o=e.length;s<o;s++){const l=e[s][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let s=0,o=t.length;s<o;s++){const a=t[s],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}}pi.prototype.setFromBox=(function(){const r=new C;return function(t,n){const i=n.min,s=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){r.x=i.x*l+s.x*(1-l),r.y=i.y*c+s.y*(1-c),r.z=i.z*h+s.z*(1-h);const u=t.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();const qx=(function(){const r=new C,e=new C,t=new C;return function(i,s,o){const a=i.start,l=r,c=s.start,h=e;t.subVectors(a,c),r.subVectors(i.end,i.start),e.subVectors(s.end,s.start);const u=t.dot(h),d=h.dot(l),f=h.dot(h),g=t.dot(l),m=l.dot(l)*f-d*d;let p,v;m!==0?p=(u*d-g*f)/m:p=0,v=(u+p*d)/f,o.x=p,o.y=v}})(),Wc=(function(){const r=new re,e=new C,t=new C;return function(i,s,o,a){qx(i,s,r);let l=r.x,c=r.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let u;c<0?u=s.start:u=s.end;const d=e,f=t;if(i.closestPointToPoint(u,!0,e),s.closestPointToPoint(h,!0,t),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),Yx=(function(){const r=new C,e=new C,t=new ri,n=new fi;return function(s,o){const{radius:a,center:l}=s,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a))return!0;const x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){const p=x.projectPoint(l,e);if(o.containsPoint(p))return!0}return!1}})(),jx=["x","y","z"],oi=1e-15,Au=oi*oi;function Mn(r){return Math.abs(r)<oi}class On extends Nt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new pi),this.points=[this.a,this.b,this.c],this.plane=new ri,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new fi,this.needsUpdate=!0}intersectsSphere(e){return Yx(e,this)}update(){const e=this.a,t=this.b,n=this.c,i=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);const c=s[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,i);const u=s[2],d=o[2];u.subVectors(t,n),d.setFromPoints(u,i);const f=s[3],g=o[3];f.subVectors(n,e),g.setFromPoints(f,i);const x=c.length(),m=u.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<oi?m<oi||p<oi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<oi?p<oi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<oi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}}On.prototype.closestPointToSegment=(function(){const r=new C,e=new C,t=new fi;return function(i,s=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=i,c=this.points;let h,u=1/0;const d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){const x=(g+1)%3;t.start.copy(c[g]),t.end.copy(c[x]),Wc(t,i,r,e),h=r.distanceToSquared(e),h<u&&(u=h,s&&s.copy(r),o&&o.copy(e))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(l,r),h=l.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(l)),Math.sqrt(u)}})();On.prototype.intersectsTriangle=(function(){const r=new On,e=new pi,t=new pi,n=new C,i=new C,s=new C,o=new C,a=new fi,l=new fi,c=new C,h=new re,u=new re;function d(y,_,w,T){const b=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?b.copy(y.plane.normal):b.copy(_.plane.normal);const A=y.satBounds,S=y.satAxes;for(let I=1;I<4;I++){const D=A[I],L=S[I];if(e.setFromPoints(L,_.points),D.isSeparated(e)||(o.copy(b).cross(L),e.setFromPoints(o,y.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}const M=_.satBounds,E=_.satAxes;for(let I=1;I<4;I++){const D=M[I],L=E[I];if(e.setFromPoints(L,y.points),D.isSeparated(e)||(o.crossVectors(b,L),e.setFromPoints(o,y.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return w&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),w.start.set(0,0,0),w.end.set(0,0,0)),!0}function f(y,_,w,T,b,A,S,M,E,I,D){let L=S/(S-M);I.x=T+(b-T)*L,D.start.subVectors(_,y).multiplyScalar(L).add(y),L=S/(S-E),I.y=T+(A-T)*L,D.end.subVectors(w,y).multiplyScalar(L).add(y)}function g(y,_,w,T,b,A,S,M,E,I,D){if(b>0)f(y.c,y.a,y.b,T,_,w,E,S,M,I,D);else if(A>0)f(y.b,y.a,y.c,w,_,T,M,S,E,I,D);else if(M*E>0||S!=0)f(y.a,y.b,y.c,_,w,T,S,M,E,I,D);else if(M!=0)f(y.b,y.a,y.c,w,_,T,M,S,E,I,D);else if(E!=0)f(y.c,y.a,y.b,T,_,w,E,S,M,I,D);else return!0;return!1}function x(y,_,w,T){const b=_.degenerateSegment,A=y.plane.distanceToPoint(b.start),S=y.plane.distanceToPoint(b.end);return Mn(A)?Mn(S)?d(y,_,w,T):(w&&(w.start.copy(b.start),w.end.copy(b.start)),y.containsPoint(b.start)):Mn(S)?(w&&(w.start.copy(b.end),w.end.copy(b.end)),y.containsPoint(b.end)):y.plane.intersectLine(b,n)!=null?(w&&(w.start.copy(n),w.end.copy(n)),y.containsPoint(n)):!1}function m(y,_,w){const T=_.a;return Mn(y.plane.distanceToPoint(T))&&y.containsPoint(T)?(w&&(w.start.copy(T),w.end.copy(T)),!0):!1}function p(y,_,w){const T=y.degenerateSegment,b=_.a;return T.closestPointToPoint(b,!0,n),b.distanceToSquared(n)<Au?(w&&(w.start.copy(b),w.end.copy(b)),!0):!1}function v(y,_,w,T){if(y.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){const b=y.degenerateSegment,A=_.degenerateSegment,S=i,M=s;b.delta(S),A.delta(M);const E=n.subVectors(A.start,b.start),I=S.x*M.y-S.y*M.x;if(Mn(I))return!1;const D=(E.x*M.y-E.y*M.x)/I,L=-(S.x*E.y-S.y*E.x)/I;if(D<0||D>1||L<0||L>1)return!1;const N=b.start.z+S.z*D,F=A.start.z+M.z*L;return Mn(N-F)?(w&&(w.start.copy(b.start).addScaledVector(S,D),w.end.copy(b.start).addScaledVector(S,D)),!0):!1}else return _.isDegenerateIntoPoint?p(y,_,w):x(_,y,w,T);else{if(y.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(y.a)<Au?(w&&(w.start.copy(y.a),w.end.copy(y.a)),!0):!1:_.isDegenerateIntoSegment?p(_,y,w):m(_,y,w);if(_.isDegenerateIntoPoint)return m(y,_,w);if(_.isDegenerateIntoSegment)return x(y,_,w,T)}}return function(_,w=null,T=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(r.copy(_),r.update(),_=r);const b=v(this,_,w,T);if(b!==void 0)return b;const A=this.plane,S=_.plane;let M=S.distanceToPoint(this.a),E=S.distanceToPoint(this.b),I=S.distanceToPoint(this.c);Mn(M)&&(M=0),Mn(E)&&(E=0),Mn(I)&&(I=0);const D=M*E,L=M*I;if(D>0&&L>0)return!1;let N=A.distanceToPoint(_.a),F=A.distanceToPoint(_.b),G=A.distanceToPoint(_.c);Mn(N)&&(N=0),Mn(F)&&(F=0),Mn(G)&&(G=0);const V=N*F,Z=N*G;if(V>0&&Z>0)return!1;i.copy(A.normal),s.copy(S.normal);const te=i.cross(s);let de=0,Me=Math.abs(te.x);const Ce=Math.abs(te.y);Ce>Me&&(Me=Ce,de=1),Math.abs(te.z)>Me&&(de=2);const Q=jx[de],me=this.a[Q],se=this.b[Q],Te=this.c[Q],Pe=_.a[Q],Ne=_.b[Q],Qe=_.c[Q];if(g(this,me,se,Te,D,L,M,E,I,h,a))return d(this,_,w,T);if(g(_,Pe,Ne,Qe,V,Z,N,F,G,u,l))return d(this,_,w,T);if(h.y<h.x){const Fe=h.y;h.y=h.x,h.x=Fe,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){const Fe=u.y;u.y=u.x,u.x=Fe,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(w&&(u.x>h.x?w.start.copy(l.start):w.start.copy(a.start),u.y<h.y?w.end.copy(l.end):w.end.copy(a.end)),!0)}})();On.prototype.distanceToPoint=(function(){const r=new C;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();On.prototype.distanceToTriangle=(function(){const r=new C,e=new C,t=["a","b","c"],n=new fi,i=new fi;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d;const f=t[u],g=o[f];this.closestPointToPoint(g,r),d=g.distanceToSquared(r),d<h&&(h=d,a&&a.copy(r),l&&l.copy(g));const x=this[f];o.closestPointToPoint(x,r),d=x.distanceToSquared(r),d<h&&(h=d,a&&a.copy(x),l&&l.copy(r))}for(let u=0;u<3;u++){const d=t[u],f=t[(u+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){const x=t[g],m=t[(g+1)%3];i.set(o[x],o[m]),Wc(n,i,r,e);const p=r.distanceToSquared(e);p<h&&(h=p,a&&a.copy(r),l&&l.copy(e))}}return Math.sqrt(h)}})();class an{constructor(e,t,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new xe,this.invMatrix=new xe,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new pi),this.alignedSatBounds=new Array(3).fill().map(()=>new pi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}an.prototype.update=(function(){return function(){const e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){const d=1*c|2*h|4*u,f=i[d];f.x=c?n.x:t.x,f.y=h?n.y:t.y,f.z=u?n.z:t.z,f.applyMatrix4(e)}const s=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){const h=o[c],u=s[c],d=1<<c,f=i[d];h.subVectors(a,f),u.setFromPoints(h,i)}const l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();an.prototype.intersectsBox=(function(){const r=new pi;return function(t){this.needsUpdate&&this.update();const n=t.min,i=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,a[0].isSeparated(r)||(r.min=n.y,r.max=i.y,a[1].isSeparated(r))||(r.min=n.z,r.max=i.z,a[2].isSeparated(r)))return!1;for(let l=0;l<3;l++){const c=o[l],h=s[l];if(r.setFromBox(c,t),h.isSeparated(r))return!1}return!0}})();an.prototype.intersectsTriangle=(function(){const r=new On,e=new Array(3),t=new pi,n=new pi,i=new C;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);const a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){const f=a[d],g=l[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}const c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){const f=c[d],g=h[d];if(t.setFromPoints(g,u),f.isSeparated(t))return!1}for(let d=0;d<3;d++){const f=l[d];for(let g=0;g<4;g++){const x=h[g];if(i.crossVectors(f,x),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}})();an.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();an.prototype.distanceToPoint=(function(){const r=new C;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();an.prototype.distanceToBox=(function(){const r=["x","y","z"],e=new Array(12).fill().map(()=>new fi),t=new Array(12).fill().map(()=>new fi),n=new C,i=new C;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;const h=a*a,u=o.min,d=o.max,f=this.points;let g=1/0;for(let m=0;m<8;m++){const p=f[m];i.copy(p).clamp(u,d);const v=p.distanceToSquared(i);if(v<g&&(g=v,l&&l.copy(p),c&&c.copy(i),v<h))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){const y=(m+1)%3,_=(m+2)%3,w=p<<y|v<<_,T=1<<m|p<<y|v<<_,b=f[w],A=f[T];e[x].set(b,A);const M=r[m],E=r[y],I=r[_],D=t[x],L=D.start,N=D.end;L[M]=u[M],L[E]=p?u[E]:d[E],L[I]=v?u[I]:d[I],N[M]=d[M],N[E]=p?u[E]:d[E],N[I]=v?u[I]:d[I],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?d.x:u.x,i.y=p?d.y:u.y,i.z=v?d.z:u.z,this.closestPointToPoint(i,n);const y=i.distanceToSquared(n);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(i),y<h))return Math.sqrt(y)}for(let m=0;m<12;m++){const p=e[m];for(let v=0;v<12;v++){const y=t[v];Wc(p,y,n,i);const _=n.distanceToSquared(i);if(_<g&&(g=_,l&&l.copy(n),c&&c.copy(i),_<h))return Math.sqrt(_)}}return Math.sqrt(g)}})();class $x extends Hc{constructor(){super(()=>new On)}}const wn=new $x,ar=new C,tl=new C;function Kx(r,e,t={},n=0,i=1/0){const s=n*n,o=i*i;let a=1/0,l=null;if(r.shapecast({boundsTraverseOrder:h=>(ar.copy(e).clamp(h.min,h.max),ar.distanceToSquared(e)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,ar);const d=e.distanceToSquared(ar);return d<a&&(tl.copy(ar),a=d,l=u),d<s}}),a===1/0)return null;const c=Math.sqrt(a);return t.point?t.point.copy(tl):t.point=tl.clone(),t.distance=c,t.faceIndex=l,t}const yo=parseInt(Ir)>=169,Zx=parseInt(Ir)<=161,Wi=new C,Xi=new C,qi=new C,Mo=new re,So=new re,bo=new re,Eu=new C,Cu=new C,Ru=new C,lr=new C;function Jx(r,e,t,n,i,s,o,a){let l;if(s===rn?l=r.intersectTriangle(n,t,e,!0,i):l=r.intersectTriangle(e,t,n,s!==sn,i),l===null)return null;const c=r.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function Pu(r,e,t,n,i,s,o,a,l,c,h){Wi.fromBufferAttribute(e,s),Xi.fromBufferAttribute(e,o),qi.fromBufferAttribute(e,a);const u=Jx(r,Wi,Xi,qi,lr,l,c,h);if(u){if(n){Mo.fromBufferAttribute(n,s),So.fromBufferAttribute(n,o),bo.fromBufferAttribute(n,a),u.uv=new re;const f=Nt.getInterpolation(lr,Wi,Xi,qi,Mo,So,bo,u.uv);yo||(u.uv=f)}if(i){Mo.fromBufferAttribute(i,s),So.fromBufferAttribute(i,o),bo.fromBufferAttribute(i,a),u.uv1=new re;const f=Nt.getInterpolation(lr,Wi,Xi,qi,Mo,So,bo,u.uv1);yo||(u.uv1=f),Zx&&(u.uv2=u.uv1)}if(t){Eu.fromBufferAttribute(t,s),Cu.fromBufferAttribute(t,o),Ru.fromBufferAttribute(t,a),u.normal=new C;const f=Nt.getInterpolation(lr,Wi,Xi,qi,Eu,Cu,Ru,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),yo||(u.normal=f)}const d={a:s,b:o,c:a,normal:new C,materialIndex:0};if(Nt.getNormal(Wi,Xi,qi,d.normal),u.face=d,u.faceIndex=s,yo){const f=new C;Nt.getBarycoord(lr,Wi,Xi,qi,f),u.barycoord=f}}return u}function Iu(r){return r&&r.isMaterial?r.side:r}function ra(r,e,t,n,i,s,o){const a=n*3;let l=a+0,c=a+1,h=a+2;const{index:u,groups:d}=r;r.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));const{position:f,normal:g,uv:x,uv1:m}=r.attributes;if(Array.isArray(e)){const p=n*3;for(let v=0,y=d.length;v<y;v++){const{start:_,count:w,materialIndex:T}=d[v];if(p>=_&&p<_+w){const b=Iu(e[T]),A=Pu(t,f,g,x,m,l,c,h,b,s,o);if(A)if(A.faceIndex=n,A.face.materialIndex=T,i)i.push(A);else return A}}}else{const p=Iu(e),v=Pu(t,f,g,x,m,l,c,h,p,s,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Ot(r,e,t,n){const i=r.a,s=r.b,o=r.c;let a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),s.x=n.getX(l),s.y=n.getY(l),s.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Qx(r,e,t,n,i,s,o,a){const{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++)ra(l,e,t,h,s,o,a)}function ey(r,e,t,n,i,s,o){const{geometry:a,_indirectBuffer:l}=r;let c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=ra(a,e,t,u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function ty(r,e,t,n,i,s,o){const{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=r,u=e+r;h<u;h++){let d;if(d=h,Ot(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function ny(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,o,a,l,c=0;const h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){const x=d*2;if(Tt(x,a)){const m=Bt(d,o),p=Zt(x,a);let v=1/0,y=1/0,_=1/0,w=-1/0,T=-1/0,b=-1/0;for(let A=3*m,S=3*(m+p);A<S;A++){let M=n[A];const E=i.getX(M),I=i.getY(M),D=i.getZ(M);E<v&&(v=E),E>w&&(w=E),I<y&&(y=I),I>T&&(T=I),D<_&&(_=D),D>b&&(b=D)}return l[d+0]!==v||l[d+1]!==y||l[d+2]!==_||l[d+3]!==w||l[d+4]!==T||l[d+5]!==b?(l[d+0]=v,l[d+1]=y,l[d+2]=_,l[d+3]=w,l[d+4]=T,l[d+5]=b,!0):!1}else{const m=Rt(d),p=Pt(d,o);let v=g,y=!1,_=!1;if(e){if(!v){const M=m/Ct+f/mn,E=p/Ct+f/mn;y=e.has(M),_=e.has(E),v=!y&&!_}}else y=!0,_=!0;const w=v||y,T=v||_;let b=!1;w&&(b=u(m,f,v));let A=!1;T&&(A=u(p,f,v));const S=b||A;if(S)for(let M=0;M<3;M++){const E=m+M,I=p+M,D=l[E],L=l[E+3],N=l[I],F=l[I+3];l[d+M]=D<N?D:N,l[d+M+3]=L>F?L:F}return S}}}function Tn(r,e,t,n,i){let s,o,a,l,c,h;const u=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z;let p=e[r],v=e[r+3],y=e[r+1],_=e[r+3+1],w=e[r+2],T=e[r+3+2];return u>=0?(s=(p-g)*u,o=(v-g)*u):(s=(v-g)*u,o=(p-g)*u),d>=0?(a=(y-x)*d,l=(_-x)*d):(a=(_-x)*d,l=(y-x)*d),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(w-m)*f,h=(T-m)*f):(c=(T-m)*f,h=(w-m)*f),s>h||c>o)?!1:((c>s||s!==s)&&(s=c),(h<o||o!==o)&&(o=h),s<=i&&o>=n)}function iy(r,e,t,n,i,s,o,a){const{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++){let d=c?c[h]:h;ra(l,e,t,d,s,o,a)}}function sy(r,e,t,n,i,s,o){const{geometry:a,_indirectBuffer:l}=r;let c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=ra(a,e,t,l?l[u]:u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function ry(r,e,t,n,i,s,o){const{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=r,u=e+r;h<u;h++){let d;if(d=t.resolveTriangleIndex(h),Ot(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function oy(r,e,t,n,i,s,o){at.setBuffer(r._roots[e]),Tn(0,at.float32Array,n,s,o)&&ac(0,r,t,n,i,s,o),at.clearBuffer()}function ac(r,e,t,n,i,s,o){const{float32Array:a,uint16Array:l,uint32Array:c}=at,h=r*2;if(Tt(h,l)){const d=Bt(r,c),f=Zt(h,l);Qx(e,t,n,d,f,i,s,o)}else{const d=Rt(r);Tn(d,a,n,s,o)&&ac(d,e,t,n,i,s,o);const f=Pt(r,c);Tn(f,a,n,s,o)&&ac(f,e,t,n,i,s,o)}}const ay=["x","y","z"];function ly(r,e,t,n,i,s){at.setBuffer(r._roots[e]);let o=null;return Tn(0,at.float32Array,n,i,s)&&(o=lc(0,r,t,n,i,s)),at.clearBuffer(),o}function lc(r,e,t,n,i,s){const{float32Array:o,uint16Array:a,uint32Array:l}=at;let c=r*2;if(Tt(c,a)){const u=Bt(r,l),d=Zt(c,a);return ey(e,t,n,u,d,i,s)}else{const u=kc(r,l),d=ay[u],g=n.direction[d]>=0;let x,m;g?(x=Rt(r),m=Pt(r,l)):(x=Pt(r,l),m=Rt(r));const v=Tn(x,o,n,i,s)?lc(x,e,t,n,i,s):null;if(v){const w=v.point[d];if(g?w<=o[m+u]:w>=o[m+u+3])return v}const _=Tn(m,o,n,i,s)?lc(m,e,t,n,i,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}const wo=new Ve,Ms=new On,Ss=new On,cr=new xe,Du=new an,To=new an;function cy(r,e,t,n){at.setBuffer(r._roots[e]);const i=cc(0,r,t,n);return at.clearBuffer(),i}function cc(r,e,t,n,i=null){const{float32Array:s,uint16Array:o,uint32Array:a}=at;let l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Du.set(t.boundingBox.min,t.boundingBox.max,n),i=Du),Tt(l,o)){const h=e.geometry,u=h.index,d=h.attributes.position,f=t.index,g=t.attributes.position,x=Bt(r,a),m=Zt(l,o);if(cr.copy(n).invert(),t.boundsTree)return bt(r,s,To),To.matrix.copy(cr),To.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>To.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x*3,_=(m+x)*3;y<_;y+=3)if(Ot(Ss,y,u,d),Ss.needsUpdate=!0,v.intersectsTriangle(Ss))return!0;return!1}});{const p=sa(t);for(let v=x*3,y=(m+x)*3;v<y;v+=3){Ot(Ms,v,u,d),Ms.a.applyMatrix4(cr),Ms.b.applyMatrix4(cr),Ms.c.applyMatrix4(cr),Ms.needsUpdate=!0;for(let _=0,w=p*3;_<w;_+=3)if(Ot(Ss,_,f,g),Ss.needsUpdate=!0,Ms.intersectsTriangle(Ss))return!0}}}else{const h=Rt(r),u=Pt(r,a);return bt(h,s,wo),!!(i.intersectsBox(wo)&&cc(h,e,t,n,i)||(bt(u,s,wo),i.intersectsBox(wo)&&cc(u,e,t,n,i)))}}const Ao=new xe,nl=new an,hr=new an,hy=new C,uy=new C,dy=new C,fy=new C;function py(r,e,t,n={},i={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),nl.set(e.boundingBox.min,e.boundingBox.max,t),nl.needsUpdate=!0;const a=r.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=wn.getPrimitive(),f=wn.getPrimitive();let g=hy,x=uy,m=null,p=null;i&&(m=dy,p=fy);let v=1/0,y=null,_=null;return Ao.copy(t).invert(),hr.matrix.copy(Ao),r.shapecast({boundsTraverseOrder:w=>nl.distanceToBox(w),intersectsBounds:(w,T,b)=>b<v&&b<o?(T&&(hr.min.copy(w.min),hr.max.copy(w.max),hr.needsUpdate=!0),!0):!1,intersectsRange:(w,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:A=>hr.distanceToBox(A),intersectsBounds:(A,S,M)=>M<v&&M<o,intersectsRange:(A,S)=>{for(let M=A,E=A+S;M<E;M++){Ot(f,3*M,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=w,D=w+T;I<D;I++){Ot(d,3*I,c,l),d.needsUpdate=!0;const L=d.distanceToTriangle(f,g,m);if(L<v&&(x.copy(g),p&&p.copy(m),v=L,y=I,_=M),L<s)return!0}}}});{const b=sa(e);for(let A=0,S=b;A<S;A++){Ot(f,3*A,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let M=w,E=w+T;M<E;M++){Ot(d,3*M,c,l),d.needsUpdate=!0;const I=d.distanceToTriangle(f,g,m);if(I<v&&(x.copy(g),p&&p.copy(m),v=I,y=M,_=A),I<s)return!0}}}}}),wn.releasePrimitive(d),wn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ao),x.applyMatrix4(Ao),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function my(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,o,a,l,c=0;const h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){const x=d*2;if(Tt(x,a)){const m=Bt(d,o),p=Zt(x,a);let v=1/0,y=1/0,_=1/0,w=-1/0,T=-1/0,b=-1/0;for(let A=m,S=m+p;A<S;A++){const M=3*r.resolveTriangleIndex(A);for(let E=0;E<3;E++){let I=M+E;I=n?n[I]:I;const D=i.getX(I),L=i.getY(I),N=i.getZ(I);D<v&&(v=D),D>w&&(w=D),L<y&&(y=L),L>T&&(T=L),N<_&&(_=N),N>b&&(b=N)}}return l[d+0]!==v||l[d+1]!==y||l[d+2]!==_||l[d+3]!==w||l[d+4]!==T||l[d+5]!==b?(l[d+0]=v,l[d+1]=y,l[d+2]=_,l[d+3]=w,l[d+4]=T,l[d+5]=b,!0):!1}else{const m=Rt(d),p=Pt(d,o);let v=g,y=!1,_=!1;if(e){if(!v){const M=m/Ct+f/mn,E=p/Ct+f/mn;y=e.has(M),_=e.has(E),v=!y&&!_}}else y=!0,_=!0;const w=v||y,T=v||_;let b=!1;w&&(b=u(m,f,v));let A=!1;T&&(A=u(p,f,v));const S=b||A;if(S)for(let M=0;M<3;M++){const E=m+M,I=p+M,D=l[E],L=l[E+3],N=l[I],F=l[I+3];l[d+M]=D<N?D:N,l[d+M+3]=L>F?L:F}return S}}}function gy(r,e,t,n,i,s,o){at.setBuffer(r._roots[e]),Tn(0,at.float32Array,n,s,o)&&hc(0,r,t,n,i,s,o),at.clearBuffer()}function hc(r,e,t,n,i,s,o){const{float32Array:a,uint16Array:l,uint32Array:c}=at,h=r*2;if(Tt(h,l)){const d=Bt(r,c),f=Zt(h,l);iy(e,t,n,d,f,i,s,o)}else{const d=Rt(r);Tn(d,a,n,s,o)&&hc(d,e,t,n,i,s,o);const f=Pt(r,c);Tn(f,a,n,s,o)&&hc(f,e,t,n,i,s,o)}}const _y=["x","y","z"];function vy(r,e,t,n,i,s){at.setBuffer(r._roots[e]);let o=null;return Tn(0,at.float32Array,n,i,s)&&(o=uc(0,r,t,n,i,s)),at.clearBuffer(),o}function uc(r,e,t,n,i,s){const{float32Array:o,uint16Array:a,uint32Array:l}=at;let c=r*2;if(Tt(c,a)){const u=Bt(r,l),d=Zt(c,a);return sy(e,t,n,u,d,i,s)}else{const u=kc(r,l),d=_y[u],g=n.direction[d]>=0;let x,m;g?(x=Rt(r),m=Pt(r,l)):(x=Pt(r,l),m=Rt(r));const v=Tn(x,o,n,i,s)?uc(x,e,t,n,i,s):null;if(v){const w=v.point[d];if(g?w<=o[m+u]:w>=o[m+u+3])return v}const _=Tn(m,o,n,i,s)?uc(m,e,t,n,i,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}const Eo=new Ve,bs=new On,ws=new On,ur=new xe,Lu=new an,Co=new an;function xy(r,e,t,n){at.setBuffer(r._roots[e]);const i=dc(0,r,t,n);return at.clearBuffer(),i}function dc(r,e,t,n,i=null){const{float32Array:s,uint16Array:o,uint32Array:a}=at;let l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Lu.set(t.boundingBox.min,t.boundingBox.max,n),i=Lu),Tt(l,o)){const h=e.geometry,u=h.index,d=h.attributes.position,f=t.index,g=t.attributes.position,x=Bt(r,a),m=Zt(l,o);if(ur.copy(n).invert(),t.boundsTree)return bt(r,s,Co),Co.matrix.copy(ur),Co.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Co.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x,_=m+x;y<_;y++)if(Ot(ws,3*e.resolveTriangleIndex(y),u,d),ws.needsUpdate=!0,v.intersectsTriangle(ws))return!0;return!1}});{const p=sa(t);for(let v=x,y=m+x;v<y;v++){const _=e.resolveTriangleIndex(v);Ot(bs,3*_,u,d),bs.a.applyMatrix4(ur),bs.b.applyMatrix4(ur),bs.c.applyMatrix4(ur),bs.needsUpdate=!0;for(let w=0,T=p*3;w<T;w+=3)if(Ot(ws,w,f,g),ws.needsUpdate=!0,bs.intersectsTriangle(ws))return!0}}}else{const h=Rt(r),u=Pt(r,a);return bt(h,s,Eo),!!(i.intersectsBox(Eo)&&dc(h,e,t,n,i)||(bt(u,s,Eo),i.intersectsBox(Eo)&&dc(u,e,t,n,i)))}}const Ro=new xe,il=new an,dr=new an,yy=new C,My=new C,Sy=new C,by=new C;function wy(r,e,t,n={},i={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),il.set(e.boundingBox.min,e.boundingBox.max,t),il.needsUpdate=!0;const a=r.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=wn.getPrimitive(),f=wn.getPrimitive();let g=yy,x=My,m=null,p=null;i&&(m=Sy,p=by);let v=1/0,y=null,_=null;return Ro.copy(t).invert(),dr.matrix.copy(Ro),r.shapecast({boundsTraverseOrder:w=>il.distanceToBox(w),intersectsBounds:(w,T,b)=>b<v&&b<o?(T&&(dr.min.copy(w.min),dr.max.copy(w.max),dr.needsUpdate=!0),!0):!1,intersectsRange:(w,T)=>{if(e.boundsTree){const b=e.boundsTree;return b.shapecast({boundsTraverseOrder:A=>dr.distanceToBox(A),intersectsBounds:(A,S,M)=>M<v&&M<o,intersectsRange:(A,S)=>{for(let M=A,E=A+S;M<E;M++){const I=b.resolveTriangleIndex(M);Ot(f,3*I,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=w,L=w+T;D<L;D++){const N=r.resolveTriangleIndex(D);Ot(d,3*N,c,l),d.needsUpdate=!0;const F=d.distanceToTriangle(f,g,m);if(F<v&&(x.copy(g),p&&p.copy(m),v=F,y=D,_=M),F<s)return!0}}}})}else{const b=sa(e);for(let A=0,S=b;A<S;A++){Ot(f,3*A,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let M=w,E=w+T;M<E;M++){const I=r.resolveTriangleIndex(M);Ot(d,3*I,c,l),d.needsUpdate=!0;const D=d.distanceToTriangle(f,g,m);if(D<v&&(x.copy(g),p&&p.copy(m),v=D,y=M,_=A),D<s)return!0}}}}}),wn.releasePrimitive(d),wn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ro),x.applyMatrix4(Ro),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function Uu(r,e,t){return r===null?null:(r.point.applyMatrix4(e.matrixWorld),r.distance=r.point.distanceTo(t.ray.origin),r.object=e,r)}const Po=new an,Io=new Ys,Nu=new C,Fu=new xe,Bu=new C,sl=["getX","getY","getZ"];class Jo extends Xx{static serialize(e,t={}){t={cloneBuffers:!0,...t};const n=e.geometry,i=e._roots,s=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};const{index:i,roots:s,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(s));const a=new Jo(t,{...n,[zc]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){const c=t.getIndex();if(c===null){const h=new We(e.index,1,!1);t.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){const u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let g=0,x=u.byteLength/mn;g<x;g++){const m=Ct*g,p=2*m;Tt(p,f)||(d[m+6]=d[m+6]/Ct-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(s?s[e]:e)*3;let h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){const g=o[sl[f]](h),x=o[sl[f]](u),m=o[sl[f]](d);let p=g;x<p&&(p=x),m<p&&(p=m);let v=g;x>v&&(v=x),m>v&&(v=m),t[n+f]=p,t[n+f+3]=v}return t}computePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,h=o.offset||0;let u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);const d=["getX","getY","getZ"],f=n.offset;for(let g=e,x=e+t;g<x;g++){const p=(s?s[g]:g)*3,v=(g-f)*6;let y=p+0,_=p+1,w=p+2;a&&(y=a[y],_=a[_],w=a[w]),l||(y=y*u+h,_=_*u+h,w=w*u+h);for(let T=0;T<3;T++){let b,A,S;l?(b=o[d[T]](y),A=o[d[T]](_),S=o[d[T]](w)):(b=c[y+T],A=c[_+T],S=c[w+T]);let M=b;A<M&&(M=A),S<M&&(M=S);let E=b;A>E&&(E=A),S>E&&(E=S);const I=(E-M)/2,D=T*2;n[v+D+0]=M+I,n[v+D+1]=I+(Math.abs(M)+I)*Wo}}return n}raycastObject3D(e,t,n=[]){const{material:i}=e;if(i===void 0)return;Fu.copy(e.matrixWorld).invert(),Io.copy(t.ray).applyMatrix4(Fu),Bu.setFromMatrixScale(e.matrixWorld),Nu.copy(Io.direction).multiply(Bu);const s=Nu.length(),o=t.near/s,a=t.far/s;if(t.firstHitOnly===!0){let l=this.raycastFirst(Io,i,o,a);l=Uu(l,e,t),l&&n.push(l)}else{const l=this.raycast(Io,i,o,a);for(let c=0,h=l.length;c<h;c++){const u=Uu(l[c],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?my:ny)(this,e)}raycast(e,t=Fn,n=0,i=1/0){const s=this._roots,o=[],a=this.indirect?gy:oy;for(let l=0,c=s.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=Fn,n=0,i=1/0){const s=this._roots;let o=null;const a=this.indirect?vy:ly;for(let l=0,c=s.length;l<c;l++){const h=a(this,l,t,e,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let n=!1;const i=this._roots,s=this.indirect?xy:cy;for(let o=0,a=i.length;o<a&&(n=s(this,o,e,t),!n);o++);return n}shapecast(e){const t=wn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?ry:ty});return wn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:s}=n;const o=wn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=wn.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(s){if(!(e instanceof Jo))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const d=(f,g,x,m,p,v,y,_)=>{for(let w=x,T=x+m;w<T;w++){const b=e.resolveTriangleIndex(w);Ot(c,b*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let A=f,S=f+g;A<S;A++){const M=this.resolveTriangleIndex(A);if(Ot(o,M*3,a,l),o.needsUpdate=!0,s(o,c,M,b,p,v,y,_))return!0}}return!1};if(i){const f=i;i=function(g,x,m,p,v,y,_,w){return f(g,x,m,p,v,y,_,w)?!0:d(g,x,m,p,v,y,_,w)}}else i=d}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Po.set(e.min,e.max,t),Po.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Po.intersectsBox(n),intersectsTriangle:n=>Po.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},s=0,o=1/0){return(this.indirect?wy:py)(this,e,t,n,i,s,o)}closestPointToPoint(e,t={},n=0,i=1/0){return Kx(this,e,t,n,i)}}const Cs={Mesh:ne.prototype.raycast,Line:Lr.prototype.raycast,LineSegments:Ec.prototype.raycast,LineLoop:Cc.prototype.raycast,Points:Rr.prototype.raycast,BatchedMesh:qp.prototype.raycast},kt=new ne,Do=[];function Ty(r,e){if(this.isBatchedMesh)Ay.call(this,r,e);else{const{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,r,e);else{let n;if(this instanceof ne)n=Cs.Mesh;else if(this instanceof Ec)n=Cs.LineSegments;else if(this instanceof Cc)n=Cs.LineLoop;else if(this instanceof Lr)n=Cs.Line;else if(this instanceof Rr)n=Cs.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,r,e)}}}function Ay(r,e){if(this.boundsTrees){const t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,s=this.matrixWorld;kt.material=this.material,kt.geometry=this.geometry;const o=kt.geometry.boundsTree,a=kt.geometry.drawRange;kt.geometry.boundingSphere===null&&(kt.geometry.boundingSphere=new Ht);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;const h=n[l].geometryIndex;if(kt.geometry.boundsTree=t[h],this.getMatrixAt(l,kt.matrixWorld).premultiply(s),!kt.geometry.boundsTree){this.getBoundingBoxAt(h,kt.geometry.boundingBox),this.getBoundingSphereAt(h,kt.geometry.boundingSphere);const u=i[h];kt.geometry.setDrawRange(u.start,u.count)}kt.raycast(r,Do);for(let u=0,d=Do.length;u<d;u++){const f=Do[u];f.object=this,f.batchId=l,e.push(f)}Do.length=0}kt.geometry.boundsTree=o,kt.geometry.drawRange=a,kt.material=null,kt.geometry=null}else Cs.BatchedMesh.call(this,r,e)}function Ey(r={}){const{type:e=Jo}=r;return this.boundsTree=new e(this,r),this.boundsTree}function Cy(){this.boundsTree=null}const Lo=[{id:"harborcraft_1800",name:"HarborCraft 1800",psi:1800,gpm:1.8,price:0,powerMult:1,range:6.4,recoil:.45,bodyColor:"#d97706",tagline:"Reliable dockside electric rig. Great for soft harbor silt and fresh slime.",unlocksNozzles:["40","25"]},{id:"hydromax_2800",name:"HydroMax 2800",psi:2800,gpm:2.8,price:280,powerMult:1.65,range:7.4,recoil:.72,bodyColor:"#0284c7",tagline:"Gas-powered marine pump. Slices straight through thick green waterline algae.",unlocksNozzles:["40","25","15"]},{id:"aquaforce_3800",name:"AquaForce 3800 Pro",psi:3800,gpm:3.8,price:620,powerMult:2.55,range:8.6,recoil:1,bodyColor:"#dc2626",tagline:"Commercial boatyard triplex pump. Blasts calcified barnacles & oxidized scale.",unlocksNozzles:["40","25","15","0"]},{id:"poseidon_5200",name:"Poseidon 5200 Industrial",psi:5200,gpm:5.2,price:1250,powerMult:3.9,range:10.2,recoil:1.35,bodyColor:"#0f766e",tagline:"Twin-piston shipyard hydro-blaster. Strips decades of Atlantic crust effortlessly.",unlocksNozzles:["40","25","15","0"]}],Ry=[{id:"foam_cannon",name:"Marine Bio-Foam Cannon",price:190,category:"nozzle",unlocksNozzle:"soap",description:"Coats hulls in clinging marine bio-suds that soften tough algae & barnacle crust by 3x."},{id:"turbo_nozzle",name:"Rotary Turbo Nozzle",price:240,category:"nozzle",unlocksNozzle:"turbo",description:"Spins a 0° pinpoint jet in a 28 Hz spiral cone — devastating power over a wide swath."},{id:"extension_lance",name:"High-Flow Carbon Lance",price:320,category:"stat",rangeBonus:2.2,powerBonus:.22,description:"+40% spray reach with tighter laminar flow, less pressure dropoff, and +22% cutting force."}],Uo={40:{id:"40",key:"1",label:"40°",name:"40° White Wide",color:"#f1f5f9",accent:"#94a3b8",fanHalfAngle:.28,fanThickness:.036,pressureFocus:.45,softCut:1,hardCut:.16,isTurbo:!1,isSoap:!1,mistAmount:1.2,pitchHz:1100,desc:"Broad gentle fan — fast rinsing, light mud, and clearing soap suds."},25:{id:"25",key:"2",label:"25°",name:"25° Green General",color:"#22c55e",accent:"#15803d",fanHalfAngle:.17,fanThickness:.03,pressureFocus:.92,softCut:1.35,hardCut:.48,isTurbo:!1,isSoap:!1,mistAmount:1,pitchHz:1550,desc:"Balanced flat fan — great for silt & moss; get close to chip starter barnacles."},15:{id:"15",key:"3",label:"15°",name:"15° Yellow Chisel",color:"#facc15",accent:"#ca8a04",fanHalfAngle:.1,fanThickness:.024,pressureFocus:1.65,softCut:1.85,hardCut:1.15,isTurbo:!1,isSoap:!1,mistAmount:.85,pitchHz:2150,desc:"Razor-crisp chisel blade — cuts waterline barnacles, moss, and baked grime cleanly."},0:{id:"0",key:"4",label:"0°",name:"0° Red Pinpoint",color:"#ef4444",accent:"#b91c1c",fanHalfAngle:.026,fanThickness:.026,pressureFocus:3.1,softCut:2.6,hardCut:2.45,isTurbo:!1,isSoap:!1,mistAmount:.65,pitchHz:3100,desc:"Laser-focused jet — obliterates calcified barnacles and baked-on crust."},turbo:{id:"turbo",key:"5",label:"TURBO",name:"Rotary Turbo",color:"#38bdf8",accent:"#0369a1",fanHalfAngle:.135,fanThickness:.036,pressureFocus:2.25,softCut:2.1,hardCut:1.9,isTurbo:!0,isSoap:!1,mistAmount:1.35,pitchHz:2500,desc:"Oscillating 0° spiral jet — carves heavy barnacle bands and stubborn pavement moss fast."},soap:{id:"soap",key:"6",label:"FOAM",name:"Marine Bio-Foam",color:"#a78bfa",accent:"#6d28d9",fanHalfAngle:.24,fanThickness:.1,pressureFocus:.22,softCut:.35,hardCut:.05,isTurbo:!1,isSoap:!0,mistAmount:1.5,pitchHz:780,desc:"Thick clinging suds — pre-soak tough barnacles & grime to cut resistance by 3x."}},rl=["40","25","15","0","turbo","soap"],Py=[{id:"all",label:"All (16)"},{id:"boats",label:"Boats"},{id:"cars",label:"Vehicles"},{id:"pavement_houses",label:"Houses & Pavement"},{id:"statues",label:"Statues"},{id:"pools",label:"Pools"}],Yi=[{id:"center_console_boat",category:"boats",title:"Center Console Fishing Boat",subtitle:"Haul-Out on Boat Trailer · Waterline Barnacles",payout:360,difficulty:"Starter",recommendedPsi:1800,dirtStyle:0,hardness:.96,waterlineY:1.25,modelUrl:"./assets/models/boats/center_console_boat.glb",targetLength:6.4,useTrailer:!0,trailerScaleLength:6.6,boatLiftY:.56,materialType:"fiberglass",porosity:.14,siltBase:.94,crustBase:.88,cameraStart:{pos:[3.65,2.05,3.85],target:[0,1.35,0]},description:"Just winched up the concrete boat ramp after two seasons in the bay. Soft silt above, tough green algae & calcified barnacles below the waterline."},{id:"cobblestone_pavement",category:"pavement_houses",type:"pavement",title:"Mossy Cobblestone Courtyard",subtitle:"Historic Stone Pavement · Deep Moss & Lichen",payout:340,difficulty:"Starter",recommendedPsi:1800,dirtStyle:6,hardness:.85,waterlineY:.5,materialType:"concrete",porosity:.62,siltBase:.96,crustBase:.9,cameraStart:{pos:[4.6,3.1,4.8],target:[0,.12,0]},description:"A wide cobblestone courtyard choked with thick green moss, black weather lichen, and mud seams. Slice crisp, ruler-straight clean stripes across the stone!"},{id:"italian_sports_car",category:"cars",title:"1960s Italian Sports Car",subtitle:"Barn-Find Vintage Exotic · Dust & Road Mud",payout:420,difficulty:"Starter",recommendedPsi:1800,dirtStyle:4,hardness:.82,waterlineY:.7,modelUrl:"./assets/models/cars/italian_sports_car.glb",targetLength:4.6,useTrailer:!1,materialType:"fiberglass",porosity:.08,siltBase:.96,crustBase:.68,cameraStart:{pos:[3.3,1.65,3.5],target:[0,.75,0]},description:"Pulled out of a dusty coastal barn. Blast away thick clay splatter and road film to reveal mirror-gloss vintage Italian bodywork."},{id:"backyard_pool",category:"pools",title:"Drained Backyard Swimming Pool",subtitle:"Winterized Pool Deck & Basin · Swamp Algae",payout:540,difficulty:"Standard",recommendedPsi:2400,dirtStyle:6,hardness:1.08,waterlineY:1,modelUrl:"./assets/models/pools/backyard_pool.glb",targetLength:7.4,useTrailer:!1,materialType:"concrete",porosity:.44,siltBase:.95,crustBase:.94,cameraStart:{pos:[5,3.1,5.2],target:[0,.6,0]},description:"Drained after sitting stagnant all winter. Strip thick green pool algae and stubborn mineral scum from the coping, steps, and basin."},{id:"moai_statue",category:"statues",title:"Moai Monolith Statue",subtitle:"Carved Volcanic Basalt · Ancient Moss & Lichen",payout:580,difficulty:"Standard",recommendedPsi:2800,dirtStyle:5,hardness:1.24,waterlineY:1.8,modelUrl:"./assets/models/statues/moai_statue.glb",targetHeight:4.2,useTrailer:!1,materialType:"concrete",porosity:.58,siltBase:.94,crustBase:.92,cameraStart:{pos:[3.9,2.3,4.1],target:[0,2,0]},description:"A towering stone monolith blanketed in centuries of green coastal moss, dark rain streaks, and weathered pale lichen."},{id:"seaside_cottage",category:"pavement_houses",title:"Blue Seaside Cottage",subtitle:"Coastal Timber House · Salt Spray & Roof Moss",payout:760,difficulty:"Moderate",recommendedPsi:2800,dirtStyle:5,hardness:1.32,waterlineY:2.2,modelUrl:"./assets/models/buildings/seaside_cottage.glb",targetLength:7.8,useTrailer:!1,materialType:"wood",porosity:.52,siltBase:.95,crustBase:.86,cameraStart:{pos:[5.8,2.8,6],target:[0,2.1,0]},description:"A charming seaside house battered by winter storms. Wash mossy roof shingles, mildewed clapboard siding, and salt-stained trim."},{id:"camper_van",category:"cars",title:"Coastal Camper Van",subtitle:"Overland Van & Awning · Trail Mud & Soot",payout:520,difficulty:"Standard",recommendedPsi:2400,dirtStyle:4,hardness:1.05,waterlineY:1.1,modelUrl:"./assets/models/cars/camper_van.glb",targetLength:5.5,useTrailer:!1,materialType:"metal",porosity:.16,siltBase:.96,crustBase:.78,cameraStart:{pos:[4.2,2,4.4],target:[0,1.3,0]},description:"Back from a muddy coastal highway tour. Blast dried red trail clay off the wheel arches, side panels, and extended canvas awning."},{id:"jet_ski",category:"boats",title:"Harbor Jet Ski",subtitle:"Personal Watercraft · Quick Gloss Detail",payout:280,difficulty:"Starter",recommendedPsi:1800,dirtStyle:0,hardness:.82,waterlineY:.92,modelUrl:"./assets/models/boats/jet_ski.glb",targetLength:3.3,useTrailer:!1,cradleSize:[1.3,.42,2.3],materialType:"fiberglass",porosity:.12,siltBase:.9,crustBase:.76,cameraStart:{pos:[2.75,1.65,2.85],target:[0,.95,0]},description:"Compact high-gloss personal watercraft pulled onto dock stands. A fast, gratifying wash with bay slime and waterline scale."},{id:"classic_runabout",category:"boats",title:"Classic Mahogany Runabout",subtitle:"Vintage Varnished Speedboat · Harbor Grime",payout:480,difficulty:"Standard",recommendedPsi:2400,dirtStyle:0,hardness:1.12,waterlineY:1.05,modelUrl:"./assets/models/boats/classic_runabout.glb",targetLength:5.9,useTrailer:!0,trailerScaleLength:6.2,boatLiftY:.58,materialType:"wood",porosity:.36,siltBase:.94,crustBase:.88,cameraStart:{pos:[3.85,1.95,4.05],target:[0,1.25,0]},description:"A vintage mahogany speedboat pulled from storage. Strip away thick harbor silt and mossy waterline scale to restore the gleaming varnished deck."},{id:"sphinx_statue",category:"statues",title:"Great Sphinx Monument",subtitle:"Carved Limestone Sculpture · Desert & Moss Crust",payout:880,difficulty:"Moderate",recommendedPsi:3800,dirtStyle:5,hardness:1.55,waterlineY:1.6,modelUrl:"./assets/models/statues/sphinx_statue.glb",targetLength:6.6,useTrailer:!1,materialType:"concrete",porosity:.62,siltBase:.96,crustBase:.94,cameraStart:{pos:[4.8,2.35,5],target:[0,1.55,0]},description:"An imposing carved limestone Sphinx replica weathered by decades of rain runoff, dark soot pockets, and stubborn stone lichen."},{id:"fire_truck",category:"cars",title:"Aerial Ladder Fire Truck",subtitle:"Heavy Emergency Engine · Baked Soot & Ash",payout:1120,difficulty:"Heavy",recommendedPsi:3800,dirtStyle:4,hardness:1.72,waterlineY:1.4,modelUrl:"./assets/models/cars/fire_truck.glb",targetLength:8.6,useTrailer:!1,materialType:"metal",porosity:.14,siltBase:.98,crustBase:.92,cameraStart:{pos:[5.8,2.55,6],target:[0,1.6,0]},description:"Straight back from a massive industrial blaze. Thick ash, stubborn diesel soot, and mud coat the red bodywork, chrome pump panel, and tall ladder."},{id:"ocean_buoy",category:"boats",title:"Channel Marker Buoy #14",subtitle:"Coast Guard Steel Navigation Buoy · Heavy Kelp Crust",payout:660,difficulty:"Moderate",recommendedPsi:2800,dirtStyle:1,hardness:1.45,waterlineY:1.2,modelUrl:"./assets/models/ocean_buoy/ocean_buoy_1k.gltf",targetHeight:3.1,useTrailer:!1,cradleSize:[2,.34,2],materialType:"metal",porosity:.32,siltBase:.95,crustBase:1,cameraStart:{pos:[3.65,2.05,3.85],target:[0,1.5,0]},description:"Hauled onto the slipway for repainting. Encrusted in stubborn Atlantic kelp slime, thick calcified salt rings, and oxidized marine scale."},{id:"racing_powerboat",category:"boats",title:"Offshore Racing Powerboat",subtitle:"Sleek Deep-V Performance Hull · Salt & Barnacles",payout:840,difficulty:"Moderate",recommendedPsi:3800,dirtStyle:0,hardness:1.62,waterlineY:1.15,modelUrl:"./assets/models/boats/racing_powerboat.glb",targetLength:7.4,useTrailer:!0,trailerScaleLength:7.6,boatLiftY:.56,materialType:"fiberglass",porosity:.1,siltBase:.94,crustBase:.92,cameraStart:{pos:[4.5,2,4.7],target:[0,1.2,0]},description:"A razor-sharp offshore racing hull coated in thick harbor muck and tough waterline growth. Reveals mirror-gloss clearcoat when blasted spotless."},{id:"fishing_trawler",category:"boats",title:"North Sea Fishing Trawler",subtitle:"Weathered Steel-Hull Work Boat · Barnacle Armor",payout:1020,difficulty:"Heavy",recommendedPsi:3800,dirtStyle:3,hardness:1.82,waterlineY:1.65,modelUrl:"./assets/models/boats/fishing_trawler.glb",targetLength:7.8,useTrailer:!1,cradleSize:[2.8,.45,5.4],materialType:"metal",porosity:.28,siltBase:.96,crustBase:.98,cameraStart:{pos:[5.4,2.55,5.6],target:[0,1.95,0]},description:"A hardworking blue-hulled coastal trawler hauled onto oak keel blocks. Heavy barnacle waterline crust, diesel exhaust streaks, and salt-caked wheelhouse."},{id:"sport_fishing_yacht",category:"boats",title:"Offshore Sport Fishing Yacht",subtitle:"Tuna-Tower Deep-Sea Cruiser · Full Shipyard Overhaul",payout:1750,difficulty:"Master",recommendedPsi:5200,dirtStyle:3,hardness:2.22,waterlineY:1.55,modelUrl:"./assets/models/boats/sport_fishing_yacht.glb",targetLength:8.8,useTrailer:!1,cradleSize:[3.2,.52,6.2],materialType:"fiberglass",porosity:.14,siltBase:.97,crustBase:1,cameraStart:{pos:[6.2,2.95,6.4],target:[0,2.35,0]},description:"Flagship offshore sport fisher with a towering tuna lookout. Blast through stubborn Atlantic waterline armor and grime from keel to upper tower."},{id:"research_submarine",category:"boats",title:"Deep-Sea Research Submarine",subtitle:"Abyssal Submersible · Grand Shipyard Finale",payout:2400,difficulty:"Grand Master",recommendedPsi:5200,dirtStyle:1,hardness:2.45,waterlineY:2.35,modelUrl:"./assets/models/boats/research_submarine.glb",targetLength:7.6,useTrailer:!1,cradleSize:[2.8,.48,5.2],materialType:"metal",porosity:.22,siltBase:.98,crustBase:1,cameraStart:{pos:[5.4,2.35,5.6],target:[0,1.75,0]},description:"Just winched off an ocean-trench expedition ship. Completely armored in deep-sea benthic silt, kelp biofilm, and dense calcified crust — bring Bio-Foam and 5,200 PSI!"}],Gd="hydroblast_marine_save_v2";function Iy(){try{const r=localStorage.getItem(Gd);if(r){const e=JSON.parse(r);return{money:typeof e.money=="number"?e.money:0,ownedWashers:Array.isArray(e.ownedWashers)&&e.ownedWashers.length?e.ownedWashers:["harborcraft_1800"],activeWasherId:e.activeWasherId||"harborcraft_1800",ownedUpgrades:Array.isArray(e.ownedUpgrades)?e.ownedUpgrades:[],completedJobs:Array.isArray(e.completedJobs)?e.completedJobs:[],totalEarned:typeof e.totalEarned=="number"?e.totalEarned:0}}}catch{}return{money:0,ownedWashers:["harborcraft_1800"],activeWasherId:"harborcraft_1800",ownedUpgrades:[],completedJobs:[],totalEarned:0}}function Ts(r){try{localStorage.setItem(Gd,JSON.stringify(r))}catch{}}const ol=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Dy=`
precision highp float;
uniform sampler2D uPrevMask;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uDripDirY; // +1 or -1 in UV space corresponding to upward world direction
varying vec2 vUv;

void main() {
  vec4 cur = texture2D(uPrevMask, vUv);

  // Sample slightly "above" in UV space to pull water film & soap downward by gravity
  vec2 aboveUv = clamp(vUv + vec2(0.0, uDripDirY * uTexelSize.y * 1.45), 0.001, 0.999);
  vec2 aboveL  = clamp(vUv + vec2(-uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);
  vec2 aboveR  = clamp(vUv + vec2( uTexelSize.x * 0.7, uDripDirY * uTexelSize.y * 1.25), 0.001, 0.999);

  vec4 upC = texture2D(uPrevMask, aboveUv);
  vec4 upL = texture2D(uPrevMask, aboveL);
  vec4 upR = texture2D(uPrevMask, aboveR);

  // Water only runs downward when thicker than capillary surface-tension retention (> 0.44)
  float inflowWet = max(upC.b, 0.5 * (upL.b + upR.b));
  float excessWet = max(0.0, inflowWet - 0.44);
  float dripRate = smoothstep(0.44, 0.96, inflowWet) * uDt * 1.45;
  float newWet = max(cur.b, mix(cur.b, inflowWet * 0.94, clamp(dripRate, 0.0, 0.42)));

  // Drain thick pooled film faster while remaining thin dampness evaporates steadily in coastal sun
  float drainLoss = max(0.0, newWet - 0.44) * uDt * 0.14;
  newWet = max(0.0, newWet - drainLoss - uDt * 0.032);

  // Soap creeps downward more slowly than pure water and gently dissipates
  float inflowSoap = upC.a;
  float soapDrip = smoothstep(0.42, 0.95, inflowSoap) * uDt * 0.35;
  float newSoap = max(cur.a, mix(cur.a, inflowSoap * 0.96, clamp(soapDrip, 0.0, 0.24)));
  newSoap = max(0.0, newSoap - uDt * 0.016);

  gl_FragColor = vec4(cur.r, cur.g, clamp(newWet, 0.0, 1.0), clamp(newSoap, 0.0, 1.0));
}
`,Ly=`
uniform mat4 uModelMatrix;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 wp = uModelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(uModelMatrix) * normal);
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`,Uy=`
precision highp float;
uniform float uWaterlineY;
uniform float uSiltBase;
uniform float uCrustBase;
uniform float uDirtStyle;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise3(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 wp = vWorldPos;
  vec3 wn = normalize(vWorldNormal);

  float n1 = fbm(wp * 1.65);
  float n2 = fbm(wp * 4.8 + vec3(7.1, 2.3, 4.9));
  float streaks = fbm(vec3(wp.x * 5.0, wp.y * 0.85, wp.z * 5.0));

  // Realistic marine waterline band: below waterline = heavy algae/barnacles; above = streaks + silt
  float belowWaterline = smoothstep(uWaterlineY + 0.24, uWaterlineY - 0.14, wp.y);
  float waterlineRing = exp(-pow((wp.y - uWaterlineY) * 5.2, 2.0));
  float upward = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);

  // Soft harbor silt / road grime / salt haze coats broadly, slightly heavier on upward faces & streaks
  float silt = uSiltBase * (0.58 + 0.36 * n1 + 0.24 * streaks + 0.16 * upward);
  silt = clamp(silt, 0.22, 1.0);

  // Tough grime / crust placement tailored realistically by job type!
  float crustZone = 0.0;
  if (uDirtStyle > 5.5) {
    // Pavement & Swimming Pools: thick dark moss, black lichen & algae pooling on horizontal & lower surfaces
    crustZone = clamp(0.45 + 0.55 * upward * (0.5 + 0.5 * n1) + belowWaterline * 0.45, 0.0, 1.0);
  } else if (uDirtStyle > 4.5) {
    // Houses & Statues: rain streaks, hillside green moss & stone lichen (ZERO barnacles!)
    crustZone = clamp(0.35 * upward + 0.55 * streaks + 0.35 * n2, 0.0, 1.0);
  } else if (uDirtStyle > 3.5) {
    // Boat trailer & Cars: road mud / wheel-arch clay / soot splashes (ZERO barnacles!)
    float lowSplash = smoothstep(uWaterlineY + 0.35, uWaterlineY - 0.35, wp.y);
    crustZone = uCrustBase > 0.01 ? clamp(lowSplash * 0.85 + 0.25 * n2, 0.0, 1.0) : 0.0;
  } else if (uDirtStyle > 0.5 && uDirtStyle < 2.5) {
    // Ocean buoy & deeply submerged marine artifacts
    crustZone = mix(0.55, 1.0, clamp(belowWaterline + 0.45 * n1, 0.0, 1.0));
  } else {
    // Boats: heavy algae & calcified barnacles strictly below & along the waterline band
    crustZone = clamp(belowWaterline * 0.98 + waterlineRing * 0.85, 0.0, 1.0);
  }
  float crust = uCrustBase * crustZone * (0.68 + 0.45 * n2);
  crust = clamp(crust, 0.0, 1.0);

  gl_FragColor = vec4(silt, crust, 0.0, 0.0);
}
`,Ny=`
uniform mat4 uModelMatrix;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 wp = uModelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(uModelMatrix) * normal);
  gl_Position = vec4(uv.x * 2.0 - 1.0, uv.y * 2.0 - 1.0, 0.0, 1.0);
}
`,Fy=`
precision highp float;
uniform sampler2D uPrevMask;
uniform vec3 uNozzlePos;
uniform vec3 uSprayDir;
uniform vec3 uFanRight;
uniform vec3 uFanUp;
uniform vec3 uHitPoint;
uniform float uFanHalfAngle;
uniform float uFanThickness;
uniform float uPower;         // Combined PSI * nozzleFocus * rangeScale
uniform float uSoftCut;
uniform float uHardCut;
uniform float uHardness;      // Job crust hardness
uniform float uIsSoap;        // 1.0 when spraying bio-foam
uniform float uIsTurbo;       // 1.0 when spinning rotary jet
uniform float uTurboAngle;
uniform float uDt;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

void main() {
  vec3 toFrag = vWorldPos - uNozzlePos;
  float dist = length(toFrag);
  if (dist < 0.05) discard;

  // Guard against spraying through the back side of a thin hull
  float distToHit = length(vWorldPos - uHitPoint);
  float maxInfluenceRadius = max(0.42, dist * uFanHalfAngle * 1.9 + 0.30);
  if (distToHit > maxInfluenceRadius) discard;

  // Surface facing check (must face toward incoming water stream)
  vec3 rayToFrag = toFrag / dist;
  vec3 wn = normalize(vWorldNormal);
  float facing = dot(wn, -rayToFrag);
  if (facing <= 0.04) discard;

  // Depth slab check around hit plane along spray direction
  float alongSpray = dot(vWorldPos - uHitPoint, uSprayDir);
  if (abs(alongSpray) > 0.80) discard;

  // Project onto nozzle fan axes
  float forward = dot(toFrag, uSprayDir);
  if (forward <= 0.05) discard;

  float uCoord = dot(toFrag, uFanRight) / forward;
  float vCoord = dot(toFrag, uFanUp) / forward;

  float coreWeight = 0.0;
  float splashHalo = 0.0;

  if (uIsTurbo > 0.5) {
    float orbitR = uFanHalfAngle * 0.62;
    vec2 beamCenter = vec2(cos(uTurboAngle), sin(uTurboAngle)) * orbitR;
    vec2 prevCenter = vec2(cos(uTurboAngle - 0.55), sin(uTurboAngle - 0.55)) * orbitR;
    vec2 pa = vec2(uCoord, vCoord) - prevCenter;
    vec2 ba = beamCenter - prevCenter;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    float dArc = length(pa - ba * h);
    coreWeight = 1.0 - smoothstep(0.015, 0.040, dArc);
    splashHalo = 1.0 - smoothstep(0.04, uFanHalfAngle * 1.6, length(vec2(uCoord, vCoord)));
  } else {
    float normU = abs(uCoord) / max(uFanHalfAngle, 0.010);
    float normV = abs(vCoord) / max(uFanThickness, 0.010);
    float edgeNoise = (noise3(vWorldPos * 28.0 + vec3(uTime * 3.0)) - 0.5) * 0.14;
    float bladeDist = max(normU, normV) + edgeNoise;
    float cornerDist = length(vec2(max(normU - 0.72, 0.0) / 0.28, normV));
    float d = mix(bladeDist, cornerDist, 0.35);
    coreWeight = 1.0 - smoothstep(0.68, 1.06, d);

    float haloDist = length(vec2(uCoord / max(uFanHalfAngle * 1.7, 0.07), vCoord / max(uFanThickness * 3.6, 0.08)));
    splashHalo = (1.0 - smoothstep(0.35, 1.25, haloDist));
  }

  if (coreWeight <= 0.001 && splashHalo <= 0.001) discard;

  vec4 cur = texture2D(uPrevMask, vUv);
  float silt = cur.r;
  float crust = cur.g;
  float wet = cur.b;
  float soap = cur.a;

  // Authentic inverse-square standoff pressure attenuation: get close to blast tough barnacles!
  float standoffAtten = 1.0 / (1.0 + 0.15 * dist * dist);
  float angleFactor = pow(clamp(facing, 0.0, 1.0), 0.70);
  float impactStress = uPower * standoffAtten * angleFactor * coreWeight;

  float microFracture = 0.72 + 0.56 * noise3(vWorldPos * 38.0);

  if (uIsSoap > 0.5) {
    float addSoap = (coreWeight * 0.85 + splashHalo * 0.35) * uDt * 3.8 * standoffAtten;
    soap = clamp(soap + addSoap, 0.0, 1.0);
    wet = clamp(wet + (coreWeight * 0.5 + splashHalo * 0.35) * uDt * 2.5, 0.0, 1.0);
    silt = max(0.0, silt - impactStress * uSoftCut * uDt * 0.45);
  } else {
    // Soap pre-soak dramatically softens tough barnacles & baked moss!
    float soapSoftener = 1.0 + soap * 2.4;

    // Soft harbor silt / dust shears off crisply
    float softRemove = impactStress * uSoftCut * microFracture * uDt * 5.2;
    silt = max(0.0, silt - softRemove);

    // Tough barnacles & crust require real proximity, narrower nozzle, higher PSI, or Bio-Foam pre-soak!
    float crustThreshold = 0.25 * uHardness / soapSoftener;
    float effectiveHardStress = max(0.0, impactStress * uHardCut * soapSoftener - crustThreshold * 0.36);
    float hardRemove = effectiveHardStress * microFracture * uDt * 2.65 / max(uHardness * 0.75, 0.5);
    crust = max(0.0, crust - hardRemove);

    if (silt < 0.06 && coreWeight > 0.45) silt = 0.0;
    if (crust < 0.06 && coreWeight > 0.45 && effectiveHardStress > 0.05) crust = 0.0;

    soap = max(0.0, soap - (coreWeight * 2.8 + splashHalo * 0.65) * uDt * 1.9);
    float addWet = (coreWeight * 3.2 + splashHalo * 1.1) * uDt * 2.4 * standoffAtten;
    wet = clamp(wet + addWet, 0.0, 1.0);
  }

  gl_FragColor = vec4(silt, crust, wet, soap);
}
`,By=`
precision highp float;
uniform sampler2D uPrevMask;
varying vec2 vUv;
void main() {
  vec4 cur = texture2D(uPrevMask, vUv);
  gl_FragColor = vec4(0.0, 0.0, max(cur.b, 0.65), 0.0);
}
`,Oy=`
precision highp float;
uniform sampler2D uMask;
varying vec2 vUv;
void main() {
  vec4 m = texture2D(uMask, vUv);
  // Output combined dirt in R, silt in G, crust in B
  float dirt = clamp(m.r * 0.45 + m.g * 0.55, 0.0, 1.0);
  gl_FragColor = vec4(dirt, m.r, m.g, 1.0);
}
`;class zy{constructor(e,t,n={}){this.renderer=e,this.mesh=t,this.id=n.id||t.name||`part_${Math.random().toString(36).slice(2,7)}`,this.label=n.label||"Hull Section",this.materialType=n.materialType||"fiberglass",this.resolution=n.resolution||512,this.waterlineY=n.waterlineY??1.35,this.siltBase=n.siltBase??.92,this.crustBase=n.crustBase??.85,this.dirtStyle=n.dirtStyle??0,this.dripDirY=n.dripDirY??1,this.rewardShare=n.rewardShare??1;const i={minFilter:wt,magFilter:wt,format:Kt,type:Bn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.rtA=new Yn(this.resolution,this.resolution,i),this.rtB=new Yn(this.resolution,this.resolution,i),this.readRT=this.rtA,this.writeRT=this.rtB,this.cleanProgress=0,this.initialDirtSum=1,this.isCompleted=!1,this.completionFlash=0,this.hasActiveWater=!1,this.dirtySinceMeasure=!1,this.uvMesh=new ne(t.geometry,null),this.uvMesh.frustumCulled=!1,this.uvScene=new wc,this.uvScene.add(this.uvMesh),this.uvCamera=new Nr(-1,1,1,-1,0,1)}get maskTexture(){return this.readRT.texture}swap(){const e=this.readRT;this.readRT=this.writeRT,this.writeRT=e}dispose(){this.rtA.dispose(),this.rtB.dispose()}}class ky{constructor(e){this.renderer=e,this.surfaces=[],this.measureCursor=0,this.measureTimer=0,this.quadGeo=new di(2,2),this.quadMesh=new ne(this.quadGeo,null),this.quadScene=new wc,this.quadScene.add(this.quadMesh),this.orthoCam=new Nr(-1,1,1,-1,0,1),this.sampleSize=32,this.sampleRT=new Yn(this.sampleSize,this.sampleSize,{minFilter:wt,magFilter:wt,format:Kt,type:Bn,depthBuffer:!1,stencilBuffer:!1}),this.pixelBuffer=new Uint8Array(this.sampleSize*this.sampleSize*4),this.dripMat=new Ft({vertexShader:ol,fragmentShader:Dy,uniforms:{uPrevMask:{value:null},uTexelSize:{value:new re(1/512,1/512)},uDt:{value:.016},uDripDirY:{value:1}},depthTest:!1,depthWrite:!1}),this.initMat=new Ft({vertexShader:Ly,fragmentShader:Uy,uniforms:{uModelMatrix:{value:new xe},uWaterlineY:{value:1.35},uSiltBase:{value:.92},uCrustBase:{value:.85},uDirtStyle:{value:0}},side:sn,depthTest:!1,depthWrite:!1}),this.brushMat=new Ft({vertexShader:Ny,fragmentShader:Fy,uniforms:{uPrevMask:{value:null},uModelMatrix:{value:new xe},uNozzlePos:{value:new C},uSprayDir:{value:new C(0,0,-1)},uFanRight:{value:new C(1,0,0)},uFanUp:{value:new C(0,1,0)},uHitPoint:{value:new C},uFanHalfAngle:{value:.2},uFanThickness:{value:.04},uPower:{value:1},uSoftCut:{value:1},uHardCut:{value:.5},uHardness:{value:1},uIsSoap:{value:0},uIsTurbo:{value:0},uTurboAngle:{value:0},uDt:{value:.016},uTime:{value:0}},side:sn,depthTest:!1,depthWrite:!1}),this.clearDirtMat=new Ft({vertexShader:ol,fragmentShader:By,uniforms:{uPrevMask:{value:null}},depthTest:!1,depthWrite:!1}),this.downsampleMat=new Ft({vertexShader:ol,fragmentShader:Oy,uniforms:{uMask:{value:null}},depthTest:!1,depthWrite:!1})}registerSurface(e,t={}){e.updateWorldMatrix(!0,!1);const n=new zy(this.renderer,e,t);return this.initializeSurfaceDirt(n),this.surfaces.push(n),n}initializeSurfaceDirt(e){const t=this.renderer.getRenderTarget(),n=this.renderer.autoClear;this.renderer.autoClear=!0,this.renderer.setClearColor(0,0),e.mesh.updateWorldMatrix(!0,!1),this.initMat.uniforms.uModelMatrix.value.copy(e.mesh.matrixWorld),this.initMat.uniforms.uWaterlineY.value=e.waterlineY,this.initMat.uniforms.uSiltBase.value=e.siltBase,this.initMat.uniforms.uCrustBase.value=e.crustBase,this.initMat.uniforms.uDirtStyle.value=e.dirtStyle,e.uvMesh.material=this.initMat,this.renderer.setRenderTarget(e.readRT),this.renderer.clear(),this.renderer.render(e.uvScene,e.uvCamera),e.initialDirtSum=Math.max(.01,this._measureRawDirtSum(e)),e.cleanProgress=0,e.isCompleted=!1,this.renderer.setRenderTarget(t),this.renderer.autoClear=n}applySpray(e,t,n){const{nozzlePos:i,sprayDir:s,fanRight:o,fanUp:a,hitPoint:l,hitMesh:c,fanHalfAngle:h,fanThickness:u,power:d,softCut:f,hardCut:g,hardness:x,isSoap:m,isTurbo:p,turboAngle:v}=e,y=this.renderer.getRenderTarget(),_=this.renderer.autoClear;this.brushMat.uniforms.uNozzlePos.value.copy(i),this.brushMat.uniforms.uSprayDir.value.copy(s),this.brushMat.uniforms.uFanRight.value.copy(o),this.brushMat.uniforms.uFanUp.value.copy(a),this.brushMat.uniforms.uHitPoint.value.copy(l),this.brushMat.uniforms.uFanHalfAngle.value=h,this.brushMat.uniforms.uFanThickness.value=u,this.brushMat.uniforms.uPower.value=d,this.brushMat.uniforms.uSoftCut.value=f,this.brushMat.uniforms.uHardCut.value=g,this.brushMat.uniforms.uHardness.value=x,this.brushMat.uniforms.uIsSoap.value=m?1:0,this.brushMat.uniforms.uIsTurbo.value=p?1:0,this.brushMat.uniforms.uTurboAngle.value=v,this.brushMat.uniforms.uDt.value=t,this.brushMat.uniforms.uTime.value=n;const w=i.distanceTo(l),T=Math.max(.55,w*h*1.9+.35);for(let b=0;b<this.surfaces.length;b++){const A=this.surfaces[b];A.mesh.geometry.boundingSphere||A.mesh.geometry.computeBoundingSphere();const S=A.mesh.geometry.boundingSphere,M=Vy.copy(S.center).applyMatrix4(A.mesh.matrixWorld),E=A.mesh.matrixWorld.getMaxScaleOnAxis();A.mesh!==c&&M.distanceTo(l)>S.radius*E+T||(this.dripMat.uniforms.uPrevMask.value=A.readRT.texture,this.dripMat.uniforms.uTexelSize.value.set(1/A.resolution,1/A.resolution),this.dripMat.uniforms.uDt.value=t,this.dripMat.uniforms.uDripDirY.value=A.dripDirY,this.quadMesh.material=this.dripMat,this.renderer.autoClear=!1,this.renderer.setRenderTarget(A.writeRT),this.renderer.render(this.quadScene,this.orthoCam),A.mesh.updateWorldMatrix(!0,!1),this.brushMat.uniforms.uPrevMask.value=A.readRT.texture,this.brushMat.uniforms.uModelMatrix.value.copy(A.mesh.matrixWorld),A.uvMesh.material=this.brushMat,this.renderer.render(A.uvScene,A.uvCamera),A.swap(),A.hasActiveWater=!0,A.dirtySinceMeasure=!0,A.wetRemainingSec=36,A.onMaskSwapped&&A.onMaskSwapped(A.readRT.texture))}this.renderer.setRenderTarget(y),this.renderer.autoClear=_}step(e,t){const n=this.renderer.getRenderTarget(),i=this.renderer.autoClear;this.renderer.autoClear=!1,this.dripAccum=(this.dripAccum||0)+e;const s=this.dripAccum>=.033,o=s?Math.min(this.dripAccum,.12):0;s&&(this.dripAccum=0);for(let a=0;a<this.surfaces.length;a++){const l=this.surfaces[a];if(l.completionFlash>0&&(l.completionFlash=Math.max(0,l.completionFlash-e*1.45)),!(!s||!l.hasActiveWater)){if(typeof l.wetRemainingSec=="number"&&(l.wetRemainingSec-=o,l.wetRemainingSec<=0)){l.hasActiveWater=!1;continue}this.dripMat.uniforms.uPrevMask.value=l.readRT.texture,this.dripMat.uniforms.uTexelSize.value.set(1/l.resolution,1/l.resolution),this.dripMat.uniforms.uDt.value=o,this.dripMat.uniforms.uDripDirY.value=l.dripDirY,this.quadMesh.material=this.dripMat,this.renderer.setRenderTarget(l.writeRT),this.renderer.render(this.quadScene,this.orthoCam),l.swap(),l.onMaskSwapped&&l.onMaskSwapped(l.readRT.texture)}}if(this.measureTimer+=e,this.surfaces.length>0&&this.measureTimer>=.22){this.measureTimer=0;const a=this.surfaces.length;for(let l=0;l<a;l++){const c=this.surfaces[this.measureCursor%a];if(this.measureCursor++,!c.isCompleted&&c.dirtySinceMeasure){c.dirtySinceMeasure=!1,this._evaluateSurfaceCleanliness(c,t);break}}}this.renderer.setRenderTarget(n),this.renderer.autoClear=i}flushPendingMeasurements(e){const t=this.renderer.getRenderTarget(),n=this.renderer.autoClear;this.renderer.autoClear=!1;for(let i=0;i<this.surfaces.length;i++){const s=this.surfaces[i];!s.isCompleted&&s.dirtySinceMeasure&&(s.dirtySinceMeasure=!1,this._evaluateSurfaceCleanliness(s,e))}this.renderer.setRenderTarget(t),this.renderer.autoClear=n}_evaluateSurfaceCleanliness(e,t){const n=this._measureRawDirtSum(e),i=st.clamp(1-n/e.initialDirtSum,0,1);e.cleanProgress=Math.max(e.cleanProgress,i),e.cleanProgress>=.965&&(this._snapCleanSurface(e),e.cleanProgress=1,e.isCompleted=!0,e.completionFlash=1,t&&t(e))}_snapCleanSurface(e){this.clearDirtMat.uniforms.uPrevMask.value=e.readRT.texture,this.quadMesh.material=this.clearDirtMat,this.renderer.setRenderTarget(e.writeRT),this.renderer.render(this.quadScene,this.orthoCam),e.swap(),e.onMaskSwapped&&e.onMaskSwapped(e.readRT.texture)}_measureRawDirtSum(e){this.downsampleMat.uniforms.uMask.value=e.readRT.texture,this.quadMesh.material=this.downsampleMat,this.renderer.setRenderTarget(this.sampleRT),this.renderer.render(this.quadScene,this.orthoCam),this.renderer.readRenderTargetPixels(this.sampleRT,0,0,this.sampleSize,this.sampleSize,this.pixelBuffer);let t=0;for(let n=0;n<this.pixelBuffer.length;n+=4)t+=this.pixelBuffer[n]/255;return t}getOverallProgress(){if(this.surfaces.length===0)return 0;let e=0,t=0;for(const n of this.surfaces)e+=n.cleanProgress*n.rewardShare,t+=n.rewardShare;return t>0?e/t:0}clearAll(){for(const e of this.surfaces)e.dispose();this.surfaces.length=0,this.measureCursor=0}dispose(){this.clearAll(),this.sampleRT.dispose(),this.quadGeo.dispose(),this.dripMat.dispose(),this.initMat.dispose(),this.brushMat.dispose(),this.clearDirtMat.dispose(),this.downsampleMat.dispose()}}const Vy=new C,Hy=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalDir = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Gy=`
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uIsSoap;
uniform float uHitContact;
uniform float uPsiFactor;
uniform vec3 uSunDir;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p *= 2.08;
    a *= 0.5;
  }
  return v;
}

void main() {
  if (uOpacity <= 0.005) discard;

  // vUv.y = 0 at nozzle tip, 1 at impact end; vUv.x = 0..1 across fan width
  float along = vUv.y;
  float across = abs(vUv.x - 0.5) * 2.0; // 0 center, 1 edge

  // Anisotropic high-velocity water filaments screaming down the jet
  float speed = 16.0 + uPsiFactor * 8.0;
  float streak1 = fbm2(vec2(vUv.x * 14.0, along * 5.0 - uTime * speed));
  float streak2 = fbm2(vec2(vUv.x * 28.0 + 3.1, along * 11.0 - uTime * speed * 1.45));
  float fineMist = noise2(vec2(vUv.x * 46.0, along * 22.0 - uTime * speed * 1.8));
  float filaments = mix(streak1, streak2, 0.5) * 0.8 + fineMist * 0.2;

  // Fan profile: razor-dense pressurized core near orifice, atomized aerated feathers further out
  float edgeFeather = mix(0.28, 0.65, along);
  float edgeMask = 1.0 - smoothstep(1.0 - edgeFeather, 1.0, across + (filaments - 0.5) * 0.35);

  // Bright laminar core right out of the brass tip
  float coreDensity = exp(-along * 2.1) * (1.0 - smoothstep(0.0, 0.55, across));

  // Aerated turbulent spray body
  float bodyDensity = edgeMask * (0.28 + 0.72 * smoothstep(0.22, 0.78, filaments));

  // Impact contact hydraulic flare where stream slams into surface
  float impactFlare = uHitContact * smoothstep(0.84, 1.0, along) * (1.0 - across * 0.55) * (0.65 + 0.55 * streak2);

  // Soft fade right at orifice and at open-air far tip
  float startFade = smoothstep(0.0, 0.035, along);
  float endFade = mix(1.0 - smoothstep(0.65, 1.0, along), 1.0, uHitContact);

  float alpha = (coreDensity * 0.82 + bodyDensity * 0.52 + impactFlare * 0.72) * startFade * endFade * uOpacity;

  // Sunlight Mie forward-scattering (water spray glows dazzling white-gold toward the sun!)
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float sunScatter = pow(max(0.0, dot(-viewDir, normalize(uSunDir))), 3.0);
  float fresnel = pow(1.0 - abs(dot(normalize(vNormalDir), viewDir)), 1.6);

  vec3 waterBase = mix(vec3(0.74, 0.89, 0.98), vec3(0.96, 0.99, 1.0), clamp(coreDensity + filaments * 0.55, 0.0, 1.0));
  vec3 sunGlow = vec3(1.0, 0.97, 0.88) * (0.35 + sunScatter * 0.95);
  vec3 col = waterBase + sunGlow * (0.28 + 0.45 * fresnel);

  if (uIsSoap > 0.5) {
    col = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 1.0, 1.0), filaments);
    alpha = clamp(alpha * 1.45, 0.0, 0.94);
  }

  alpha = clamp(alpha, 0.0, 0.92);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`,Wy=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Xy=`
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uIsSoap;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  // Radial outward streaming sheet streaks
  float rays = noise2(vec2(ang * 5.0, r * 7.5 - uTime * 22.0));
  float rays2 = noise2(vec2(ang * 11.0 + 4.2, r * 12.0 - uTime * 30.0));
  float sheet = (rays * 0.6 + rays2 * 0.4);

  float ring = smoothstep(1.0, 0.25, r) * (0.45 + 0.75 * smoothstep(0.28, 0.85, sheet));
  float hotCore = exp(-r * r * 11.0) * 0.85;
  float alpha = clamp((ring * 0.65 + hotCore) * uOpacity, 0.0, 0.9);
  if (alpha < 0.01) discard;

  vec3 col = uIsSoap > 0.5 ? vec3(0.95, 0.98, 1.0) : mix(vec3(0.80, 0.93, 1.0), vec3(1.0), hotCore + sheet * 0.45);
  gl_FragColor = vec4(col, alpha);
}
`,qy=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
attribute float aKind; // 0 = water, 1 = foam, 2 = sheared dirt fleck

varying float vAlpha;
varying vec3 vColor;
varying float vKind;

void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vKind = aKind;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPos;
  float dist = max(0.35, -mvPos.z);
  gl_PointSize = clamp(aSize * (340.0 / dist), 1.5, 42.0);
}
`,Yy=`
precision highp float;
varying float vAlpha;
varying vec3 vColor;
varying float vKind;

void main() {
  if (vAlpha <= 0.01) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  if (vKind > 2.5) {
    // Chunky pale calcified barnacle shell chip popping off the hull!
    float poly = max(abs(p.x) * 0.9 + abs(p.y) * 0.65, abs(p.y) * 0.95);
    if (poly > 0.82) discard;
    float shade = 0.72 + 0.35 * (1.0 - p.y);
    gl_FragColor = vec4(vColor * shade, vAlpha);
  } else if (vKind > 1.5) {
    // Organic sheared mud / algae fleck
    float mask = smoothstep(1.0, 0.35, r2);
    gl_FragColor = vec4(vColor, vAlpha * mask);
  } else if (vKind > 0.5) {
    // Frothy aerated soap bubble with specular dot
    float rim = smoothstep(0.3, 0.92, sqrt(r2));
    float spec = exp(-dot(p - vec2(-0.32, -0.32), p - vec2(-0.32, -0.32)) * 18.0);
    vec3 col = mix(vColor, vec3(1.0), rim * 0.45 + spec * 0.85);
    float mask = smoothstep(1.0, 0.65, r2);
    gl_FragColor = vec4(col, vAlpha * mask * (0.48 + 0.52 * rim + spec * 0.4));
  } else {
    // Hyperrealistic glassy water droplet: refracted sky tint + razor sun glint + Fresnel rim
    float r = sqrt(r2);
    float rim = smoothstep(0.35, 0.95, r);
    float glint = exp(-dot(p - vec2(-0.3, -0.35), p - vec2(-0.3, -0.35)) * 22.0);
    float core = 1.0 - smoothstep(0.0, 0.95, r);
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(glint * 1.15 + rim * 0.35, 0.0, 1.0));
    float alpha = vAlpha * smoothstep(1.0, 0.55, r2) * (0.35 + 0.45 * rim + 0.55 * glint + 0.25 * core);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
}
`,jy=`
attribute float aSize;
attribute float aAlpha;
attribute float aSeed;

varying float vAlpha;
varying float vSeed;
varying vec3 vWorldPos;

void main() {
  vAlpha = aAlpha;
  vSeed = aSeed;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vec4 mvPos = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPos;
  float dist = max(0.4, -mvPos.z);
  gl_PointSize = clamp(aSize * (360.0 / dist), 4.0, 180.0);
}
`,$y=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
varying float vAlpha;
varying float vSeed;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Smooth spectral rainbow palette for prism refraction inside fine sunlit mist
vec3 rainbowSpectrum(float t) {
  vec3 c = 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
  return c;
}

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  float ang = vSeed * 6.283 + uTime * 0.35;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 rp = rot * p;
  float cloud = noise2(rp * 2.4 + vec2(vSeed * 13.0)) * 0.65 + noise2(rp * 5.2 - vec2(uTime * 0.4, vSeed * 7.0)) * 0.35;
  float softDisc = pow(1.0 - r2, 1.85);
  float alpha = softDisc * (0.45 + 0.55 * cloud) * vAlpha;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 sunD = normalize(uSunDir);
  float sunScatter = pow(max(0.0, dot(-viewDir, sunD)), 2.5);
  vec3 mistCol = mix(vec3(0.84, 0.92, 0.97), uSunColor, 0.32 + sunScatter * 0.62);

  // Real physical rainbow angle: ~42° from anti-solar axis (dot(viewDir, sunD) ~ 0.65..0.82)
  float antiSolarDot = dot(viewDir, sunD);
  float bowBand = exp(-pow((antiSolarDot - 0.74) * 11.5, 2.0)) * smoothstep(0.12, 0.45, sunD.y);
  if (bowBand > 0.01) {
    float spectralT = clamp((antiSolarDot - 0.64) * 5.0 + p.y * 0.14, 0.0, 1.0);
    mistCol = mix(mistCol, mistCol + rainbowSpectrum(spectralT) * 0.48, bowBand * 0.58);
  }

  gl_FragColor = vec4(mistCol, clamp(alpha, 0.0, 0.44));
}
`;class Ky{constructor(e,t){this.scene=e,this.sunDir=t.clone().normalize(),this.group=new vt,this.scene.add(this.group),this._initJetMesh(),this._initImpactSheet(),this._initDroplets(3200),this._initMist(280),this._initSlipwayWetness(),this.sprayOpacity=0,this.turboAngle=0,this.wetZones=[],this.totalSurfaceMl=0,this.totalRunoffMlPerSec=0,this.rippleEmitTimer=0}_initJetMesh(){const i=new Float32Array(1566),s=new Float32Array(261*2*3),o=new Float32Array(261*2*2),a=[];for(let l=0;l<2;l++){const c=l*261;for(let h=0;h<=28;h++){const u=h/28;for(let d=0;d<=8;d++){const f=d/8,g=c+h*9+d;o[g*2]=f,o[g*2+1]=u}}for(let h=0;h<28;h++)for(let u=0;u<8;u++){const d=c+h*9+u,f=d+1,g=d+9,x=g+1;a.push(d,g,f,f,g,x)}}this.jetSegLen=28,this.jetSegWid=8,this.jetGeo=new ft,this.jetGeo.setAttribute("position",new We(i,3)),this.jetGeo.setAttribute("normal",new We(s,3)),this.jetGeo.setAttribute("uv",new We(o,2)),this.jetGeo.setIndex(a),this.jetMat=new Ft({vertexShader:Hy,fragmentShader:Gy,uniforms:{uTime:{value:0},uOpacity:{value:0},uIsSoap:{value:0},uHitContact:{value:0},uPsiFactor:{value:1},uSunDir:{value:this.sunDir}},transparent:!0,depthWrite:!1,side:sn,blending:hi}),this.jetMesh=new ne(this.jetGeo,this.jetMat),this.jetMesh.frustumCulled=!1,this.jetMesh.renderOrder=10,this.group.add(this.jetMesh)}_initImpactSheet(){const e=new di(1,1);this.impactMat=new Ft({vertexShader:Wy,fragmentShader:Xy,uniforms:{uTime:{value:0},uOpacity:{value:0},uIsSoap:{value:0}},transparent:!0,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-2}),this.impactMesh=new ne(e,this.impactMat),this.impactMesh.visible=!1,this.impactMesh.renderOrder=11,this.group.add(this.impactMesh)}_initDroplets(e){this.dropCount=e,this.dropCursor=0,this.dropPos=new Float32Array(e*3),this.dropVel=new Float32Array(e*3),this.dropAge=new Float32Array(e),this.dropLife=new Float32Array(e),this.dropSize=new Float32Array(e),this.dropAlpha=new Float32Array(e),this.dropColor=new Float32Array(e*3),this.dropKind=new Float32Array(e),this.dropLife.fill(0);const t=new ft;t.setAttribute("position",new We(this.dropPos,3)),t.setAttribute("aSize",new We(this.dropSize,1)),t.setAttribute("aAlpha",new We(this.dropAlpha,1)),t.setAttribute("aColor",new We(this.dropColor,3)),t.setAttribute("aKind",new We(this.dropKind,1));const n=new Ft({vertexShader:qy,fragmentShader:Yy,transparent:!0,depthWrite:!1,blending:hi});this.dropletPoints=new Rr(t,n),this.dropletPoints.frustumCulled=!1,this.dropletPoints.renderOrder=12,this.group.add(this.dropletPoints)}_initMist(e){this.mistCount=e,this.mistCursor=0,this.mistPos=new Float32Array(e*3),this.mistVel=new Float32Array(e*3),this.mistAge=new Float32Array(e),this.mistLife=new Float32Array(e),this.mistSize=new Float32Array(e),this.mistBaseSize=new Float32Array(e),this.mistAlpha=new Float32Array(e),this.mistSeed=new Float32Array(e);for(let n=0;n<e;n++)this.mistSeed[n]=Math.random();const t=new ft;t.setAttribute("position",new We(this.mistPos,3)),t.setAttribute("aSize",new We(this.mistSize,1)),t.setAttribute("aAlpha",new We(this.mistAlpha,1)),t.setAttribute("aSeed",new We(this.mistSeed,1)),this.mistMat=new Ft({vertexShader:jy,fragmentShader:$y,uniforms:{uSunDir:{value:this.sunDir},uSunColor:{value:new C(1,.96,.88)},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:hi}),this.mistPoints=new Rr(t,this.mistMat),this.mistPoints.frustumCulled=!1,this.mistPoints.renderOrder=13,this.group.add(this.mistPoints),this.puddleEvapAccum=0}setSunDirection(e,t=[1,.96,.88]){this.sunDir.copy(e).normalize(),this.jetMat.uniforms.uSunDir.value.copy(this.sunDir),this.mistMat.uniforms.uSunDir.value.copy(this.sunDir),this.mistMat.uniforms.uSunColor.value.set(t[0],t[1],t[2])}_initSlipwayWetness(){this.puddleCanvas=document.createElement("canvas"),this.puddleCanvas.width=256,this.puddleCanvas.height=256,this.puddleCtx=this.puddleCanvas.getContext("2d"),this.puddleCtx.fillStyle="#000000",this.puddleCtx.fillRect(0,0,256,256);const t=this.puddleCtx.createRadialGradient(256*.5,256*.5,6,256*.5,256*.5,256*.22);t.addColorStop(0,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),this.puddleCtx.fillStyle=t,this.puddleCtx.fillRect(0,0,256,256),this.puddleTexture=new xr(this.puddleCanvas),this.puddleTexture.wrapS=bn,this.puddleTexture.wrapT=bn,this.puddleTexture.needsUpdate=!0,this.maxRipples=28,this.ripples=[],this.rippleGroup=new vt;const n=new Lc(.75,1,28);n.rotateX(-Math.PI/2);for(let i=0;i<this.maxRipples;i++){const s=new Un({color:15136767,transparent:!0,opacity:0,depthWrite:!1,blending:ml}),o=new ne(n,s);o.visible=!1,o.position.y=.015,this.rippleGroup.add(o),this.ripples.push({mesh:o,age:0,life:0,maxR:.35})}this.rippleCursor=0,this.group.add(this.rippleGroup)}addSlipwayWetness(e,t,n=.75,i=.08){const s=this.puddleCanvas.width,o=(e+10)/20,a=(t+10)/20;if(o<0||o>1||a<0||a>1)return;const l=o*s,c=a*s,h=Math.max(3,n/20*s),u=this.puddleCtx.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(255,255,255,${i})`),u.addColorStop(1,"rgba(255,255,255,0)"),this.puddleCtx.fillStyle=u,this.puddleCtx.beginPath(),this.puddleCtx.arc(l,c,h,0,Math.PI*2),this.puddleCtx.fill(),this.puddleTexture.needsUpdate=!0}spawnRipple(e,t,n=.36){if(Math.abs(e)>9.5||Math.abs(t)>9.5)return;const i=this.ripples[this.rippleCursor%this.maxRipples];this.rippleCursor++,i.age=0,i.life=.55+Math.random()*.35,i.maxR=n,i.mesh.position.set(e,.014,t),i.mesh.scale.setScalar(.04),i.mesh.visible=!0}_spawnDroplet(e,t,n,i,s,o,a,l){const c=this.dropCursor%this.dropCount;this.dropCursor++;const h=c*3;this.dropPos[h]=e.x,this.dropPos[h+1]=e.y,this.dropPos[h+2]=e.z,this.dropVel[h]=t.x,this.dropVel[h+1]=t.y,this.dropVel[h+2]=t.z,this.dropAge[c]=0,this.dropLife[c]=i,this.dropSize[c]=n,this.dropAlpha[c]=.9,this.dropKind[c]=s,this.dropColor[h]=o,this.dropColor[h+1]=a,this.dropColor[h+2]=l}_spawnMist(e,t,n,i){const s=this.mistCursor%this.mistCount;this.mistCursor++;const o=s*3;this.mistPos[o]=e.x,this.mistPos[o+1]=e.y,this.mistPos[o+2]=e.z,this.mistVel[o]=t.x,this.mistVel[o+1]=t.y,this.mistVel[o+2]=t.z,this.mistAge[s]=0,this.mistLife[s]=i,this.mistBaseSize[s]=n,this.mistSize[s]=n*.45,this.mistAlpha[s]=0}update(e,t,n){const{isSpraying:i,nozzlePos:s,sprayDir:o,fanRight:a,fanUp:l,hit:c,nozzle:h,washer:u,maxRange:d,strippingDirt:f}=n;this.jetMat.uniforms.uTime.value=t,this.impactMat.uniforms.uTime.value=t,this.mistMat.uniforms.uTime.value=t;const g=i?1:0;this.sprayOpacity+=(g-this.sprayOpacity)*Math.min(1,e*22),this.jetMat.uniforms.uOpacity.value=this.sprayOpacity,this.jetMat.uniforms.uIsSoap.value=h.isSoap?1:0,this.jetMat.uniforms.uPsiFactor.value=u.psi/2500,this.impactMat.uniforms.uIsSoap.value=h.isSoap?1:0,h.isTurbo&&i&&(this.turboAngle+=e*34);const x=!!(c&&c.distance<=d);if(this.jetMat.uniforms.uHitContact.value=x?1:0,this.sprayOpacity>.01){this.jetMesh.visible=!0;const T=x?Math.max(.18,c.distance):d*.92,b=this.jetGeo.attributes.position,A=this.jetGeo.attributes.normal,S=b.array,M=A.array,E=this.jetSegLen,I=this.jetSegWid,D=(E+1)*(I+1),L=h.isTurbo?h.fanHalfAngle*.58:0,N=Zy.copy(o);h.isTurbo&&N.addScaledVector(a,Math.cos(this.turboAngle)*L).addScaledVector(l,Math.sin(this.turboAngle)*L).normalize();const F=h.isTurbo?.028:h.fanHalfAngle,G=h.isTurbo?.028:Math.max(h.fanThickness*.65,.018);for(let V=0;V<2;V++){const Z=V*D,te=V===0?a:l,de=V===0?l:a,Me=V===0?F:G;for(let Ce=0;Ce<=E;Ce++){const Y=Ce/E,Q=Y*T,me=x?Y*Y*.015*T:Y*Y*.14*T,se=.008+Q*Me*(1+(x&&Y>.88?(Y-.88)*3.8:0)),Te=s.x+N.x*Q,Pe=s.y+N.y*Q-me,Ne=s.z+N.z*Q;for(let Qe=0;Qe<=I;Qe++){const Fe=Qe/I*2-1,lt=(Z+Ce*(I+1)+Qe)*3;S[lt]=Te+te.x*Fe*se,S[lt+1]=Pe+te.y*Fe*se,S[lt+2]=Ne+te.z*Fe*se,M[lt]=de.x,M[lt+1]=de.y,M[lt+2]=de.z}}}b.needsUpdate=!0,A.needsUpdate=!0}else this.jetMesh.visible=!1;if(i&&x){const T=c.worldNormal,b=Math.max(.14,c.distance*(h.isTurbo?.11:h.fanHalfAngle)*2.3);this.impactMesh.visible=!0,this.impactMesh.position.copy(c.point).addScaledVector(T,.016),zu.setFromUnitVectors(eM,T),this.impactMesh.quaternion.copy(zu),this.impactMesh.scale.set(b*1.15,Math.max(.14,b*(h.isTurbo?1.15:.58)),1),this.impactMat.uniforms.uOpacity.value=this.sprayOpacity*.85,Ou.copy(o).reflect(T).normalize();const A=Jy.crossVectors(T,a);A.lengthSq()<.01&&A.crossVectors(T,l),A.normalize();const S=Qy.crossVectors(T,A).normalize(),M=Math.sqrt(u.psi/1800),E=Math.floor((24+18*M)*Math.min(e*60,1.8)),I=h.isSoap;for(let L=0;L<E;L++){const N=(Math.random()-.5)*b*.72;fn.copy(c.point).addScaledVector(T,.025).addScaledVector(a,N*.65);const F=Math.random()*Math.PI*2,G=(1.6+Math.random()*4.4)*M,V=.28+Math.random()*.62,Z=.65+Math.random()*.95;pn.set(0,0,0).addScaledVector(Ou,G*.45).addScaledVector(T,G*V*.55).addScaledVector(A,Math.cos(F)*G*Z*.75).addScaledVector(S,Math.sin(F)*G*Z*.75),pn.y+=.55+Math.random()*.9;const te=I?1:0,de=I?.045+Math.random()*.06:.024+Math.random()*.042,Me=.28+Math.random()*.55,Ce=!I&&f&&Math.random()<.55;this._spawnDroplet(fn,pn,de,Me,te,I?.93:Ce?.52:.78,I?.96:Ce?.58:.92,I?1:Ce?.44:1)}if(f&&!I){const L=Math.floor(8*Math.min(e*60,1.5)),N=c.point.y<=(n.waterlineY??1.4)+.28&&n.canPopBarnacles;for(let F=0;F<L;F++){const G=Math.random()*Math.PI*2,V=(1.2+Math.random()*3.1)*M;if(fn.copy(c.point).addScaledVector(T,.02),pn.set(0,0,0).addScaledVector(T,V*.45).addScaledVector(A,Math.cos(G)*V*.85).addScaledVector(S,Math.sin(G)*V*.85),pn.y+=.4+Math.random()*.7,N&&Math.random()<.34)this._spawnDroplet(fn,pn,.036+Math.random()*.032,.5+Math.random()*.55,3,.82,.79,.7);else{const Z=Math.random()>.45;this._spawnDroplet(fn,pn,.028+Math.random()*.038,.35+Math.random()*.55,2,Z?.14:.26,Z?.26:.22,Z?.1:.14)}}}const D=Math.max(1,Math.floor(3.5*h.mistAmount*Math.min(e*60,1.5)));for(let L=0;L<D;L++)fn.copy(c.point).addScaledVector(T,.08+Math.random()*.12).addScaledVector(a,(Math.random()-.5)*b*.55),pn.set(T.x*(.4+Math.random()*.7)+.35,.35+Math.random()*.65,T.z*(.4+Math.random()*.7)+(Math.random()-.5)*.4),this._spawnMist(fn,pn,.55+Math.random()*.75*h.mistAmount,.55+Math.random()*.75);if(c.object&&c.object.userData&&c.object.userData.washSurface){const L=(u.gpm||1.8)*63.09,N=st.clamp(T.y,0,1),F=.2+.36*N,G=L*F*e,V=12+18*N,Z=135+95*N;this._depositSurfaceWater(c.point.x,c.point.y,c.point.z,G,V,Z)}this.addSlipwayWetness(c.point.x,c.point.z,.65+b*.5,.055),this.rippleEmitTimer+=e,this.rippleEmitTimer>.065&&(this.rippleEmitTimer=0,this.spawnRipple(c.point.x+(Math.random()-.5)*1.1,c.point.z+(Math.random()-.5)*1.1,.22+Math.random()*.28))}else if(this.impactMesh.visible=!1,i){const T=d*(.55+Math.random()*.35);fn.copy(s).addScaledVector(o,T),fn.y-=.12*T,pn.copy(o).multiplyScalar(3.5).add(new C((Math.random()-.5)*1.6,-.4,(Math.random()-.5)*1.6)),this._spawnDroplet(fn,pn,.032,.55,h.isSoap?1:0,.82,.94,1),this._spawnMist(fn,new C(.55,.2,.15),.75,.65)}this._stepSurfaceRunoff(e,n.dripBounds);const m=-9.81,p=Math.exp(-1.5*e);let v=0;for(let T=0;T<this.dropCount;T++){const b=this.dropLife[T];if(b<=0)continue;const A=this.dropAge[T]+e;if(A>=b){this.dropLife[T]=0,this.dropAlpha[T]=0;continue}v++,this.dropAge[T]=A;const S=T*3;this.dropVel[S]*=p,this.dropVel[S+1]=this.dropVel[S+1]*p+m*e,this.dropVel[S+2]*=p,this.dropPos[S]+=this.dropVel[S]*e,this.dropPos[S+1]+=this.dropVel[S+1]*e,this.dropPos[S+2]+=this.dropVel[S+2]*e,this.dropPos[S+1]<=.02&&(this.dropPos[S+1]=.02,Math.abs(this.dropVel[S+1])>1.4&&Math.random()<.06&&(this.spawnRipple(this.dropPos[S],this.dropPos[S+2],.18+Math.random()*.16),this.addSlipwayWetness(this.dropPos[S],this.dropPos[S+2],.35,.025)),this.dropVel[S+1]*=-.18,this.dropVel[S]*=.45,this.dropVel[S+2]*=.45);const M=A/b;this.dropAlpha[T]=(1-M*M)*.9}const y=v>0||(this.activeDroplets||0)>0;this.dropletPoints.visible=v>0,y&&(this.dropletPoints.geometry.attributes.position.needsUpdate=!0,this.dropletPoints.geometry.attributes.aSize.needsUpdate=!0,this.dropletPoints.geometry.attributes.aAlpha.needsUpdate=!0,this.dropletPoints.geometry.attributes.aColor.needsUpdate=!0,this.dropletPoints.geometry.attributes.aKind.needsUpdate=!0);let _=0;for(let T=0;T<this.mistCount;T++){const b=this.mistLife[T];if(b<=0)continue;const A=this.mistAge[T]+e;if(A>=b){this.mistLife[T]=0,this.mistAlpha[T]=0;continue}_++,this.mistAge[T]=A;const S=T*3;this.mistPos[S]+=this.mistVel[S]*e,this.mistPos[S+1]+=this.mistVel[S+1]*e,this.mistPos[S+2]+=this.mistVel[S+2]*e,this.mistVel[S]*=Math.pow(.97,e*60),this.mistVel[S+1]*=Math.pow(.96,e*60),this.mistVel[S+2]*=Math.pow(.97,e*60);const M=A/b,E=Math.min(1,M*4.5),I=1-M;this.mistAlpha[T]=E*I*I*.34,this.mistSize[T]=this.mistBaseSize[T]*(.45+M*1.65)}const w=_>0||(this.activeMist||0)>0;this.activeDroplets=v,this.activeMist=_,this.mistPoints.visible=_>0,w&&(this.mistPoints.geometry.attributes.position.needsUpdate=!0,this.mistPoints.geometry.attributes.aSize.needsUpdate=!0,this.mistPoints.geometry.attributes.aAlpha.needsUpdate=!0);for(let T=0;T<this.maxRipples;T++){const b=this.ripples[T];if(!b.mesh.visible)continue;if(b.age+=e,b.age>=b.life){b.mesh.visible=!1;continue}const A=b.age/b.life,S=1-Math.pow(1-A,2.2);b.mesh.scale.setScalar(.04+S*b.maxR),b.mesh.material.opacity=(1-A)*.36}}_depositSurfaceWater(e,t,n,i,s,o){if(i<=0)return;let a=null,l=.55*.55;for(let c=0;c<this.wetZones.length;c++){const h=this.wetZones[c],u=h.x-e,d=h.z-n,f=u*u+d*d;f<l&&(l=f,a=h)}if(a)a.volumeMl=Math.min(o,a.volumeMl+i),a.capillaryMl=a.capillaryMl*.85+s*.15,a.x=a.x*.85+e*.15,a.z=a.z*.85+n*.15,a.topY=Math.max(a.topY,t);else{if(this.wetZones.length>=28){let c=0;for(let h=1;h<this.wetZones.length;h++)this.wetZones[h].volumeMl<this.wetZones[c].volumeMl&&(c=h);this.wetZones.splice(c,1)}this.wetZones.push({x:e,z:n,topY:t,volumeMl:Math.min(o,i),capillaryMl:s,dripAccum:0})}}_stepSurfaceRunoff(e,t){let n=0,i=0;for(let s=this.wetZones.length-1;s>=0;s--){const o=this.wetZones[s],a=Math.max(0,o.volumeMl-o.capillaryMl),l=a>.08?.44*Math.pow(a,1.16):0,c=1.65,h=Math.min(a,l*e);if(o.volumeMl=Math.max(0,o.volumeMl-h-c*e),n+=o.volumeMl,i+=l,h>0&&t){o.dripAccum+=h/4.8;let u=0;for(;o.dripAccum>=1&&u<3;){o.dripAccum-=1,u++;const d=st.clamp(o.x+(Math.random()-.5)*.24,t.minX,t.maxX),f=st.clamp(o.z+(Math.random()-.5)*.24,t.minZ,t.maxZ),g=Math.min(o.topY,t.y+Math.random()*.28);fn.set(d,g,f),pn.set((Math.random()-.5)*.1,-.22-Math.random()*.25,(Math.random()-.5)*.1);const x=.032+Math.min(.016,a*25e-5);this._spawnDroplet(fn,pn,x,.9,0,.84,.95,1)}}o.volumeMl<=.05&&this.wetZones.splice(s,1)}if(this.totalSurfaceMl=n,this.totalRunoffMlPerSec=i,this.puddleEvapAccum+=e,this.puddleEvapAccum>=.45){this.puddleEvapAccum=0;const s=this.puddleCanvas.width;this.puddleCtx.fillStyle="rgba(0, 0, 0, 0.014)",this.puddleCtx.fillRect(0,0,s,s),this.puddleTexture.needsUpdate=!0}}resetSlipwayWetness(){this.wetZones.length=0,this.totalSurfaceMl=0,this.totalRunoffMlPerSec=0;const e=this.puddleCanvas.width;this.puddleCtx.fillStyle="#000000",this.puddleCtx.fillRect(0,0,e,e);const t=this.puddleCtx.createRadialGradient(e*.5,e*.5,6,e*.5,e*.5,e*.2);t.addColorStop(0,"rgba(255,255,255,0.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),this.puddleCtx.fillStyle=t,this.puddleCtx.fillRect(0,0,e,e),this.puddleTexture.needsUpdate=!0}}const Zy=new C,Jy=new C,Qy=new C,Ou=new C,fn=new C,pn=new C,zu=new Vt,eM=new C(0,0,1);class tM extends bm{constructor(e){super(e),this.type=li}parse(e){const o=function(A,S){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},u=function(A,S,M){S=S||1024;let I=A.pos,D=-1,L=0,N="",F=String.fromCharCode.apply(null,new Uint16Array(A.subarray(I,I+128)));for(;0>(D=F.indexOf(`
`))&&L<S&&I<A.byteLength;)N+=F,L+=F.length,I+=128,F+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(I,I+128)));return-1<D?(A.pos+=L+D+1,N+F.slice(0,D)):!1},d=function(A){const S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let N,F;for((A.pos>=A.byteLength||!(N=u(A)))&&o(1,"no header found"),(F=N.match(S))||o(3,"bad initial token"),L.valid|=1,L.programtype=F[1],L.string+=N+`
`;N=u(A),N!==!1;){if(L.string+=N+`
`,N.charAt(0)==="#"){L.comments+=N+`
`;continue}if((F=N.match(M))&&(L.gamma=parseFloat(F[1])),(F=N.match(E))&&(L.exposure=parseFloat(F[1])),(F=N.match(I))&&(L.valid|=2,L.format=F[1]),(F=N.match(D))&&(L.valid|=4,L.height=parseInt(F[1],10),L.width=parseInt(F[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(A,S,M){const E=S;if(E<8||E>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);E!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");const I=new Uint8Array(4*S*M);I.length||o(4,"unable to allocate buffer space");let D=0,L=0;const N=4*E,F=new Uint8Array(4),G=new Uint8Array(N);let V=M;for(;V>0&&L<A.byteLength;){L+4>A.byteLength&&o(1),F[0]=A[L++],F[1]=A[L++],F[2]=A[L++],F[3]=A[L++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=E)&&o(3,"bad rgbe scanline format");let Z=0,te;for(;Z<N&&L<A.byteLength;){te=A[L++];const Me=te>128;if(Me&&(te-=128),(te===0||Z+te>N)&&o(3,"bad scanline data"),Me){const Ce=A[L++];for(let Y=0;Y<te;Y++)G[Z++]=Ce}else G.set(A.subarray(L,L+te),Z),Z+=te,L+=te}const de=E;for(let Me=0;Me<de;Me++){let Ce=0;I[D]=G[Me+Ce],Ce+=E,I[D+1]=G[Me+Ce],Ce+=E,I[D+2]=G[Me+Ce],Ce+=E,I[D+3]=G[Me+Ce],D+=4}V--}return I},g=function(A,S,M,E){const I=A[S+3],D=Math.pow(2,I-128)/255;M[E+0]=A[S+0]*D,M[E+1]=A[S+1]*D,M[E+2]=A[S+2]*D,M[E+3]=1},x=function(A,S,M,E){const I=A[S+3],D=Math.pow(2,I-128)/255;M[E+0]=qr.toHalfFloat(Math.min(A[S+0]*D,65504)),M[E+1]=qr.toHalfFloat(Math.min(A[S+1]*D,65504)),M[E+2]=qr.toHalfFloat(Math.min(A[S+2]*D,65504)),M[E+3]=qr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=d(m),v=p.width,y=p.height,_=f(m.subarray(m.pos),v,y);let w,T,b;switch(this.type){case $t:b=_.length/4;const A=new Float32Array(b*4);for(let M=0;M<b;M++)g(_,M*4,A,M*4);w=A,T=$t;break;case li:b=_.length/4;const S=new Uint16Array(b*4);for(let M=0;M<b;M++)x(_,M*4,S,M*4);w=S,T=li;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(o,a){switch(o.type){case $t:case li:o.colorSpace=Gt,o.minFilter=wt,o.magFilter=wt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,i)}}function ku(r,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Jl||e===dd){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Jl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class nM extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new aM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new MM(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Sr.extractUrlBase(e);o=Sr.resolveURL(c,this.path)}else o=Sr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Pr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wd){try{o[Ge.KHR_BINARY_GLTF]=new SM(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new NM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:o[u]=new rM;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new bM(s,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[u]=new wM;break;case Ge.KHR_MESH_QUANTIZATION:o[u]=new TM;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function iM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class sM{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ud(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Em(h),c.distance=u;break;case"spot":c=new Ld(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class rM{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Un}extendParams(e,t,n){const i=[];e.color=new Se(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(i)}}class oM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class aM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(s)}}class lM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class cM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class hM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class uM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class dM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],Gt),Promise.all(s)}}class fM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class pM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(s)}}class mM{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class gM{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class _M{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class vM{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xM{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class yM{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class MM{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const x=new xe,m=new C,p=new Vt,v=new C(1,1,1),y=new Hn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,p,v));for(const _ in l)if(_==="_COLOR_0"){const w=l[_];y.instanceColor=new ec(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ut.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Wd="glTF",fr=12,Vu={JSON:1313821514,BIN:5130562};class SM{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,fr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-fr,s=new DataView(e,fr);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Vu.JSON){const c=new Uint8Array(e,fr+o,a);this.content=n.decode(c)}else if(l===Vu.BIN){const c=fr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class bM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=fc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=fc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ns[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,Gt,d)})})}}class wM{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class TM{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class Xd extends Ur{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,v=1-m,y=p-d+u;for(let _=0;_!==a;_++){const w=o[x+_+a],T=o[x+_+l]*h,b=o[g+_+a],A=o[g+_]*h;s[_]=v*w+y*T+m*b+p*A}return s}}const AM=new Vt;class EM extends Xd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return AM.fromArray(s).normalize().toArray(s),s}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hu={9728:on,9729:wt,9984:nd,9985:Bo,9986:mr,9987:Xn},Gu={33071:bn,33648:Xo,10497:jt},al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CM={CUBICSPLINE:void 0,LINEAR:Er,STEP:Ar},ll={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new He({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),r.DefaultMaterial}function ji(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function IM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function DM(r){let e;const t=r.extensions&&r.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cl(t.attributes):e=r.indices+":"+cl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+cl(r.targets[n]);return e}function cl(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function pc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function LM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const UM=new xe;class NM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Uc(this.options.manager):this.textureLoader=new Rm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ji(s,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Sr.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=al[i.type],a=Ns[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new We(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=al[i.type],c=Ns[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(v);y||(x=new c(a,p*f,i.count*f/h),y=new Lp(x,f/h),t.cache.add(v,y)),m=new Tc(y,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new We(x,l,g);if(i.sparse!==void 0){const p=al.SCALAR,v=Ns[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new v(o[1],y,i.sparse.count*p),T=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new We(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,A=w.length;b<A;b++){const S=w[b];if(m.setX(S,T[b*l]),l>=2&&m.setY(S,T[b*l+1]),l>=3&&m.setZ(S,T[b*l+2]),l>=4&&m.setW(S,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Hu[d.magFilter]||wt,h.minFilter=Hu[d.minFilter]||Xn,h.wrapS=Gu[d.wrapS]||jt,h.wrapT=Gu[d.wrapT]||jt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const m=new It(x);m.needsUpdate=!0,d(m)}),t.load(Sr.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||LM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ad,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Td,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return He}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){const u=i[Ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Gt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=sn);const h=s.alphaMode||ll.OPAQUE;if(h===ll.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ll.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Un&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new re(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Un&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Un){const u=s.emissiveFactor;a.emissive=new Se().setRGB(u[0],u[1],u[2],Gt)}return s.emissiveTexture!==void 0&&o!==Un&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,gt)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),si(u,s),t.associations.set(u,{materials:e}),s.extensions&&ji(i,u,s),u})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Wu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=DM(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Wu(new ft,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?RM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],m=o[f];let p;const v=c[f];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Np(x,v):new ne(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Sn.TRIANGLE_STRIP?p.geometry=ku(p.geometry,dd):m.mode===Sn.TRIANGLE_FAN&&(p.geometry=ku(p.geometry,Jl));else if(m.mode===Sn.LINES)p=new Ec(x,v);else if(m.mode===Sn.LINE_STRIP)p=new Lr(x,v);else if(m.mode===Sn.LINE_LOOP)p=new Cc(x,v);else if(m.mode===Sn.POINTS)p=new Rr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IM(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),si(p,s),m.extensions&&ji(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&ji(i,u[0],s),u[0];const d=new vt;s.extensions&&ji(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(st.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Nr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new xe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ac(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=d.length;v<y;v++){const _=d[v],w=f[v],T=g[v],b=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,w,T,b,A);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new gm(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,UM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new wd:c.length>1?h=new vt:c.length===1?h=c[0]:h=new ut,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),si(h,s),s.extensions&&ji(n,h,s),s.matrix!==void 0){const u=new xe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new vt;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&ji(t,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof qn||d instanceof It)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,l=[];bi[s.path]===bi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(bi[s.path]){case bi.weights:c=Gs;break;case bi.rotation:c=Ws;break;case bi.position:case bi.scale:c=Xs;break;default:switch(n.itemSize){case 1:c=Gs;break;case 2:case 3:default:c=Xs;break}break}const h=i.interpolation!==void 0?CM[i.interpolation]:Er,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+bi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=pc(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ws?EM:Xd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function FM(r,e,t){const n=e.attributes,i=new Ve;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=pc(Ns[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new C,l=new C;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=pc(Ns[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Ht;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Wu(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=fc[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),si(r,e),FM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?PM(r,e.targets,t):r})}const hl=new WeakMap;class BM extends Li{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const s=new Pr(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,gt,n).catch(n)}decodeDracoFile(e,t,n,i,s=Gt,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(hl.has(e)){const l=hl.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const s=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(s,o).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[s]={resolve:c,reject:h},i.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&s&&this._releaseTask(i,s)}),hl.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new ft;e.index&&t.setIndex(new We(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],s=i.name,o=i.array,a=i.itemSize,l=new We(o,a);s==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==gt)return;const n=new Se;for(let i=0,s=e.count;i<s;i++)n.fromBufferAttribute(e,i),Xe.toWorkingColorSpace(n,gt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Pr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,s)=>{n.load(e,i,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const s=OM.toString(),o=["/* draco decoder */",i,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(s){const o=s.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,s){return i._taskLoad>s._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function OM(){let r,e;onmessage=function(o){const a=o.data;switch(a.type){case"init":r=a.decoderConfig,e=new Promise(function(h){r.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(r)});break;case"decode":const l=a.buffer,c=a.taskConfig;e.then(h=>{const u=h.draco,d=new u.Decoder;try{const f=t(u,d,new Int8Array(l),c),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function t(o,a,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,f;const g=a.GetEncodedGeometryType(l);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const x={index:null,attributes:[]};for(const m in h){const p=self[u[m]];let v,y;if(c.useUniqueIDs)y=h[m],v=a.GetAttributeByUniqueId(d,y);else{if(y=a.GetAttributeId(d,o[h[m]]),y===-1)continue;v=a.GetAttribute(d,y)}const _=i(o,a,d,m,p,v);m==="color"&&(_.vertexColorSpace=c.vertexColorSpace),x.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(x.index=n(o,a,d)),o.destroy(d),x}function n(o,a,l){const h=l.num_faces()*3,u=h*4,d=o._malloc(u);a.GetTrianglesUInt32Array(l,u,d);const f=new Uint32Array(o.HEAPF32.buffer,d,h).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,h,u){const d=u.num_components(),g=l.num_points()*d,x=g*h.BYTES_PER_ELEMENT,m=s(o,h),p=o._malloc(x);a.GetAttributeDataArrayForAllPoints(l,u,m,x,p);const v=new h(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:c,array:v,itemSize:d}}function s(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}let As=null;function zM(){return As||(As=new BM,As.setDecoderPath("./draco/"),As.setDecoderConfig({type:"wasm"}),As.preload()),As}function qd(){const r=new nM;return r.setDRACOLoader(zM()),r}const kM=`
uniform float uTime;
varying vec3 vWorldPos;
varying vec3 vWaveNormal;

vec3 gerstner(vec2 pos, float steep, float wl, vec2 dir, float speed, inout vec3 tangent, inout vec3 binormal) {
  float k = 6.2831853 / wl;
  float c = sqrt(9.8 / k) * speed;
  vec2 d = normalize(dir);
  float f = k * (dot(d, pos) - c * uTime);
  float a = steep / k;

  tangent += vec3(
    -d.x * d.x * (steep * sin(f)),
     d.x * (steep * cos(f)),
    -d.x * d.y * (steep * sin(f))
  );
  binormal += vec3(
    -d.x * d.y * (steep * sin(f)),
     d.y * (steep * cos(f)),
    -d.y * d.y * (steep * sin(f))
  );
  return vec3(d.x * (a * cos(f)), a * sin(f), d.y * (a * cos(f)));
}

void main() {
  vec4 wp0 = modelMatrix * vec4(position, 1.0);
  vec3 t = vec3(1.0, 0.0, 0.0);
  vec3 b = vec3(0.0, 0.0, 1.0);
  vec3 disp = vec3(0.0);

  disp += gerstner(wp0.xz, 0.085, 9.5,  vec2(0.8, 0.5), 0.72, t, b);
  disp += gerstner(wp0.xz, 0.065, 5.2,  vec2(-0.4, 0.9), 0.85, t, b);
  disp += gerstner(wp0.xz, 0.045, 2.7,  vec2(0.3, -0.95), 0.95, t, b);
  disp += gerstner(wp0.xz, 0.030, 1.4, vec2(-0.85, -0.35), 1.05, t, b);

  vec3 wp = wp0.xyz + disp;
  vWorldPos = wp;
  vWaveNormal = normalize(cross(b, t));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,VM=`
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyReflect;
uniform vec3 uDeepWater;
uniform vec3 uShallowTeal;
uniform vec3 uFogColor;
varying vec3 vWorldPos;
varying vec3 vWaveNormal;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float sdBox2(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

void main() {
  vec2 p = vWorldPos.xz;
  float r1 = noise2(p * 1.6 + vec2(uTime * 0.45, uTime * 0.25));
  float r2 = noise2(p * 3.8 - vec2(uTime * 0.35, -uTime * 0.52));
  vec3 N = normalize(vWaveNormal + vec3((r1 - 0.5) * 0.14, 0.0, (r2 - 0.5) * 0.14));

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec3 H = normalize(L + V);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.2);

  // Distance to main pier, boat ramp, and wooden finger pier for accurate shoreline foam & teal shallows
  float dMain = sdBox2(p, vec2(10.3, 10.3));
  float dRamp = sdBox2(p - vec2(0.0, -14.2), vec2(5.1, 4.4));
  float dFinger = sdBox2(p - vec2(-6.5, -14.4), vec2(1.35, 4.6));
  float distToPier = min(dMain, min(dRamp, dFinger));

  float shallowFactor = 1.0 - smoothstep(0.0, 14.0, max(0.0, distToPier));
  vec3 waterCol = mix(uDeepWater, uShallowTeal, shallowFactor * 0.78);
  waterCol = mix(waterCol, uSkyReflect, clamp(0.14 + fresnel * 0.78, 0.0, 0.9));

  float spec = pow(max(dot(N, H), 0.0), 220.0) * 2.6 + pow(max(dot(N, H), 0.0), 28.0) * 0.22;
  waterCol += uSunColor * spec;

  float shoreWave = sin(distToPier * 3.6 - uTime * 2.5 + r1 * 3.2) * 0.5 + 0.5;
  float foam = (1.0 - smoothstep(-0.3, 2.0, distToPier)) * smoothstep(0.36, 0.86, shoreWave * r2 + 0.36);
  vec3 foamTint = mix(vec3(0.92, 0.96, 0.99), uSunColor, 0.22);
  waterCol = mix(waterCol, foamTint, clamp(foam * 0.84, 0.0, 0.9));

  float dist = length(cameraPosition.xz - vWorldPos.xz);
  float fog = smoothstep(55.0, 175.0, dist);
  waterCol = mix(waterCol, uFogColor, fog);

  gl_FragColor = vec4(waterCol, 1.0);
}
`,Rs={midday:{id:"midday",label:"Midday Pier",hdri:"./assets/hdr/bell_park_pier_1k.hdr",sunDir:[.58,.64,.5],sunColor:16774628,sunIntensity:2.65,hemiSky:11195637,hemiGround:3820114,hemiIntensity:.72,envIntensity:.92,bgIntensity:.95,fogColor:12900584,fogDensity:.004,oceanDeep:[.015,.09,.14],oceanShallow:[.04,.22,.27],oceanSky:[.56,.76,.92],oceanSun:[1,.96,.86],floodlights:0},sunset:{id:"sunset",label:"Golden Sunset",hdri:"./assets/hdr/alkantstrand_sunset_1k.hdr",sunDir:[-.74,.24,-.62],sunColor:16754260,sunIntensity:2.85,hemiSky:16233079,hemiGround:2892850,hemiIntensity:.62,envIntensity:.95,bgIntensity:.96,fogColor:14261876,fogDensity:.0046,oceanDeep:[.03,.06,.11],oceanShallow:[.09,.16,.19],oceanSky:[.85,.56,.38],oceanSun:[1,.68,.35],floodlights:.25},overcast:{id:"overcast",label:"Marine Mist",hdri:"./assets/hdr/bell_park_pier_1k.hdr",sunDir:[.25,.82,.48],sunColor:14411762,sunIntensity:1.35,hemiSky:13358561,hemiGround:4674921,hemiIntensity:1.05,envIntensity:.72,bgIntensity:.68,fogColor:11715279,fogDensity:.008,oceanDeep:[.04,.09,.12],oceanShallow:[.08,.16,.18],oceanSky:[.64,.71,.77],oceanSun:[.88,.92,.96],floodlights:.15},night:{id:"night",label:"Night Floodlights",hdri:"./assets/hdr/alkantstrand_sunset_1k.hdr",sunDir:[-.35,.52,-.78],sunColor:8037080,sunIntensity:.42,hemiSky:1977930,hemiGround:659482,hemiIntensity:.45,envIntensity:.2,bgIntensity:.12,fogColor:726310,fogDensity:.0066,oceanDeep:[.006,.018,.036],oceanShallow:[.012,.04,.065],oceanSky:[.12,.2,.34],oceanSun:[.55,.72,1],floodlights:1}};function HM(){const t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),i=document.createElement("canvas");i.width=256,i.height=512;const s=i.getContext("2d"),o=document.createElement("canvas");o.width=256,o.height=512;const a=o.getContext("2d");n.fillStyle="#5c6670",n.fillRect(0,0,256,512),s.fillStyle="#dcdcdc",s.fillRect(0,0,256,512),a.fillStyle="#707070",a.fillRect(0,0,256,512);for(let f=0;f<1400;f++){const g=Math.random()*256,x=Math.random()*512,m=1+Math.random()*4,p=74+Math.floor(Math.random()*38);n.fillStyle=`rgb(${p},${p+5},${p+10})`,n.fillRect(g,x,m,m)}n.fillStyle="rgba(112, 66, 36, 0.18)";for(let f=0;f<16;f++)n.fillRect(Math.random()*256,Math.random()*512,14+Math.random()*26,4+Math.random()*14);n.fillStyle="#78828c",n.fillRect(0,0,20,512),n.fillRect(236,0,20,512),s.fillStyle="#ffffff",s.fillRect(0,0,20,512),s.fillRect(236,0,20,512),n.fillStyle="#68737e",n.fillRect(256*.5-10,0,20,512),s.fillStyle="#f0f0f0",s.fillRect(256*.5-10,0,20,512);const l=16,c=512/l;for(let f=0;f<l;f++){const g=f*c+6,x=c-12;for(const m of[28,256*.5+16])n.fillStyle="#0c1218",n.fillRect(m,g,84,x),n.fillStyle="#39424b",n.fillRect(m,g+x-2,84,2),s.fillStyle="#0a0a0a",s.fillRect(m,g,84,x),a.fillStyle="#1a1a1a",a.fillRect(m,g,84,x)}for(const f of[12,500])for(const g of[10,246])n.fillStyle="#3a4148",n.beginPath(),n.arc(g,f,4,0,Math.PI*2),n.fill();const h=new xr(t),u=new xr(i),d=new xr(o);for(const f of[h,u,d])f.wrapS=jt,f.wrapT=jt,f.repeat.set(1,14),f.anisotropy=8;return h.colorSpace=gt,{map:h,bumpMap:u,roughnessMap:d}}function GM(){const r=document.createElement("canvas");r.width=128,r.height=128;const e=r.getContext("2d");e.fillStyle="#8b7350",e.fillRect(0,0,128,128);for(let n=-128;n<256;n+=10)e.strokeStyle="rgba(54, 42, 26, 0.55)",e.lineWidth=4,e.beginPath(),e.moveTo(n,0),e.lineTo(n+64,128),e.stroke(),e.strokeStyle="rgba(182, 158, 118, 0.35)",e.lineWidth=2,e.beginPath(),e.moveTo(n+4,0),e.lineTo(n+68,128),e.stroke();const t=new xr(r);return t.wrapS=jt,t.wrapT=jt,t.repeat.set(6,2),t.colorSpace=gt,t}class WM{constructor(e,t,n,i){this.scene=e,this.renderer=t,this.waterSystem=n,this.onStaticSceneChanged=i||null,this.sunDirection=new C(.58,.64,.5).normalize(),this.groundMesh=null,this.oceanMat=null,this.hdriCache=new Map,this.floodLights=[],this.floodBulbMats=[],this.gulls=[],this.cullableProps=[],this.pumpOutletWorld=new C(5,.38,4.1),this.activePresetId="midday",this.pmrem=new ic(this.renderer),this.pmrem.compileEquirectangularShader(),this.rgbeLoader=new tM,this.texLoader=new Uc,this._setupLighting(),this._buildDockWoodMaterials(),this._buildSlipwayConcrete(),this._buildHarborOcean(),this._buildPierTimberAndFingerDock(),this._buildDockProps(),this._buildFloodlightTowers(),this._buildSeagulls(),this.setLightingPreset("midday")}_requestShadowRefresh(){this.onStaticSceneChanged&&this.onStaticSceneChanged()}_setupLighting(){this.scene.fog=new bc(12900584,.004),this.scene.background=new Se(10208482);const t=window.innerWidth<=900?1024:2048,n=new Ud(16774628,2.65);n.position.copy(this.sunDirection).multiplyScalar(22),n.castShadow=!0,n.shadow.mapSize.set(t,t),n.shadow.camera.near=2,n.shadow.camera.far=52;const i=12.2;n.shadow.camera.left=-i,n.shadow.camera.right=i,n.shadow.camera.top=i,n.shadow.camera.bottom=-i,n.shadow.bias=-45e-5,n.shadow.normalBias=.018,this.scene.add(n),this.sunLight=n,this.hemiLight=new wm(11195637,3820114,.72),this.scene.add(this.hemiLight)}setLightingPreset(e){const t=Rs[e]||Rs.midday;if(this.activePresetId=t.id,this.sunDirection.set(t.sunDir[0],t.sunDir[1],t.sunDir[2]).normalize(),this.sunLight.position.copy(this.sunDirection).multiplyScalar(22),this.sunLight.color.setHex(t.sunColor),this.sunLight.intensity=t.sunIntensity,this.hemiLight.color.setHex(t.hemiSky),this.hemiLight.groundColor.setHex(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.scene.fog.color.setHex(t.fogColor),this.scene.fog.density=t.fogDensity,this.scene.environmentIntensity=t.envIntensity,this.scene.backgroundIntensity=t.bgIntensity,this.oceanMat){this.oceanMat.uniforms.uSunDir.value.copy(this.sunDirection),this.oceanMat.uniforms.uSunColor.value.set(...t.oceanSun),this.oceanMat.uniforms.uSkyReflect.value.set(...t.oceanSky),this.oceanMat.uniforms.uDeepWater.value.set(...t.oceanDeep),this.oceanMat.uniforms.uShallowTeal.value.set(...t.oceanShallow);const i=new Se(t.fogColor);this.oceanMat.uniforms.uFogColor.value.set(i.r,i.g,i.b)}this.waterSystem&&this.waterSystem.setSunDirection&&this.waterSystem.setSunDirection(this.sunDirection,t.oceanSun);const n=t.floodlights>.04;for(const i of this.floodLights)i.visible=n,i.intensity=t.floodlights*58;for(const i of this.floodBulbMats)i.emissiveIntensity=n?3.4*t.floodlights:.05;this._loadHDRI(t.hdri,t),this._requestShadowRefresh()}_loadHDRI(e,t){const n=this.hdriCache.get(e);if(n){this.scene.environment=n.envTex,this.scene.background=n.rawTex,this.scene.backgroundBlurriness=t.id==="overcast"?.16:.025;return}this._loadingHdris?.has(e)||(this._loadingHdris||(this._loadingHdris=new Set),this._loadingHdris.add(e),this.rgbeLoader.load(e,i=>{this._loadingHdris.delete(e),i.mapping=wr;const s=this.pmrem.fromEquirectangular(i);this.hdriCache.set(e,{rawTex:i,envTex:s.texture}),Rs[this.activePresetId]?.hdri===e&&(this.scene.environment=s.texture,this.scene.background=i,this.scene.backgroundBlurriness=this.activePresetId==="overcast"?.16:.025)},void 0,()=>{this._loadingHdris.delete(e)}))}prewarmHDRIs(){const e=new Set(Object.values(Rs).map(t=>t.hdri));for(const t of e)this.hdriCache.has(t)||this._loadingHdris?.has(t)||(this._loadingHdris||(this._loadingHdris=new Set),this._loadingHdris.add(t),this.rgbeLoader.load(t,n=>{this._loadingHdris.delete(t),n.mapping=wr;const i=this.pmrem.fromEquirectangular(n);this.hdriCache.set(t,{rawTex:n,envTex:i.texture}),Rs[this.activePresetId]?.hdri===t&&(this.scene.environment=i.texture,this.scene.background=n,this.scene.backgroundBlurriness=this.activePresetId==="overcast"?.16:.025)},void 0,()=>{this._loadingHdris.delete(t)}))}_buildDockWoodMaterials(){const e=(s,o)=>{const a=this.texLoader.load("./assets/textures/dock_wood/diff.jpg"),l=this.texLoader.load("./assets/textures/dock_wood/nor_gl.jpg"),c=this.texLoader.load("./assets/textures/dock_wood/arm.jpg");for(const h of[a,l,c])h.wrapS=jt,h.wrapT=jt,h.repeat.set(s,o),h.anisotropy=8;return a.colorSpace=gt,{diff:a,nor:l,arm:c}},t=e(2,2.2);this.pilingMat=new He({map:t.diff,normalMap:t.nor,normalScale:new re(1.15,1.15),roughnessMap:t.arm,aoMap:t.arm,roughness:.92,metalness:.02,color:12100492}),this.pilingMat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWoodWPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
           vec4 wPosPiling = vec4(transformed, 1.0);
           #ifdef USE_INSTANCING
             wPosPiling = instanceMatrix * wPosPiling;
           #endif
           wPosPiling = modelMatrix * wPosPiling;
           vWoodWPos = wPosPiling.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWoodWPos;`).replace("#include <color_fragment>",`#include <color_fragment>
           // Dark water-soaked tidal fouling & green marine moss near harbor waterline
           float tideSoak = smoothstep(-0.05, -0.95, vWoodWPos.y);
           float mossBand = smoothstep(-0.20, -0.82, vWoodWPos.y) * smoothstep(-1.45, -0.92, vWoodWPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.34, tideSoak);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.08, 0.16, 0.07), mossBand * 0.72);
           // Sun-bleached driftwood silvering near piling top
           float sunBleach = smoothstep(1.15, 2.05, vWoodWPos.y);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.54, 0.51, 0.46), sunBleach * 0.34);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
           float tideWetR = smoothstep(-0.05, -0.85, vWoodWPos.y);
           roughnessFactor = mix(roughnessFactor, 0.24, tideWetR * 0.75);`)};const n=e(2.2,4.5);this.deckWoodMat=new He({map:n.diff,normalMap:n.nor,normalScale:new re(1,1),roughnessMap:n.arm,aoMap:n.arm,roughness:.9,metalness:.02,color:12957087});const i=e(5,.5);this.beamWoodMat=new He({map:i.diff,normalMap:i.nor,normalScale:new re(1.05,1.05),roughnessMap:i.arm,aoMap:i.arm,roughness:.92,metalness:.02,color:11114112})}_buildSlipwayConcrete(){const e=this.texLoader.load("./assets/textures/concrete_slab/diff.jpg"),t=this.texLoader.load("./assets/textures/concrete_slab/nor_gl.jpg"),n=this.texLoader.load("./assets/textures/concrete_slab/arm.jpg");for(const g of[e,t,n])g.wrapS=jt,g.wrapT=jt,g.repeat.set(4.5,4.5),g.anisotropy=8;e.colorSpace=gt;const i=new Jt({map:e,normalMap:t,normalScale:new re(.95,.95),roughnessMap:n,aoMap:n,color:14276560,roughness:.9,metalness:0,clearcoat:.01,clearcoatRoughness:.04});i.onBeforeCompile=g=>{g.uniforms.uPuddleMap={value:this.waterSystem.puddleTexture},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSlipWorldPos;
varying vec3 vSlipWorldNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
           vSlipWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
           vSlipWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
           uniform sampler2D uPuddleMap;
           varying vec3 vSlipWorldPos;
           varying vec3 vSlipWorldNorm;
           float cHash21(vec2 p) {
             p = fract(p * vec2(127.1, 311.7));
             p += dot(p, p + 19.19);
             return fract(p.x * p.y);
           }
           float cNoise2(vec2 p) {
             vec2 i = floor(p);
             vec2 f = fract(p);
             f = f * f * (3.0 - 2.0 * f);
             return mix(
               mix(cHash21(i), cHash21(i + vec2(1.0, 0.0)), f.x),
               mix(cHash21(i + vec2(0.0, 1.0)), cHash21(i + vec2(1.0, 1.0)), f.x),
               f.y
             );
           }`).replace("#include <color_fragment>",`#include <color_fragment>
           // 1. Macro world-space anti-tiling weathering variation (zero visible texture repeat!)
           float macro1 = cNoise2(vSlipWorldPos.xz * 0.24 + vec2(4.2, 1.7));
           float macro2 = cNoise2(vSlipWorldPos.xz * 0.72 - vec2(2.1, 6.4));
           float wear = macro1 * 0.65 + macro2 * 0.35;
           diffuseColor.rgb *= mix(0.84, 1.08, wear);
           // Subtle warm oil/rust/salt tonal patches near center wash bay
           float bayStain = exp(-dot(vSlipWorldPos.xz * vec2(0.18, 0.14), vSlipWorldPos.xz * vec2(0.18, 0.14)));
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.84, 0.78), bayStain * 0.42 * macro2);

           float isTopFace = smoothstep(0.65, 0.92, vSlipWorldNorm.y);
           float onMainPad = step(-9.95, vSlipWorldPos.z) * step(vSlipWorldPos.z, 9.95) * step(-9.95, vSlipWorldPos.x) * step(vSlipWorldPos.x, 9.95);

           // 2. Authentic saw-cut poured concrete expansion joints every 4.0 meters
           if (isTopFace > 0.5 && onMainPad > 0.5) {
             vec2 grid = abs(fract((vSlipWorldPos.xz + 2.0) * 0.25) - 0.5) * 4.0;
             float jointDist = min(grid.x, grid.y);
             float jointLine = 1.0 - smoothstep(0.008, 0.028, jointDist);
             diffuseColor.rgb *= mix(1.0, 0.46, jointLine * 0.82);

             // 3. Weathered maritime safety-yellow painted wash-bay perimeter lines (chipped by concrete wear!)
             float ax = abs(vSlipWorldPos.x);
             float az = abs(vSlipWorldPos.z);
             float lineX = (1.0 - smoothstep(0.055, 0.078, abs(ax - 4.75))) * step(az, 5.85);
             float lineZ = (1.0 - smoothstep(0.055, 0.078, abs(az - 5.80))) * step(ax, 4.82);
             // Leave open entrance along launch ramp side at z = -5.80 between x = -2.8..2.8
             if (vSlipWorldPos.z < -5.5 && ax < 2.8) lineZ = 0.0;
             float paintMask = max(lineX, lineZ);
             float chipNoise = cNoise2(vSlipWorldPos.xz * 6.5) * 0.6 + cNoise2(vSlipWorldPos.xz * 19.0) * 0.4;
             float wornPaint = paintMask * smoothstep(0.32, 0.68, chipNoise);
             vec3 safetyYellow = vec3(0.76, 0.58, 0.14);
             diffuseColor.rgb = mix(diffuseColor.rgb, safetyYellow, wornPaint * 0.72);
           }

           // 4. Boat ramp horizontal traction ribs + submerged tidal green algae & salt efflorescence
           if (vSlipWorldPos.z < -9.85 && isTopFace > 0.4) {
             float rib = 0.5 + 0.5 * sin(vSlipWorldPos.z * 28.0);
             diffuseColor.rgb *= mix(0.88, 1.02, rib);
           }
           float tideWet = smoothstep(-0.18, -1.05, vSlipWorldPos.y);
           float algaeBand = smoothstep(-0.32, -0.98, vSlipWorldPos.y) * smoothstep(-1.65, -1.05, vSlipWorldPos.y);
           float saltLine = exp(-pow((vSlipWorldPos.y + 0.28) * 7.0, 2.0)) * (1.0 - isTopFace * 0.7) * macro2;
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.46, tideWet);
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.17, 0.08), algaeBand * 0.68 * (0.55 + 0.45 * macro2));
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.87, 0.85), saltLine * 0.36);

           // 5. Real-time evaporating runoff puddles from power washing
           vec2 pUv = (vSlipWorldPos.xz + 10.0) / 20.0;
           float slipWet = 0.0;
           if (pUv.x >= 0.0 && pUv.x <= 1.0 && pUv.y >= 0.0 && pUv.y <= 1.0 && isTopFace > 0.5) {
             slipWet = texture2D(uPuddleMap, pUv).r;
           }
           float totalWet = clamp(max(slipWet, tideWet * 0.85), 0.0, 1.0);
           diffuseColor.rgb *= mix(1.0, 0.46, smoothstep(0.03, 0.72, slipWet));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
           roughnessFactor = mix(roughnessFactor, 0.045, smoothstep(0.10, 0.75, totalWet));`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
           #ifdef USE_CLEARCOAT
             float puddleMirror = smoothstep(0.18, 0.72, totalWet);
             material.clearcoat = puddleMirror;
             material.clearcoatRoughness = mix(0.25, 0.025, puddleMirror);
           #endif`)};const s=new ht(20,2.8,20),o=new ne(s,i);o.position.set(0,-1.4,0),o.receiveShadow=!0,o.name="slipway_concrete",this.scene.add(o),this.groundMesh=o;const a=-.16,l=new ht(9.8,.65,9.5),c=new ne(l,i);c.rotation.x=a,c.position.set(0,-1.078,-14.64),c.receiveShadow=!0,this.scene.add(c);const h=HM(),u=new He({map:h.map,bumpMap:h.bumpMap,bumpScale:.03,roughnessMap:h.roughnessMap,roughness:.68,metalness:.72}),d=new ne(new ht(.46,.018,12.6),u);d.position.set(0,.004,.2),d.receiveShadow=!0,this.scene.add(d);const f=new He({color:6450035,roughness:.58,metalness:.62});for(const g of[-.245,.245]){const x=new ne(new ht(.035,.022,12.66),f);x.position.set(g,.006,.2),x.receiveShadow=!0,this.scene.add(x)}}_buildHarborOcean(){const e=new di(360,360,64,64);e.rotateX(-Math.PI/2),this.oceanMat=new Ft({vertexShader:kM,fragmentShader:VM,uniforms:{uTime:{value:0},uSunDir:{value:this.sunDirection.clone()},uSunColor:{value:new C(1,.96,.86)},uSkyReflect:{value:new C(.56,.76,.92)},uDeepWater:{value:new C(.015,.09,.14)},uShallowTeal:{value:new C(.04,.22,.27)},uFogColor:{value:new C(.77,.85,.91)}}});const t=new ne(e,this.oceanMat);t.position.y=-1.18,this.scene.add(t)}_buildPierTimberAndFingerDock(){const e=new ut,t=new He({color:7371652,roughness:.45,metalness:.82}),n=new He({color:1909030,roughness:.86,metalness:.06}),i=[[0,.19,9.84,19.8,.22,.28],[9.84,.19,0,.28,.22,19.8],[-9.84,.19,0,.28,.22,19.8],[-7.55,.19,-9.84,4.9,.22,.28],[7.55,.19,-9.84,4.9,.22,.28]];for(const[E,I,D,L,N,F]of i){const G=new ne(new ht(L,N,F),this.beamWoodMat);G.position.set(E,I,D),G.castShadow=!0,G.receiveShadow=!0,this.scene.add(G)}const s=[];for(let E=-8.5;E<=8.5;E+=3.4)s.push([E,.04,9.84,.34,.08,.26]),s.push([9.84,.04,E,.26,.08,.34]),s.push([-9.84,.04,E,.26,.08,.34]);const o=new Hn(new ht(1,1,1),t,s.length);s.forEach(([E,I,D,L,N,F],G)=>{e.position.set(E,I,D),e.rotation.set(0,0,0),e.scale.set(L,N,F),e.updateMatrix(),o.setMatrixAt(G,e.matrix)}),o.instanceMatrix.needsUpdate=!0,o.receiveShadow=!0,this.scene.add(o);const a=[[0,-.35,10.06,19.6,.24,.16],[10.06,-.35,0,.16,.24,19.6],[-10.06,-.35,0,.16,.24,19.6]];for(const[E,I,D,L,N,F]of a){const G=new ne(new ht(L,N,F),n);G.position.set(E,I,D),this.scene.add(G)}const l=new vt,c=new ne(new ht(2.4,.14,9.2),this.deckWoodMat);c.position.set(-6.4,-.05,-14.6),c.castShadow=!0,c.receiveShadow=!0,l.add(c);for(const E of[-7.35,-5.45]){const I=new ne(new ht(.18,.26,9.1),this.beamWoodMat);I.position.set(E,-.24,-14.6),I.castShadow=!0,l.add(I)}const h=new ne(new ht(.12,.18,9),n);h.position.set(-5.16,-.1,-14.6),l.add(h),this.scene.add(l),this.cullableProps.push(l);const u=[[-10.42,-10.35],[10.42,-10.35],[-10.42,10.35],[10.42,10.35],[-10.42,-3.5],[-10.42,3.5],[10.42,-3.5],[10.42,3.5],[-5.18,-10.45],[5.28,-10.45],[-5.18,-14.6],[-5.18,-18.8],[-7.65,-14.6],[-7.65,-18.8],[5.28,-16.8]],d=new yt(.22,.26,4.1,14),f=new Ji(.235,.11,14),g=new Hn(d,this.pilingMat,u.length),x=new Hn(f,t,u.length),m=[];u.forEach(([E,I],D)=>{const L=Math.sin(D*12.9898+4.1414)*43758.5453,N=L-Math.floor(L),F=(N-.5)*.34,G=(D%3-1)*.016,V=((D+1)%3-1)*.014,Z=N*Math.PI*2,te=.05+F;e.position.set(E,te,I),e.rotation.set(G,Z,V),e.scale.set(1,1,1),e.updateMatrix(),g.setMatrixAt(D,e.matrix),e.position.set(E+V*2,te+2.09,I-G*2),e.rotation.set(G,Z,V),e.scale.set(1,1,1),e.updateMatrix(),x.setMatrixAt(D,e.matrix),(Math.abs(E)>10||E<-5&&I<-13)&&m.push([E,te+1.18,I,G,V])}),g.instanceMatrix.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),this.scene.add(g),x.instanceMatrix.needsUpdate=!0,x.castShadow=!0,x.computeBoundingSphere(),this.scene.add(x);const p=GM(),v=new He({map:p,bumpMap:p,bumpScale:.025,color:12757634,roughness:.96,metalness:0}),y=new Wn(.242,.028,8,20),_=new Hn(y,v,m.length*3);let w=0;for(const[E,I,D,L,N]of m)for(let F=0;F<3;F++)e.position.set(E,I+F*.052,D),e.rotation.set(Math.PI/2+L+(F-1)*.03,F*.8,N),e.scale.set(1+F*.015,1+F*.015,1),e.updateMatrix(),_.setMatrixAt(w++,e.matrix);_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),this.scene.add(_);const T=new He({color:15228186,roughness:.62,metalness:.04}),b=new He({color:1974824,roughness:.85}),A=[[-5.2,6.2],[5.4,-6.3],[-5.4,-6.4]],S=new Hn(new Ji(.14,.56,12),T,A.length),M=new Hn(new ht(.34,.04,.34),b,A.length);A.forEach(([E,I],D)=>{e.position.set(E,.3,I),e.rotation.set(0,D*.7,0),e.scale.set(1,1,1),e.updateMatrix(),S.setMatrixAt(D,e.matrix),e.position.set(E,.02,I),e.updateMatrix(),M.setMatrixAt(D,e.matrix)}),S.instanceMatrix.needsUpdate=!0,S.castShadow=!0,M.instanceMatrix.needsUpdate=!0,this.scene.add(S,M)}_buildDockProps(){const e=qd();e.load("./assets/models/props/mooring_bollard.glb",t=>{const n=t.scene,i=new Ve().setFromObject(n),s=new C;i.getSize(s);const o=.72/Math.max(s.y,.001);n.scale.setScalar(o);const a=new Ve().setFromObject(n);for(const[l,c]of[[-8.6,8.6],[8.6,8.6],[-5.8,-8.8],[5.8,-8.8]]){const h=n.clone(!0);h.position.set(l,-a.min.y,c),h.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.scene.add(h),this.cullableProps.push(h)}this._requestShadowRefresh()},void 0,()=>{}),e.load("./assets/models/portable_generator/portable_generator_1k.gltf",t=>{const n=t.scene,i=new Ve().setFromObject(n),s=new C;i.getSize(s);const o=.88/Math.max(s.y,.001);n.scale.setScalar(o);const a=new Ve().setFromObject(n);n.position.set(5.6,-a.min.y,4.6),n.rotation.y=-.85,n.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),this.scene.add(n),this.cullableProps.push(n),this.pumpOutletWorld.set(5.15,.34,4.25),this._requestShadowRefresh()},void 0,()=>{}),e.load("./assets/models/props/wash_bucket.glb",t=>{const n=t.scene,i=new Ve().setFromObject(n),s=new C;i.getSize(s),n.scale.setScalar(.36/Math.max(s.y,.001));const o=new Ve().setFromObject(n);n.position.set(4.75,-o.min.y,5.35),n.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.scene.add(n),this.cullableProps.push(n),this._requestShadowRefresh()},void 0,()=>{}),e.load("./assets/models/lifebuoy/lifebuoy_1k.gltf",t=>{const n=t.scene;n.scale.setScalar(1.05),n.position.set(10.12,1.38,-3.5),n.rotation.y=-Math.PI/2,n.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)}),this.scene.add(n),this.cullableProps.push(n),this._requestShadowRefresh()},void 0,()=>{}),e.load("./assets/models/wooden_crate_01/wooden_crate_01_1k.gltf",t=>{const n=t.scene,i=new Ve().setFromObject(n),s=new C;i.getSize(s);const o=.92/Math.max(s.y,.001);n.scale.setScalar(o);const a=new Ve().setFromObject(n),l=a.max.y-a.min.y,c=[{pos:[-7.9,-a.min.y,-7.2],rot:.24,scale:1},{pos:[-7.1,-a.min.y,-8.15],rot:-.38,scale:.88},{pos:[-7.85,-a.min.y+l*.98,-7.22],rot:.58,scale:.78}];for(const h of c){const u=n.clone(!0);u.scale.multiplyScalar(h.scale);const d=new Ve().setFromObject(u);u.position.set(h.pos[0],h.pos[1]===-a.min.y?-d.min.y:h.pos[1],h.pos[2]),u.rotation.y=h.rot,u.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),this.scene.add(u),this.cullableProps.push(u)}this._requestShadowRefresh()},void 0,()=>{}),e.load("./assets/models/Barrel_01/Barrel_01_1k.gltf",t=>{const n=t.scene,i=new Ve().setFromObject(n),s=new C;i.getSize(s);const o=.96/Math.max(s.y,.001);n.scale.setScalar(o);const a=new Ve().setFromObject(n),l=[{pos:[7.85,-a.min.y,-6.9],rot:.4},{pos:[8.55,-a.min.y,-6.15],rot:2.1}];for(const c of l){const h=n.clone(!0);h.position.set(c.pos[0],c.pos[1],c.pos[2]),h.rotation.y=c.rot,h.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.scene.add(h),this.cullableProps.push(h)}this._requestShadowRefresh()},void 0,()=>{})}_buildFloodlightTowers(){const e=new He({color:3359061,roughness:.5,metalness:.78}),t=new He({color:1976635,roughness:.4,metalness:.6});for(const[n,i]of[[-8.9,-4.5],[8.9,5.2]]){const s=new vt,o=new ne(new yt(.18,.22,.16,10),e);o.position.set(n,.08,i),s.add(o);const a=new ne(new yt(.055,.085,5.4,10),e);a.position.set(n,2.7,i),a.castShadow=!0,s.add(a);const l=new ne(new ht(.55,.28,.22),t);l.position.set(n,5.42,i),l.lookAt(0,1.5,0),s.add(l);const c=new He({color:16774097,emissive:16766346,emissiveIntensity:.05}),h=new ne(new di(.46,.2),c);h.position.set(0,0,.115),l.add(h),this.floodBulbMats.push(c),this.scene.add(s),this.cullableProps.push(s);const u=new Ld(16771524,0,26,Math.PI/3.2,.55,1.35);u.position.set(n,5.3,i),u.target.position.set(0,1.2,0),u.visible=!1,this.scene.add(u),this.scene.add(u.target),this.floodLights.push(u)}}_buildSeagulls(){const e=new He({color:16317180,roughness:.7}),t=new He({color:14870768,roughness:.6}),n=new ht(.48,.02,.14),i=new Ji(.06,.34,6).rotateX(Math.PI/2);for(let s=0;s<5;s++){const o=new vt,a=new ne(i,t);o.add(a);const l=new vt,c=new ne(n,e);c.position.x=-.24,l.add(c);const h=new vt,u=new ne(n,e);u.position.x=.24,h.add(u),o.add(l,h),this.scene.add(o),this.gulls.push({group:o,leftWing:l,rightWing:h,radius:16+s*5.5,height:9.5+s%3*3.8,speed:.16+s%3*.045,phase:s*1.25,flapSpeed:4.5+s%2*1.4})}}getPumpOutletWorldPos(){return this.pumpOutletWorld}setWasherColor(){}cullWithFrustum(e,t=!1){let n=0;for(let i=0;i<this.cullableProps.length;i++){const s=this.cullableProps[i];if(!s.userData._cullSphere){const a=new Ve().setFromObject(s);s.userData._cullSphere=a.getBoundingSphere(new Ht)}const o=t?!0:e.intersectsSphere(s.userData._cullSphere);s.visible=o,o||n++}for(let i=0;i<this.gulls.length;i++){const s=this.gulls[i];ul.center.copy(s.group.position),ul.radius=1.2;const o=t?!0:e.intersectsSphere(ul);s.group.visible=o,o||n++}return n}update(e){this.oceanMat&&(this.oceanMat.uniforms.uTime.value=e);for(let t=0;t<this.gulls.length;t++){const n=this.gulls[t],i=e*n.speed+n.phase,s=Math.cos(i)*n.radius,o=Math.sin(i)*n.radius-10,a=n.height+Math.sin(e*.9+n.phase)*.85;if(n.group.position.set(s,a,o),n.group.visible){n.group.rotation.y=-i,n.group.rotation.z=.18;const c=Math.sin(e*.55+n.phase)>.15?Math.sin(e*n.flapSpeed+n.phase)*.45:.08;n.leftWing.rotation.z=c,n.rightWing.rotation.z=-c}}}}const ul=new Ht;class XM{constructor(e){this.scene=e,this.root=new vt,this.scene.add(this.root),this.pivot=new vt,this.root.add(this.pivot),this.bodyMat=new Jt({color:14251782,roughness:.3,metalness:.22,clearcoat:.55,clearcoatRoughness:.18});const t=new He({color:1580582,roughness:.78,metalness:.12}),n=new He({color:1119515,roughness:.92,metalness:.05}),i=new He({color:14542318,roughness:.18,metalness:.94}),s=new He({color:2238771,roughness:.32,metalness:.65}),o=new He({color:13935174,roughness:.24,metalness:.92});this.tipMat=new He({color:15857145,roughness:.3,metalness:.25});const a=new ne(new ht(.064,.072,.26),this.bodyMat);a.position.set(0,.012,.02),this.pivot.add(a);const l=new ne(new ht(.054,.044,.22),t);l.position.set(0,-.028,.01),this.pivot.add(l);const c=new ne(new ht(.046,.148,.072),n);c.position.set(0,-.095,.075),c.rotation.x=.28,this.pivot.add(c);const h=new ne(new yt(.017,.017,.04,14),o);h.position.set(0,-.17,.095),h.rotation.x=.28,this.pivot.add(h),this.hoseAnchor=new ut,this.hoseAnchor.position.set(0,-.19,.102),this.pivot.add(this.hoseAnchor),this.trigger=new ne(new ht(.02,.062,.02),new He({color:15680580,roughness:.4})),this.trigger.position.set(0,-.065,-.012),this.trigger.rotation.x=-.25,this.pivot.add(this.trigger);const u=new ne(new Wn(.044,.007,8,16,Math.PI),t);u.position.set(0,-.074,-.005),u.rotation.y=Math.PI/2,u.rotation.z=Math.PI,this.pivot.add(u);const d=new vt;d.position.set(0,.064,-.03),d.rotation.x=-.45;const f=new ne(new yt(.027,.029,.018,20),o);f.rotation.x=Math.PI/2,d.add(f);const g=new ne(new Pc(.023,20),new Un({color:16317180}));g.position.z=.0095,d.add(g),this.needlePivot=new vt,this.needlePivot.position.z=.011;const x=new ne(new ht(.003,.018,.002),new Un({color:14427686}));x.position.y=.007,this.needlePivot.add(x),this.needlePivot.rotation.z=1.9,d.add(this.needlePivot),this.pivot.add(d);const m=new yt(.01,.012,.64,16);m.rotateX(Math.PI/2),this.barrel=new ne(m,i),this.barrel.position.set(0,.012,-.41),this.pivot.add(this.barrel);const p=new yt(.0075,.0085,.56,12);p.rotateX(Math.PI/2),this.twinBarrel=new ne(p,s),this.twinBarrel.position.set(0,-.016,-.37),this.twinBarrel.visible=!1,this.pivot.add(this.twinBarrel);const v=new yt(.02,.02,.21,16);v.rotateX(Math.PI/2),this.sleeve=new ne(v,n),this.sleeve.position.set(0,.012,-.25),this.pivot.add(this.sleeve);const y=new yt(.02,.016,.052,16);y.rotateX(Math.PI/2),this.coupler=new ne(y,o),this.coupler.position.set(0,.012,-.72),this.pivot.add(this.coupler);const _=new Ji(.018,.046,16);_.rotateX(-Math.PI/2),this.tipMesh=new ne(_,this.tipMat),this.tipMesh.position.set(0,.012,-.76),this.pivot.add(this.tipMesh),this.turboHead=new vt,this.turboHead.position.set(0,.012,-.77);const w=new ne(new yt(.024,.016,.072,16).rotateX(Math.PI/2),t),T=new ne(new Wn(.021,.004,8,18),new He({color:3718648,emissive:223649,roughness:.25}));T.position.z=-.028,this.turboSpinner=new ne(new ht(.028,.007,.012),o),this.turboSpinner.position.z=-.036,this.turboHead.add(w,T,this.turboSpinner),this.turboHead.visible=!1,this.pivot.add(this.turboHead),this.foamAssembly=new vt,this.foamAssembly.position.set(0,-.078,-.72);const b=new ne(new yt(.043,.048,.145,18),new Jt({color:15324671,roughness:.15,transmission:.52,transparent:!0,opacity:.72,clearcoat:1})),A=new ne(new yt(.038,.043,.105,16),new He({color:9133302,roughness:.25,metalness:.05}));A.position.y=-.016;const S=new ne(new yt(.022,.024,.025,14),o);S.position.y=.082,this.foamAssembly.add(b,A,S),this.foamAssembly.visible=!1,this.pivot.add(this.foamAssembly),this.nozzleTip=new ut,this.nozzleTip.position.set(0,.012,-.79),this.pivot.add(this.nozzleTip),this._initDynamicHose(),this.recoilOffset=0,this.rollAngle=0,this.targetRoll=0,this.walkPhase=0,this.needleAngle=1.9,this.currentAimTarget=new C(0,1.4,0),this.steelMat=i,this.carbonMat=s}_initDynamicHose(){this.hoseSegs=22,this.hosePoints=[];for(let n=0;n<=this.hoseSegs;n++)this.hosePoints.push(new C(5,.1,4));this.hoseCurve=new Rd(this.hosePoints);const e=new Ko(this.hoseCurve,24,.016,7,!1),t=new He({color:1514530,roughness:.72,metalness:.15});this.hoseMesh=new ne(e,t),this.hoseMesh.castShadow=!1,this.hoseMesh.receiveShadow=!0,this.hoseMesh.frustumCulled=!1,this.scene.add(this.hoseMesh),this.hoseUpdateAccum=0}setWasherStyle(e,t){this.bodyMat.color.set(e.bodyColor||"#d97706");const n=e.psi>=3800,i=t||e.psi>=5200;this.barrel.material=i?this.carbonMat:this.steelMat,this.twinBarrel.visible=n;const s=t?1.24:e.psi>=3800?1.12:1;this.barrel.scale.set(1,1,s),this.twinBarrel.scale.set(1,1,s);const o=t?-.86:e.psi>=3800?-.8:-.76;this.coupler.position.z=o+.04,this.tipMesh.position.z=o,this.turboHead.position.z=o-.01,this.foamAssembly.position.z=o+.035,this.nozzleTip.position.z=o-.032}setNozzleStyle(e,t){this.tipMat.color.set(e.color),this.tipMesh.visible=!e.isTurbo,this.turboHead.visible=!!e.isTurbo,this.foamAssembly.visible=!!e.isSoap,this.targetRoll=t?Math.PI/2:0}update(e,t,n,i,s,o,a,l){const c=qM.set(1,0,0).applyQuaternion(n.quaternion),h=YM.set(0,1,0).applyQuaternion(n.quaternion),u=jM.set(0,0,-1).applyQuaternion(n.quaternion);a&&(this.walkPhase+=e*7.5);const d=a?Math.cos(this.walkPhase)*.012:Math.cos(t*1.3)*.003,f=a?Math.abs(Math.sin(this.walkPhase))*.014:Math.sin(t*1.8)*.004,g=s?.032*o.recoil:0;this.recoilOffset+=(g-this.recoilOffset)*Math.min(1,e*18);const x=s?(Math.random()-.5)*.0032*o.recoil:0,m=s?(Math.random()-.5)*.0032*o.recoil:0;this.root.position.copy(n.position).addScaledVector(c,.3+d+x).addScaledVector(h,-.26+f+m).addScaledVector(u,.62-this.recoilOffset),this.currentAimTarget.lerp(i,Math.min(1,e*26)),this.root.lookAt(this.currentAimTarget),this.rollAngle+=(this.targetRoll-this.rollAngle)*Math.min(1,e*16),this.tipMesh.rotation.z=this.rollAngle,this.turboHead.visible&&s&&(this.turboSpinner.rotation.z+=e*36);const v=1.95-(s?Math.min(1,o.psi/5400):.06)*3.9+(s?(Math.random()-.5)*.08:0);this.needleAngle+=(v-this.needleAngle)*Math.min(1,e*16),this.needlePivot.rotation.z=this.needleAngle;const y=s?.22:-.25;this.trigger.rotation.x+=(y-this.trigger.rotation.x)*Math.min(1,e*24),this.root.updateMatrixWorld(!0),l&&(this.hoseUpdateAccum+=e,this.hoseUpdateAccum>=.042&&(this.hoseUpdateAccum=0,this._updateHoseGeometry(l,s,t)))}_updateHoseGeometry(e,t,n){const i=this.hoseAnchor.getWorldPosition($M),s=this.hoseSegs,o=t?.22:.45,a=t?Math.sin(n*38)*.008:0;for(let c=0;c<=s;c++){const h=c/s,u=this.hosePoints[c];u.lerpVectors(e,i,h);const d=Math.sin(h*Math.PI),f=st.lerp(e.y,i.y,h)-d*(1.55+o*.65);u.y=Math.max(.024,f),u.x+=Math.sin(h*Math.PI*2)*.28*d+a*d,u.z+=Math.cos(h*Math.PI)*.16*d}const l=this.hoseMesh.geometry;this.hoseMesh.geometry=new Ko(this.hoseCurve,22,.015,6,!1),l.dispose()}getNozzleWorldPosition(e=new C){return this.nozzleTip.getWorldPosition(e)}}const qM=new C,YM=new C,jM=new C,$M=new C,KM=`
varying vec2 vWashUv;
varying vec3 vWashWorldPos;
varying vec3 vWashWorldNormal;
`,ZM=`
vWashUv = uv;
vec4 washWp = modelMatrix * vec4(transformed, 1.0);
vWashWorldPos = washWp.xyz;
vWashWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
`,JM=`
uniform sampler2D uWashMask;
uniform float uWashTime;
uniform float uDirtVision;
uniform float uCompleteFlash;
uniform float uDirtStyle;
uniform float uWaterlineY;
uniform float uPorosity; // 0.15 fiberglass, 0.48 painted metal, 0.65 wood/concrete

varying vec2 vWashUv;
varying vec3 vWashWorldPos;
varying vec3 vWashWorldNormal;

float wHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float wNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(wHash31(i + vec3(0,0,0)), wHash31(i + vec3(1,0,0)), f.x),
        mix(wHash31(i + vec3(0,1,0)), wHash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(wHash31(i + vec3(0,0,1)), wHash31(i + vec3(1,0,1)), f.x),
        mix(wHash31(i + vec3(0,1,1)), wHash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float wFbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * wNoise3(p);
    p *= 2.07;
    a *= 0.5;
  }
  return v;
}

// Fast 9-tap cellular Voronoi in projected world coordinates (3x faster than 27-tap 3D with identical crisp detail)
float wVoronoiFast(vec3 x) {
  vec2 p = x.xz + x.y * vec2(0.73, -0.61);
  vec2 n = floor(p);
  vec2 f = fract(p);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = vec2(
        wHash31(vec3(n + g, 1.7)),
        wHash31(vec3(n + g, 4.3))
      );
      vec2 r = g + o - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}
`;function dl(r,e,t){const n=new Jt({...r,clearcoat:Math.max(r.clearcoat??.02,.01),clearcoatRoughness:r.clearcoatRoughness??.18}),i={uWashMask:{value:e.maskTexture},uWashTime:t.uTime,uDirtVision:t.uDirtVision,uCompleteFlash:{value:0},uDirtStyle:{value:e.dirtStyle??0},uWaterlineY:{value:e.waterlineY??1.35},uPorosity:{value:r.porosity??.2}};return n.userData.washUniforms=i,e.onMaskSwapped=s=>{i.uWashMask.value=s},e.updateMaterialUniforms=()=>{i.uCompleteFlash.value=e.completionFlash},n.customProgramCacheKey=()=>`washable_pbr_v2_${e.dirtStyle}_${Math.round((r.porosity??.2)*10)}`,n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${KM}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${ZM}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${JM}`).replace("#include <color_fragment>",`
        #include <color_fragment>

        vec4 wMask = texture2D(uWashMask, vWashUv);
        float wSiltRaw  = wMask.r;
        float wCrustRaw = wMask.g;
        float wWet      = wMask.b;
        float wSoap     = wMask.a;

        float wSiltCover = 0.0;
        float wCrustCover = 0.0;
        float wDirtTotal = 0.0;
        float soapEdge = 0.0;
        float wCrustHeight = 0.0;
        float wMicro = 0.5;

        if (wSiltRaw > 0.03 || wCrustRaw > 0.03 || wSoap > 0.03) {
          // Multi-scale world-space procedural grime detail (only computed where dirt/soap exists!)
          wMicro = wNoise3(vWashWorldPos * 14.0) * 0.65 + wNoise3(vWashWorldPos * 31.0) * 0.35;
          float wMacro = wNoise3(vWashWorldPos * 2.8 + vec3(3.1, 1.4, 5.7)) * 0.7 + wNoise3(vWashWorldPos * 6.2) * 0.3;
          float wStreaks = wNoise3(vec3(vWashWorldPos.x * 8.5, vWashWorldPos.y * 1.4, vWashWorldPos.z * 8.5));

          // Crisp organic peeled edge thresholds so jet slices razor-clean lines through thick grime
          wSiltCover  = smoothstep(0.10, 0.36, wSiltRaw  + (wMicro - 0.5) * 0.16);
          wCrustCover = smoothstep(0.12, 0.42, wCrustRaw + (wMicro - 0.5) * 0.18);
          wDirtTotal  = clamp(max(wSiltCover * 0.92, wCrustCover), 0.0, 1.0);

          // Clean base surface darkens realistically when wet (porous absorption)
          float cleanWetDarken = mix(1.0, 1.0 - uPorosity * 0.52, wWet * (1.0 - wDirtTotal * 0.6));
          diffuseColor.rgb *= cleanWetDarken;

          if (wSiltCover > 0.01) {
            vec3 siltColA = vec3(0.24, 0.21, 0.15);
            vec3 siltColB = vec3(0.15, 0.17, 0.11);
            if (uDirtStyle > 3.5) {
              // Boat trailer: realistic ramp mud, road dust, and dried salt spray (no algae!)
              siltColA = vec3(0.27, 0.23, 0.18);
              siltColB = vec3(0.36, 0.34, 0.30);
            } else if (uDirtStyle > 1.5 && uDirtStyle < 2.5) {
              siltColA = vec3(0.19, 0.16, 0.12);
              siltColB = vec3(0.12, 0.15, 0.13);
            }
            vec3 siltColor = mix(siltColA, siltColB, clamp(wMacro * 0.7 + wStreaks * 0.45, 0.0, 1.0));
            siltColor *= mix(1.0, 0.52, wWet);
            diffuseColor.rgb = mix(diffuseColor.rgb, siltColor, wSiltCover * 0.90);
          }

          float barnacleMask = 0.0;
          if (wCrustCover > 0.01) {
            float wBarnacleCell = wVoronoiFast(vWashWorldPos * 22.0);
            float wBarnacleRing = smoothstep(0.16, 0.34, wBarnacleCell) * (1.0 - smoothstep(0.36, 0.56, wBarnacleCell));
            float nearWaterline = exp(-pow((vWashWorldPos.y - uWaterlineY) * 4.5, 2.0));
            vec3 algaeDeep = vec3(0.055, 0.135, 0.052);
            vec3 algaeMoss = vec3(0.125, 0.21, 0.075);
            vec3 barnacleShell = vec3(0.68, 0.66, 0.58);
            vec3 rustTint = vec3(0.32, 0.14, 0.06);

            vec3 crustColor = mix(algaeDeep, algaeMoss, wMicro);
            if (uDirtStyle > 5.5) {
              // Pavement & Swimming Pool: deep dark-green moss, pool scum, & black weather lichen (no barnacles!)
              vec3 darkLichen = vec3(0.08, 0.09, 0.08);
              crustColor = mix(vec3(0.06, 0.16, 0.05), darkLichen, smoothstep(0.45, 0.85, wMacro));
              barnacleMask = 0.0;
            } else if (uDirtStyle > 4.5) {
              // Houses & Statues: rain-streak soot, lush hillside moss, & pale stone lichen (no barnacles!)
              vec3 lichenCol = vec3(0.48, 0.50, 0.42);
              crustColor = mix(vec3(0.11, 0.16, 0.08), vec3(0.16, 0.15, 0.13), smoothstep(0.4, 0.8, wStreaks));
              crustColor = mix(crustColor, lichenCol, smoothstep(0.62, 0.88, wMacro) * 0.55);
              barnacleMask = 0.0;
            } else if (uDirtStyle > 3.5) {
              // Cars & Fire Truck: thick caked clay mud & dark exhaust soot (no barnacles!)
              crustColor = mix(vec3(0.24, 0.17, 0.11), vec3(0.09, 0.09, 0.09), smoothstep(0.45, 0.85, wStreaks));
              barnacleMask = 0.0;
            } else if (uDirtStyle > 0.5 && uDirtStyle < 1.5) {
              barnacleMask = smoothstep(0.45, 0.85, wMacro + nearWaterline * 0.45) * wBarnacleRing;
              crustColor = mix(crustColor, rustTint, smoothstep(0.52, 0.82, wStreaks) * 0.65);
              crustColor = mix(crustColor, barnacleShell, barnacleMask * 0.95);
            } else if (uDirtStyle > 1.5 && uDirtStyle < 2.5) {
              barnacleMask = smoothstep(0.45, 0.85, wMacro + nearWaterline * 0.45) * wBarnacleRing;
              vec3 verdigris = vec3(0.12, 0.29, 0.24);
              crustColor = mix(vec3(0.16, 0.14, 0.10), verdigris, smoothstep(0.42, 0.78, wMacro) * 0.65);
              crustColor = mix(crustColor, barnacleShell, barnacleMask * 0.85);
            } else {
              barnacleMask = smoothstep(0.45, 0.85, wMacro + nearWaterline * 0.45) * wBarnacleRing;
              crustColor = mix(crustColor, barnacleShell, barnacleMask * (0.65 + 0.35 * nearWaterline));
              crustColor = mix(crustColor, rustTint, smoothstep(0.68, 0.92, wStreaks) * 0.35);
            }
            crustColor *= mix(1.0, 0.58, wWet);
            diffuseColor.rgb = mix(diffuseColor.rgb, crustColor, wCrustCover * 0.96);
          }

          float soapBubbles = 0.5;
          if (wSoap > 0.03) {
            soapBubbles = wVoronoiFast(vWashWorldPos * 42.0 + vec3(0.0, uWashTime * 0.32, 0.0));
            soapEdge = smoothstep(0.08, 0.42, wSoap + (wMicro - 0.5) * 0.18);
            vec3 foamColor = mix(vec3(0.84, 0.93, 0.98), vec3(0.99, 1.0, 1.0), smoothstep(0.18, 0.55, soapBubbles));
            diffuseColor.rgb = mix(diffuseColor.rgb, foamColor, soapEdge * 0.88);
          }

          wCrustHeight = wSiltCover * 0.16 * wMicro + wCrustCover * (0.45 + 0.55 * barnacleMask + 0.25 * wMicro) + soapEdge * 0.18 * (1.0 - soapBubbles);
        } else if (wWet > 0.01) {
          diffuseColor.rgb *= mix(1.0, 1.0 - uPorosity * 0.52, wWet);
        }
        `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        // Dry dirt is chalky matte (0.93); soaked dirt becomes slimy (~0.42); clean wet hull becomes mirror slick (0.04)
        float dirtyRough = mix(0.93, 0.40, wWet);
        float cleanRough = mix(roughnessFactor, 0.045, wWet * 0.88);
        roughnessFactor = mix(cleanRough, dirtyRough, wDirtTotal);
        roughnessFactor = mix(roughnessFactor, 0.32, soapEdge * 0.8);
        `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor *= (1.0 - wDirtTotal * 0.95) * (1.0 - soapEdge * 0.85);
        `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Real 3D tactile height relief on thick barnacles, mud ledges, & foam bubbles via screen-space derivatives
        if (wDirtTotal > 0.01 || soapEdge > 0.01) {
          vec3 dPosX = dFdx(vViewPosition);
          vec3 dPosY = dFdy(vViewPosition);
          float dHx = dFdx(wCrustHeight);
          float dHy = dFdy(wCrustHeight);
          vec3 r1 = cross(dPosY, normal);
          vec3 r2 = cross(normal, dPosX);
          float det = dot(dPosX, r1);
          if (abs(det) > 1e-6) {
            vec3 surfGrad = sign(det) * (dHx * r1 + dHy * r2);
            normal = normalize(abs(det) * normal - surfGrad * 0.065);
          }
        }
        `).replace("#include <clearcoat_normal_fragment_maps>",`
        #include <clearcoat_normal_fragment_maps>
        // Animated flowing water rivulets & shimmering film ripples streaming down wet cleaned surfaces!
        if (wWet > 0.06) {
          vec3 rivPos = vec3(vWashWorldPos.x * 16.0, vWashWorldPos.y * 4.5 + uWashTime * 1.65, vWashWorldPos.z * 16.0);
          float riv = wNoise3(rivPos) * 0.65 + wNoise3(rivPos * 2.4 + vec3(0.0, uWashTime * 1.2, 0.0)) * 0.35;
          float rivStrength = smoothstep(0.08, 0.75, wWet) * (1.0 - wDirtTotal * 0.75);
          vec3 dPx = dFdx(vViewPosition);
          vec3 dPy = dFdy(vViewPosition);
          float dRx = dFdx(riv);
          float dRy = dFdy(riv);
          vec3 cr1 = cross(dPy, clearcoatNormal);
          vec3 cr2 = cross(clearcoatNormal, dPx);
          float cdet = dot(dPx, cr1);
          if (abs(cdet) > 1e-6) {
            vec3 cGrad = sign(cdet) * (dRx * cr1 + dRy * cr2);
            clearcoatNormal = normalize(abs(cdet) * clearcoatNormal - cGrad * 0.042 * rivStrength);
          }
        }
        `).replace("#include <lights_physical_fragment>",`
        #include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          float wetClearcoat = smoothstep(0.05, 0.55, wWet) * (1.0 - wDirtTotal * 0.72) * (1.0 - soapEdge * 0.75);
          material.clearcoat = clamp(max(material.clearcoat * (1.0 - wDirtTotal), wetClearcoat), 0.0, 1.0);
          material.clearcoatRoughness = mix(material.clearcoatRoughness, 0.032, wetClearcoat);
        #endif
        `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        // Dirt Vision scan pulse (Tab key): highlights remaining unwashed grime in luminous amber-cyan
        if (uDirtVision > 0.01 && wDirtTotal > 0.08) {
          float scanWave = 0.5 + 0.5 * sin(vWashWorldPos.y * 8.0 - uWashTime * 7.0);
          vec3 visionCol = mix(vec3(0.05, 0.78, 0.98), vec3(1.0, 0.72, 0.15), wCrustCover);
          totalEmissiveRadiance += visionCol * uDirtVision * wDirtTotal * (0.45 + 0.55 * scanWave);
        }
        // Satisfying crystalline shimmer flash when a part hits 100% clean!
        if (uCompleteFlash > 0.01) {
          float band = exp(-pow((vWashWorldPos.y + vWashWorldPos.x * 0.35 - (1.0 - uCompleteFlash) * 4.5) * 3.5, 2.0));
          totalEmissiveRadiance += vec3(0.45, 0.88, 1.0) * uCompleteFlash * (0.35 + 1.2 * band);
        }
        `)},n}class QM{constructor(e,t,n){this.scene=e,this.dirtSim=t,this.sharedUniforms=n,this.gltfLoader=qd(),this.activeGroup=null,this.raycastTargets=[],this.dripBounds=null,this.currentJob=null}clearCurrent(){this.activeGroup&&(this.scene.remove(this.activeGroup),this.activeGroup.traverse(e=>{e.isMesh&&(e.geometry&&(e.geometry.disposeBoundsTree&&e.geometry.disposeBoundsTree(),e.geometry.dispose()),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose()))}),this.activeGroup=null),this.raycastTargets=[],this.dripBounds=null,this.dirtSim.clearAll()}_loadGLTF(e){return new Promise((t,n)=>{this.gltfLoader.load(e,t,void 0,n)})}async loadJob(e){if(this.clearCurrent(),this.currentJob=e,e.type==="pavement")return this._loadCobblestonePavement(e);const t=new vt,n=[],i=[this._loadGLTF(e.modelUrl)];e.useTrailer&&i.push(this._loadGLTF("./assets/models/props/boat_trailer.glb"));const[s,o]=await Promise.all(i);let a=0;if(e.useTrailer&&o){const m=o.scene,p=new Ve().setFromObject(m),v=new C;p.getSize(v);const y=Math.max(v.x,v.z,.001),_=(e.trailerScaleLength||6.4)/y;m.scale.setScalar(_),v.x>v.z&&(m.rotation.y=Math.PI/2);const w=new Ve().setFromObject(m),T=new C;w.getCenter(T),m.position.set(-T.x,-w.min.y,-T.z),t.add(m),t.updateMatrixWorld(!0),this._wrapModelMeshes(m,e,n,{idPrefix:`${e.id}_trailer`,defaultLabel:"Galvanized Boat Trailer",materialType:"metal",dirtStyle:4,porosity:.42,siltBase:.78,crustBase:0,resolution:512,rewardShare:.45}),a=e.boatLiftY??.56}else if(e.cradleSize){const[m,p,v]=e.cradleSize,y=new He({color:6113075,roughness:.92}),_=new He({color:1986169,roughness:.48,metalness:.72});for(const w of[-m*.32,m*.32]){const T=new ne(new ht(.28,p,v),y);T.position.set(w,p*.5,0),T.castShadow=!0,T.receiveShadow=!0,t.add(T)}if(v>=5){const w=new yt(.04,.045,p+.45,10);for(const[T,b]of[[-m*.46,-v*.35],[m*.46,-v*.35],[-m*.46,v*.35],[m*.46,v*.35]]){const A=new ne(w,_);A.position.set(T,(p+.45)*.5,b),A.castShadow=!0,t.add(A)}}a=p}const l=s.scene,c=new Ve().setFromObject(l),h=new C;c.getSize(h);let u=1;if(e.targetLength){const m=Math.max(h.x,h.z,.001);u=e.targetLength/m,h.x>h.z&&(l.rotation.y=Math.PI/2)}else e.targetHeight&&(u=e.targetHeight/Math.max(h.y,.001));l.scale.setScalar(u);const d=new Ve().setFromObject(l),f=new C;d.getCenter(f),l.position.set(-f.x,a-d.min.y,-f.z),t.add(l),t.updateMatrixWorld(!0),this._wrapModelMeshes(l,e,n,{idPrefix:e.id,defaultLabel:e.title,materialType:e.materialType||"fiberglass",porosity:e.porosity??.18,siltBase:e.siltBase??.94,crustBase:e.crustBase??.88,resolution:1024,rewardShare:1.6});const g=new Ve().setFromObject(l),x={minX:g.min.x*.72,maxX:g.max.x*.72,minZ:g.min.z*.72,maxZ:g.max.z*.72,y:Math.max(.4,g.min.y+.15)};return this.activeGroup=t,this.raycastTargets=n,this.dripBounds=x,this.scene.add(t),{root:t,raycastTargets:n,dripBounds:x}}_wrapModelMeshes(e,t,n,i){const s=[];e.traverse(o=>{o.isMesh&&o.geometry&&o.geometry.attributes.uv&&(o.castShadow=!0,o.receiveShadow=!0,s.push(o))}),s.forEach((o,a)=>{const l=Array.isArray(o.material)?o.material[0]:o.material;let c=i.defaultLabel;s.length>1&&(c=(o.name||`${i.defaultLabel} ${a+1}`).replace(/[_-]+/g," ").replace(/\b\w/g,f=>f.toUpperCase()));const h={color:l?.color?l.color.clone():new Se(16777215),map:l?.map||null,normalMap:l?.normalMap||null,roughnessMap:l?.roughnessMap||null,metalnessMap:l?.metalnessMap||null,aoMap:l?.aoMap||null,roughness:l?.roughness??.42,metalness:l?.metalness??.12,clearcoat:i.materialType==="fiberglass"?.65:.12,clearcoatRoughness:i.materialType==="fiberglass"?.1:.25,porosity:i.porosity},u=this.dirtSim.registerSurface(o,{id:`${i.idPrefix}_${a}`,label:c,materialType:i.materialType,resolution:s.length<=2?i.resolution:512,waterlineY:t.waterlineY,dirtStyle:i.dirtStyle??t.dirtStyle,siltBase:i.siltBase,crustBase:i.crustBase,rewardShare:i.rewardShare/Math.max(1,s.length)});u.nextMilestone=.25,o.material=dl(h,u,this.sharedUniforms),o.userData.washSurface=u,n.push(o)})}_loadCobblestonePavement(e){const t=new vt,n=[],i=new Uc,s=i.load("./assets/textures/pavement/diff.jpg"),o=i.load("./assets/textures/pavement/nor_gl.jpg"),a=i.load("./assets/textures/pavement/arm.jpg");for(const g of[s,o,a])g.wrapS=jt,g.wrapT=jt,g.repeat.set(4,4),g.anisotropy=8;s.colorSpace=gt;const l=new di(8.2,8.2,16,16);l.rotateX(-Math.PI/2);const c=new ne(l);c.position.set(0,.06,0),c.receiveShadow=!0,t.add(c),t.updateMatrixWorld(!0);const h=this.dirtSim.registerSurface(c,{id:`${e.id}_courtyard`,label:"Cobblestone Courtyard Pavement",materialType:"concrete",resolution:1024,waterlineY:e.waterlineY,dirtStyle:e.dirtStyle,siltBase:e.siltBase,crustBase:e.crustBase,rewardShare:1.5});h.nextMilestone=.25,c.material=dl({map:s,normalMap:o,normalScale:new re(1.1,1.1),roughnessMap:a,aoMap:a,roughness:.85,metalness:0,clearcoat:.02,porosity:.65},h,this.sharedUniforms),c.userData.washSurface=h,n.push(c);const u=new ht(8.5,.22,.42),d=new ne(u);d.position.set(0,.11,-4.25),d.castShadow=!0,d.receiveShadow=!0,t.add(d),t.updateMatrixWorld(!0);const f=this.dirtSim.registerSurface(d,{id:`${e.id}_curb`,label:"Stone Retaining Curb",materialType:"concrete",resolution:512,waterlineY:e.waterlineY,dirtStyle:5,siltBase:.92,crustBase:.85,rewardShare:.5});return f.nextMilestone=.5,d.material=dl({color:11051678,roughness:.88,metalness:0,clearcoat:.02,porosity:.6},f,this.sharedUniforms),d.userData.washSurface=f,n.push(d),this.activeGroup=t,this.raycastTargets=n,this.dripBounds={minX:-3.8,maxX:3.8,minZ:-3.8,maxZ:3.8,y:.08},this.scene.add(t),Promise.resolve({root:t,raycastTargets:n,dripBounds:this.dripBounds})}}class eS{constructor(e,t){this.camera=e,this.domElement=t,this.yaw=-.68,this.pitch=-.16,this.eyeHeight=1.72,this.targetEyeHeight=1.72,this.keys=new Set,this.virtualInput={forward:!1,back:!1,left:!1,right:!1,up:!1,down:!1,pitchUp:!1,pitchDown:!1},this.isPointerLocked=!1,this.isRightDragging=!1,this.lastMouseX=0,this.lastMouseY=0,this.pointerNDC=new re(0,0),this.isMoving=!1,this.touchMode="spray",this.activeTouches=new Map,this.lastPinchDist=null,this.lastMidX=0,this.lastMidY=0,this.lastSingleTouchX=0,this.lastSingleTouchY=0,this.onTouchSpray=null,this.onTouchReticle=null,this._bindEvents()}setVirtualInput(e,t){e in this.virtualInput&&(this.virtualInput[e]=!!t)}setTouchMode(e){this.touchMode=e==="look"?"look":"spray"}setPose(e,t){this.poseAnim=null,this.camera.position.set(e[0],e[1],e[2]),this.eyeHeight=e[1],this.targetEyeHeight=e[1];const i=new C(t[0],t[1],t[2]).sub(this.camera.position).normalize();this.yaw=Math.atan2(-i.x,-i.z),this.pitch=Math.asin(st.clamp(i.y,-.95,.95)),this._applyRotation()}animateToPose(e,t,n=.5){const i=new C(e[0],e[1],e[2]),o=new C(t[0],t[1],t[2]).sub(i).normalize(),a=Math.atan2(-o.x,-o.z),l=Math.asin(st.clamp(o.y,-.95,.95));let c=(a-this.yaw+Math.PI)%(Math.PI*2)-Math.PI;c<-Math.PI&&(c+=Math.PI*2),this.poseAnim={t:0,duration:n,startPos:this.camera.position.clone(),endPos:i,startYaw:this.yaw,endYaw:this.yaw+c,startPitch:this.pitch,endPitch:l}}requestFPSLock(){document.pointerLockElement===this.domElement?document.exitPointerLock():this.domElement.requestPointerLock&&this.domElement.requestPointerLock()}_updateNDCFromClient(e,t){const n=this.domElement.getBoundingClientRect();this.pointerNDC.x=(e-n.left)/n.width*2-1,this.pointerNDC.y=-((t-n.top)/n.height)*2+1,this.onTouchReticle&&this.onTouchReticle(e,t)}_bindEvents(){window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.isRightDragging=!1,this.activeTouches.clear();for(const t of Object.keys(this.virtualInput))this.virtualInput[t]=!1;this.onTouchSpray&&this.onTouchSpray(!1)}),document.addEventListener("pointerlockchange",()=>{this.isPointerLocked=document.pointerLockElement===this.domElement,this.isPointerLocked&&this.pointerNDC.set(0,0),this.onLockChange&&this.onLockChange(this.isPointerLocked)}),this.domElement.addEventListener("contextmenu",t=>t.preventDefault()),this.domElement.addEventListener("pointerdown",t=>{t.pointerType!=="touch"&&t.button===2&&(this.isRightDragging=!0,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY)}),window.addEventListener("pointerup",t=>{t.pointerType!=="touch"&&t.button===2&&(this.isRightDragging=!1)}),window.addEventListener("pointermove",t=>{if(t.pointerType!=="touch")if(this.isPointerLocked)this.yaw-=t.movementX*.0022,this.pitch=st.clamp(this.pitch-t.movementY*.0022,-1.25,1.15),this.pointerNDC.set(0,0);else{const n=this.domElement.getBoundingClientRect();if(this.pointerNDC.x=(t.clientX-n.left)/n.width*2-1,this.pointerNDC.y=-((t.clientY-n.top)/n.height)*2+1,this.isRightDragging){const i=t.clientX-this.lastMouseX,s=t.clientY-this.lastMouseY;this.lastMouseX=t.clientX,this.lastMouseY=t.clientY,this.yaw-=i*.0046,this.pitch=st.clamp(this.pitch-s*.0042,-1.25,1.15)}}}),this.domElement.addEventListener("touchstart",t=>{t.preventDefault();for(const n of t.changedTouches)this.activeTouches.set(n.identifier,{x:n.clientX,y:n.clientY});if(this.activeTouches.size===1){const n=t.touches[0];this.lastSingleTouchX=n.clientX,this.lastSingleTouchY=n.clientY,this.lastPinchDist=null,this._updateNDCFromClient(n.clientX,n.clientY),this.touchMode==="spray"&&this.onTouchSpray&&this.onTouchSpray(!0)}else if(this.activeTouches.size>=2){this.onTouchSpray&&this.onTouchSpray(!1);const n=t.touches[0],i=t.touches[1];this.lastPinchDist=Math.hypot(i.clientX-n.clientX,i.clientY-n.clientY),this.lastMidX=(n.clientX+i.clientX)*.5,this.lastMidY=(n.clientY+i.clientY)*.5}},{passive:!1}),this.domElement.addEventListener("touchmove",t=>{t.preventDefault();for(const n of t.changedTouches)this.activeTouches.set(n.identifier,{x:n.clientX,y:n.clientY});if(t.touches.length===1){const n=t.touches[0];if(this.touchMode==="spray")this._updateNDCFromClient(n.clientX,n.clientY),this.onTouchSpray&&this.onTouchSpray(!0);else{const i=n.clientX-this.lastSingleTouchX,s=n.clientY-this.lastSingleTouchY;this.lastSingleTouchX=n.clientX,this.lastSingleTouchY=n.clientY,this.yaw-=i*.0055,this.pitch=st.clamp(this.pitch-s*.005,-1.25,1.15)}}else if(t.touches.length>=2){const n=t.touches[0],i=t.touches[1],s=Math.hypot(i.clientX-n.clientX,i.clientY-n.clientY),o=(n.clientX+i.clientX)*.5,a=(n.clientY+i.clientY)*.5;if(this.lastPinchDist!==null){const l=s-this.lastPinchDist,c=new C(0,0,-1).applyQuaternion(this.camera.quaternion);this.camera.position.addScaledVector(c,l*.015),this.targetEyeHeight=st.clamp(this.camera.position.y,.55,5.4),this.eyeHeight=this.targetEyeHeight,this._clampBounds();const h=o-this.lastMidX,u=a-this.lastMidY;this.yaw-=h*.0052,this.pitch=st.clamp(this.pitch-u*.0046,-1.25,1.15)}this.lastPinchDist=s,this.lastMidX=o,this.lastMidY=a}},{passive:!1});const e=t=>{for(const n of t.changedTouches)this.activeTouches.delete(n.identifier);t.touches.length<2&&(this.lastPinchDist=null),t.touches.length===0?this.onTouchSpray&&this.onTouchSpray(!1):t.touches.length===1&&(this.lastSingleTouchX=t.touches[0].clientX,this.lastSingleTouchY=t.touches[0].clientY)};this.domElement.addEventListener("touchend",e,{passive:!0}),this.domElement.addEventListener("touchcancel",e,{passive:!0}),this.domElement.addEventListener("wheel",t=>{if(t.preventDefault(),t.shiftKey){const i=t.deltaY||t.deltaX;i!==0&&this.onCycleNozzle&&this.onCycleNozzle(Math.sign(i));return}pr.set(0,0,-1).applyQuaternion(this.camera.quaternion);const n=-Math.sign(t.deltaY)*.48;this.camera.position.addScaledVector(pr,n),this.targetEyeHeight=st.clamp(this.camera.position.y,.55,5.4),this.eyeHeight=this.targetEyeHeight,this._clampBounds()},{passive:!1})}_applyRotation(){Xu.set(this.pitch,this.yaw,0,"YXZ"),this.camera.quaternion.setFromEuler(Xu)}_clampBounds(){this.camera.position.x=st.clamp(this.camera.position.x,-9.1,9.1),this.camera.position.z=st.clamp(this.camera.position.z,-9.1,9.1),this.camera.position.y=st.clamp(this.camera.position.y,.52,5.5)}resetPitch(){this.pitch=0,this._applyRotation()}getPitchDegrees(){return Math.round(st.radToDeg(this.pitch))}update(e,t=!1){if(t){this.isMoving=!1;return}if(this.poseAnim){const s=this.poseAnim;s.t=Math.min(1,s.t+e/s.duration);const o=1-Math.pow(1-s.t,3);this.camera.position.lerpVectors(s.startPos,s.endPos,o),this.yaw=st.lerp(s.startYaw,s.endYaw,o),this.pitch=st.lerp(s.startPitch,s.endPitch,o),this.eyeHeight=this.camera.position.y,this.targetEyeHeight=this.eyeHeight,this._applyRotation(),s.t>=1&&(this.poseAnim=null);return}const n=1.65;(this.keys.has("KeyQ")||this.keys.has("ArrowLeft"))&&(this.yaw+=n*e),(this.keys.has("KeyE")||this.keys.has("ArrowRight"))&&(this.yaw-=n*e);const i=1.35;if((this.keys.has("ArrowUp")||this.keys.has("KeyT")||this.keys.has("PageUp")||this.virtualInput.pitchUp)&&(this.pitch=st.clamp(this.pitch+i*e,-1.25,1.15)),(this.keys.has("ArrowDown")||this.keys.has("KeyG")||this.keys.has("PageDown")||this.virtualInput.pitchDown)&&(this.pitch=st.clamp(this.pitch-i*e,-1.25,1.15)),(this.keys.has("Home")||this.keys.has("KeyH"))&&(this.pitch+=(0-this.pitch)*Math.min(1,e*12)),this._applyRotation(),pr.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),fl.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),wi.set(0,0,0),(this.keys.has("KeyW")||this.virtualInput.forward)&&wi.add(pr),(this.keys.has("KeyS")||this.virtualInput.back)&&wi.sub(pr),(this.keys.has("KeyD")||this.virtualInput.right)&&wi.add(fl),(this.keys.has("KeyA")||this.virtualInput.left)&&wi.sub(fl),this.isMoving=wi.lengthSq()>.001,this.isMoving){wi.normalize();const s=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?2.4:4.2;this.camera.position.addScaledVector(wi,s*e)}this.keys.has("KeyC")||this.keys.has("ControlLeft")||this.virtualInput.down?this.targetEyeHeight=Math.max(.58,this.targetEyeHeight-2.6*e):(this.keys.has("Space")||this.virtualInput.up)&&(this.targetEyeHeight=Math.min(4.85,this.targetEyeHeight+2.8*e)),this.eyeHeight+=(this.targetEyeHeight-this.eyeHeight)*Math.min(1,e*11),this.camera.position.y=this.eyeHeight,this._clampBounds()}}const pr=new C,fl=new C,wi=new C,Xu=new gn(0,0,0,"YXZ");class tS{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.nodes={}}ensureInit(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.initialized=!0;const t=this.ctx.createGain();t.gain.value=this.muted?0:.72,t.connect(this.ctx.destination),this.nodes.master=t;const n=this.ctx.sampleRate,i=n*2,s=this.ctx.createBuffer(1,i,n),o=s.getChannelData(0);for(let E=0;E<i;E++)o[E]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=s,a.loop=!0;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.75;const c=this.ctx.createBiquadFilter();c.type="highshelf",c.frequency.value=4200,c.gain.value=4;const h=this.ctx.createGain();h.gain.value=1e-4,a.connect(l),l.connect(c),c.connect(h),h.connect(t),a.start();const u=this.ctx.createBufferSource();u.buffer=s,u.loop=!0;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=520,d.Q.value=1.6;const f=this.ctx.createGain();f.gain.value=1e-4,u.connect(d),d.connect(f),f.connect(t),u.start();const g=this.ctx.createBufferSource();g.buffer=s,g.loop=!0;const x=this.ctx.createBiquadFilter();x.type="highpass",x.frequency.value=3400;const m=this.ctx.createGain();m.gain.value=1e-4,g.connect(x),x.connect(m),m.connect(t),g.start();const p=this.ctx.createOscillator();p.type="sawtooth",p.frequency.value=54;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=140;const y=this.ctx.createGain();y.gain.value=.018,p.connect(v),v.connect(y),y.connect(t),p.start();const _=this.ctx.createOscillator();_.frequency.value=27;const w=this.ctx.createGain();w.gain.value=0,_.connect(w),w.connect(l.frequency),_.start();const T=this.ctx.createBufferSource();T.buffer=s,T.loop=!0;const b=this.ctx.createBiquadFilter();b.type="lowpass",b.frequency.value=340;const A=this.ctx.createGain();A.gain.value=.028;const S=this.ctx.createOscillator();S.frequency.value=.14;const M=this.ctx.createGain();M.gain.value=.018,S.connect(M),M.connect(A.gain),S.start(),T.connect(b),b.connect(A),A.connect(t),T.start(),this.gullCooldown=9,this.popCooldown=0,this.nodes={master:t,sprayFilter:l,sprayGain:h,impactFilter:d,impactGain:f,scrubGain:m,motorOsc:p,motorGain:y,turboDepth:w,surfGain:A}}playBarnaclePop(){if(!this.initialized||!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle";const i=1400+Math.random()*900;t.frequency.setValueAtTime(i,e),t.frequency.exponentialRampToValueAtTime(420,e+.028),n.gain.setValueAtTime(.055,e),n.gain.exponentialRampToValueAtTime(.001,e+.032),t.connect(n),n.connect(this.nodes.master),t.start(e),t.stop(e+.036)}playDistantSeagull(){if(!this.initialized||!this.ctx||this.muted)return;const e=this.ctx.currentTime;for(let t=0;t<2;t++){const n=e+t*.42,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(1650+t*140,n),i.frequency.exponentialRampToValueAtTime(2150,n+.12),i.frequency.exponentialRampToValueAtTime(1320,n+.34),s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.018,n+.07),s.gain.exponentialRampToValueAtTime(1e-4,n+.36),i.connect(s),s.connect(this.nodes.master),i.start(n),i.stop(n+.38)}}tickAmbient(e,t=!1){!this.initialized||!this.ctx||this.muted||(this.gullCooldown-=e,this.gullCooldown<=0&&(this.gullCooldown=16+Math.random()*18,this.playDistantSeagull()),t&&(this.popCooldown-=e,this.popCooldown<=0&&(this.popCooldown=.09+Math.random()*.14,this.playBarnaclePop())))}setMuted(e){this.muted=e,this.nodes.master&&this.ctx&&this.nodes.master.gain.setTargetAtTime(e?0:.72,this.ctx.currentTime,.03)}updateSpray({isSpraying:e,nozzle:t,washer:n,hitDist:i,maxRange:s,materialType:o,strippingDirt:a,timeScale:l=1}){if(!this.initialized||!this.ctx)return;const c=this.ctx.currentTime,h=Math.min(1.6,n.psi/2200),u=i!==null&&i<=s,d=u?Math.max(.25,1-i/(s*1.15)):0,f=l===0?.001:Math.max(.35,Math.min(1.75,Math.pow(l,.52)));if(e&&l>.001){const g=(.16+.09*h)*(t.isSoap?.7:1);if(this.nodes.sprayGain.gain.setTargetAtTime(g,c,.035),this.nodes.sprayFilter.frequency.setTargetAtTime(t.pitchHz*(.9+.25*h)*f,c,.04),this.nodes.turboDepth.gain.setTargetAtTime(t.isTurbo?680*f:0,c,.04),this.nodes.motorOsc.frequency.setTargetAtTime((56+h*16)*f,c,.08),this.nodes.motorGain.gain.setTargetAtTime(.042,c,.06),u){let x=480,m=1.4;o==="fiberglass"?(x=340,m=2.1):o==="metal"?(x=920,m=3.2):o==="wood"?(x=420,m=1.5):o==="concrete"&&(x=660,m=.9),this.nodes.impactFilter.frequency.setTargetAtTime(x*f,c,.03),this.nodes.impactFilter.Q.setTargetAtTime(m,c,.03),this.nodes.impactGain.gain.setTargetAtTime((.18+.14*d)*h,c,.03)}else this.nodes.impactGain.gain.setTargetAtTime(1e-4,c,.05);this.nodes.scrubGain.gain.setTargetAtTime(a&&u&&!t.isSoap?.085*d:1e-4,c,.04)}else this.nodes.sprayGain.gain.setTargetAtTime(1e-4,c,.05),this.nodes.impactGain.gain.setTargetAtTime(1e-4,c,.05),this.nodes.scrubGain.gain.setTargetAtTime(1e-4,c,.05),this.nodes.turboDepth.gain.setTargetAtTime(0,c,.04),this.nodes.motorOsc.frequency.setTargetAtTime(48*Math.max(.35,f),c,.15),this.nodes.motorGain.gain.setTargetAtTime(l===0?1e-4:.015,c,.15)}playPartDing(){if(this.ensureInit(),!this.ctx||this.muted)return;const e=this.ctx.currentTime;[880,1318.5,1760].forEach((n,i)=>{const s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n,e+i*.045),o.gain.setValueAtTime(1e-4,e+i*.045),o.gain.exponentialRampToValueAtTime(.18/(i+1),e+i*.045+.015),o.gain.exponentialRampToValueAtTime(1e-4,e+i*.045+.78),s.connect(o),o.connect(this.nodes.master),s.start(e+i*.045),s.stop(e+i*.045+.82)})}playClumpPop(){if(!this.initialized||!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine";const i=260+Math.random()*140;t.frequency.setValueAtTime(i,e),t.frequency.exponentialRampToValueAtTime(95,e+.048),n.gain.setValueAtTime(.065,e),n.gain.exponentialRampToValueAtTime(.001,e+.052),t.connect(n),n.connect(this.nodes.master),t.start(e),t.stop(e+.056)}playSurpriseChime(){if(this.ensureInit(),!this.ctx||this.muted)return;const e=this.ctx.currentTime;[659.25,880,1174.66,1567.98].forEach((n,i)=>{const s=e+i*.06,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(n,s),a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.16/(1+i*.25),s+.015),a.gain.exponentialRampToValueAtTime(1e-4,s+.55),o.connect(a),a.connect(this.nodes.master),o.start(s),o.stop(s+.58)})}playJobCompleteFanfare(){if(this.ensureInit(),!this.ctx||this.muted)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{const s=e+i*.075,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(n,s),a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.14,s+.02),a.gain.exponentialRampToValueAtTime(1e-4,s+1.15),o.connect(a),a.connect(this.nodes.master),o.start(s),o.stop(s+1.2)})}playCashSound(){if(this.ensureInit(),!this.ctx||this.muted)return;const e=this.ctx.currentTime;[1174.66,1567.98].forEach((t,n)=>{const i=e+n*.06,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,i),o.gain.setValueAtTime(.14,i),o.gain.exponentialRampToValueAtTime(1e-4,i+.35),s.connect(o),o.connect(this.nodes.master),s.start(i),s.stop(i+.38)})}playNozzleClick(){if(this.ensureInit(),!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(640,e),t.frequency.exponentialRampToValueAtTime(190,e+.045),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(n),n.connect(this.nodes.master),t.start(e),t.stop(e+.06)}}const No=[{label:"0×",value:0,title:"Freeze-Frame Simulation"},{label:"0.1×",value:.1,title:"Bullet-Time Water Physics"},{label:"0.25×",value:.25,title:"Quarter Speed Slow-Mo"},{label:"0.5×",value:.5,title:"Half Speed"},{label:"1×",value:1,title:"Realtime (Default)"},{label:"2×",value:2,title:"2× Fast Forward"},{label:"4×",value:4,title:"4× Turbo Simulation"}];class nS{constructor(e){this.onTimeScaleChange=e,this.timeScale=1,this.expanded=window.innerWidth>820,this.frameTimes=new Float32Array(90),this.frameCursor=0,this.frameFilled=0,this.uiAccum=0,this._bindDom(),this._renderPresets(),this.setTimeScale(1),!this.expanded&&this.bodyWrap&&this.toggleBtn&&(this.bodyWrap.classList.add("collapsed"),this.toggleBtn.textContent="▸",this.toggleBtn.setAttribute("aria-expanded","false"))}_bindDom(){this.panel=document.getElementById("debug-panel"),this.toggleBtn=document.getElementById("btn-debug-toggle"),this.fpsValue=document.getElementById("dbg-fps"),this.lowFpsValue=document.getElementById("dbg-low-fps"),this.msValue=document.getElementById("dbg-ms"),this.callsValue=document.getElementById("dbg-calls"),this.trisValue=document.getElementById("dbg-tris"),this.culledValue=document.getElementById("dbg-culled"),this.resValue=document.getElementById("dbg-res"),this.dropsValue=document.getElementById("dbg-drops"),this.mistValue=document.getElementById("dbg-mist"),this.speedLabel=document.getElementById("dbg-speed-label"),this.speedSlider=document.getElementById("dbg-speed-slider"),this.presetsWrap=document.getElementById("dbg-speed-presets"),this.bodyWrap=document.getElementById("dbg-body"),this.canvas=document.getElementById("dbg-sparkline"),this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.toggleBtn&&this.toggleBtn.addEventListener("click",()=>this.toggleExpanded()),this.speedSlider&&this.speedSlider.addEventListener("input",e=>{const t=parseFloat(e.target.value);this.setTimeScale(t)}),window.addEventListener("keydown",e=>{e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")||(e.code==="KeyP"?this.panel.classList.contains("hidden")?this.panel.classList.remove("hidden"):this.panel.classList.add("hidden"):e.code==="BracketLeft"?this.stepPreset(-1):e.code==="BracketRight"?this.stepPreset(1):e.code==="Backslash"&&this.setTimeScale(1))})}_renderPresets(){if(this.presetsWrap){this.presetsWrap.innerHTML="";for(const e of No){const t=document.createElement("button");t.type="button",t.className="dbg-preset-btn",t.dataset.speed=String(e.value),t.textContent=e.label,t.title=e.title,t.addEventListener("click",()=>this.setTimeScale(e.value)),this.presetsWrap.appendChild(t)}}}toggleExpanded(){this.expanded=!this.expanded,this.bodyWrap&&this.bodyWrap.classList.toggle("collapsed",!this.expanded),this.toggleBtn&&(this.toggleBtn.textContent=this.expanded?"▾":"▸",this.toggleBtn.setAttribute("aria-expanded",String(this.expanded)))}stepPreset(e){let t=0,n=1/0;No.forEach((s,o)=>{const a=Math.abs(s.value-this.timeScale);a<n&&(n=a,t=o)});const i=Math.max(0,Math.min(No.length-1,t+e));this.setTimeScale(No[i].value)}setTimeScale(e){if(this.timeScale=Math.max(0,Math.min(5,Math.round(e*100)/100)),this.speedSlider&&(this.speedSlider.value=String(this.timeScale)),this.speedLabel){const t=this.timeScale===0?"PAUSED":this.timeScale<.99?"SLOW-MO":this.timeScale>1.01?"FAST":"REALTIME";this.speedLabel.textContent=`${this.timeScale.toFixed(2).replace(/\.00$/,".0")}× · ${t}`,this.speedLabel.dataset.mode=t.toLowerCase()}if(this.presetsWrap)for(const t of this.presetsWrap.children){const n=parseFloat(t.dataset.speed);t.classList.toggle("active",Math.abs(n-this.timeScale)<.015)}this.onTimeScaleChange&&this.onTimeScaleChange(this.timeScale)}recordFrame(e,t,n){const i=Math.max(.1,e*1e3);if(this.frameTimes[this.frameCursor]=i,this.frameCursor=(this.frameCursor+1)%this.frameTimes.length,this.frameFilled<this.frameTimes.length&&this.frameFilled++,this.uiAccum+=e,this.uiAccum<.14)return;this.uiAccum=0;const s=this.frameFilled;if(s===0)return;let o=0;const a=new Float32Array(s);for(let d=0;d<s;d++){const f=this.frameTimes[d];o+=f,a[d]=f}a.sort();const l=o/s,c=Math.round(1e3/l),h=a[Math.min(s-1,Math.floor(s*.95))],u=Math.round(1e3/Math.max(.1,h));if(this.fpsValue&&(this.fpsValue.textContent=`${c} FPS`,this.fpsValue.className=`dbg-fps-num ${c>=45?"good":c>=30?"warn":"bad"}`),this.lowFpsValue&&(this.lowFpsValue.textContent=`${u}`),this.msValue&&(this.msValue.textContent=`${l.toFixed(1)} ms`),t&&t.info&&(this.callsValue&&(this.callsValue.textContent=String(t.info.render.calls)),this.trisValue)){const d=t.info.render.triangles;this.trisValue.textContent=d>=1e3?`${(d/1e3).toFixed(1)}k`:String(d)}n&&(this.dropsValue&&(this.dropsValue.textContent=String(n.droplets??0)),this.mistValue&&(this.mistValue.textContent=String(n.mist??0)),this.culledValue&&(this.culledValue.textContent=String(n.culled??0)),this.resValue&&(this.resValue.textContent=`${Math.round((n.resScale??1)*100)}%`)),this.expanded&&this.ctx&&this._drawSparkline()}_drawSparkline(){const e=this.ctx,t=this.canvas.width,n=this.canvas.height;e.clearRect(0,0,t,n),e.strokeStyle="rgba(74, 222, 128, 0.25)",e.lineWidth=1;const i=n-22.22/45*n;e.beginPath(),e.moveTo(0,i),e.lineTo(t,i),e.stroke();const s=this.frameTimes.length,o=t/s;for(let a=0;a<s;a++){const l=(this.frameCursor+a)%s,c=this.frameTimes[l];if(c<=0)continue;const h=Math.min(1,c/45),u=Math.max(2,h*n),d=1e3/c;e.fillStyle=d>=45?"#4ade80":d>=30?"#fbbf24":"#f87171",e.fillRect(a*o,n-u,Math.max(1.4,o-.8),u)}}}class iS{constructor(e){this.canvas=e,this.ctx=e?e.getContext("2d"):null,this.drops=[],this.maxDrops=36,this.spawnAccum=0,this.canvas&&(this._resize(),window.addEventListener("resize",()=>this._resize()))}_resize(){if(!this.canvas)return;const e=Math.min(window.devicePixelRatio||1,1.5);this.w=window.innerWidth,this.h=window.innerHeight,this.canvas.width=Math.floor(this.w*e),this.canvas.height=Math.floor(this.h*e),this.ctx.setTransform(e,0,0,e,0,0)}spawnSplash(e=1){if(!this.ctx||this.drops.length>=this.maxDrops)return;let t=Math.random()*this.w,n=Math.random()*this.h;const i=(t-this.w*.5)/(this.w*.5),s=(n-this.h*.5)/(this.h*.5);if(i*i+s*s<.22){const a=Math.atan2(s||.1,i||.1);t=this.w*(.5+Math.cos(a)*(.35+Math.random()*.12)),n=this.h*(.5+Math.sin(a)*(.35+Math.random()*.12))}const o=(4+Math.random()*11)*(.75+e*.35);this.drops.push({x:t,y:n,r:o,vy:o>9?14+Math.random()*24:2+Math.random()*6,alpha:.45+Math.random()*.35,age:0,life:2.4+Math.random()*3.2})}update(e,t=0){if(!this.ctx)return;if(t>0&&e>0)for(this.spawnAccum+=t*e;this.spawnAccum>=1;)this.spawnAccum-=1,this.spawnSplash(Math.min(1.4,t*.15));if(this.drops.length===0)return;const n=this.ctx;n.clearRect(0,0,this.w,this.h);for(let i=this.drops.length-1;i>=0;i--){const s=this.drops[i];if(s.age+=e,s.age>=s.life||s.y-s.r>this.h){this.drops.splice(i,1);continue}s.r>8.5&&(s.vy=Math.min(85,s.vy+22*e),s.y+=s.vy*e,s.x+=Math.sin(s.age*4.5+s.r)*4*e);const o=s.age/s.life,a=o<.12?o/.12:1-Math.pow(Math.max(0,(o-.35)/.65),1.6),l=s.alpha*a;if(l<=.01)continue;const c=s.r*.92,h=s.r*(s.r>8.5?1.18:1.02);n.save(),n.translate(s.x,s.y);const u=n.createRadialGradient(-c*.25,-h*.3,c*.1,0,0,h);u.addColorStop(0,`rgba(255, 255, 255, ${l*.52})`),u.addColorStop(.55,`rgba(186, 230, 253, ${l*.16})`),u.addColorStop(.88,`rgba(14, 116, 144, ${l*.22})`),u.addColorStop(1,`rgba(255, 255, 255, ${l*.38})`),n.beginPath(),n.ellipse(0,0,c,h,0,0,Math.PI*2),n.fillStyle=u,n.fill(),n.beginPath(),n.arc(0,h*.12,c*.65,.25*Math.PI,.75*Math.PI),n.strokeStyle=`rgba(255, 255, 255, ${l*.65})`,n.lineWidth=Math.max(1,s.r*.16),n.lineCap="round",n.stroke(),n.beginPath(),n.arc(-c*.28,-h*.32,Math.max(1,s.r*.18),0,Math.PI*2),n.fillStyle=`rgba(255, 255, 255, ${l*.85})`,n.fill(),n.restore()}this.drops.length===0&&n.clearRect(0,0,this.w,this.h)}clear(){this.drops.length=0,this.ctx&&this.ctx.clearRect(0,0,this.w,this.h)}}const xt=new Nt,Fo=new C,qu=new re,Yu=new re,ju=new re;class sS{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){const e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,i=e?e.count/3:t.count/3,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;e&&(h=e.getX(h),u=e.getX(u),d=e.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),xt.a.fromBufferAttribute(t,h),xt.b.fromBufferAttribute(t,u),xt.c.fromBufferAttribute(t,d),c*=xt.getArea(),s[l]=c}const o=new Float32Array(i);let a=0;for(let l=0;l<i;l++)a+=s[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,i){const s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,i)}sampleFaceIndex(){const e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){const t=this.distribution;let n=0,i=t.length-1,s=-1;for(;n<=i;){const o=Math.ceil((n+i)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?i=o-1:n=o+1}return s}sampleFace(e,t,n,i,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);const l=this.indexAttribute;let c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),xt.a.fromBufferAttribute(this.positionAttribute,c),xt.b.fromBufferAttribute(this.positionAttribute,h),xt.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(xt.a,o).addScaledVector(xt.b,a).addScaledVector(xt.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(xt.a.fromBufferAttribute(this.normalAttribute,c),xt.b.fromBufferAttribute(this.normalAttribute,h),xt.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(xt.a,o).addScaledVector(xt.b,a).addScaledVector(xt.c,1-(o+a)).normalize()):xt.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(xt.a.fromBufferAttribute(this.colorAttribute,c),xt.b.fromBufferAttribute(this.colorAttribute,h),xt.c.fromBufferAttribute(this.colorAttribute,u),Fo.set(0,0,0).addScaledVector(xt.a,o).addScaledVector(xt.b,a).addScaledVector(xt.c,1-(o+a)),i.r=Fo.x,i.g=Fo.y,i.b=Fo.z),s!==void 0&&this.uvAttribute!==void 0&&(qu.fromBufferAttribute(this.uvAttribute,c),Yu.fromBufferAttribute(this.uvAttribute,h),ju.fromBufferAttribute(this.uvAttribute,u),s.set(0,0).addScaledVector(qu,o).addScaledVector(Yu,a).addScaledVector(ju,1-(o+a))),this}}function rS(r){let e=0;for(const a of r)e+=a.pos.length/3;const t=new Float32Array(e*3),n=new Float32Array(e*3),i=new Float32Array(e*3);let s=0;for(const a of r)t.set(a.pos,s),n.set(a.norm,s),i.set(a.col,s),s+=a.pos.length;const o=new ft;return o.setAttribute("position",new We(t,3)),o.setAttribute("normal",new We(n,3)),o.setAttribute("color",new We(i,3)),o.computeBoundingSphere(),o}function pl(r,e,t,n,i,s,o,a){const h=new yt(e,r,t,8,2,!0);h.translate(0,t*.5,0);const u=h.attributes.position;for(let p=0;p<u.count;p++){let v=u.getX(p),y=u.getY(p),_=u.getZ(p);const w=Math.atan2(_,v),T=st.clamp(y/t,0,1),b=Math.cos(w*6+a*3.1)*.16+Math.sin(w*10+a)*.05,A=T<.3?(1-T*3.3)*.2:0,S=1+b*(.4+.6*(1-T))+A;v*=S,_*=S,T>.85&&(y+=Math.sin(w*6+a*2)*t*.11),u.setXYZ(p,v,y,_)}const d=h.toNonIndexed();d.computeVertexNormals(),h.dispose();const f=new Ji(e*.96,t*.52,8,1,!0);f.rotateX(Math.PI),f.translate(0,t*.72,0);const g=f.toNonIndexed();g.computeVertexNormals(),f.dispose();const x=new xe().makeTranslation(n,0,i).multiply(new xe().makeRotationFromEuler(new gn(s,a*6.28,o))),m=(p,v)=>{p.applyMatrix4(x);const y=p.attributes.position.array,_=p.attributes.normal.array,w=new Float32Array(y.length);for(let b=0;b<y.length;b+=3){const A=y[b+1],S=st.clamp(A/Math.max(t,.001),0,1);if(v)w[b]=.12,w[b+1]=.1,w[b+2]=.11;else{const M=.92+.08*Math.sin(y[b]*140+y[b+2]*140);w[b]=st.lerp(.46,.84,S)*M,w[b+1]=st.lerp(.48,.81,S)*M,w[b+2]=st.lerp(.39,.72,S)*M}}const T={pos:new Float32Array(y),norm:new Float32Array(_),col:w};return p.dispose(),T};return[m(d,!1),m(g,!0)]}function oS(){const r=[...pl(.036,.017,.028,0,0,.02,-.02,.15),...pl(.025,.011,.02,.034,.018,-.14,.18,1.42),...pl(.02,.009,.017,-.028,.024,.16,.12,2.75)];return rS(r)}function aS(){const r=new Ic(.048,1),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t);const o=1+.34*Math.sin(n*46+s*31)+.24*Math.cos(i*52-n*39);n*=o*1.38,s*=o*1.24,i=i<0?i*.14:i*.42*o,e.setXYZ(t,n,i,s)}return r.computeVertexNormals(),r.computeBoundingSphere(),r}function lS(r){const e=new vt,t=new He({color:14856516,roughness:.22,metalness:.92,emissive:3876356,emissiveIntensity:.18}),n=new He({color:16764736,roughness:.18,metalness:.95,emissive:4533504,emissiveIntensity:.22}),i=new He({color:3817544,roughness:.42,metalness:.85}),s=new He({color:14235678,roughness:.32,metalness:.08}),o=new Jt({color:16775920,roughness:.08,metalness:.1,clearcoat:1,emissive:3682856,emissiveIntensity:.25});if(r==="cannonball"){const a=new ne(new kn(.085,16,14),i);a.position.y=.075;const l=new ne(new Wn(.086,.012,8,20),t);l.position.y=.075,l.rotation.x=Math.PI/2;const c=new ne(new yt(.016,.02,.032,10),t);c.position.y=.165,e.add(a,l,c)}else if(r==="crab"){const a=new ne(new kn(.075,14,10),s);a.scale.set(1.25,.48,.95),a.position.y=.038,e.add(a);for(const c of[-1,1]){const h=new ne(new kn(.032,10,8),s);h.scale.set(1.3,.7,.8),h.position.set(c*.088,.042,.068),e.add(h);for(let u=0;u<3;u++){const d=new ne(new yt(.006,.005,.085,6),s);d.position.set(c*.095,.025,-.045+u*.04),d.rotation.z=c*1.1,e.add(d)}}const l=new Un({color:1118481});for(const c of[-1,1]){const h=new ne(new kn(.01,6,6),l);h.position.set(c*.028,.065,.055),e.add(h)}}else if(r==="compass"){const a=new ne(new yt(.072,.076,.028,18),t);a.position.y=.015;const l=new ne(new yt(.06,.06,.031,18),new He({color:16183516,roughness:.4}));l.position.y=.016;const c=new ne(new ht(.012,.008,.085),s);c.position.y=.035;const h=new ne(new Wn(.022,.005,6,12),t);h.position.set(0,.02,-.088),h.rotation.x=Math.PI/2,e.add(a,l,c,h)}else if(r==="doubloon"){const a=new ne(new yt(.065,.065,.014,18),n);a.position.y=.012;const l=new ne(new Wn(.06,.007,6,18),n);l.position.y=.019,l.rotation.x=Math.PI/2,e.add(a,l)}else if(r==="oyster"){const a=new He({color:8095124,roughness:.55,metalness:.25}),l=new ne(new kn(.075,12,8),a);l.scale.set(1.1,.28,1.25),l.position.y=.02;const c=new ne(new kn(.072,12,8),a);c.scale.set(1.05,.24,1.2),c.position.set(0,.075,-.04),c.rotation.x=-.65;const h=new ne(new kn(.03,14,12),o);h.position.set(0,.046,.015),e.add(l,c,h)}else if(r==="ring"){const a=new ne(new Wn(.048,.012,10,20),n);a.position.y=.048;const l=new ne(new Dc(.024,0),new Jt({color:1096065,roughness:.06,metalness:.1,clearcoat:1,emissive:417606,emissiveIntensity:.4}));l.position.y=.098,e.add(a,l)}else{const a=new ne(new kn(.042,12,10),s);a.position.set(-.04,.04,0);const l=new ne(new Wn(.024,.005,6,14),t);l.position.set(.02,.02,0),l.rotation.x=Math.PI/2;const c=new ne(new ht(.065,.008,.018),n);c.position.set(.065,.02,.015),e.add(a,l,c)}return e.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),e}const cS={marine:[{kind:"cannonball",name:"Sunken Naval Cannonball",icon:"💣",bonus:95},{kind:"crab",name:"Stowaway Red Harbor Crab",icon:"🦀",bonus:65},{kind:"compass",name:"Brass Captain's Compass",icon:"🧭",bonus:85},{kind:"oyster",name:"Luminous Pearl Oyster",icon:"🦪",bonus:110},{kind:"doubloon",name:"Spanish Gold Doubloon",icon:"🪙",bonus:90},{kind:"keys",name:"Lost Marina Boat Keys",icon:"🔑",bonus:55}],vehicle:[{kind:"keys",name:"Lost Vintage Ignition Keys",icon:"🔑",bonus:65},{kind:"ring",name:"Lost Emerald Signet Ring",icon:"💍",bonus:105},{kind:"doubloon",name:"Lucky Collector Gold Coin",icon:"🪙",bonus:80},{kind:"compass",name:"Brass Dash Compass",icon:"🧭",bonus:75}],architectural:[{kind:"cannonball",name:"Buried Historic Cannonball",icon:"💣",bonus:110},{kind:"ring",name:"Ancient Emerald Signet Ring",icon:"💍",bonus:120},{kind:"doubloon",name:"Forgotten Gold Medallion",icon:"🪙",bonus:95},{kind:"compass",name:"Antique Brass Sundial Compass",icon:"🧭",bonus:85},{kind:"oyster",name:"Fossilized Pearl Shell",icon:"🦪",bonus:90}]};class hS{constructor(e,t){this.scene=e,this.onShadowDirty=t||null,this.root=new vt,this.scene.add(this.root),this.barnacleGeo=oS(),this.clumpGeo=aS(),this.barnacleMat=new He({vertexColors:!0,roughness:.84,metalness:.04}),this.clumpMat=new He({color:16777215,roughness:.9,metalness:.02}),this.maxDebris=180,this.debrisCursor=0,this.debrisPool=[];for(let n=0;n<this.maxDebris;n++)this.debrisPool.push({active:!1,pos:new C,vel:new C,rot:new gn,angVel:new C,baseScale:1,age:0,life:0});this.debrisMesh=new Hn(this.clumpGeo,this.clumpMat,this.maxDebris),this.debrisMesh.instanceMatrix.setUsage(Vf),this.debrisMesh.frustumCulled=!1,this.debrisMesh.visible=!1,this.root.add(this.debrisMesh),this.barnacleMesh=null,this.barnacles=[],this.barnacleCountAlive=0,this.clumpMesh=null,this.clumps=[],this.clumpCountAlive=0,this.surprises=[],this.surprisesFound=0,this.shadowDirtyTimer=0}clear(){this.barnacleMesh&&(this.root.remove(this.barnacleMesh),this.barnacleMesh.dispose(),this.barnacleMesh=null),this.clumpMesh&&(this.root.remove(this.clumpMesh),this.clumpMesh.dispose(),this.clumpMesh=null);for(const e of this.surprises)this.root.remove(e.mesh),e.mesh.traverse(t=>{t.isMesh&&(t.geometry&&t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(n=>n.dispose()):t.material&&t.material.dispose())});this.barnacles=[],this.barnacleCountAlive=0,this.clumps=[],this.clumpCountAlive=0,this.surprises=[],this.surprisesFound=0;for(let e=0;e<this.maxDebris;e++)this.debrisPool[e].active=!1,this.debrisMesh.setMatrixAt(e,ni);this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.visible=!1}populateForJob(e,t){if(this.clear(),!t||t.length===0)return;const n=[],i=[],s=Math.max(220,Math.min(900,Math.floor(1800/Math.max(1,t.length)))),o=new C,a=new C;for(const v of t){const y=v.userData?.washSurface;if(!y||!v.geometry||!v.geometry.attributes.position)continue;v.updateWorldMatrix(!0,!1);const _=(y.dirtStyle??0)<3.5&&(y.crustBase??0)>.2,w=new Ue().getNormalMatrix(v.matrixWorld);let T;try{T=new sS(v).build()}catch{continue}for(let b=0;b<s;b++){T.sample(o,a);const A=o.clone().applyMatrix4(v.matrixWorld);if(A.y<.05)continue;const S=a.clone().applyMatrix3(w).normalize();S.lengthSq()<.01&&S.set(0,1,0);const M={pos:A,normal:S,surface:y,mesh:v,dirtStyle:y.dirtStyle??e.dirtStyle};n.push(M),_&&A.y<=e.waterlineY+.16&&S.y<.72&&i.push(M)}}const l=[];if(i.length>8){const v=Math.min(260,Math.max(95,Math.floor(i.length*.28))),y=Math.min(15,Math.max(6,Math.floor(v/16))),_=[];for(let w=0;w<y;w++)_.push(i[Math.floor(Math.random()*i.length)]);for(let w=0;w<i.length&&l.length<v;w++){const T=i[Math.floor(Math.random()*i.length)];let b=!1;for(let I=0;I<_.length;I++)if(T.pos.distanceToSquared(_[I].pos)<.42){b=!0;break}if(!b&&Math.random()>.14)continue;let A=!1;for(let I=Math.max(0,l.length-18);I<l.length;I++)if(l[I].pos.distanceToSquared(T.pos)<.0055){A=!0;break}if(A)continue;const S=.72+Math.random()*.78,M=new Vt().setFromUnitVectors(Ti,T.normal),E=new Vt().setFromAxisAngle(Ti,Math.random()*Math.PI*2);M.multiply(E),l.push({pos:T.pos.clone().addScaledVector(T.normal,-.003),normal:T.normal.clone(),quat:M,baseScale:S,hp:(.75+Math.random()*.55)*(e.hardness||1),maxHp:(.75+Math.random()*.55)*(e.hardness||1),alive:!0,shake:0,surface:T.surface})}}if(l.length>0){this.barnacles=l,this.barnacleCountAlive=l.length,this.barnacleMesh=new Hn(this.barnacleGeo,this.barnacleMat,l.length),this.barnacleMesh.castShadow=!0,this.barnacleMesh.receiveShadow=!0;for(let v=0;v<l.length;v++){const y=l[v];mt.position.copy(y.pos),mt.quaternion.copy(y.quat),mt.scale.setScalar(y.baseScale),mt.updateMatrix(),this.barnacleMesh.setMatrixAt(v,mt.matrix)}this.barnacleMesh.instanceMatrix.needsUpdate=!0,this.barnacleMesh.computeBoundingSphere(),this.root.add(this.barnacleMesh)}const c=e.category==="cars"?"vehicle":e.category==="boats"?"marine":"architectural",h=cS[c],u=Math.min(3,Math.max(2,n.length>40?3:2)),d=[],f=n.filter(v=>v.pos.y>=.35&&v.normal.y>-.25),g=f.length>=12?f:n,x=[],m=v=>v>5.5?new Se().setHSL(.27+Math.random()*.05,.34,.09+Math.random()*.05):v>4.5?new Se().setHSL(.24+Math.random()*.06,.28,.11+Math.random()*.06):v>3.5?new Se().setHSL(.08+Math.random()*.03,.34,.11+Math.random()*.06):new Se().setHSL(.19+Math.random()*.07,.28,.08+Math.random()*.05);for(let v=0;v<u&&g.length>0;v++){let y=null;for(let E=0;E<40;E++){const I=g[Math.floor(Math.random()*g.length)];if(d.every(D=>D.pos.distanceTo(I.pos)>1.15)){y=I;break}}if(!y)break;const _=h[(v+Math.floor(Math.random()*h.length))%h.length],w=lS(_.kind),T=new Vt().setFromUnitVectors(Ti,y.normal);w.position.copy(y.pos).addScaledVector(y.normal,.005),w.quaternion.copy(T),w.scale.setScalar(.001),w.visible=!1,this.root.add(w);const b={..._,pos:y.pos.clone(),normal:y.normal.clone(),baseQuat:T.clone(),mesh:w,surface:y.surface,clumpIndices:[],found:!1,revealAnim:0},A=this.surprises.length;this.surprises.push(b),d.push(y);const S=new C(1,0,0).cross(y.normal);S.lengthSq()<.01&&S.set(0,0,1).cross(y.normal),S.normalize();const M=new C().crossVectors(y.normal,S).normalize();for(let E=0;E<5;E++){const I=E/5*Math.PI*2,D=E===0?0:.068,L=y.pos.clone().addScaledVector(S,Math.cos(I)*D).addScaledVector(M,Math.sin(I)*D).addScaledVector(y.normal,E===0?.025:.008),N=new Vt().setFromUnitVectors(Ti,y.normal);N.multiply(new Vt().setFromAxisAngle(Ti,Math.random()*Math.PI*2));const F=x.length;b.clumpIndices.push(F),x.push({pos:L,normal:y.normal.clone(),quat:N,baseScale:E===0?1.85:1.35+Math.random()*.35,color:m(y.dirtStyle),hp:(.72+Math.random()*.35)*Math.max(.85,e.hardness||1),maxHp:(.72+Math.random()*.35)*Math.max(.85,e.hardness||1),alive:!0,shake:0,surpriseIdx:A,surface:y.surface})}}const p=Math.min(165,Math.max(70,Math.floor(n.length*.14)));for(let v=0;v<p&&n.length>0;v++){const y=n[Math.floor(Math.random()*n.length)];if(y.dirtStyle<3.5&&y.pos.y>e.waterlineY+.65&&Math.random()>.25||y.dirtStyle===4&&y.pos.y>e.waterlineY+.55&&Math.random()>.22)continue;const _=new Vt().setFromUnitVectors(Ti,y.normal);_.multiply(new Vt().setFromAxisAngle(Ti,Math.random()*Math.PI*2)),x.push({pos:y.pos.clone().addScaledVector(y.normal,-.004),normal:y.normal.clone(),quat:_,baseScale:.72+Math.random()*.92,color:m(y.dirtStyle),hp:(.38+Math.random()*.45)*Math.max(.75,(e.hardness||1)*.85),maxHp:(.38+Math.random()*.45)*Math.max(.75,(e.hardness||1)*.85),alive:!0,shake:0,surpriseIdx:-1,surface:y.surface})}if(x.length>0){this.clumps=x,this.clumpCountAlive=x.length,this.clumpMesh=new Hn(this.clumpGeo,this.clumpMat,x.length),this.clumpMesh.castShadow=!0,this.clumpMesh.receiveShadow=!0;for(let v=0;v<x.length;v++){const y=x[v];mt.position.copy(y.pos),mt.quaternion.copy(y.quat),mt.scale.setScalar(y.baseScale),mt.updateMatrix(),this.clumpMesh.setMatrixAt(v,mt.matrix),this.clumpMesh.setColorAt(v,y.color)}this.clumpMesh.instanceMatrix.needsUpdate=!0,this.clumpMesh.instanceColor&&(this.clumpMesh.instanceColor.needsUpdate=!0),this.clumpMesh.computeBoundingSphere(),this.root.add(this.clumpMesh)}this.onShadowDirty&&this.onShadowDirty()}_spawnTumblingDebris(e,t,n,i,s,o=2){for(let a=0;a<o;a++){const l=this.debrisCursor%this.maxDebris;this.debrisCursor++;const c=this.debrisPool[l];c.active=!0,c.age=0,c.life=1.45+Math.random()*.95,c.baseScale=s*(.48+Math.random()*.45),c.pos.copy(e).addScaledVector(t,.03+Math.random()*.03);const h=1.4+Math.random()*2.6;c.vel.copy(t).multiplyScalar(h*.65).addScaledVector(n,-h*.15).add(uS.set((Math.random()-.5)*h*1.15,.6+Math.random()*1.6,(Math.random()-.5)*h*1.15)),c.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),c.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),this.debrisMesh.setColorAt(l,i)}this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0),this.debrisMesh.visible=!0}applySpray(e,t,n={}){const{nozzlePos:i,sprayDir:s,hitPoint:o,fanHalfAngle:a,power:l,softCut:c,hardCut:h,isSoap:u}=e,d=i.distanceTo(o),f=Math.max(.28,d*a*1.35+.14),g=f*f,x=1/(1+.15*d*d),m=l*x*h*(u?.15:1),p=l*x*c*(u?.35:1);let v=!1,y=!1,_=!1,w=!1;if(this.barnacleMesh&&this.barnacleCountAlive>0){for(let T=0;T<this.barnacles.length;T++){const b=this.barnacles[T];if(!b.alive)continue;const A=b.pos.distanceToSquared(o);if(A>g)continue;const S=1-Math.sqrt(A)/f,M=m*S;if(M>.24)if(b.hp-=(M-.16)*t*2.15,b.shake=1,b.hp<=0)b.alive=!1,this.barnacleCountAlive--,this.barnacleMesh.setMatrixAt(T,ni),v=!0,_=!0,this._spawnTumblingDebris(b.pos,b.normal,s,fS,b.baseScale*.72,2);else{mt.position.copy(b.pos).addScaledVector(b.normal,Math.sin(performance.now()*.08+T)*.004),mt.quaternion.copy(b.quat);const E=.78+.22*st.clamp(b.hp/b.maxHp,0,1);mt.scale.setScalar(b.baseScale*E),mt.updateMatrix(),this.barnacleMesh.setMatrixAt(T,mt.matrix),v=!0}}v&&(this.barnacleMesh.instanceMatrix.needsUpdate=!0,this.barnacleCountAlive===0&&(this.barnacleMesh.visible=!1))}if(this.clumpMesh&&this.clumpCountAlive>0){for(let T=0;T<this.clumps.length;T++){const b=this.clumps[T];if(!b.alive)continue;const A=b.pos.distanceToSquared(o);if(A>g*1.25)continue;const S=1-Math.sqrt(A)/(f*1.12),M=(b.surpriseIdx>=0?m*.7+p*.5:p)*S;if(M>.1)if(b.hp-=M*t*2.6,b.hp<=0)b.alive=!1,this.clumpCountAlive--,this.clumpMesh.setMatrixAt(T,ni),y=!0,w=!0,this._spawnTumblingDebris(b.pos,b.normal,s,b.color,b.baseScale*.92,2),b.surpriseIdx>=0&&this._checkSurpriseUncovered(b.surpriseIdx,s,n.onSurpriseFound);else{const E=st.clamp(b.hp/b.maxHp,.25,1);mt.position.copy(b.pos),mt.quaternion.copy(b.quat),mt.scale.setScalar(b.baseScale*(.55+.45*E)),mt.updateMatrix(),this.clumpMesh.setMatrixAt(T,mt.matrix),y=!0}}y&&(this.clumpMesh.instanceMatrix.needsUpdate=!0,this.clumpCountAlive===0&&(this.clumpMesh.visible=!1))}_&&n.onBarnaclePop&&n.onBarnaclePop(),w&&n.onClumpPop&&n.onClumpPop(),(_||w)&&(this.shadowDirtyTimer=Math.max(this.shadowDirtyTimer,.01))}_checkSurpriseUncovered(e,t,n){const i=this.surprises[e];if(!i||i.found)return;let s=0;for(const o of i.clumpIndices)this.clumps[o]?.alive&&s++;if(s<=1){for(const o of i.clumpIndices){const a=this.clumps[o];a&&a.alive&&(a.alive=!1,this.clumpCountAlive--,this.clumpMesh.setMatrixAt(o,ni),this._spawnTumblingDebris(a.pos,a.normal,t,a.color,a.baseScale,2))}this.clumpMesh&&(this.clumpMesh.instanceMatrix.needsUpdate=!0),i.found=!0,i.revealAnim=.01,i.mesh.visible=!0,this.surprisesFound++,n&&n(i)}}clearForSurface(e){if(!e)return;let t=!1;if(this.barnacleMesh&&this.barnacleCountAlive>0){let n=!1;for(let i=0;i<this.barnacles.length;i++){const s=this.barnacles[i];s.alive&&s.surface===e&&(s.alive=!1,this.barnacleCountAlive--,this.barnacleMesh.setMatrixAt(i,ni),n=!0)}n&&(this.barnacleMesh.instanceMatrix.needsUpdate=!0,this.barnacleCountAlive<=0&&(this.barnacleMesh.visible=!1),t=!0)}if(this.clumpMesh&&this.clumpCountAlive>0){let n=!1;for(let i=0;i<this.clumps.length;i++){const s=this.clumps[i];s.alive&&s.surface===e&&(s.alive=!1,this.clumpCountAlive--,this.clumpMesh.setMatrixAt(i,ni),n=!0)}n&&(this.clumpMesh.instanceMatrix.needsUpdate=!0,this.clumpCountAlive<=0&&(this.clumpMesh.visible=!1),t=!0)}for(const n of this.surprises)!n.found&&n.surface===e&&(n.found=!0,n.revealAnim=.01,n.mesh.visible=!0);t&&this.onShadowDirty&&this.onShadowDirty()}clearAllRemainingEncrustations(){if(this.barnacleMesh&&this.barnacleCountAlive>0){for(let e=0;e<this.barnacles.length;e++)this.barnacles[e].alive=!1,this.barnacleMesh.setMatrixAt(e,ni);this.barnacleCountAlive=0,this.barnacleMesh.instanceMatrix.needsUpdate=!0,this.barnacleMesh.visible=!1}if(this.clumpMesh&&this.clumpCountAlive>0){for(let e=0;e<this.clumps.length;e++)this.clumps[e].alive=!1,this.clumpMesh.setMatrixAt(e,ni);this.clumpCountAlive=0,this.clumpMesh.instanceMatrix.needsUpdate=!0,this.clumpMesh.visible=!1}for(const e of this.surprises)e.found||(e.found=!0,e.revealAnim=.01,e.mesh.visible=!0);this.onShadowDirty&&this.onShadowDirty()}update(e,t){this.shadowDirtyTimer>0&&(this.shadowDirtyTimer+=e,this.shadowDirtyTimer>=.25&&(this.shadowDirtyTimer=0,this.onShadowDirty&&this.onShadowDirty()));for(let i=0;i<this.surprises.length;i++){const s=this.surprises[i];if(s.found){if(s.revealAnim<1){s.revealAnim=Math.min(1,s.revealAnim+e*3.6);const o=s.revealAnim,a=1+Math.sin(o*Math.PI)*.28;s.mesh.scale.setScalar(o*a)}else if(s.mesh.scale.setScalar(1),s.kind==="crab"){const o=Math.sin(t*7.5+i)*.14;s.mesh.quaternion.copy(s.baseQuat).multiply(dS.setFromAxisAngle(Ti,o))}}}if(!this.debrisMesh.visible)return;let n=!1;for(let i=0;i<this.maxDebris;i++){const s=this.debrisPool[i];if(!s.active)continue;if(s.age+=e,s.age>=s.life){s.active=!1,this.debrisMesh.setMatrixAt(i,ni);continue}n=!0,s.vel.y-=9.8*e,s.pos.addScaledVector(s.vel,e),s.pos.y<.028&&(s.pos.y=.028,s.vel.y=Math.abs(s.vel.y)*.3,s.vel.x*=.72,s.vel.z*=.72,s.angVel.multiplyScalar(.75)),s.rot.x+=s.angVel.x*e,s.rot.y+=s.angVel.y*e,s.rot.z+=s.angVel.z*e;const o=s.age>s.life*.72?1-(s.age-s.life*.72)/(s.life*.28):1;mt.position.copy(s.pos),mt.rotation.copy(s.rot),mt.scale.setScalar(Math.max(.001,s.baseScale*o)),mt.updateMatrix(),this.debrisMesh.setMatrixAt(i,mt.matrix)}this.debrisMesh.instanceMatrix.needsUpdate=!0,n||(this.debrisMesh.visible=!1)}}const mt=new ut,ni=new xe().makeScale(0,0,0),Ti=new C(0,1,0);new C;new C;new C;new C;new C;new C;const uS=new C,dS=new Vt,fS=new Se(14473416);ft.prototype.computeBoundsTree=Ey;ft.prototype.disposeBoundsTree=Cy;ne.prototype.raycast=Ty;const $u=[{id:"midday",label:"☀ Day"},{id:"sunset",label:"🌅 Sunset"},{id:"overcast",label:"☁ Mist"},{id:"night",label:"🌙 Night"}];class pS{constructor(){this.progress=Iy(),this.activeNozzleId="25",this.isVerticalFan=!1,this.isSpraying=!1,this.dirtVisionStrength=0,this.currentJobIndex=0,this.jobFinishedFlag=!1,this.lastHudSync=0,this.timeScale=1,this.simElapsed=0,this.lightingIdx=0,this.vantageIdx=0,this.zenMode=!1,this.flowStreak=0,this.beforeSnapshotUrl=null;const e=window.innerWidth<=900;this.basePixelRatio=Math.min(window.devicePixelRatio||1,e?1.5:1.75),this.resScale=1,this.drsAvgMs=16.6,this.drsCooldown=1.2,this._frustum=new Dr,this._projScreenMatrix=new xe,this._rayTargets=[],this.sharedUniforms={uTime:{value:0},uDirtVision:{value:0}},this._initRendererAndScene(),this._initSystems(),this._initDialogFallbacks(),this._initUI(),this._bindInputs(),this.loadJobByIndex(0).then(()=>{this._animate()})}get activeWasher(){return Lo.find(e=>e.id===this.progress.activeWasherId)||Lo[0]}get activeNozzle(){return Uo[this.activeNozzleId]||Uo[25]}get hasExtension(){return this.progress.ownedUpgrades.includes("extension_lance")}get flowMultiplier(){return 1+Math.round(this.flowStreak*5)*.1}getUnlockedNozzles(){const e=new Set(this.activeWasher.unlocksNozzles);for(const t of this.progress.ownedWashers){const n=Lo.find(i=>i.id===t);n&&n.unlocksNozzles.forEach(i=>e.add(i))}return this.progress.ownedUpgrades.includes("turbo_nozzle")&&e.add("turbo"),this.progress.ownedUpgrades.includes("foam_cannon")&&e.add("soap"),e}requestShadowUpdate(){this.renderer&&this.renderer.shadowMap&&(this.renderer.shadowMap.needsUpdate=!0)}_initRendererAndScene(){this.container=document.getElementById("canvas-container"),this.renderer=new wx({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.basePixelRatio*this.resScale),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=ed,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ju,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.container.appendChild(this.renderer.domElement),this.scene=new wc,this.camera=new nn(58,window.innerWidth/window.innerHeight,.08,420),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.basePixelRatio*this.resScale),this.renderer.setSize(window.innerWidth,window.innerHeight)})}_initSystems(){const e=new C(.58,.64,.5).normalize();this.waterSystem=new Ky(this.scene,e),this.environment=new WM(this.scene,this.renderer,this.waterSystem,()=>this.requestShadowUpdate()),this.dirtSim=new ky(this.renderer),this.jobManager=new QM(this.scene,this.dirtSim,this.sharedUniforms),this.encrustation=new hS(this.scene,()=>this.requestShadowUpdate()),this.lanceRig=new XM(this.scene),this.cameraRig=new eS(this.camera,this.renderer.domElement),this.audio=new tS,this.lensDroplets=new iS(document.getElementById("lens-fx")),this.debugHUD=new nS(t=>{this.timeScale=t}),this.raycaster=new Vm,this.raycaster.firstHitOnly=!0,this.clock=new Im,this.lanceRig.setWasherStyle(this.activeWasher,this.hasExtension),this.lanceRig.setNozzleStyle(this.activeNozzle,this.isVerticalFan)}_initDialogFallbacks(){if(!("closedBy"in HTMLDialogElement.prototype)){const e=(t,n)=>{const i=n.getBoundingClientRect();return t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom};for(const t of document.querySelectorAll('dialog[closedby="any"]')){let n=!1;t.addEventListener("pointerdown",i=>{n=e(i,t)}),t.addEventListener("pointerup",i=>{n&&e(i,t)&&t.close()})}}}_initUI(){this.ui={reticle:document.getElementById("reticle"),reticleBar:document.getElementById("reticle-bar"),jobTitle:document.getElementById("job-title"),jobSubtitle:document.getElementById("job-subtitle"),overallPct:document.getElementById("overall-pct"),overallBar:document.getElementById("overall-bar"),overallBarWrap:document.getElementById("overall-bar-wrap"),flowPill:document.getElementById("flow-pill"),discoveryPill:document.getElementById("discovery-pill"),partsList:document.getElementById("parts-list"),cashDisplay:document.getElementById("cash-display"),shopCash:document.getElementById("shop-cash"),washerName:document.getElementById("washer-name"),washerPsi:document.getElementById("washer-psi"),nozzleRack:document.getElementById("nozzle-rack"),targetSurfaceLabel:document.getElementById("target-surface-label"),impactPsiReadout:document.getElementById("impact-psi-readout"),impactPsiBar:document.getElementById("impact-psi-bar"),orientBtn:document.getElementById("btn-orient"),orientIcon:document.getElementById("orient-icon"),orientLabel:document.getElementById("orient-label"),toastStack:document.getElementById("toast-stack"),loadingVeil:document.getElementById("loading-veil"),loadingText:document.getElementById("loading-text"),fpsBtn:document.getElementById("btn-fps"),fpsBtnLabel:document.getElementById("fps-btn-label"),lightingBtnLabel:document.getElementById("lighting-btn-label"),viewBtnLabel:document.getElementById("view-btn-label"),muteBtn:document.getElementById("btn-mute"),muteIcon:document.getElementById("mute-icon"),shopDialog:document.getElementById("shop-dialog"),shopWashers:document.getElementById("shop-washers"),shopUpgrades:document.getElementById("shop-upgrades"),jobsDialog:document.getElementById("jobs-dialog"),jobsList:document.getElementById("jobs-list"),compareDialog:document.getElementById("compare-dialog"),compareBeforeImg:document.getElementById("compare-before-img"),compareAfterImg:document.getElementById("compare-after-img"),compareBeforeClip:document.getElementById("compare-before-clip"),compareDivider:document.getElementById("compare-divider"),compareSlider:document.getElementById("compare-slider"),completeDialog:document.getElementById("complete-dialog"),completeTitle:document.getElementById("complete-title"),completeDesc:document.getElementById("complete-desc"),completePayout:document.getElementById("complete-payout"),controlsDialog:document.getElementById("controls-dialog")},document.getElementById("btn-shop").addEventListener("click",()=>this.openShop()),document.getElementById("btn-jobs").addEventListener("click",()=>this.openJobs()),document.getElementById("btn-vision").addEventListener("click",()=>this.triggerDirtVision()),document.getElementById("btn-lighting").addEventListener("click",()=>this.cycleLighting()),document.getElementById("btn-view").addEventListener("click",()=>this.cycleQuickView()),document.getElementById("btn-zen").addEventListener("click",()=>this.toggleZenMode()),document.getElementById("btn-zen-exit").addEventListener("click",()=>this.toggleZenMode(!1)),document.getElementById("btn-compare").addEventListener("click",()=>this.openCompare()),document.getElementById("btn-controls").addEventListener("click",()=>this.openControls()),this.ui.orientBtn.addEventListener("click",()=>this.toggleFanOrientation()),this.ui.fpsBtn.addEventListener("click",()=>this.cameraRig.requestFPSLock()),this.ui.muteBtn.addEventListener("click",()=>this.toggleMute());const e=document.getElementById("job-panel"),t=document.getElementById("btn-job-details");e&&t&&t.addEventListener("click",()=>{const a=e.classList.toggle("collapsed");t.setAttribute("aria-expanded",String(!a))});const n=document.getElementById("btn-more-menu"),i=document.getElementById("more-menu"),s=()=>{i&&i.classList.add("hidden"),n&&n.setAttribute("aria-expanded","false")};n&&i&&(n.addEventListener("click",a=>{a.stopPropagation();const l=i.classList.toggle("hidden");n.setAttribute("aria-expanded",String(!l))}),i.addEventListener("click",a=>{a.target.closest("button")&&s()}),window.addEventListener("pointerdown",a=>{!i.classList.contains("hidden")&&!a.target.closest("#more-menu")&&!a.target.closest("#btn-more-menu")&&s()}));const o=document.getElementById("btn-perf-toggle");o&&o.addEventListener("click",()=>{const a=document.getElementById("debug-panel");a&&a.classList.toggle("hidden")}),this.ui.compareSlider.addEventListener("input",a=>{const l=Number(a.target.value);this.ui.compareBeforeClip.style.clipPath=`inset(0 ${100-l}% 0 0)`,this.ui.compareDivider.style.left=`${l}%`}),document.getElementById("btn-complete-compare").addEventListener("click",()=>{this.ui.completeDialog.close(),this.openCompare()}),document.getElementById("btn-complete-shop").addEventListener("click",()=>{this.ui.completeDialog.close(),this.openShop()}),document.getElementById("btn-complete-next").addEventListener("click",()=>{this.ui.completeDialog.close();const a=(this.currentJobIndex+1)%Yi.length;this.loadJobByIndex(a)}),this.cameraRig.onLockChange=a=>{this.ui.fpsBtn.classList.toggle("active",a),this.ui.fpsBtnLabel.textContent=a?"Exit":"FPS",a&&(this.ui.reticle.style.left="50%",this.ui.reticle.style.top="50%")};for(const a of[this.ui.shopDialog,this.ui.jobsDialog,this.ui.compareDialog,this.ui.completeDialog,this.ui.controlsDialog])a&&a.addEventListener("close",()=>{a.returnValue=""});this._renderBankAndRig(),this._renderNozzleRack(),this._updateReticleShape()}_bindInputs(){const e=this.renderer.domElement,t=()=>this.audio.ensureInit();window.addEventListener("touchstart",t,{passive:!0,once:!0}),this.cameraRig.onTouchSpray=s=>{if(this._isAnyDialogOpen()){const a=this.isSpraying;this.isSpraying=!1,this.ui.reticle.classList.remove("spraying"),a&&this.dirtSim.flushPendingMeasurements(l=>this._onSurfaceCompleted(l));return}const o=this.isSpraying;s&&this.audio.ensureInit(),this.isSpraying=s,this.ui.reticle.classList.toggle("spraying",s),o&&!s&&this.dirtSim.flushPendingMeasurements(a=>this._onSurfaceCompleted(a))},this.cameraRig.onTouchReticle=(s,o)=>{this.ui.reticle.style.left=`${s}px`,this.ui.reticle.style.top=`${o}px`};for(const s of document.querySelectorAll("[data-move]")){const o=s.dataset.move,a=c=>{c.preventDefault(),this.cameraRig.setVirtualInput(o,!0),s.classList.add("pressed")},l=c=>{c.preventDefault(),this.cameraRig.setVirtualInput(o,!1),s.classList.remove("pressed")};s.addEventListener("touchstart",a,{passive:!1}),s.addEventListener("touchend",l,{passive:!1}),s.addEventListener("touchcancel",l,{passive:!1}),s.addEventListener("pointerdown",c=>{c.pointerType!=="touch"&&a(c)}),s.addEventListener("pointerup",c=>{c.pointerType!=="touch"&&l(c)}),s.addEventListener("pointerleave",()=>{this.cameraRig.setVirtualInput(o,!1),s.classList.remove("pressed")})}const n=document.getElementById("btn-pitch-reset");n&&n.addEventListener("click",()=>this.cameraRig.resetPitch()),this.pitchDegEl=document.getElementById("pitch-deg");const i=document.getElementById("btn-touch-mode");i&&i.addEventListener("click",()=>{const s=this.cameraRig.touchMode==="spray"?"look":"spray";this.cameraRig.setTouchMode(s),i.textContent=s==="spray"?"💦 Spray":"👁 Look",i.classList.toggle("active",s==="spray"),this.isSpraying=!1,this.ui.reticle.classList.remove("spraying")}),this.cameraRig.onCycleNozzle=s=>{if(this._isAnyDialogOpen())return;const o=rl.filter(c=>this.getUnlockedNozzles().has(c));if(o.length<=1)return;const l=(Math.max(0,o.indexOf(this.activeNozzleId))+(s>0?1:-1)+o.length)%o.length;this.selectNozzle(o[l])},e.addEventListener("mousedown",s=>{s.button===1&&s.preventDefault()}),e.addEventListener("pointerdown",s=>{s.pointerType!=="touch"&&(s.button===0&&!this._isAnyDialogOpen()?(this.audio.ensureInit(),this.isSpraying=!0,this.ui.reticle.classList.add("spraying")):s.button===1&&!this._isAnyDialogOpen()&&(s.preventDefault(),this._midClickStart={x:s.clientX,y:s.clientY}))}),window.addEventListener("pointerup",s=>{if(s.pointerType!=="touch"){if(s.button===0){const o=this.isSpraying;this.isSpraying=!1,this.ui.reticle.classList.remove("spraying"),o&&this.dirtSim.flushPendingMeasurements(a=>this._onSurfaceCompleted(a))}else if(s.button===1&&this._midClickStart){const o=Math.hypot(s.clientX-this._midClickStart.x,s.clientY-this._midClickStart.y);this._midClickStart=null,o<6&&!this._isAnyDialogOpen()&&this.toggleFanOrientation()}}}),window.addEventListener("pointermove",s=>{s.pointerType!=="touch"&&(this.cameraRig.isPointerLocked||(this.ui.reticle.style.left=`${s.clientX}px`,this.ui.reticle.style.top=`${s.clientY}px`))}),window.addEventListener("keydown",s=>{if(s.code==="KeyB")s.preventDefault(),this.ui.shopDialog.open?this.ui.shopDialog.close():this.openShop();else if(s.code==="KeyJ")s.preventDefault(),this.ui.jobsDialog.open?this.ui.jobsDialog.close():this.openJobs();else if(s.key==="?"||s.code==="KeyK")s.preventDefault(),this.ui.controlsDialog?.open?this.ui.controlsDialog.close():this.openControls();else if((s.code==="Tab"||s.code==="KeyX")&&!this._isAnyDialogOpen())s.preventDefault(),this.triggerDirtVision();else if(s.code==="KeyR"&&!this._isAnyDialogOpen())this.toggleFanOrientation();else if(s.code==="KeyL"&&!this._isAnyDialogOpen())this.cycleLighting();else if(s.code==="KeyV"&&!this._isAnyDialogOpen())this.cycleQuickView();else if(s.code==="KeyZ"&&!this._isAnyDialogOpen())this.toggleZenMode();else if(s.code==="KeyF"&&!this._isAnyDialogOpen())this.cameraRig.requestFPSLock();else if(s.code==="KeyM")this.toggleMute();else if(s.key>="1"&&s.key<="6"&&!this._isAnyDialogOpen()){const o=Number(s.key)-1,a=rl[o];a&&this.selectNozzle(a)}})}openControls(){this.isSpraying=!1,document.pointerLockElement&&document.exitPointerLock(),this.ui.controlsDialog&&!this.ui.controlsDialog.open&&this.ui.controlsDialog.showModal()}_isAnyDialogOpen(){return this.ui.shopDialog.open||this.ui.jobsDialog.open||this.ui.compareDialog.open||this.ui.completeDialog.open||!!this.ui.controlsDialog?.open}_haptic(e=18){if(navigator.vibrate)try{navigator.vibrate(e)}catch{}}toggleMute(){this.audio.ensureInit(),this.audio.setMuted(!this.audio.muted),this.ui.muteIcon.textContent=this.audio.muted?"🔇":"🔊"}toggleZenMode(e){this.zenMode=typeof e=="boolean"?e:!this.zenMode,document.body.classList.toggle("zen-mode",this.zenMode)}cycleLighting(){this.lightingIdx=(this.lightingIdx+1)%$u.length;const e=$u[this.lightingIdx];this.environment.setLightingPreset(e.id),this.ui.lightingBtnLabel.textContent=e.label,this.audio.playNozzleClick(),this.showToast(`Sky: ${Rs[e.id].label}`,null)}cycleQuickView(){const e=Yi[this.currentJobIndex],t=Math.hypot(e.cameraStart.pos[0],e.cameraStart.pos[2])*.92,n=e.cameraStart.target[1],i=[{name:"Hero",pos:e.cameraStart.pos,target:e.cameraStart.target},{name:"Port",pos:[-t*.92,n+.55,.3],target:[0,n,0]},{name:"Stern",pos:[.4,n+.6,-t*.95],target:[0,n,0]},{name:"Starboard",pos:[t*.92,n+.55,-.3],target:[0,n,0]},{name:"Under Keel",pos:[t*.72,.68,t*.35],target:[0,Math.max(.72,n*.7),0]},{name:"High Deck",pos:[t*.75,n+2.4,t*.55],target:[0,n,0]}];this.vantageIdx=(this.vantageIdx+1)%i.length;const s=i[this.vantageIdx];this.cameraRig.animateToPose(s.pos,s.target,.48),this.ui.viewBtnLabel.textContent=s.name,this.audio.playNozzleClick()}_captureHeroSnapshot(){const e=Yi[this.currentJobIndex],t=this.camera.position.clone(),n=this.camera.quaternion.clone(),i=this.lanceRig.root.visible,s=this.lanceRig.hoseMesh.visible;this.lanceRig.root.visible=!1,this.lanceRig.hoseMesh.visible=!1,this.camera.position.set(...e.cameraStart.pos),this.camera.lookAt(...e.cameraStart.target),this.renderer.render(this.scene,this.camera);const o=this.renderer.domElement.toDataURL("image/jpeg",.85);return this.camera.position.copy(t),this.camera.quaternion.copy(n),this.lanceRig.root.visible=i,this.lanceRig.hoseMesh.visible=s,o}openCompare(){this.isSpraying=!1,document.pointerLockElement&&document.exitPointerLock();const e=this._captureHeroSnapshot();this.ui.compareBeforeImg.src=this.beforeSnapshotUrl||e,this.ui.compareAfterImg.src=e,this.ui.compareSlider.value="50",this.ui.compareBeforeClip.style.clipPath="inset(0 50% 0 0)",this.ui.compareDivider.style.left="50%",this.ui.compareDialog.open||this.ui.compareDialog.showModal()}triggerDirtVision(){this.dirtVisionStrength=1.9,this.audio.playNozzleClick();const e=this.dirtSim.surfaces.filter(t=>!t.isCompleted);if(e.length>0&&this.dirtSim.getOverallProgress()>=.85){e.sort((i,s)=>i.cleanProgress-s.cleanProgress);const t=e[0],n=Math.max(1,Math.round((1-t.cleanProgress)*100));this.showToast(`Grime remaining on ${t.label} (~${n}% left)`,null)}}toggleFanOrientation(){this.isVerticalFan=!this.isVerticalFan,this.lanceRig.setNozzleStyle(this.activeNozzle,this.isVerticalFan),this.ui.orientIcon.textContent=this.isVerticalFan?"┃":"━",this.ui.orientLabel.textContent=this.isVerticalFan?"VERT":"HORIZ",this._updateReticleShape(),this.audio.playNozzleClick()}selectNozzle(e){if(!this.getUnlockedNozzles().has(e)){this.showToast(`Unlock ${Uo[e].name} in the Shop (B)!`,null);return}this.activeNozzleId=e,this.lanceRig.setNozzleStyle(this.activeNozzle,this.isVerticalFan),this._renderNozzleRack(),this._updateReticleShape(),this.audio.playNozzleClick()}_updateReticleShape(){const e=this.activeNozzle,t=this.ui.reticleBar;if(e.isTurbo)t.style.width="28px",t.style.height="28px",t.style.borderRadius="50%";else if(e.id==="0")t.style.width="10px",t.style.height="10px",t.style.borderRadius="50%";else{const n=Math.round(18+e.fanHalfAngle*130),i=e.isSoap?14:6;t.style.width=`${this.isVerticalFan?i:n}px`,t.style.height=`${this.isVerticalFan?n:i}px`,t.style.borderRadius="999px"}t.style.borderColor=e.color}async _precompileSceneShaders(){if(!this.renderer.compileAsync)return;const e=[],t=n=>{n&&n.visible===!1&&(n.visible=!0,e.push(n))};t(this.waterSystem?.jetMesh),t(this.waterSystem?.impactMesh),t(this.waterSystem?.dropletPoints),t(this.waterSystem?.mistPoints),t(this.encrustation?.debrisMesh);try{await this.renderer.compileAsync(this.scene,this.camera)}catch{}finally{for(const n of e)n.visible=!1}}async loadJobByIndex(e){this.currentJobIndex=e;const t=Yi[e];this.jobFinishedFlag=!1,this.isSpraying=!1,this.vantageIdx=0,this.flowStreak=0,this.beforeSnapshotUrl=null,this.ui.viewBtnLabel.textContent="View",this.ui.loadingText.textContent=`Hauling "${t.title}" onto dry-dock stands…`,this.ui.loadingVeil.classList.remove("hidden"),await new Promise(n=>setTimeout(n,40));try{await this.jobManager.loadJob(t);try{this.encrustation.populateForJob(t,this.jobManager.raycastTargets)}catch(i){console.warn("Encrustation setup skipped:",i)}this._rayTargets=this.environment.groundMesh?[...this.jobManager.raycastTargets,this.environment.groundMesh]:[...this.jobManager.raycastTargets];for(const i of this._rayTargets)if(i?.geometry&&!i.geometry.boundsTree&&i.geometry.computeBoundsTree)try{i.geometry.computeBoundsTree()}catch{}this.requestShadowUpdate(),this.waterSystem.resetSlipwayWetness(),this.lensDroplets.clear(),this.cameraRig.setPose(t.cameraStart.pos,t.cameraStart.target),this.ui.jobTitle.textContent=t.title,this.ui.jobSubtitle.textContent=t.subtitle,this._renderPartsChecklist(),this._updateOverallHud(),await this._precompileSceneShaders();const n=e;requestAnimationFrame(()=>{this.currentJobIndex===n&&!this.beforeSnapshotUrl&&(this.beforeSnapshotUrl=this._captureHeroSnapshot())}),this._hdrisWarmed||(this._hdrisWarmed=!0,setTimeout(()=>this.environment.prewarmHDRIs(),1500))}catch(n){console.error("Failed to load job:",n),this.showToast("Error loading dry-dock model — retrying.",null)}finally{this.ui.loadingVeil.classList.add("hidden")}}_onSurpriseFound(e){const t=Math.round((e.bonus||65)*this.flowMultiplier);this.progress.money+=t,this.progress.totalEarned+=t,Ts(this.progress),this._renderBankAndRig(),this._updateOverallHud(),this.audio.playSurpriseChime(),this._haptic([20,35,25,35,35]),this.showToast(`${e.icon} Discovery! Uncovered ${e.name}`,t)}_renderBankAndRig(){const e=`$${Math.round(this.progress.money).toLocaleString()}`;this.ui.cashDisplay.textContent=e,this.ui.shopCash.textContent=e;const t=this.activeWasher;this.ui.washerName.textContent=t.name,this.ui.washerPsi.textContent=`${t.psi.toLocaleString()} PSI · ${t.gpm} GPM${this.hasExtension?" · Ext":""}`}_renderNozzleRack(){const e=this.getUnlockedNozzles();this.ui.nozzleRack.innerHTML="";for(const t of rl){const n=Uo[t],i=e.has(t),s=document.createElement("button");s.type="button",s.className=`nozzle-btn${this.activeNozzleId===t?" active":""}`,s.style.setProperty("--nozzle-color",n.color),s.disabled=!i,s.title=i?`${n.name} — ${n.desc}`:"Locked — Upgrade in Shop (B)",s.innerHTML=`
        <span class="nozzle-swatch"></span>
        <span class="nozzle-label">${n.label}</span>
        <span class="nozzle-key">${i?n.key:"🔒"}</span>
      `,s.addEventListener("click",()=>this.selectNozzle(t)),this.ui.nozzleRack.appendChild(s)}}_renderPartsChecklist(){this.ui.partsList.innerHTML="";for(const e of this.dirtSim.surfaces){const t=document.createElement("div");t.className=`part-row${e.isCompleted?" done":""}`,t.dataset.partId=e.id;const n=Math.min(100,Math.floor(e.cleanProgress*100));t.innerHTML=`
        <span class="part-row-name">${e.isCompleted?"✓ ":""}${e.label}</span>
        <span class="part-row-pct">${n}%</span>
      `,this.ui.partsList.appendChild(t)}}_updateOverallHud(){const e=Math.min(100,this.dirtSim.getOverallProgress()*100);if(this.ui.overallPct.textContent=`${e.toFixed(1)}%`,this.ui.overallBar.style.width=`${e}%`,this.ui.overallBarWrap.setAttribute("aria-valuenow",String(Math.round(e))),this.ui.flowPill){const n=this.flowMultiplier;this.ui.flowPill.textContent=n>1.05?`🔥 ${n.toFixed(1)}× FLOW`:"1.0× FLOW",this.ui.flowPill.classList.toggle("hot",n>=1.2)}if(this.ui.discoveryPill&&this.encrustation){const n=this.encrustation.surprises.length,i=this.encrustation.surprisesFound;this.ui.discoveryPill.textContent=i>=n&&n>0?`✨ ${i}/${n} Relics`:`🔍 ${i}/${n} Hidden`,this.ui.discoveryPill.classList.toggle("all-found",n>0&&i>=n)}const t=this.ui.partsList.children;for(let n=0;n<this.dirtSim.surfaces.length&&n<t.length;n++){const i=this.dirtSim.surfaces[n],s=t[n],o=Math.min(100,Math.floor(i.cleanProgress*100));s.className=`part-row${i.isCompleted?" done":""}`,s.children[0].textContent=`${i.isCompleted?"✓ ":""}${i.label}`,s.children[1].textContent=`${o}%`}}showToast(e,t=null){const n=document.createElement("div");n.className="toast",n.innerHTML=t?`<span>✨ ${e}</span><span class="toast-cash">+$${t}</span>`:`<span>${e}</span>`,this.ui.toastStack.appendChild(n),setTimeout(()=>{n.style.transition="opacity 0.35s ease, transform 0.35s ease",n.style.opacity="0",n.style.transform="translateY(-8px)",setTimeout(()=>n.remove(),360)},2600)}_onSurfaceCompleted(e){this.encrustation.clearForSurface(e);const t=Yi[this.currentJobIndex],n=this.dirtSim.surfaces.reduce((o,a)=>o+a.rewardShare,0),i=Math.max(15,Math.round(t.payout*.55*(e.rewardShare/Math.max(1,n)))),s=Math.round(i*this.flowMultiplier);this.progress.money+=s,this.progress.totalEarned+=s,Ts(this.progress),this._renderBankAndRig(),this.audio.playPartDing(),this._haptic([18,40,26]),this.showToast(`${e.label} Cleaned!`,s),!this.jobFinishedFlag&&this.dirtSim.surfaces.every(o=>o.isCompleted)&&this._handleJobComplete(t)}_handleJobComplete(e){this.jobFinishedFlag=!0,this.isSpraying=!1,this.encrustation.clearAllRemainingEncrustations();const t=Math.round(e.payout*.45*this.flowMultiplier);this.progress.money+=t,this.progress.totalEarned+=t,this.progress.completedJobs.includes(e.id)||this.progress.completedJobs.push(e.id),Ts(this.progress),this._renderBankAndRig(),this._updateOverallHud(),this.audio.playJobCompleteFanfare(),this._haptic([25,45,30,45,50]),document.pointerLockElement&&document.exitPointerLock(),this.ui.completeTitle.textContent=`${e.title} — Spotless!`,this.ui.completeDesc.textContent=`Every square inch shines. Final completion bonus (+$${t}) awarded! Check Before / After to see the transformation.`,this.ui.completePayout.textContent=`+$${Math.round(e.payout*this.flowMultiplier).toLocaleString()} Total`,setTimeout(()=>{this._isAnyDialogOpen()||this.ui.completeDialog.showModal()},650)}openShop(){this.isSpraying=!1,document.pointerLockElement&&document.exitPointerLock(),this._renderShopContent(),this.ui.shopDialog.open||this.ui.shopDialog.showModal()}_renderShopContent(){this._renderBankAndRig(),this.ui.shopWashers.innerHTML="";for(const e of Lo){const t=this.progress.ownedWashers.includes(e.id),n=this.progress.activeWasherId===e.id,i=this.progress.money>=e.price,s=document.createElement("article");s.className=`card-item${n?" equipped":""}`,s.innerHTML=`
        <div>
          <div class="card-top">
            <h3 class="card-title">${e.name}</h3>
            <span class="badge-pill">${e.psi.toLocaleString()} PSI</span>
          </div>
          <div class="card-sub">${e.gpm} GPM · ${e.powerMult}× Cutting Power · ${e.range}m Reach</div>
          <p class="card-desc" style="margin-top:8px">${e.tagline}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">${t?"OWNED":`$${e.price.toLocaleString()}`}</span>
          <button type="button" class="hud-btn ${n?"":t?"btn-primary":"btn-accent"}" ${!t&&!i||n?"disabled":""}>
            ${n?"Equipped":t?"Equip":"Buy Rig"}
          </button>
        </div>
      `,s.querySelector("button").addEventListener("click",()=>{if(!t){if(this.progress.money<e.price)return;this.progress.money-=e.price,this.progress.ownedWashers.push(e.id),this.audio.playCashSound(),this.showToast(`Purchased ${e.name}!`,null)}this.progress.activeWasherId=e.id,Ts(this.progress),this.lanceRig.setWasherStyle(this.activeWasher,this.hasExtension),this._renderNozzleRack(),this._renderShopContent()}),this.ui.shopWashers.appendChild(s)}this.ui.shopUpgrades.innerHTML="";for(const e of Ry){const t=this.progress.ownedUpgrades.includes(e.id),n=this.progress.money>=e.price,i=document.createElement("article");i.className=`card-item${t?" equipped":""}`,i.innerHTML=`
        <div>
          <div class="card-top">
            <h3 class="card-title">${e.name}</h3>
            <span class="badge-pill${t?" done":""}">${t?"Installed":"Upgrade"}</span>
          </div>
          <p class="card-desc" style="margin-top:8px">${e.description}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">${t?"INSTALLED":`$${e.price.toLocaleString()}`}</span>
          <button type="button" class="hud-btn btn-accent" ${t||!n?"disabled":""}>
            ${t?"Active":"Purchase"}
          </button>
        </div>
      `,i.querySelector("button").addEventListener("click",()=>{t||this.progress.money<e.price||(this.progress.money-=e.price,this.progress.ownedUpgrades.push(e.id),Ts(this.progress),this.audio.playCashSound(),this.lanceRig.setWasherStyle(this.activeWasher,this.hasExtension),e.unlocksNozzle&&this.selectNozzle(e.unlocksNozzle),this._renderNozzleRack(),this._renderShopContent(),this.showToast(`Unlocked ${e.name}!`,null))}),this.ui.shopUpgrades.appendChild(i)}}openJobs(){this.isSpraying=!1,document.pointerLockElement&&document.exitPointerLock(),this.activeJobFilter||(this.activeJobFilter="all");const e=document.getElementById("jobs-filters");if(e){e.innerHTML="";for(const t of Py){const n=document.createElement("button");n.type="button",n.role="tab",n.className=`filter-pill${this.activeJobFilter===t.id?" active":""}`,n.textContent=t.label,n.addEventListener("click",()=>{this.activeJobFilter=t.id,this.openJobs()}),e.appendChild(n)}}this.ui.jobsList.innerHTML="",Yi.forEach((t,n)=>{if(this.activeJobFilter!=="all"&&t.category!==this.activeJobFilter)return;const i=n===this.currentJobIndex,s=this.progress.completedJobs.includes(t.id),o=document.createElement("article");o.className=`card-item${i?" active-job":""}`,o.innerHTML=`
        <div>
          <div class="card-top">
            <h3 class="card-title">${t.title}</h3>
            <span class="badge-pill${s?" done":""}">${s?"✓ Completed":t.difficulty}</span>
          </div>
          <div class="card-sub">${t.subtitle} · Rec. ${t.recommendedPsi.toLocaleString()} PSI</div>
          <p class="card-desc" style="margin-top:8px">${t.description}</p>
        </div>
        <div class="card-footer">
          <span class="price-tag">$${t.payout.toLocaleString()} Payout</span>
          <button type="button" class="hud-btn ${i?"":"btn-primary"}">
            ${i?"Restart Job":"Start Job"}
          </button>
        </div>
      `,o.querySelector("button").addEventListener("click",()=>{this.ui.jobsDialog.close(),this.loadJobByIndex(n)}),this.ui.jobsList.appendChild(o)}),this.ui.jobsDialog.open||this.ui.jobsDialog.showModal()}_stepDynamicResolution(e){const t=Math.min(e*1e3,80);if(this.drsAvgMs=this.drsAvgMs*.92+t*.08,this.drsCooldown-=e,this.drsCooldown>0)return;const n=1e3/Math.max(1,this.drsAvgMs);let i=this.resScale;n<45.5&&this.resScale>.62?(i=Math.max(.62,Math.round((this.resScale-.12)*100)/100),this.drsCooldown=1.1):n>55.5&&this.resScale<1&&(i=Math.min(1,Math.round((this.resScale+.08)*100)/100),this.drsCooldown=2.4),i!==this.resScale&&(this.resScale=i,this.renderer.setPixelRatio(this.basePixelRatio*this.resScale))}_animate(){requestAnimationFrame(()=>this._animate());const e=Math.min(this.clock.getDelta(),.05),t=this.clock.elapsedTime,n=e*this.timeScale;this.simElapsed+=n,this._stepDynamicResolution(e),this.sharedUniforms.uTime.value=this.simElapsed,this.dirtVisionStrength>0&&(this.dirtVisionStrength=Math.max(0,this.dirtVisionStrength-e*.72)),this.sharedUniforms.uDirtVision.value=Math.min(1,this.dirtVisionStrength);const i=this._isAnyDialogOpen();this.cameraRig.update(e,i),this.camera.updateMatrixWorld(),this._projScreenMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._projScreenMatrix);const s=this.environment.cullWithFrustum(this._frustum,this.renderer.shadowMap.needsUpdate);this.environment.update(this.simElapsed),this.raycaster.setFromCamera(this.cameraRig.pointerNDC,this.camera);const o=this.raycaster.intersectObjects(this._rayTargets,!1),a=o.length>0?o[0]:null,l=this.activeWasher,c=this.activeNozzle,h=l.range+(this.hasExtension?2.2:0),u=a?a.point:mS.copy(this.raycaster.ray.origin).addScaledVector(this.raycaster.ray.direction,7.5),d=this.isSpraying&&!i;this.lanceRig.update(e,this.simElapsed,this.camera,u,d&&this.timeScale>0,l,this.cameraRig.isMoving,this.environment.getPumpOutletWorldPos());const f=this.lanceRig.getNozzleWorldPosition(gS),g=_S.copy(u).sub(f).normalize(),x=vS.set(0,1,0).applyQuaternion(this.camera.quaternion),m=xS.crossVectors(g,x).normalize();m.lengthSq()<.01&&m.set(1,0,0);const p=yS.crossVectors(m,g).normalize(),v=this.isVerticalFan?p:m,y=this.isVerticalFan?MS.copy(m).negate():p;let _=null,w=!1,T=!1,b=!1,A=0,S=0,M="Aim at vessel — Hold Left-Click to Spray",E="concrete";const I=Yi[this.currentJobIndex];if(a){const D=a.face?Ku.copy(a.face.normal).transformDirection(a.object.matrixWorld).normalize():Ku.set(0,1,0),L=f.distanceTo(a.point);_={point:a.point,worldNormal:D,distance:L,object:a.object};const N=a.object.userData?.washSurface;if(N){E=N.materialType,b=(N.dirtStyle??0)<3.5;const F=Math.min(100,Math.floor(N.cleanProgress*100));M=`${N.label} (${F}% clean)${L>h?" — Move Closer!":""}`}else M="Dry-Dock Concrete Slipway";if(d&&L<=h){const F=l.powerMult*(this.hasExtension?1.22:1),G=1/(1+.15*L*L),V=Math.max(0,D.dot(SS.copy(g).negate()));if(S=Math.round(l.psi*c.pressureFocus*G*Math.pow(V,.7)),L<2.35&&V>.45&&(A=(2.35-L)*V*5.2*(l.gpm/1.8)),N&&n>0){w=!N.isCompleted&&N.cleanProgress<.99,T=w&&b&&!c.isSoap&&a.point.y<=I.waterlineY+.28;const Z={nozzlePos:f,sprayDir:g,fanRight:v,fanUp:y,hitPoint:a.point,hitMesh:a.object,fanHalfAngle:c.fanHalfAngle,fanThickness:c.fanThickness,power:F*c.pressureFocus,softCut:c.softCut,hardCut:c.hardCut,hardness:I.hardness,isSoap:c.isSoap,isTurbo:c.isTurbo,turboAngle:this.waterSystem.turboAngle};this.dirtSim.applySpray(Z,n,this.simElapsed),this.encrustation.applySpray(Z,n,{onBarnaclePop:()=>{this.audio.playBarnaclePop(),this._haptic(10)},onClumpPop:()=>{this.audio.playClumpPop()},onSurpriseFound:te=>this._onSurpriseFound(te)})}}}w&&d&&n>0?this.flowStreak=Math.min(1,this.flowStreak+e*.14):this.flowStreak=Math.max(0,this.flowStreak-e*.09),n>0&&(this.dirtSim.step(n,D=>this._onSurfaceCompleted(D)),this.encrustation.update(n,this.simElapsed));for(const D of this.dirtSim.surfaces)if(D.updateMaterialUniforms&&D.updateMaterialUniforms(),!D.isCompleted&&D.nextMilestone&&D.cleanProgress>=D.nextMilestone&&D.nextMilestone<.95){const L=Math.round(D.nextMilestone*100);D.nextMilestone+=.25;const N=Math.max(12,Math.round(I.payout*.08*this.flowMultiplier));this.progress.money+=N,this.progress.totalEarned+=N,Ts(this.progress),this._renderBankAndRig(),this.audio.playPartDing(),this._haptic(16),this.showToast(`${D.label} — ${L}% Clean!`,N)}if(n>0){const D=n>.036?Math.min(4,Math.ceil(n/.025)):1,L=n/D;for(let N=0;N<D;N++)this.waterSystem.update(L,this.simElapsed,{isSpraying:d,nozzlePos:f,sprayDir:g,fanRight:v,fanUp:y,hit:_,nozzle:c,washer:l,maxRange:h,strippingDirt:w,canPopBarnacles:b,waterlineY:I.waterlineY,dripBounds:this.jobManager.dripBounds})}if(this.lensDroplets.update(n,A),this.audio.tickAmbient(e,T&&this.timeScale>0),this.audio.updateSpray({isSpraying:d,nozzle:c,washer:l,hitDist:_?_.distance:null,maxRange:h,materialType:E,strippingDirt:w,timeScale:this.timeScale}),t-this.lastHudSync>.065){this.lastHudSync=t,this.ui.targetSurfaceLabel.textContent=M,this.ui.impactPsiReadout.textContent=d?`${S.toLocaleString()} PSI Impact`:`${l.psi.toLocaleString()} PSI Ready`;const D=Math.min(100,S/5800*100);if(this.ui.impactPsiBar.style.width=`${d?Math.max(4,D):0}%`,this.pitchDegEl){const L=this.cameraRig.getPitchDegrees();this.pitchDegEl.textContent=`${L>0?"+":""}${L}°`}this._updateOverallHud()}this.renderer.render(this.scene,this.camera),this.debugHUD.recordFrame(e,this.renderer,{droplets:this.waterSystem.activeDroplets||0,mist:this.waterSystem.activeMist||0,culled:s,resScale:this.resScale})}}const mS=new C,gS=new C,_S=new C,vS=new C,xS=new C,yS=new C,MS=new C,SS=new C,Ku=new C;new pS;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
