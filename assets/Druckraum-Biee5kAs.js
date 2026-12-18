import{$ as e,$i as t,A as n,An as r,At as i,B as a,Bn as o,C as s,Cn as c,Ct as l,D as u,Dt as d,E as f,En as p,Et as m,F as h,Fn as g,Ft as _,G as v,Gn as y,H as b,Hn as x,Ht as S,I as C,In as w,It as T,J as E,Jn as D,K as O,Kn as k,L as A,Ln as ee,Lt as j,M,Mn as N,Mt as te,N as ne,Nt as re,O as ie,Ot as ae,Pn as oe,Pt as se,Q as ce,Qi as P,R as F,Rn as I,Rt as L,S as R,Sn as z,St as le,T as ue,Tn as B,Tr as de,Tt as fe,U as V,Un as H,Ut as pe,V as U,Vn as W,W as me,Wn as he,X as ge,Xn as _e,Y as ve,Z as ye,_ as be,_t as xe,aa as Se,ar as Ce,b as we,bt as G,ca as Te,cr as Ee,ct as De,dr as Oe,dt as ke,er as Ae,et as je,fr as Me,ft as Ne,g as Pe,gt as Fe,h as Ie,hr as Le,ht as Re,ia as ze,ir as Be,it as Ve,j as He,jn as Ue,jt as We,kn as Ge,kt as Ke,la as qe,lr as Je,lt as Ye,m as Xe,mr as Ze,mt as Qe,nr as $e,nt as et,oa as tt,or as nt,ot as rt,pr as it,pt as at,q as ot,rr as st,rt as ct,sr as lt,st as ut,tr as K,tt as dt,ua as ft,ur as pt,v as mt,vt as ht,w as gt,wr as _t,wt as vt,x as yt,xt as bt,y as xt,yt as St,z as Ct,zn as wt,zt as Tt}from"./index-dlMi_uv1.js";import{c as Et}from"./durchsicht-DXx0mk7x.js";var Dt={Rundblick:[[5.7,1.76,3.95,.9,1.21,.85,37],[6.9,4.2,8.9,.42,.74,.4,41]],Saugerkopf:[[6.973,1.49,.248,5.403,1.331,.119,24],[6.751,1.41,-.215,5.442,1.324,.033,24]],Vereinzelung:[[5.941,1.422,.199,5.414,1.324,.123,33],[5.914,1.382,-.17,5.433,1.324,.016,34]],Greifer:[[5.09,2.01,2.61,3.285,1.104,0,34],[-1.192,1.927,2.687,-2.482,1.061,0,33]],Auslauf:[[-4.265,1.642,2.45,-3.115,1.15,0,38],[-4.192,1.902,3.27,-3.289,1.21,0,36]],Walzen:[[.82,1.47,3.25,.63,1.73,.64,33],[.624,1.91,2.32,.639,1.851,.61,31]],Stapel:[[-7.21,1.43,.15,-5.32,1.14,0,25],[-6.86,1.45,-.264,-5.32,1.13,0,28]],Prüftisch:[[-7.95,1.67,1.04,-10.02,1.32,.015,38],[-7.93,1.44,-.43,-10.02,1.34,0,39]],Lupe:[[-9.38,1.23,-.16,-9.64,.986,-.02,37],[-9.647,1.25,-.022,-9.734,1.019,-.037,23]],Halle:[[-7.21,2.72,5.3,-1.91,1.15,.25,45],[-4.51,5.62,12.1,-1.6,.93,.29,40]]};function Ot(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function kt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var At={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},jt={basic:{uniforms:it([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:it([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new F(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:it([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:it([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:it([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new F(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:it([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:it([q.points,q.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:it([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:it([q.common,q.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:it([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:it([q.sprite,q.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:it([q.common,q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:it([q.lights,q.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};jt.physical={uniforms:it([jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Mt={r:0,b:0,g:0},Nt=new ce,Pt=new le;function Ft(e,t,n,i,a,o,s){let c=new F(0),u=o===!0?0:1,d,f,p=null,m=0,h=null;function g(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function _(t){let n=!1,r=g(t);r===null?y(c,u):r&&r.isColor&&(y(r,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?i.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=g(n);i&&(i.isCubeTexture||i.mapping===306)?(f===void 0&&(f=new l(new He(1,1,1),new N({name:`BackgroundCubeMaterial`,uniforms:Ee(jt.backgroundCube.uniforms),vertexShader:jt.backgroundCube.vertexShader,fragmentShader:jt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute(`normal`),f.geometry.deleteAttribute(`uv`),f.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f)),Nt.copy(n.backgroundRotation),Nt.x*=-1,Nt.y*=-1,Nt.z*=-1,i.isCubeTexture&&i.isRenderTargetTexture===!1&&(Nt.y*=-1,Nt.z*=-1),f.material.uniforms.envMap.value=i,f.material.uniforms.flipEnvMap.value=i.isCubeTexture&&i.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Pt.makeRotationFromEuler(Nt)),f.material.toneMapped=Ct.getTransfer(i.colorSpace)!==r,(p!==i||m!==i.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),f.layers.enableAll(),t.unshift(f,f.geometry,f.material,0,0,null)):i&&i.isTexture&&(d===void 0&&(d=new l(new L(2,2),new N({name:`BackgroundMaterial`,uniforms:Ee(jt.background.uniforms),vertexShader:jt.background.vertexShader,fragmentShader:jt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=i,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.toneMapped=Ct.getTransfer(i.colorSpace)!==r,i.matrixAutoUpdate===!0&&i.updateMatrix(),d.material.uniforms.uvTransform.value.copy(i.matrix),(p!==i||m!==i.version||h!==e.toneMapping)&&(d.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null))}function y(t,n){t.getRGB(Mt,Me(e)),i.buffers.color.setClear(Mt.r,Mt.g,Mt.b,n,s)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),u=t,y(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,y(c,u)},render:_,addToRenderList:v,dispose:b}}function It(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Lt(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Rt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function zt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new j,s=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Bt(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Be(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Vt=4,Ht=[.125,.215,.35,.446,.526,.582],Ut=20,Wt=new se,Gt=new F,Kt=null,qt=0,Jt=0,Yt=!1,Xt=(1+Math.sqrt(5))/2,Zt=1/Xt,Qt=[new K(-Xt,Zt,0),new K(Xt,Zt,0),new K(-Zt,0,Xt),new K(Zt,0,Xt),new K(0,Xt,-Zt),new K(0,Xt,Zt),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],$t=new K,en=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=$t}=i;Kt=this._renderer.getRenderTarget(),qt=this._renderer.getActiveCubeFace(),Jt=this._renderer.getActiveMipmapLevel(),Yt=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=on(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kt,qt,Jt),this._renderer.xr.enabled=Yt,e.scissorTest=!1,rn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kt=this._renderer.getRenderTarget(),qt=this._renderer.getActiveCubeFace(),Jt=this._renderer.getActiveMipmapLevel(),Yt=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:ut,format:pe,colorSpace:ht,depthBuffer:!1},r=nn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nn(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tn(r)),this._blurMaterial=an(r,e,t)}return r}_compileMaterial(e){let t=new l(this._lodPlanes[0],e);this._renderer.compile(t,Wt)}_sceneToCubeUV(e,t,n,r,i){let a=new T(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Gt),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let f=new vt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),p=new l(new He,f),m=!1,h=e.background;h?h.isColor&&(f.color.copy(h),e.background=null,m=!0):(f.color.copy(Gt),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;rn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),m&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=on());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new l(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;rn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Wt)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Qt[(r-t-1)%Qt.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let u=new l(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(i)?Math.PI/(2*f):2*Math.PI/39,m=i/p,h=isFinite(i)?1+Math.floor(3*m):Ut;h>Ut&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Ut}`);let g=[],_=0;for(let e=0;e<Ut;++e){let t=e/m,n=Math.exp(-t*t/2);g.push(n),e===0?_+=n:e<h&&(_+=2*n)}for(let e=0;e<g.length;e++)g[e]=g[e]/_;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=g,d.latitudinal.value=a===`latitudinal`,o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let y=this._sizeLods[r];rn(t,3*y*(r>v-Vt?r-v+Vt:0),4*(this._cubeSize-y),3*y,2*y),s.setRenderTarget(t),s.render(u,Wt)}};function tn(e){let t=[],n=[],r=[],i=e,a=e-Vt+1+Ht.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Vt?s=Ht[o-e+Vt-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new ne;h.setAttribute(`position`,new M(f,3)),h.setAttribute(`uv`,new M(p,2)),h.setAttribute(`faceIndex`,new M(m,1)),t.push(h),i>Vt&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function nn(e,t,n){let r=new Ce(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function rn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function an(e,t,n){let r=new Float32Array(Ut),i=new K(0,1,0);return new N({name:`SphericalGaussianBlur`,defines:{n:Ut,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cn(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function on(){return new N({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:cn(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sn(){return new N({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cn(){return`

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
	`}function ln(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new en(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new en(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function un(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Le(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function dn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(lt(n)?he:H)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function fn(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function pn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function mn(e,t,n){let r=new WeakMap,i=new $e;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new me(h,p,m,u);g.type=et,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ae(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function hn(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var gn=new wt,_n=new ve(1,1),vn=new me,yn=new V,bn=new a,xn=[],Sn=[],Cn=new Float32Array(16),wn=new Float32Array(9),Tn=new Float32Array(4);function En(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xn[i];if(a===void 0&&(a=new Float32Array(i),xn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function On(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kn(e,t){let n=Sn[t];n===void 0&&(n=new Int32Array(t),Sn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function An(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dn(n,t))return;e.uniform2fv(this.addr,t),On(n,t)}}function Mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dn(n,t))return;e.uniform3fv(this.addr,t),On(n,t)}}function Nn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dn(n,t))return;e.uniform4fv(this.addr,t),On(n,t)}}function Pn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),On(n,t)}else{if(Dn(n,r))return;Tn.set(r),e.uniformMatrix2fv(this.addr,!1,Tn),On(n,r)}}function Fn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),On(n,t)}else{if(Dn(n,r))return;wn.set(r),e.uniformMatrix3fv(this.addr,!1,wn),On(n,r)}}function In(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),On(n,t)}else{if(Dn(n,r))return;Cn.set(r),e.uniformMatrix4fv(this.addr,!1,Cn),On(n,r)}}function Ln(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dn(n,t))return;e.uniform2iv(this.addr,t),On(n,t)}}function zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dn(n,t))return;e.uniform3iv(this.addr,t),On(n,t)}}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dn(n,t))return;e.uniform4iv(this.addr,t),On(n,t)}}function Vn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dn(n,t))return;e.uniform2uiv(this.addr,t),On(n,t)}}function Un(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dn(n,t))return;e.uniform3uiv(this.addr,t),On(n,t)}}function Wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dn(n,t))return;e.uniform4uiv(this.addr,t),On(n,t)}}function Gn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(_n.compareFunction=515,a=_n):a=gn,n.setTexture2D(t||a,i)}function Kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yn,i)}function qn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||bn,i)}function Jn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vn,i)}function Yn(e){switch(e){case 5126:return An;case 35664:return jn;case 35665:return Mn;case 35666:return Nn;case 35674:return Pn;case 35675:return Fn;case 35676:return In;case 5124:case 35670:return Ln;case 35667:case 35671:return Rn;case 35668:case 35672:return zn;case 35669:case 35673:return Bn;case 5125:return Vn;case 36294:return Hn;case 36295:return Un;case 36296:return Wn;case 35678:case 36198:case 36298:case 36306:case 35682:return Gn;case 35679:case 36299:case 36307:return Kn;case 35680:case 36300:case 36308:case 36293:return qn;case 36289:case 36303:case 36311:case 36292:return Jn}}function Xn(e,t){e.uniform1fv(this.addr,t)}function Zn(e,t){let n=En(t,this.size,2);e.uniform2fv(this.addr,n)}function Qn(e,t){let n=En(t,this.size,3);e.uniform3fv(this.addr,n)}function $n(e,t){let n=En(t,this.size,4);e.uniform4fv(this.addr,n)}function er(e,t){let n=En(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tr(e,t){let n=En(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nr(e,t){let n=En(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rr(e,t){e.uniform1iv(this.addr,t)}function ir(e,t){e.uniform2iv(this.addr,t)}function ar(e,t){e.uniform3iv(this.addr,t)}function or(e,t){e.uniform4iv(this.addr,t)}function sr(e,t){e.uniform1uiv(this.addr,t)}function cr(e,t){e.uniform2uiv(this.addr,t)}function lr(e,t){e.uniform3uiv(this.addr,t)}function ur(e,t){e.uniform4uiv(this.addr,t)}function dr(e,t,n){let r=this.cache,i=t.length,a=kn(n,i);Dn(r,a)||(e.uniform1iv(this.addr,a),On(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||gn,a[e])}function fr(e,t,n){let r=this.cache,i=t.length,a=kn(n,i);Dn(r,a)||(e.uniform1iv(this.addr,a),On(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yn,a[e])}function pr(e,t,n){let r=this.cache,i=t.length,a=kn(n,i);Dn(r,a)||(e.uniform1iv(this.addr,a),On(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||bn,a[e])}function mr(e,t,n){let r=this.cache,i=t.length,a=kn(n,i);Dn(r,a)||(e.uniform1iv(this.addr,a),On(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vn,a[e])}function hr(e){switch(e){case 5126:return Xn;case 35664:return Zn;case 35665:return Qn;case 35666:return $n;case 35674:return er;case 35675:return tr;case 35676:return nr;case 5124:case 35670:return rr;case 35667:case 35671:return ir;case 35668:case 35672:return ar;case 35669:case 35673:return or;case 5125:return sr;case 36294:return cr;case 36295:return lr;case 36296:return ur;case 35678:case 36198:case 36298:case 36306:case 35682:return dr;case 35679:case 36299:case 36307:return fr;case 35680:case 36300:case 36308:case 36293:return pr;case 36289:case 36303:case 36311:case 36292:return mr}}var gr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yn(t.type)}},_r=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hr(t.type)}},vr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yr=/(\w+)(\])?(\[|\.)?/g;function br(e,t){e.seq.push(t),e.map[t.id]=t}function xr(e,t,n){let r=e.name,i=r.length;for(yr.lastIndex=0;;){let a=yr.exec(r),o=yr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){br(n,l===void 0?new gr(s,e,t):new _r(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vr(s),br(n,e)),n=e}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xr(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wr=37297,Tr=0;function Er(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Dr=new bt;function Or(e){Ct._getMatrix(Dr,Ct.workingColorSpace,e);let t=`mat3( ${Dr.elements.map(e=>e.toFixed(4))} )`;switch(Ct.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case r:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function kr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Er(e.getShaderSource(t),r)}return i}function Ar(e,t){let n=Or(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function jr(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Mr=new K;function Nr(){return Ct.getLuminanceCoefficients(Mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Mr.x.toFixed(4)}, ${Mr.y.toFixed(4)}, ${Mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Pr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Lr).join(`
`)}function Fr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ir(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lr(e){return e!==``}function Rr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Br=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vr(e){return e.replace(Br,Ur)}var Hr=new Map;function Ur(e,t){let n=At[t];if(n===void 0){let e=Hr.get(t);if(e!==void 0)n=At[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Vr(n)}var Wr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gr(e){return e.replace(Wr,Kr)}function Kr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qr(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Jr(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Yr(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Xr(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Zr(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Qr(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function $r(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Jr(n),l=Yr(n),u=Xr(n),d=Zr(n),f=Qr(n),p=Pr(n),m=Fr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lr).join(`
`),_.length>0&&(_+=`
`)):(g=[qr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Lr).join(`
`),_=[qr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:At.tonemapping_pars_fragment,n.toneMapping===0?``:jr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,At.colorspace_pars_fragment,Ar(`linearToOutputTexel`,n.outputColorSpace),Nr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Lr).join(`
`)),o=Vr(o),o=Rr(o,n),o=zr(o,n),s=Vr(s),s=Rr(s,n),s=zr(s,n),o=Gr(o),s=Gr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Cr(i,i.VERTEX_SHADER,y),S=Cr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=kr(i,x,`vertex`),n=kr(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Sr(i,h),T=Ir(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,wr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ei=0,ti=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ni(e),t.set(e,n)),n}},ni=class{constructor(e){this.id=ei++,this.code=e,this.usedTimes=0}};function ri(e,t,n,r,i,a,o){let s=new Ne,c=new ti,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=jt[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,te=!!a.map,ne=!!a.matcap,re=!!x,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,P=!!a.emissiveMap,F=!!a.metalnessMap,I=!!a.roughnessMap,L=a.anisotropy>0,R=a.clearcoat>0,z=a.dispersion>0,le=a.iridescence>0,ue=a.sheen>0,B=a.transmission>0,de=L&&!!a.anisotropyMap,fe=R&&!!a.clearcoatMap,V=R&&!!a.clearcoatNormalMap,H=R&&!!a.clearcoatRoughnessMap,pe=le&&!!a.iridescenceMap,U=le&&!!a.iridescenceThicknessMap,W=ue&&!!a.sheenColorMap,me=ue&&!!a.sheenRoughnessMap,he=!!a.specularMap,ge=!!a.specularColorMap,_e=!!a.specularIntensityMap,ve=B&&!!a.transmissionMap,ye=B&&!!a.thicknessMap,be=!!a.gradientMap,xe=!!a.alphaMap,Se=a.alphaTest>0,Ce=!!a.alphaHash,we=!!a.extensions,G=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(G=e.toneMapping);let Te={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,batchingColor:N&&_._colorsTexture!==null,instancing:M,instancingColor:M&&_.instanceColor!==null,instancingMorph:M&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ht,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:P,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:F,roughnessMap:I,anisotropy:L,anisotropyMap:de,clearcoat:R,clearcoatMap:fe,clearcoatNormalMap:V,clearcoatRoughnessMap:H,dispersion:z,iridescence:le,iridescenceMap:pe,iridescenceThicknessMap:U,sheen:ue,sheenColorMap:W,sheenRoughnessMap:me,specularMap:he,specularColorMap:ge,specularIntensityMap:_e,transmission:B,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:a.combine,mapUv:te&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:P&&h(a.emissiveMap.channel),metalnessMapUv:F&&h(a.metalnessMap.channel),roughnessMapUv:I&&h(a.roughnessMap.channel),anisotropyMapUv:de&&h(a.anisotropyMap.channel),clearcoatMapUv:fe&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:V&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:U&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:W&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:me&&h(a.sheenRoughnessMap.channel),specularMapUv:he&&h(a.specularMap.channel),specularColorMapUv:ge&&h(a.specularColorMap.channel),specularIntensityMapUv:_e&&h(a.specularIntensityMap.channel),transmissionMapUv:ve&&h(a.transmissionMap.channel),thicknessMapUv:ye&&h(a.thicknessMap.channel),alphaMapUv:xe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||L),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(te||xe),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:G,decodeVideoTexture:te&&a.map.isVideoTexture===!0&&Ct.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&a.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:we&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&a.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),b(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function b(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function x(e){let t=m[e.type],n;if(t){let e=jt[t];n=y.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new $r(e,n,t,a),u.push(r)),r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function ii(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function si(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||ai),r.length>1&&r.sort(t||oi),i.length>1&&i.sort(t||oi)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function ci(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new si,e.set(t,[i])):n>=r.length?(i=new si,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function li(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new K,color:new F};break;case`SpotLight`:n={position:new K,direction:new K,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function ui(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var di=0;function fi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pi(e){let t=new li,n=ui(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new le,o=new le;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(fi);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=di++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function mi(e){let t=new pi(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function hi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mi(e),t.set(n,[a])):r>=i.length?(a=new mi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_i=`uniform sampler2D shadow_pass;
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
}`;function vi(e,t,n){let r=new Ve,i=new Ae,a=new Ae,o=new $e,s=new fe({depthPacking:S}),c=new m,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new N({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:gi,fragmentShader:_i}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new ne;g.setAttribute(`position`,new M(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new l(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==3&&this.type===3,m=y===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();if(i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y)),u.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:We,magFilter:We};u.map!==null&&u.map.dispose(),u.map=new Ce(i.x,i.y,e),u.map.texture.name=l.name+`.shadowMap`,u.camera.updateProjectionMatrix()}e.setRenderTarget(u.map),e.clear();let g=u.getViewportCount();for(let e=0;e<g;e++){let t=u.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),u.updateMatrices(l,e),r=u.getFrustum(),C(n,s,u.camera,l,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,s),u.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ce(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value=n.mapSize,h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)C(c[e],i,a,o,s)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var yi={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function bi(e,t){function n(){let t=!1,n=new $e,r=null,i=new $e(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new F(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new $e().fromArray(re),oe=new $e().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),fe(!1),V(1),P(e.CULL_FACE),B(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function I(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function L(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function R(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function z(t){return m!==t&&(e.useProgram(t),m=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function B(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(I(e.BLEND),h=!1);else if(h===!1&&(P(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(le[n],le[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function de(t,n){t.side===2?I(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?B(0):B(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function V(t){t===0?I(e.CULL_FACE):(P(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function H(t){t!==O&&(j&&e.lineWidth(t),O=t)}function pe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):I(e.POLYGON_OFFSET_FILL)}function U(t){t?P(e.SCISSOR_TEST):I(e.SCISSOR_TEST)}function W(t){t===void 0&&(t=e.TEXTURE0+ee-1),te!==t&&(e.activeTexture(t),te=t)}function me(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+ee-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function he(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function G(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ee(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function De(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Oe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},te=null,ne={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new F(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:I,bindFramebuffer:L,drawBuffers:R,useProgram:z,setBlending:B,setMaterial:de,setFlipSided:fe,setCullFace:V,setLineWidth:H,setPolygonOffset:pe,setScissorTest:U,activeTexture:W,bindTexture:me,unbindTexture:he,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:we,texImage3D:G,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:be,compressedTexSubImage3D:xe,scissor:Te,viewport:Ee,reset:ke}}function xi(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ae,d=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):pt(`canvas`)}function g(e,t,n){let r=1,i=H(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?St:Ct.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),O(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&D(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function D(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],s.memory.textures--}function O(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(i[t])}r.remove(t)}let k=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(t,i){let a=r.get(t);if(t.isVideoTexture&&fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let M={[B]:e.REPEAT,[A]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},N={[We]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[Qe]:e.LINEAR,[xe]:e.LINEAR_MIPMAP_NEAREST,[Fe]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,M[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,M[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,M[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let o=ee(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&D(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=Ct.getPrimaries(Ct.workingColorSpace),r=i.colorSpace===``?null:Ct.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=g(i.image,!1,a.maxTextureSize);p=V(i,p);let m=o.convert(i.format,i.colorSpace),h=o.convert(i.type),y=b(i.internalFormat,m,h,i.colorSpace,i.isVideoTexture);ie(c,i);let C,w=i.mipmaps,T=i.isVideoTexture!==!0,D=d.__version===void 0||l===!0,O=u.dataReady,k=S(i,p);if(i.isDepthTexture)y=x(i.format===E,i.type),D&&(T?n.texStorage2D(e.TEXTURE_2D,1,y,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,y,p.width,p.height,0,m,h,null));else if(i.isDataTexture){if(w.length>0){T&&D&&n.texStorage2D(e.TEXTURE_2D,k,y,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,h,C.data):n.texImage2D(e.TEXTURE_2D,t,y,C.width,C.height,0,m,h,C.data);i.generateMipmaps=!1}else T?(D&&n.texStorage2D(e.TEXTURE_2D,k,y,p.width,p.height),O&&se(i,p,m,h)):n.texImage2D(e.TEXTURE_2D,0,y,p.width,p.height,0,m,h,p.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){T&&D&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,y,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],i.format!==1023){if(m!==null){if(T){if(O){if(i.layerUpdates.size>0){let r=Oe(C.width,C.height,i.format,i.type);for(let a of i.layerUpdates){let i=C.data.subarray(a*r/C.data.BYTES_PER_ELEMENT,(a+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,C.width,C.height,1,m,i)}i.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,y,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?O&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,h,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,y,C.width,C.height,p.depth,0,m,h,C.data)}else{T&&D&&n.texStorage2D(e.TEXTURE_2D,k,y,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],i.format===1023?T?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,h,C.data):n.texImage2D(e.TEXTURE_2D,t,y,C.width,C.height,0,m,h,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?O&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,y,C.width,C.height,0,C.data)}}else if(i.isDataArrayTexture){if(T){if(D&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,y,p.width,p.height,p.depth),O){if(i.layerUpdates.size>0){let t=Oe(p.width,p.height,i.format,i.type);for(let r of i.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,y,p.width,p.height,p.depth,0,m,h,p.data)}else if(i.isData3DTexture)T?(D&&n.texStorage3D(e.TEXTURE_3D,k,y,p.width,p.height,p.depth),O&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):n.texImage3D(e.TEXTURE_3D,0,y,p.width,p.height,p.depth,0,m,h,p.data);else if(i.isFramebufferTexture){if(D){if(T)n.texStorage2D(e.TEXTURE_2D,k,y,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<k;i++)n.texImage2D(e.TEXTURE_2D,i,y,t,r,0,m,h,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&D){let t=H(w[0]);n.texStorage2D(e.TEXTURE_2D,k,y,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?O&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,C):n.texImage2D(e.TEXTURE_2D,t,y,m,h,C);i.generateMipmaps=!1}else if(T){if(D){let t=H(p);n.texStorage2D(e.TEXTURE_2D,k,y,t.width,t.height)}O&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else n.texImage2D(e.TEXTURE_2D,0,y,m,h,p);_(i)&&v(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function P(t,i,s){if(i.image.length!==6)return;let c=ae(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ct.getPrimaries(Ct.workingColorSpace),r=i.colorSpace===``?null:Ct.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=V(i,m[e]);let h=m[0],y=o.convert(i.format,i.colorSpace),x=o.convert(i.type),C=b(i.internalFormat,y,x,i.colorSpace),w=i.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(i,h);ie(e.TEXTURE_CUBE_MAP,i);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];i.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,y,x,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,a.width,a.height,0,y,x,a.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,y,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,a.width,a.height,0,a.data)}}}else{if(O=i.mipmaps,w&&T){O.length>0&&D++;let t=H(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(i)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function F(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=b(a.internalFormat,d,f,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=ue(n);de(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=b(a.internalFormat,s,l,a.colorSpace),d=ue(n);r&&de(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):de(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function L(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),j(i.depthTexture,0);let o=a.__webglTexture,s=ue(i);if(i.depthTexture.format===1026)de(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)de(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function R(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?L(i.__webglFramebuffer[0],t):L(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let z=[],le=[];function ue(e){return Math.min(a.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ct.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function H(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=k;return e>=a.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+a.maxTextures),k+=1,e},this.resetTextureUnits=function(){k=0},this.setTexture2D=j,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&R(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&de(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=b(r.internalFormat,i,s,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),I(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ie(c,o),F(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),_(o)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&R(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(z.length=0,le.length=0,z.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(z.push(c),le.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,z))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de}function Si(e,t){function n(n,r=``){let i,a=Ct.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ci=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wi=`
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

}`,Ti=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new je(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new N({vertexShader:Ci,fragmentShader:wi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new l(new L(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ei=class extends e{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Ti,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new Ae,w=null,O=new T;O.viewport=new $e;let A=new T;A.viewport=new $e;let ee=[O,A],j=new n,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new nt,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new nt,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new nt,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){i.removeEventListener(`select`,te),i.removeEventListener(`selectstart`,te),i.removeEventListener(`selectend`,te),i.removeEventListener(`squeeze`,te),i.removeEventListener(`squeezestart`,te),i.removeEventListener(`squeezeend`,te),i.removeEventListener(`end`,ne),i.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,g.reset();for(let e in _)delete _[e];e.setRenderTarget(y),p=null,f=null,d=null,i=null,b=null,I.stop(),r.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(n){if(i=n,i!==null){if(y=e.getRenderTarget(),i.addEventListener(`select`,te),i.addEventListener(`selectstart`,te),i.addEventListener(`selectend`,te),i.addEventListener(`squeeze`,te),i.addEventListener(`squeezestart`,te),i.addEventListener(`squeezeend`,te),i.addEventListener(`end`,ne),i.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?E:ot,r=v.stencil?D:_e);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ce(f.textureWidth,f.textureHeight,{format:pe,type:k,depthTexture:new ve(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ce(p.framebufferWidth,p.framebufferHeight,{format:pe,type:k,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),I.setContext(i),I.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let ie=new K,ae=new K;function oe(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=A.near=O.near=t,j.far=A.far=O.far=n,(M!==j.near||N!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&3,A.layers.mask=j.layers.mask&5;let r=e.parent,a=j.cameras;se(j,r);for(let e=0;e<a.length;e++)se(a[e],r);a.length===2?oe(j,O,A):j.projectionMatrix.copy(O.projectionMatrix),ce(e,j,r)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return _[e]};let P=null;function F(t,n){if(u=n.getViewerPose(l||o),m=n,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(p!==null)a=p.getViewport(i);else{let t=d.getViewSubImage(f,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=ee[r];o===void 0&&(o=new T,o.layers.enable(r),o.viewport=new $e,ee[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=r.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new je,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],r=x[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}P&&P(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),m=null}let I=new Ot;I.setAnimationLoop(F),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Di=new ce,Oi=new le;function ki(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Me(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Di.copy(o),Di.x*=-1,Di.y*=-1,Di.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),e.envMapRotation.value.setFromMatrix4(Oi.makeRotationFromEuler(Di)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ai(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var ji=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Ge;let x=0,S=0,C=null,w=-1,T=null,E=new $e,D=new $e,O=null,A=new F(0),ee=0,j=t.width,M=t.height,N=1,te=null,ne=null,re=new $e(0,0,j,M),ie=new $e(0,0,j,M),ae=!1,oe=new Ve,se=!1,ce=!1,P=new le,I=new K,L=new $e,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function ue(){return C===null?N:1}let B=n;function de(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Pe,!1),t.addEventListener(`webglcontextrestored`,Ie,!1),t.addEventListener(`webglcontextcreationerror`,Re,!1),B===null){let t=`webgl2`;if(B=de(t,e),B===null)throw de(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let fe,V,H,pe,U,W,me,he,ge,_e,ve,ye,be,xe,Se,we,G,Te,Ee,De,Oe,ke,Ae,je;function Me(){fe=new un(B),fe.init(),ke=new Si(B,fe),V=new Rt(B,fe,e,ke),H=new bi(B,fe),V.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),pe=new pn(B),U=new ii,W=new xi(B,fe,H,U,V,ke,pe),me=new Bt(y),he=new ln(y),ge=new kt(B),Ae=new It(B,ge),_e=new dn(B,ge,pe,Ae),ve=new hn(B,_e,ge,pe),Ee=new mn(B,V,W),we=new zt(U),ye=new ri(y,me,he,fe,V,Ae,we),be=new ki(y,U),xe=new ci,Se=new hi(fe),Te=new Ft(y,me,he,H,ve,f,s),G=new vi(y,ve,V),je=new Ai(B,pe,V,H),De=new Lt(B,fe,pe),Oe=new fn(B,fe,pe),pe.programs=ye.programs,y.capabilities=V,y.extensions=fe,y.properties=U,y.renderLists=xe,y.shadowMap=G,y.state=H,y.info=pe}Me();let Ne=new Ei(y,B);this.xr=Ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){Ne.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),H.viewport(E.copy(re).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),H.scissor(D.copy(ie).multiplyScalar(N).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){H.setScissorTest(ae=e)},this.setOpaqueSort=function(e){te=e},this.setTransparentSort=function(e){ne=e},this.getClearColor=function(e){return e.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Te.getClearColor(),r=Te.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,B.clearBufferuiv(B.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,B.clearBufferiv(B.COLOR,0,m))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Pe,!1),t.removeEventListener(`webglcontextrestored`,Ie,!1),t.removeEventListener(`webglcontextcreationerror`,Re,!1),Te.dispose(),xe.dispose(),Se.dispose(),U.dispose(),me.dispose(),he.dispose(),ve.dispose(),Ae.dispose(),je.dispose(),ye.dispose(),Ne.dispose(),Ne.removeEventListener(`sessionstart`,qe),Ne.removeEventListener(`sessionend`,Ye),Xe.stop()};function Pe(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function Ie(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=pe.autoReset,t=G.enabled,n=G.autoUpdate,r=G.needsUpdate,i=G.type;Me(),pe.autoReset=e,G.enabled=t,G.autoUpdate=n,G.needsUpdate=r,G.type=i}function Re(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ze(e){let t=e.target;t.removeEventListener(`dispose`,ze),Be(t)}function Be(e){He(e),U.remove(e)}function He(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ye.releaseProgram(e)}),e.isShaderMaterial&&ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=R);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ct(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=_e.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ae.setup(i,r,s,n,c);let h,g=De;if(c!==null&&(h=ge.get(c),g=Oe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ue()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ue()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)Le(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ge.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,it(e,t,n),e.side=0,e.needsUpdate=!0,it(e,t,n),e.side=2):it(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Se.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ue(a,n,e),r.add(a)}else Ue(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){U.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ke(e){We&&We(e)}function qe(){Xe.stop()}function Ye(){Xe.start()}let Xe=new Ot;Xe.setAnimationLoop(Ke),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){We=e,Ne.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},Ne.addEventListener(`sessionstart`,qe),Ne.addEventListener(`sessionend`,Ye),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(t),t=Ne.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Se.get(e,v.length),g.init(t),v.push(g),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(P,st,t.reversedDepth),ce=this.localClippingEnabled,se=we.init(this.clippingPlanes,ce),h=xe.get(e,_.length),h.init(),_.push(h),Ne.enabled===!0&&Ne.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&Qe(e,t,-1/0,y.sortObjects)}Qe(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(te,ne),z=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,z&&Te.addToRenderList(h,e),this.info.render.frame++,se===!0&&we.beginShadows();let n=g.state.shadowsArray;G.render(n,e,t),se===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)tt(r,i,e,n[t]);z&&Te.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];et(h,e,r,r.viewport)}}else i.length>0&&tt(r,i,e,t),z&&Te.render(e),et(h,e,t);C!==null&&S===0&&(W.updateMultisampleRenderTarget(C),W.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),Ae.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],se===!0&&we.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function Qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&L.setFromMatrixPosition(e.matrixWorld).applyMatrix4(P);let t=ve.update(e),i=e.material;i.visible&&h.push(e,t,i,n,L.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=ve.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),L.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),L.copy(e.boundingSphere.center)),L.applyMatrix4(e.matrixWorld).applyMatrix4(P)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,L.z,o)}}else i.visible&&h.push(e,t,i,n,L.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Qe(i[e],t,n,r)}function et(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),se===!0&&we.setGlobalState(y.clippingPlanes,n),r&&H.viewport(E.copy(r)),i.length>0&&nt(i,t,n),a.length>0&&nt(a,t,n),o.length>0&&nt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new Ce(1,1,{generateMipmaps:!0,type:fe.has(`EXT_color_buffer_half_float`)||fe.has(`EXT_color_buffer_float`)?ut:k,minFilter:Fe,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(A),ee=y.getClearAlpha(),ee<1&&y.setClearColor(0xffffff,.5),y.clear(),z&&Te.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),se===!0&&we.setGlobalState(y.clippingPlanes,r),nt(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,rt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(A,ee),d!==void 0&&(r.viewport=d),y.toneMapping=u}function nt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rt(o,t,n,s,l,c)}}function rt(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function it(e,t,n){t.isScene!==!0&&(t=R);let r=U.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=ye.getParameters(e,i.state,a,t,n),c=ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?he:me).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ze),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ot(e,s),u}else s.uniforms=ye.getUniforms(e),e.onBeforeCompile(s,y),u=ye.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=we.uniform),ot(e,s),r.needsLights=dt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function at(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ot(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ct(e,t,n,r,i){t.isScene!==!0&&(t=R),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ht,c=(r.isMeshStandardMaterial?he:me).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=U.get(r),b=g.state.lights;if(se===!0&&(ce===!0||e!==T)){let t=e===T&&r.id===w;we.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==we.numPlanes||v.numIntersection!==we.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=it(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(H.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,I.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,W),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,W),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ee.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(B,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&lt(A,O),a&&r.fog===!0&&be.refreshFogUniforms(A,a),be.refreshMaterialUniforms(A,r,N,M,g.state.transmissionRenderTarget[e.id]),Sr.upload(B,at(v),A,W)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sr.upload(B,at(v),A,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];je.update(n,S),je.bind(n,S)}}return S}function lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ft=B.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=U.get(e);if(s.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(B.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(s.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(re).multiplyScalar(N).floor(),D.copy(ie).multiplyScalar(N).floor(),O=ae;if(n!==0&&(i=ft),H.bindFramebuffer(B.FRAMEBUFFER,i)&&r&&H.drawBuffers(e,i),H.viewport(E),H.scissor(D),H.setScissorTest(O),a){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!V.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!V.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),B.readPixels(t,n,r,i,ke.convert(c),ke.convert(l),a))}finally{let e=C===null?null:U.get(C).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!V.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!V.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),B.readPixels(t,n,r,i,ke.convert(l),ke.convert(u),0);let f=C===null?null:U.get(C).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ze(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()};let pt=B.createFramebuffer(),mt=B.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(Le(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ke.convert(t.format),_=ke.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(B.UNPACK_ROW_LENGTH),b=B.getParameter(B.UNPACK_IMAGE_HEIGHT),x=B.getParameter(B.UNPACK_SKIP_PIXELS),S=B.getParameter(B.UNPACK_SKIP_ROWS),C=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,l),B.pixelStorei(B.UNPACK_SKIP_ROWS,u),B.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,pt),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,mt);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(B.UNPACK_ROW_LENGTH,y),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(B.UNPACK_SKIP_PIXELS,x),B.pixelStorei(B.UNPACK_SKIP_ROWS,S),B.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,H.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return st}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};function Mi(e,t){let n=new Uint8Array(262144),r=new Float32Array(65536),i=47301;for(let e=0;e<r.length;e++)i=Math.imul(1664525,i)+0x3c6ef35f>>>0,r[e]=i/4294967296-.5;let a=(e,t)=>r[(e&255)+256*(t&255)];for(let e=0;e<r.length;e++){let t=e%256,r=e>>8,i=a(t,r)*.41+(a(t-1,r)+a(t+1,r))*.16+(a(t-2,r+1)+a(t+2,r-1)+a(t-1,r+1)+a(t+1,r-1))*.066;n[e*4]=128+241*i,n[e*4+1]=212+73*i,n[e*4+2]=0,n[e*4+3]=255}let o=new v(n,256,256);return o.wrapS=o.wrapT=B,o.repeat.set(e/.084,t/.084),o.generateMipmaps=!0,o.minFilter=Re,o.magFilter=Qe,o.anisotropy=4,o.needsUpdate=!0,o}function Ni(e,t,n,r){e.roughnessMap=Mi(t,n);let i=new $e,a=e.onBeforeCompile;return e.onBeforeCompile=(t,o)=>{a.call(e,t,o),t.uniforms.saugpunkte={value:i},t.uniforms.ursprung={value:r},t.uniforms.halb={value:new Ae(.171,.259).multiplyScalar(n/1.01)},t.vertexShader=`varying vec3 blattOrt;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 blattOrt=position;`),t.fragmentShader=`varying vec3 blattOrt; uniform vec4 saugpunkte; uniform vec2 ursprung,halb;
`+t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      diffuseColor.rgb*=.927+.146*texelRoughness.r;
      vec2 ort=blattOrt.xy+ursprung;
      if(ort.x>4.73){
        vec2 dx=ort.x-saugpunkte.xz, dz=abs(blattOrt.z)-halb;
        vec2 abstand=max(saugpunkte.yw-ort.y,vec2(0.));
        vec2 radius=sqrt(dx*dx+dz*dz);
        vec2 kern=1.-smoothstep(vec2(.030,.028),vec2(.047,.045)+abstand,radius);
        vec2 saum=1.-smoothstep(vec2(.01),vec2(.093)+abstand,radius);
        vec2 kontakt=(.45*kern+.33*saum)/(1.+abstand*54.);
        diffuseColor.rgb*=1.-max(kontakt.x,kontakt.y);
      }
    `)},(e,n,r)=>{let{weiter:a,uebergabe:o}=ue(e,n),s=4.953+t;return i.set(s-.071-.044*a,1.2685+r,s-.15-.177*a,1.3265-.012*o+Math.max(0,r-.043)),i}}function Pi(e,t,n,r){let i=new ne,a=[],o=new M(new Float32Array(25200),3).setUsage(ye),s=new M(new Float32Array(o.count*2),2),c=new M(new Float32Array(o.count*3),3);for(let e=0;e<8;e++)for(let t=0;t<=14;t++)for(let i=0;i<=34;i++){let l=e*525*2+t*35+i,u=e===7?.94:.46+e*.052;s.setXY(l,t/14,i/34),s.setXY(l+525,t/14,i/34),o.setXYZ(l,r*(t/14-.5)+45e-5*Math.sin(7.8*e),0,n*(i/34-.5)+35e-5*Math.cos(e*13)),o.setXYZ(l+525,o.getX(l),-42e-5,o.getZ(l)),c.setXYZ(l,u,u*.976,u*.922),c.setXYZ(l+525,.27,.25,.22),i<34&&t<14&&a.push(l,l+1,l+34+1,l+34+1,l+1,l+34+2),i<34&&(t===0||t===14)&&a.push(l,l+525,l+1,l+1,l+525,l+525+1),t<14&&(i===0||i===34)&&a.push(l,l+34+1,l+525,l+34+1,l+525+34+1,l+525)}i.setAttribute(`position`,o),i.setAttribute(`color`,c),i.setAttribute(`uv`,s),i.setIndex(a);let u=new Ke({vertexColors:!0,side:2,roughness:.88}),d=Ni(u,r,n,new Ae(t+4.95,1.26)),f=new l(i,u);f.position.set(t,1.26,0),f.receiveShadow=!0,f.frustumCulled=!1,e.add(f);let p=``;return e=>{let t=e.einzel?Math.min(1,e.phase):e.phase%1,n=e.anleger&&e.hinten>0||e.einzel,r=[t,n,e.hinten>0,e.trennluft,e.heben].join();if(r===p||(p=r,f.visible=e.hinten>0,!f.visible))return;let a=n?Ie(t,e.trennluft):0;d(t,!!n,n?gt(t,e.heben??0):.046);for(let e=0;e<8;e++)for(let n=0;n<=14;n++)for(let r=0;r<=34;r++){let i=e*525*2+n*35+r,s=n/14,c=r/34-.5,l=R(t,a,s,c,e);o.setY(i,l),o.setY(i+525,l-42e-5)}i.computeVertexNormals(),o.needsUpdate=!0}}function Fi(e,t,n){let{mx:r,my:i,bx:a,by:o,neigung:s}=mt,c=new U(new Ae(.004,1.268),new Ae(-.43,1.268),new Ae(a-4.95,o),new Ae(r-4.95,i)),u=r-4.95+.13,d=new ne,f=[],p=[],m=[];for(let t=0;t<=36;t++){let r=c.getPoint(t/39);for(let e of[-1,1])f.push(r.x,r.y-.0012,e*.146),p.push((e+1)/2,t/36);if(t===36)break;let i=c.getPoint((t+1)/39),a=Math.atan2(r.y-i.y,r.x-i.x),o=t*2;m.push(o,o+2,o+1,o+1,o+2,o+3);for(let o of[-1,1]){if(e.k(0x9baab8,(r.x+i.x)/2,(r.y+i.y)/2-.01,o*.352,r.distanceTo(i)+.001,.015,.403,0,a),e.k(3355961,(r.x+i.x)/2,(r.y+i.y)/2-.01,o*.149,r.distanceTo(i)+.001,.012,.008,0,a),r.x>=u&&i.x<u){let t=r.y+(u-r.x)*Math.tan(a),i=o*n/2;e.k(5792108,u,t-.0023,i,.031,5e-4,.074,0,a),e.k(990252,u,t-.0019,i,.023,5e-4,.066,0,a)}t%3==0&&(e.rad(3355961,r.x,r.y-.0026,o*.537,.009,.002,`y`),e.rad(0xdadfe0,r.x,r.y-.0023,o*.537,.006,.002,`y`,6))}}d.setIndex(m),d.setAttribute(`position`,new dt(f,3)),d.setAttribute(`uv`,new dt(p,2)),d.computeVertexNormals();let g=document.createElement(`canvas`);g.width=512,g.height=128;let _=g.getContext(`2d`);_.fillStyle=`#168478`,_.fillRect(0,0,512,128);for(let e=0;e<512;e++)_.fillStyle=`rgba(7,24,31,`+(.045+.04*Math.sin(e*3.2))+`)`,_.fillRect(e,0,1,128);for(let e of[21,36,476,491])_.fillStyle=`#194943`,_.fillRect(e,0,3,128);for(let e of[85,112,202,229,283,310,400,427])for(let t of[32,96])_.fillStyle=`#67b6a1`,_.beginPath(),_.arc(e,t+2,7,0,2*Math.PI),_.fill(),_.fillStyle=`#102a2c`,_.beginPath(),_.arc(e,t,7,0,2*Math.PI),_.fill();let v=new h(g);v.colorSpace=Ge,v.wrapT=B,v.repeat.y=14,v.anisotropy=4;let y=new l(d,new Ke({map:v,roughness:.73}));y.receiveShadow=!0,t.add(y);let x=c.getPoint(36/39),S=x.x+.02,C=x.y-.033;for(let t of[-1,1]){e.k(3553856,-.749,1.006,.537*t,.855,.152,.049,.008,.075),e.k(7701394,-.741,1.087,.516*t,.89,.048,.108,.004,.088),e.k(2435891,-.746,1.018,.563*t,.805,.038,.004,.001,.075);for(let n=0;n<9;n++)e.rad(0x9baab8,-1.121+.093*n,1.026+.007*n,.565*t,.008,.009,`z`,6),e.rad(987413,-1.121+.093*n,1.026+.007*n,.571*t,.003,.003,`z`,6);e.k(3355961,-1.04,1.122,.337*t,.26,.064,.376,.003,.128),e.k(0x9baab8,-1.181,1.108,.337*t,.032,.044,.373,.004);for(let n=0;n<7;n++)e.rad(987413,-1.197,1.108,t*(.176+n*.052),.006,.006,`x`);e.rad(2238512,S,C,.546*t,.032,.024,`z`,24),e.rad(0x9baab8,S,C,.561*t,.019,.008,`z`,24),e.rad(987413,S,C,.567*t,.009,.005,`z`,6),e.k(4805727,-1.21,1.111,.528*t,.101,.055,.025,.004,.24)}e.k(3423561,-.784,1.112,0,.808,.096,.296,.009,.085),e.rad(5792108,S,C,0,.012,1.104,`z`,22),e.rad(2106668,S,C,0,.031,.296,`z`,32);for(let t=-5;t<=5;t++){let n=t*.091,a=r-4.95+.052,o=i+.052*Math.tan(s);e.k(7701394,a,o-.01,n,.096,.011,.057,.001,s),e.k(0xdadfe0,a,o-.0037,n,.095,.0018,.055,0,s),e.rad(3355961,a,o-.003,n,.0045,.002,`y`,12),e.rad(0x9baab8,a,o-.002,n,.0025,.001,`y`,6),e.k(1317151,a,o-.0025,n+.018,.035,.001,.004,0,s),e.k(1317151,a,o-.0025,n-.018,.035,.001,.004,0,s)}let w=new rt,T=.55;for(let e=0;e<5;e++)T+=(c.getPoint(T).x+.842)/1.4;let E=c.getPoint(T).y+.06;w.position.set(-.842,E,0),t.add(w);let D=new Ke({vertexColors:!0,metalness:.33,roughness:.46}),O=new b(.059,.059,.049,48).rotateX(Math.PI/2),k=new dt(new Float32Array(O.getAttribute(`position`).count*3),3),A=new F;for(let e=0;e<k.count;e++){let t=O.getAttribute(`position`);A.setHex(t.getX(e)>.0588?6515055:2435115),k.setXYZ(e,A.r,A.g,A.b)}O.setAttribute(`color`,k);for(let t=-3;t<=3;t++){let n=.157*t;e.k(7701394,-.842,(E+1.494)/2,n,.028,1.494-E,.028,.004),e.k(5792108,-.84,E+.05,n-.028,.032,.119,.009,.003),e.k(5792108,-.84,E+.05,n+.028,.032,.119,.009,.003);let r=new l(O,D);r.position.z=n,r.castShadow=r.receiveShadow=!0,w.add(r),e.rad(0x9baab8,-.842,E,n,.041,.055,`z`,32),e.rad(3355961,-.842,E,n,.026,.069,`z`,24),e.rad(0xdadfe0,-.842,E,n,.012,.071,`z`,6),e.rad(3355961,-.842,1.494,n,.048,.06),e.rad(7701394,-.842,1.494,n,.045,.05),e.rad(0xdadfe0,-.842,1.538,n,.011,.015,`y`,6)}return e=>{let t=e.phase*ie*.5;v.offset.y=-t*14/1.285,w.rotation.z=-t/.059}}var Ii=Math.PI,Li=987413,Ri=5792108,zi=3553856,Bi=0xdadfe0,Vi=0x9baab8,Hi=7701394,Ui=725014,Wi=0xa7834d,Gi=.309,Ki=Ii*Gi;function qi(e=750,t=530){let n=.751*t/530;return{bogen:n,quer:1.01*e/750,mitte:(n-.751)*.5}}var{a:Ji,y:Yi,unten:Xi,lage:Zi,fuhr:Qi,anlegerR:$i,arm:ea,tx:ta,ty:na,sx:ra,sy:ia,auf:aa,ab:oa,mx:sa,my:ca,bx:la,by:ua}=mt;function da(){let e=new _,t=[],n=[];e.moveTo(4.954,1.268),e.bezierCurveTo(4.52,1.268,la,ua,sa,ca);function r(r,i,a,o,s,c=!1){let l=e.getLength(),u=Math.sign(s-o);n.push([r,i,a,o,u,l,+!!c]),c&&t.push(l+Gi*(Math.atan2(.412,.205)-o)),e.absarc(r,i,a,o,s,u<0)}r(ra,ia,ea,aa,oa),r(ta,na,$i,Qi,-Ii+Zi);for(let e=0;e<6;e++){let t=2.92-e*1.2;r(t,Yi,Gi,e===0?Zi:-Ji,Ii+Ji,!0),r(t-.6,Xi,Gi,Ji,e===5?-Ii+.84:-Ii-Ji)}let i=e.getLength(),a=e.currentPoint;e.bezierCurveTo(a.x-.245*Math.sin(.84),a.y+.245*Math.cos(.84),-4.384,1.377,-4.792,1.377),e.lineTo(-5.685,1.377);let o=e.getLength();e.lineTo(-5.798,1.377),e.absarc(-5.798,1.505,.128,-Ii/2,-3*Ii/2,!0),e.lineTo(-4.777,1.633),e.bezierCurveTo(-4.283,1.633,-3.836,1.105,-3.703,.893);let s=-3.68-Gi*Math.cos(.84),c=Xi-Gi*Math.sin(.84);e.bezierCurveTo(-3.592,.716,s+.085,c-.076,s,c);let l=e.getLength(),u=Math.ceil(l*1e3);return{kontakt:t,trommeln:n,uebernahme:i,ende:o,l,p:e.getSpacedPoints(u),faktor:u/l}}var fa=da();function pa(e,t=0){let{p:n,ende:r,faktor:i}=fa,a=G.clamp(e*Ki-t,0,r)*i,o=Math.floor(a);return{x:G.lerp(n[o].x,n[o+1].x,a-o),y:G.lerp(n[o].y,n[o+1].y,a-o)}}var ma=[[0,.37,4.6],[.19,fa.trommeln[0][5]-4e-4,0],[.25,fa.trommeln[0][5],0],[.4,fa.trommeln[1][5],.68],[.59,fa.trommeln[1][5]+$i*(Ii/2+Qi),.8],[.8,fa.trommeln[2][5],1.37],[.95,fa.kontakt[0],1.92],[1,fa.kontakt[0]+.105,2.1]];function ha(e){let t=G.clamp(e,0,1),n=ma.findIndex(([e],n)=>n>0&&e>=t),[r,i,a]=ma[n-1],[o,s,c]=ma[n],l=(t-r)/(o-r);return(i+(s-i)*l*l*(3-2*l)+(o-r)*l*(1-l)*(a*(1-l)-c*l))/Ki}function ga(e,t,n,r,i){let a=s(n,r,i),o=fa.ende-a.weg;return e?t:(o-.27+t*(.269+a.dauer+a.sinken))/Ki}function _a(e,t,n=530,r=.6,i=.6){let{bogen:a}=qi(750,n),{kontakt:o,ende:c,uebernahme:l,p:u,faktor:d,trommeln:f}=fa,p=s(r,i,t),m=[.12,f[0][5],...o.map(e=>e+a*.5),l+.37,c+p.ende-1e-4],h=Math.min(m.length-2,Math.floor(e)),g=G.lerp(m[h],m[h+1],e-h),_=g/Ki,v=be(g-c+p.weg,p),y=Math.max(0,Math.round((c-v.rest-a*.45)*d));return{x:g<a*.45?4.954+a*.45-g:u[y].x,h:u[y].y-.114*v.fall,phase:_}}function va(e){let t=-.08*(e.drehung??0);return{winkel:t,x:.052*(e.laengs??0),z:-e.versatz*(.063-.27*Math.abs(t))}}function ya(e,t,n){let r=new Ke({map:e,side:2,roughness:.66,color:0xfffdf9});return r.onBeforeCompile=e=>{e.uniforms.nip={value:new $e(...t.slice(1,5))},e.uniforms.bildS={value:n[3]},e.uniforms.punktS={value:t[0]},e.uniforms.bildK={value:n[0]},e.uniforms.bildKC={value:n[1]},e.uniforms.bildKCM={value:n[2]},e.vertexShader=`attribute float lauf; varying float weg;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 weg=lauf;`),e.fragmentShader=`varying float weg; uniform vec4 nip; uniform float punktS; uniform sampler2D bildS, bildK, bildKC, bildKCM;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec4 f=smoothstep(nip-0.004,nip+0.004,vec4(weg));
      vec3 papier=mix(vec3(1.0),texture2D(bildS,vMapUv).rgb,smoothstep(punktS-.004,punktS+.004,weg));
      vec3 farbe=mix(papier,texture2D(bildK,vMapUv).rgb,f.x);
      farbe=mix(farbe,texture2D(bildKC,vMapUv).rgb,f.y);
      farbe=mix(farbe,texture2D(bildKCM,vMapUv).rgb,f.z);
      farbe=mix(farbe,texture2D(map,vMapUv).rgb,f.w);
      // Schmaler optischer Schnitt an der Vorder- und Seitenkante.
      float kante=min(min(vMapUv.x,1.-vMapUv.x),min(vMapUv.y,1.-vMapUv.y));
      float seam=1.-smoothstep(0.,.0016+fwidth(kante)*.6,kante);
      vec3 druck=gl_FrontFacing?farbe:mix(vec3(.91,.90,.87),farbe,.09);
      diffuseColor.rgb*=druck*(1.-.34*seam);
      float deckel=smoothstep(4.6,5.06,abs(weg));
      diffuseColor.rgb*=1.-.11*deckel;

      `)},r}function ba(e,t,n){let r=(n?.5:1)*Gi;if(n){e.rad(Ri,0,0,-.014,.042,1.112,`z`,32),e.rad(4409425,0,0,0,.107,.901,`z`,48);for(let t of[-.474,-.24,0,.24,.474]){e.rad(Hi,0,0,t,.13,.031,`z`,48),e.rad(Ri,0,0,t+.012,.119,.011,`z`,48);for(let n=0;n<10;n++){let r=(n+.5)*Ii/5;e.rad(zi,.089*Math.cos(r),.089*Math.sin(r),t+.018,.019,.004,`z`,20),e.rad(Vi,.089*Math.cos(r),.089*Math.sin(r),t+.021,.011,.007,`z`,6)}}let t=.21,n=new b(.153,.153,.947,112,1,!0,Ii/2+t,2*(Ii-t)),r=new p(.126,.153,112,1,t,2*(Ii-t));e.einbau(n,Vi,0,0,0,1,1,1,Ii/2);for(let n of[-1,1]){e.einbau(r,Hi,0,0,n*.4735,1,1,1,n<0?Ii:0),e.k(Ri,.14*Math.cos(t),n*.14*Math.sin(t),0,.027,.004,.947,0,n*t);let i=new b(.1533,.1533,.008,112,1,!0,Ii/2+t,2*(Ii-t));e.einbau(i,Hi,0,0,n*.459,1,1,1,Ii/2)}e.rad(Vi,0,0,.495,.074,.028,`z`,36),e.rad(zi,0,0,.509,.068,.009,`z`,36),e.rad(Bi,0,0,.518,.048,.016,`z`,32),e.rad(Hi,0,0,.529,.023,.012,`z`,6);for(let t=0;t<6;t++)e.rad(Vi,.057*Math.cos(t*Ii/3),.057*Math.sin(t*Ii/3),.515,.005,.006,`z`,6)}else if(!t){e.rad(Ri,0,0,-.069,.065,1.114);for(let t of[-.405,-.16,.16,.405]){e.rad(4542041,0,0,t,r-.067,.041,`z`,36),e.rad(Vi,0,0,t+.019,r-.076,.009,`z`,36),e.rad(Ri,0,0,t+.026,.065,.023);for(let n=0;n<8;n++){let i=n*Ii/4;e.k(Ri,.51*r*Math.cos(i),.51*r*Math.sin(i),t,.786*r,.031,.028,0,i),e.rad(Li,.153*Math.cos(i+.39),.153*Math.sin(i+.39),t+.026,.04,.004),e.rad(Ri,.153*Math.cos(i+.39),.153*Math.sin(i+.39),t+.029,.036,.002)}}e.rad(zi,0,0,.468,.099,.035,`z`,28),e.rad(Bi,0,0,.49,.059,.015,`z`,24),e.rad(Li,0,0,.5,.04,.016,`z`,20),e.rad(Hi,0,0,.512,.028,.019,`z`,6);for(let t=0;t<12;t++){let n=(t+.5)*Ii/6,i=r-.033;e.rad(Vi,i*Math.cos(n),i*Math.sin(n),0,.012,.823),e.rad(Hi,.085*Math.cos(n),.085*Math.sin(n),.491,.008,.011,`z`,6)}}for(let t of n?[1]:[-1,1]){let i=n?.008:0;e.k(Li,t*(r-.017-i),0,0,.033,.054,1.01),e.rad(Hi,t*(r-.009-i),0,0,.009,1.026);for(let i=-5;i<=5;i++)e.k(n||i%3==0?Wi:Vi,t*(r-.0031),.004,i*.091,.005,.025,.022),e.rad(Ri,t*(r-.013),.007,i*.091,.011,.024,`z`,8);e.rad(Vi,t*(r-.027),0,.497,.024,.028),e.rad(Li,t*(r-.027),0,.515,.013,.009,`z`,6)}}function xa(e,t,n,r,i,a){let o=[],s=(r-1)*i;for(let e=0;e<i-1;e++)o.push(e);for(let e=0;e<r-1;e++)o.push(e*i+i-1);for(let e=i-1;e>0;e--)o.push(s+e);for(let e=r-1;e>0;e--)o.push(e*i);let c=o.length*2,u=new ne,d=new M(new Float32Array(3*a*c),3).setUsage(ye),f=[];for(let e=0;e<a;e++)for(let t=0;t<o.length;t++){let n=e*c+2*t,r=e*c+2*((t+1)%o.length);f.push(n,n+1,r,r,n+1,r+1)}u.setAttribute(`position`,d),u.setIndex(f);let p=new l(u,new Ke({color:0xe1dbcf,side:2,roughness:.87}));return p.frustumCulled=!1,p.receiveShadow=!0,p.raycast=()=>{},e.add(p),e=>{if(p.visible=e>0,!e)return;let a=n.getAttribute(`normal`),s=0;for(let n=0;n<e;n++)for(let e of o){let o=n*r*i+e,c=t.getX(o),l=t.getY(o),u=t.getZ(o),f=54e-5;d.setXYZ(s++,c,l,u),d.setXYZ(s++,c-f*a.getX(o),l-f*a.getY(o),u-f*a.getZ(o))}u.setDrawRange(0,3*s),d.clearUpdateRanges(),d.addUpdateRange(0,s*3),d.needsUpdate=!0,u.computeVertexNormals()}}function Sa(e,t,n,r){let i=t(),a=t(),o=t(),s=t(),{neigung:c}=mt,l=(t,r)=>{let i=t.an(e,n);return i.name=r,i.userData.ort=`anleger`,i};i.rad(Hi,ra,ia,0,.042,1.138,`z`,36);for(let e of[-1,1]){let t=e*.531;i.k(zi,ra+.108,ia+.034,t,.174,.143,.051,.019,.26),i.k(Vi,ra+.077,ia+.003,t,.156,.072,.038,.011,.08),i.rad(Ri,ra,ia,t,.075,.043,`z`,36),i.rad(Vi,ra,ia,t+e*.023,.063,.012,`z`,36),i.rad(Li,ra,ia,t+e*.032,.051,.009,`z`,32),i.rad(Bi,ra,ia,t+e*.038,.039,.01,`z`,32),i.rad(Ri,ra,ia,t+e*.044,.023,.008,`z`,6);for(let n=0;n<8;n++){let r=n*Ii/4;i.rad(Hi,ra+.056*Math.cos(r),ia+.056*Math.sin(r),t+e*.029,.004,.004,`z`,6)}i.k(zi,ra+.114,ia+.111,t,.072,.128,.036,.008),i.rad(Vi,ra+.11,ia+.09,t,.023,.051,`z`,22),i.rad(Li,ra+.11,ia+.09,t,.014,.055,`z`,6)}i.rad(Hi,sa+.092,ca+.097,0,.018,1.127,`z`,24),i.rad(Ri,sa+.092,ca+.097,.564,.015,.006,`z`,24),i.rad(Bi,sa+.092,ca+.097,.568,.009,.005,`z`,6),i.rad(Li,sa+.092,ca+.097,.572,.005,.004,`z`,6),i.k(zi,sa+.092,ca+.098,-.535,.074,.081,.042,.008),i.k(Ri,sa+.115,ca+.06,-.535,.043,.127,.039,.008,.29);for(let e=-2;e<=2;e++){let t=e*.182;i.rad(Ri,sa+.092,ca+.097,t,.035,.047,`z`,24),i.k(2447754,sa+.066,ca+.069,t,.091,.039,.041,.004,.52),i.rad(Bi,sa+.049,ca+.063,t,.011,.049,`z`,16),i.rad(Li,sa+.049,ca+.063,t,.0065,.052,`z`,6),i.k(Hi,sa+.03,ca+.034,t,.024,.036,.029,.003,-.26),i.k(Bi,sa+.046,ca+.023,t,.079,.004,.031,.001,c)}for(let e of[-1,1]){let t=e*r/2,n=sa+.13,a=ca+.13*Math.tan(c);i.k(2309457,n,a+.048,t,.063,.049,.061,.005,c);for(let e=-4;e<=4;e++)i.k(zi,n+e*.006,a+.075+e*.002,t,.003,.019,.059,.001,c);i.k(4745607,n,a+.02,t,.051,.01,.047,.002,c),i.k(Ui,n,a+.012,t,.018,.006,.038,.001,c),i.k(Hi,n,a+.073,t,.046,.045,.036,.004),i.k(Vi,n-.025,a+.064,t,.039,.025,.029,.003),i.rad(Vi,n,a+.05,t,.01,.067,`z`,16),i.rad(Li,n,a+.05,t,.005,.07,`z`,6),i.k(6742732,n-.024,a+.048,t+e*.03,.014,.005,.005),i.schlauch(Li,.005,[[n-.014,a+.067,t],[n+.01,a+.096,t],[n-.026,a+.105,t],[sa+.092,ca+.097,t]])}let u=ta-.012,d=na-.238;i.rad(Ri,u,d,-.05,.019,1.04,`z`,24),i.rad(Vi,u,d,.472,.018,.012,`z`,28),i.rad(Ui,u,d,.479,.013,.005,`z`,22),i.rad(Hi,u,d,.483,.008,.005,`z`,6);for(let e of[-.42,-.21,0,.21,.42]){i.k(Ri,u+.007,d+.036,e,.028,.059,.032,.005,-.215),i.k(Hi,ta-.004,na-.184,e,.064,.014,.039,.003,-.024),i.rad(zi,u,d,e,.028,.041,`z`,28),i.rad(Hi,u,d,e+.019,.022,.008,`z`,24),i.rad(Vi,u+.018,d+.013,e+.021,.006,.008,`z`,6),i.rad(Vi,u+.005,d+.038,e,.008,.035,`z`,18),i.rad(Li,u+.005,d+.038,e,.004,.037,`z`,6);for(let t=0;t<9;t++){let n=-1.12-t*.106;i.k(6981526,ta+.177*Math.cos(n),na+.177*Math.sin(n),e,.0192,.005,.058,0,n+Ii/2)}}l(i,`Anlage SIS`);for(let e=-5;e<=5;e++){let t=e*.091;s.k(0xa47b3c,-.004,.024,t,.008,.051,.023,.001),s.k(Vi,.021,.05,t,.052,.009,.019,.001,.17),s.rad(Hi,.042,.052,t,.009,.025,`z`,12),s.rad(zi,.042,.052,t,.005,.027,`z`,6)}s.rad(Ri,.047,.055,0,.009,.962,`z`,24);let f=l(s,`Vordermarken`);a.rad(Wi,0,0,0,.052,1.005,`z`,40);for(let e of[-.48,-.225,0,.225,.48]){a.k(9729863,.094,.002,e,.169,.059,.03,.009),a.k(0xbd9854,.116,-.018,e,.128,.029,.033,.005,.08),a.rad(Wi,0,0,e,.063,.049,`z`,34);for(let t of[.07,.118,.16])a.rad(5588527,t,0,e,.017,.036,`z`,16),a.rad(3946542,t,0,e,.014,.037,`z`,16)}a.k(Ri,ea-.036,0,0,.032,.032,.96,.004),a.rad(Bi,ea-.023,.011,0,.007,.946,`z`,14);for(let e=-5;e<5;e++){let t=(e+.5)*.091;a.k(Hi,ea-.015,-.007,t,.021,.022,.023,.002),a.k(Li,ea-.0023,-.007,t,.003,.017,.022),o.k(Vi,.008,-.001,t,.022,.009,.017,.001),o.k(Bi,.015,-.012,t,.005,.028,.017,.001),o.k(9856304,.013,-.018,t,.003,.01,.017),o.rad(Ri,0,0,t,.007,.018,`z`,14)}let p=l(a,`Schwinganlage`),m=l(o,`Schwinggreifer`);p.add(m);let h=fa.trommeln[0][5],g=fa.trommeln[1][5]-h;return(e,t,n,r=!1)=>{let i=G.euclideanModulo(e-h+.13,Ki)-.13,a=r?i:i<-.05?i+.05:xt(i,g),o=a<-.075?a+Ki:a,s=G.clamp(o/g,0,1),c=G.smoothstep(o,g+.02,Ki-.19),l=aa+(oa-aa)*(s-c),u=n!==void 0&&Math.abs(n)>6.5,d=n===void 0?-.052:-4e-4,_=G.smoothstep(o,g-.014,g+.006)*(1-G.smoothstep(o,g+.01,g+.039)),v=G.smoothstep(o,g,g+.008)*(1-G.smoothstep(o,g+.052,g+.073)),y=u?1:1-G.smoothstep(o,d,0)+G.smoothstep(o,g+.04,g+.07),b=G.smoothstep(o,g,g+.056)*(1-G.smoothstep(o,Ki-.18,Ki-.096));p.position.set(ra,ia-.032*b,t),p.rotation.z=l,m.position.set(ea-.011-.01*v,.011+.026*_,0),m.rotation.z=.56*y;let x=G.smoothstep(o,0,.006)*(1-G.smoothstep(o,Ki-.21,Ki-.109));f.position.set(sa,ca+.021*x,0)}}function Ca(e,t,n,r,i,a,o=750,c=530){let{bogen:d,quer:p}=qi(o,c),{kontakt:m,trommeln:h,uebernahme:g,ende:_,l:v,p:y,faktor:b}=fa,x=new rt;x.name=`Bogentransport im Schnitt`,t.add(x);let S=n();for(let e=0;e<6;e++){let t=2.92-e*1.2;S.k(zi,t,.904,-.636,1.204,.962,.138,.034),S.k(Ri,t+.54,1.386,-.56,.078,1.86,.128,.019),S.k(Ri,t-.46,1.02,-.56,.104,1.19,.13,.019),S.rad(Hi,t,1.05,-.534,.234,.136,`z`,28),S.rad(Ri,t-.6,Xi,-.534,.184,.142,`z`,24),S.rad(Hi,t,.512,-.414,.033,1.2,`x`),S.rad(Vi,t,.502,-.348,.016,1.2,`x`);for(let e of[-.31,.17])S.k(Ui,t+e,.512,-.412,.065,.088,.092,.008),S.rad(Ri,t+e,.512,-.361,.014,.01,`z`,6);let n=t-.6;for(let e=-6;e<=6;e++){let t=.178*e;S.k(e%3==0?Hi:Vi,n+.347*Math.sin(t),Xi-.347*Math.cos(t),-.061,.063,.009,.952,0,t),S.k(Ri,n+.363*Math.sin(t),Xi-.363*Math.cos(t),.411,.067,.024,.021,0,t),e%2==0&&S.rad(Bi,n+.366*Math.sin(t),Xi-.366*Math.cos(t),.432,.009,.02,`z`,6)}S.k(Ri,t-.6,.468,-.063,.232,.116,.823,.016);for(let e=0;e<6;e++)S.k(Li,t-.673+e*.03,.469,.352,.017,.073,.007);S.k(zi,t,.515,-.02,.113,.16,1.012,.017),S.rad(Hi,t,.518,.492,.043,.031),S.rad(Li,t,.518,.511,.027,.008,`z`,6),S.schlauch(2706537,.012,[[t,.52,.247],[t+.074,.581,.256],[t+.159,.59,.259],[t+.26,.542,.21],[t+.36,.519,.14],[t+.461,.523,.087]]),S.rad(Vi,t+.43,.522,.123,.018,.095,`x`)}S.k(Ri,-4.206,.194,-.002,1.396,.185,1.65,.025),S.k(zi,-3.924,.423,-.428,.817,.314,.301,.025),S.k(zi,-4.005,.61,-.677,1.03,1.103,.271,.018),S.k(Hi,-4.432,.88,-.462,.117,1.302,.077,.015);for(let e of[-.531,.531]){S.k(zi,-3.933,.371,e,.869,.198,.045,.018),S.k(Ri,-4.27,.786,e,.082,.872,.062,.013),S.k(Hi,-4.02,.519,e,.078,.34,.064,.009),S.k(zi,-4.314,.341,e,.224,.102,.094,.016),S.k(Ri,-4.554,1.154,e,.067,.291,.044,.011),S.k(zi,-4.353,1.039,e,.564,.064,.067,.008);for(let t=0;t<19;t++){let n=g+.022+.064*t,r=y[Math.floor(n*b)],i=y[Math.floor((n+.001)*b)],a=Math.atan2(i.y-r.y,i.x-r.x),o=r.x-.063*Math.sin(a),s=r.y+.063*Math.cos(a);S.k(Ri,o,s,e,.069,.043,.021,0,a),S.k(Vi,r.x-.043*Math.sin(a),r.y+.043*Math.cos(a),e,.071,.009,.028,0,a),t%3==0&&S.rad(Bi,o,s,e,.009,.029,`z`,6)}for(let[t,n]of[[-4.314,.341],[-4.27,1.039],[-4.554,1.039],[-4.02,.411]])S.rad(Ui,t,n,e+.034,.021,.01),S.rad(Vi,t,n,e+.046,.014,.018,`z`,6)}for(let e of[-.42,-.16,.16,.42])S.rad(5529193,-3.85,.428,e,.105,.22,`x`),S.schlauch(Li,.028,[[-3.957,.428,e],[-4.126,.425,e],[-4.238,.526,e],[-4.278,.706,e],[-4.212,.867,e]]);let C=S.an(x,r);C.raycast=()=>{};let w=new rt;w.name=`Einlauf am ersten Druckwerk`,e.add(w);let T=Sa(w,n,r,p),E=[],D=n(),O=n(),k=n();ba(D,!0,!1),ba(O,!1,!1),ba(k,!1,!0);let A=D.geo(),ee=O.geo(),j=k.geo(),N=e=>e<-3.6?`auslage`:e>3.245?`anleger`:e<-2.35?`L`:`W`+Math.max(1,1+Math.round((3.05-e)/1.2));for(let[e,t,n,,,,i]of h.slice(1)){let a=new l(i?A:n===Gi?ee:j,r);a.position.set(e,t,0),a.userData.ort=N(e),(E.length<2?w:x).add(a),E.push(a)}let te=new rt;te.name=`Kettenausleger`,e.add(te);let re=n();for(let e of[-.539,.539]){re.k(Ri,-5.263,1.427,e,1.023,.026,.032,.004),re.k(Hi,-5.252,1.602,e,1.066,.026,.038,.004),re.rad(Ri,-5.798,1.505,e,.119,.032,`z`,40),re.rad(Vi,-5.798,1.505,e+.019,.093,.008,`z`,38),re.rad(zi,-5.798,1.505,e+.027,.072,.014,`z`,32),re.rad(Hi,-5.798,1.505,e+.039,.037,.025,`z`,6);for(let t=0;t<8;t++){let n=t*Ii/4;re.rad(Li,-5.798+.056*Math.cos(n),1.505+.056*Math.sin(n),e+.035,.011,.004)}}re.an(te,r).userData.ort=`auslage`;let ie=n();for(let e of[-.543,.543])ie.k(Ri,0,0,e,.046,.015,.023),ie.rad(Bi,0,0,e,.011,.03,`z`,8),ie.rad(Li,0,0,e+.015,.006,.005,`z`,6);let ae=new Ye(ie.geo(),r,Math.ceil((v-g)/.041)),oe=n(),se=n();oe.k(Ri,.022,-.014,0,.036,.022,1.084,.002),oe.k(Vi,.01,-.0225,0,.004,.006,1.023),oe.rad(Hi,.023,.004,0,.0055,1.05,`z`,14);for(let e of[-.534,.534])oe.k(zi,.014,-.006,e,.055,.033,.022,.003),oe.rad(Bi,0,0,e,.01,.027,`z`,12),oe.rad(Ui,0,0,e,.005,.029,`z`,6);for(let e=-5;e<=5;e++){let t=e*.091;oe.k(Vi,.003,-.006,t,.028,.009,.023,.0012),oe.k(Li,-.005,-.0012,t,.011,.0024,.021),oe.rad(Ri,.023,.004,t+.013,.008,.006,`z`,12),oe.rad(Bi,.023,.004,t+.016,.005,.002,`z`,8),se.rad(Wi,0,0,t,.007,.018,`z`,14),se.k(Hi,-.014,.001,t,.028,.006,.014,.0012,-.063),se.k(Wi,-.027,5e-4,t,.01,.0077,.017,.001),se.k(Li,-.027,-.003,t,.01,.001,.016)}let ce=Math.ceil((v-g)/Ki),P=new Ye(oe.geo(),r,ce),F=new Ye(se.geo(),r,ce),I=new le().makeTranslation(.023,.004,0),L=new le;P.castShadow=F.castShadow=!0,P.receiveShadow=F.receiveShadow=!0;for(let e of[ae,P,F])e.frustumCulled=!1,e.instanceMatrix.setUsage(ye),e.userData.ort=`auslage`,te.add(e);let z=new le;function ue(e,t,n,r=0){let i=0,a=g+G.euclideanModulo(n-g,t);for(let n=a;n<v;n+=t){let t=n*b,a=Math.min(y.length-2,Math.floor(t)),o=y[a],s=y[a+1];if(z.makeRotationZ(Math.atan2(s.y-o.y,s.x-o.x)).setPosition(G.lerp(o.x,s.x,t-a),G.lerp(o.y,s.y,t-a),0),e.setMatrixAt(i,z),e===P){let e=G.smoothstep(n,r,r+.075)*(1-G.smoothstep(n,_+.09,_+.32));F.setMatrixAt(i,z.multiply(I).multiply(L.makeRotationZ(-.79*e)))}i++}e===P&&(F.count=i,F.instanceMatrix.needsUpdate=!0),e.count=i,e.instanceMatrix.needsUpdate=!0}let B=Math.ceil((_+1)/Ki)+1,de=new ne,fe=[],V=1769*B,H=new M(new Float32Array(3*V),3).setUsage(ye),pe=new M(new Float32Array(2*V),2),U=new M(new Float32Array(V),1).setUsage(ye);for(let e=0;e<V;e++){let t=Math.floor(e/29)%61,n=e%29;if(pe.setXY(e,t/60,1-n/28),t<60&&n<28){let t=e+29;fe.push(e,e+1,t,t,e+1,t+1)}}let W=new M(new Float32Array(3*V),3).setUsage(ye);de.setAttribute(`normal`,W),de.setAttribute(`position`,H),de.setAttribute(`uv`,pe),de.setAttribute(`lauf`,U),de.setIndex(fe);let me=ya(i,m,a),he=Ni(me,d,p,new Ae),ge=xa(e,H,de,61,29,B),_e=new l(de,me);_e.castShadow=!0,_e.receiveShadow=!0,_e.frustumCulled=!1,_e.raycast=()=>{},e.add(_e);let ve=h[0][5],xe=(e,t=0)=>t*1.01/750*(1-G.smoothstep(e,ve,h[1][5])),Se=``,Ce=new Uint8Array(B+1),Te=-1;return e=>{let t=s(e.greifer??.6,e.ablage??.6,e.luft),n=_-t.weg;e.fall=G.euclideanModulo(e.phase-n/Ki,1);let r=[e.sis,e.greifer,e.ablage,e.rollen,e.sauger,e.heben,e.trennen,e.drehung,e.laengs,e.offen.length,e.einzel,e.taktansicht,e.bogenweg,e.phase,e.anleger,e.stolpern,e.schief,e.versatz,e.bremse,e.luft,e.trennluft,e.laeuft].join(`/`);if(r===Se)return;Se=r;let i=Math.floor(e.phase);if(!e.einzel&&(e.laeuft||e.phase>0)){if(Te<0||i<Te)Ce.fill(+!!e.anleger);else if(i!==Te){let t=Math.min(Ce.length,i-Te);Ce.copyWithin(t,0),Ce.fill(+!!e.anleger,0,t)}Te=i}else!e.einzel&&Te>0&&(Te=-1,Ce.fill(0));let a=e.phase*Ki;T(a,xe(a,e.sis),e.sis,e.einzel);let o=e.sis!==void 0||e.bogenweg&&e.einzel?Math.max(0,.544-p/2+.129):0;E[0].position.z=-.5*o,E[0].scale.z=1-o/1.088;for(let t=0;t<(e.bogenweg?E.length:2);t++){let[,,e,n,r,i]=h[t+1];E[t].rotation.z=n+r*(a-i)/e}ue(ae,(v-g)/ae.instanceMatrix.count,a),ue(P,Ki,a,n);let c=va(e),l=e.heben??0,m=e.trennen??0,x=0,S=t.ende,C=[0,1,2].map(t=>f(t,p,e.sauger?.[t]??0)),w=e.einzel?Math.min(1,e.phase):e.phase%1,D=e.anleger||!!e.einzel,O=gt(w,l),k=he(w,D,D?O:.046),A=D?Ie(w,e.trennluft):0,ee=1+Math.min(l,0);for(let r=e.einzel?a:(e.phase%1-1)*Ki,i=0;r<_+S&&!(e.einzel&&i>0);r+=Ki,i++){if(!e.bogenweg&&!e.offen.length&&r>h[3][5]+d&&r<g)continue;let o=e.stolpern&&r>=_+S-Ki;if(!e.einzel&&!o&&!Ce[i])continue;let s=be(r-n,t),l=o?_:e.taktansicht&&a<=Ki?u(a-Ki,ve):e.einzel?Math.max(0,_-s.rest):we(_-s.rest,ve,h[1][5]-ve),f=o?.38:s.fall,v=G.smoothstep(f,0,1),T=c.z*v+xe(l,e.sis),E=c.winkel*v,D=e.einzel?e.taktansicht?a/Ki:1+a/Ki:r/Ki+1,j=O*ee*(1-G.smoothstep(D,.28,.66)),M=1-G.smoothstep(D,.5,.68),N=G.smoothstep(D,.14,.31)*(1-G.smoothstep(D,.68,.87)),te=Math.max(m,0)*Math.sin(Ii*Math.min(1,l/.867)),ne=4*f*(1-f),re=Math.sin(E),ie=Math.cos(E);for(let t=0;t<61;t++){let i=t/60,a=l-d*i,u=Math.max(0,a*b),h=Math.floor(u),S=y[h],E=y[h+1],O=a<0?4.954-a:S.x+(E.x-S.x)*(u-h),ae=S.y+(E.y-S.y)*(u-h),oe=G.smoothstep(O,4.18,4.88);if(l<.97){let t=G.smoothstep(i,.29,.77),n=G.smoothstep(D,.18,.32)*(1-G.smoothstep(D,.61,1.15));ae+=.045*n*t*ee*(1-G.smoothstep(j,0,.038)),e.einzel||(ae+=.007*G.smoothstep(D,.74,1.11)*(1-G.smoothstep(l,.66,.97))),ae+=j*t,ae+=oe*Math.sin(Ii*Math.min(1,l/.97))*(.006+.012*e.trennluft)*(1+Math.min(0,m))}if(a>g){let t=G.smoothstep(a,g,_-.3);O+=c.x*v+(i-.5)*d*(ie-1)+(.5-e.bremse)*.043*ne,ae-=.114*f;let n=Math.sin(Math.PI*s.bremsphase);ae-=.01*n*i*i,ae+=t*(.013*e.luft*(1-f)+.014*ne)*Math.sin(Ii*i),o&&(O-=.045*i,ae+=.044*Math.sin(3*Ii*i)-.036*i)}let se=T-(i-.5)*d*re,ce=ne*(.004+.014*e.luft)*Math.sin(7.4*i-5.2*f),P=oe*Math.sin(Ii*Math.min(1,l/.82))*i*i;for(let s=0;s<29;s++){let c=29*(x*61+t)+s,u=s/28-.5,h=u*p,g=oe*te*(1-i)**2*(.045+.026*Math.sin(l*38+u*5))*(.68+1.26*u*u),v=.023*e.luft*ne*(1-4*u*u)*Math.sin(i*Ii),y=ce*(4*u*u)+ne*u*.008*Math.sin(4*f+5*i),b=P*(.0025+(.007+.008*m)*4*u*u),S=0;if(r>n&&i>.68)for(let t=0;t<3;t++){let n=(h-C[t])/.055,r=(e.rollen?.[t]??0)/100+e.bremse;S-=.013*r*ne*Math.max(0,1-n*n)*(i-.68)/.32}let T=ae+g+v+y+b+S;if(O>4.954){let e=Math.abs(h)-.171*p/1.01,t=Math.abs(h)-.259*p/1.01,n=(O-k.x)**2+e*e,r=(O-k.z)**2+t*t,a=1-G.smoothstep(n,.036**2,.123**2),o=1-G.smoothstep(r,.034**2,.147**2),s=G.smoothstep(i,.15,.74)*Math.sin(Ii*Math.min(1,D));T+=s*(.0042*Math.cos(12*u+.6)*Math.sin(15*i-6*D)-.0065*(1-4*u*u)),T=G.lerp(T,k.w,ee*N*o),T=G.lerp(T,k.y,ee*M*a);let c=Math.min(k.y+Math.max(0,n-.035**2)*6,k.w+Math.max(0,r-.032**2)*6),l=1.2608+R(w,A,(O-4.954)/d,u,7);T=Math.max(l,Math.min(c,T))}if(!o&&a>_-d-.52){let t=O+h*re+5.685-d,n=Pe(t,i,f);if(n>0){let t=1;for(let e=0;e<3;e++)t=Math.min(t,G.smoothstep(Math.abs(h-C[e]),.018,.126));let r=(.002+.005*e.luft)*t;T=G.lerp(T,1.3569+Math.max(0,.42-e.bremse)*.018+r,n)}}H.setXYZ(c,O+h*re,a>_-.84?Math.max(1.262,T):T,se+h*ie),U.setX(c,a)}}x++}_e.visible=x>0,de.setDrawRange(0,x*60*28*6);for(let e=0;e<x*61*29;e++){let t=Math.floor(e/29)%61,n=e%29,r=n>0?e-1:e,i=n<28?e+1:e,a=t>0?e-29:e,o=t<60?e+29:e,s=H.getX(i)-H.getX(r),c=H.getY(i)-H.getY(r),l=H.getZ(i)-H.getZ(r),u=H.getX(o)-H.getX(a),d=H.getY(o)-H.getY(a),f=H.getZ(o)-H.getZ(a),p=c*f-l*d,m=l*u-s*f,h=s*d-c*u,g=1/Math.max(1e-10,Math.sqrt(p*p+m*m+h*h));W.setXYZ(e,p*g,m*g,h*g)}for(let e of[H,U,W])e.clearUpdateRanges(),e.addUpdateRange(0,x*61*29*e.itemSize),e.needsUpdate=!0;ge(x)}}var J=0xdadfe0,wa=7701394,Ta=0x9baab8,Ea=9804702,Y=3355961,Da=987413,Oa=3619392,ka=0xb29356,Aa=1581868,ja=Math.PI;function Ma(e,t,n,r,i,a,o=`y`,s=28){let c=new ke(a.map(([e,t])=>new Ae(e*.001,t*.001)),s);e.einbau(c,t,n,r,i,1,1,1,o===`z`?ja/2:0,0,o===`x`?-ja/2:0),c.dispose()}function Na(e,t,n){let r=[],i=[],a=[],o=t/n;for(let e=0;e<n;e++){let t=e*o,n=[-o/2,-.003,-.0027,-.0023,-.00135,0,.00135,.0023,.0027,.003,o/2],s=[0,.0041,.0041,.00551,.00643,.0068,.00643,.00551,.0041,.0041,0];for(let e of[-1,1]){let o=r.length/3;for(let c=0;c<n.length;c++){let l=s[c],u=[[.0138,-.0021,0,1],[.0138,-6e-4,.3,.95],[.0133,-13e-5,.89,.46],[.0103,0,1,0],[l+.00215,0,1,0],[l+.0018,-3e-4,.68,-.74],[l+.0018,-.002,.06,-1],[.0014,-.002,.05,1],[.0014,-3e-4,.7,.7],[.0011,-8e-5,.97,.23],[0,-4e-5,1,0]];if(c<=1||c>=n.length-2)for(let e=5;e<11;e++)u[e]=[(10-e)*(l+.0018)/6,0,1,0];for(let s=0;s<11;s++){let[l,d,f,p]=u[s];if(r.push(t+n[c],d,l*e),i.push(0,f,p*e),c===0||s===0||s===7&&c>2&&c<n.length-2)continue;let m=o+c*11+s,h=m-11-1,g=m-11,_=m-1;e===1?a.push(h,_,m,h,m,g):a.push(h,m,_,h,g,m)}}}}let s=new ne;return s.setAttribute(`position`,new dt(r,3)),s.setAttribute(`normal`,new dt(i,3)),s.setIndex(a),e.einbau(s,3355447,0,0,0),s.dispose(),r.length/3}function Pa(e,t){let n=[],r=[],i=[],a=.0216,o=(e,t,a,o,s)=>{let c=n.length/3;n.push(e,t,a,e+o,t,a,e+o,t+s,a,e,t+s,a);for(let e=0;e<4;e++)r.push(0,0,a>0?1:-1);a>0?i.push(c,c+1,c+2,c,c+2,c+3):i.push(c+2,c+1,c,c+3,c+2,c)};for(let e=0;e<3;e++)for(let t=0;t<5;t++){let n=-.054+a*t,r=-.022+.0153*e;for(let e of[-.001,.001])o(n,r,e,a,.005),o(n,r+.005,e,.0035,.0053),o(n+a-.0035,r+.005,e,.0035,.0053),o(n,r+.0103,e,a,.005)}let s=new ne;s.setAttribute(`position`,new dt(n,3)),s.setAttribute(`normal`,new dt(r,3)),s.setIndex(i),e.einbau(s,Ta,0,0,-t*.012),s.dispose(),e.k(J,0,-.022,-t*.011,.108,.002,.003),e.k(wa,0,.025,-t*.011,.108,.003,.003);for(let n of[-.052,.052]){e.k(Ea,n,.002,-t*.01,.004,.047,.006);for(let r of[-.019,.02])e.rad(Y,n,r,-t*.013,.0027,.001,`z`,12),e.rad(J,n,r,-t*.0135,.0018,.001,`z`,10)}e.rad(Y,0,.067,0,.019,.016,`y`,18),e.rad(J,0,.076,0,.016,.004,`y`,20),e.rad(Ea,0,.079,0,.014,.003,`y`,20),e.rad(Da,0,.136,0,.015,.006,`y`,20),e.rad(Ea,0,.14,0,.018,.004,`y`,20),e.rad(wa,-.014,.172,0,.009,.034,`x`,6),e.rad(ka,-.034,.172,0,.0064,.009,`x`),e.schlauch(Da,.004,[[-.038,.172,0],[-.053,.166,0],[-.054,.135,0],[-.049,.095,t*.017],[-.042,.074,t*.017],[-.042,.053,t*.012]]);for(let n of[-.043,.043])e.rad(Y,n,.043,-t*.0182,.006,.001,`z`,14),e.rad(J,n,.043,-t*.019,.005,.001,`z`,12),e.rad(Aa,n,.043,-t*.0199,.0026,.001,`z`,6)}var Fa=-.8855;function Ia(e,t){let n=Fa+t.bogen,r=n+.054,i=1.337,a=.019,o=.076,c=n+.189,l=.0315,u=1.3244999999999998,d=2*o+2*ja*a,f=Na(e,d,20);for(let t=0;t<22;t++)e.k(0xbca65d,0,0,0,.0053,7e-4,.019);let p=e.geo(),m=p.getAttribute(`position`),h=p.getAttribute(`normal`),g=(m.count-f)/22;p.dispose(),e.k(460816,r+o/2,i,0,o,.0336,.0265),e.k(wa,r+o/2,1.313,0,.092,.014,.023,.003);for(let t of[r,r+o]){e.rad(526608,t,i,0,.0168,.0265,`z`,32);for(let n of[-1,1])e.rad(wa,t,i,n*.0038,.0169,.004,`z`,32),e.rad(Y,t,i,n*.0043,.017,.0017,`z`,32);e.rad(Ea,t,i,0,.015,.031,`z`,32),e.rad(Y,t,i,0,.011,.032)}e.rad(Da,c,u,0,l,.022,`z`,44),e.rad(ka,c,u,0,.029,.023,`z`,36),e.rad(Ta,c,u,0,.026,.027,`z`,36),e.rad(Y,c,u,0,.019,.028,`z`,32),e.rad(J,c,u,0,.013,.041,`z`,24);for(let t of[-1,1]){e.k(Ta,r+.067,1.325,t*.018,.155,.021,.005,.002,-.094),e.k(Ea,r+.043,1.31,t*.017,.078,.036,.008,.003),e.k(Ta,r+o/2,1.345,t*.0158,.097,.019,.0035,.0013),e.k(J,r+o/2,1.3547,t*.0162,.09,7e-4,.002),e.k(Y,r+o/2,1.3399999999999999,t*.018,.05,7e-4,65e-5);for(let n of[r,r+o])e.rad(Ta,n,1.343,t*.0158,.0115,.0035,`z`,22),e.rad(Y,n+.001,1.349,t*.0178,.0037,6e-4,`z`,18),e.rad(J,n+.001,1.349,t*.0183,.0031,.001,`z`,18),e.rad(Aa,n+.001,1.349,t*.0189,.0015,5e-4,`z`,6);for(let n of[r,r+o,c]){let r=n===c?u:i;e.rad(Y,n,r,t*.019,.0105,.005,`z`,22),e.rad(J,n,r,t*.0214,.0095,.0015,`z`,24),e.rad(wa,n,r,t*.0222,.0085,.0012,`z`,22),e.rad(Y,n,r,t*.0228,.0077,.001,`z`,20),e.rad(Ea,n,r,t*.0234,.007,.0017,`z`,6),e.rad(Da,n,r,t*.0242,.0034,55e-5,`z`,6)}e.rad(J,c,u,t*.0138,.0246,.001,`z`,36),e.rad(Ea,c,u,t*.0144,.0238,.001,`z`,36),e.rad(Y,c,u,t*.0149,.0178,.001,`z`,32),e.rad(Ta,c,u,t*.0154,.0158,.001,`z`,32)}e.k(Oa,n+.125,1.29,0,.117,.042,.051,.005),e.k(Ea,n+.125,1.302,0,.131,.015,.056,.003),e.rad(wa,n+.062,1.296,0,.014,.016,`x`,6),e.rad(Y,n+.052,1.296,0,.0117,.004,`x`),e.rad(J,n+.05,1.296,0,.0104,.002,`x`,22),e.rad(Da,n+.048,1.296,0,.0097,.003,`x`,20),e.rad(Ta,n+.046,1.296,0,.0064,.003,`x`,6),e.rad(Y,n+.0445,1.296,0,.0031,.001,`x`,6);for(let t of[-1,1]){let r=.026*t;e.rad(Ta,n+.088,1.286,r,.015,.004,`z`,28),e.rad(J,n+.088,1.286,r+.002*t,.013,.001,`z`,28),e.rad(Y,n+.088,1.286,r+.003*t,.0118,.002,`z`,28);for(let i of[.117,.158])e.rad(J,n+i,1.303,r+t*.0024,.004,.0014,`z`,12),e.rad(Aa,n+i,1.303,r+t*.0031,.002,6e-4,`z`,6)}e.schlauch(Aa,.008,[[n+.181,1.285,0],[n+.209,1.285,0],[n+.223,1.277,0],[n+.252,1.277,0]]);let _,v=0,y=0;function b(e,t){if(t.phase===_)return;let n=t.fall??t.phase%1,p=_===void 0?0:t.phase-_;_=t.phase;let b=s(t.greifer??.6,t.ablage??.6,t.luft),x=b.dauer/ie,S=.27,C=2*b.weg/b.dauer-1;function w(e){let t=Math.floor(e),n=e-t,r=Math.min(n,x),i=Math.max(0,Math.min(S,n-x)),a=t*(x+S)/2+r*r/(2*x)+i*(1-i/(2*S));return ie*(e-(1-C)*a)}let T=ie*p,E=w(n)-w(n-p);v=((v+E)%d+d)%d,y=(y+T/l)%(2*ja);let D=e.getAttribute(`position`),O=e.getAttribute(`normal`),k=0;function A(e,t,n,r,i){let a=Math.sin(n),o=Math.cos(n);for(;k<r;k++){let n=i?0:m.getX(k),r=m.getY(k);D.setXY(k,e+n*o-r*a,t+n*a+r*o),O.setXY(k,h.getX(k)*o-h.getY(k)*a,h.getX(k)*a+h.getY(k)*o)}}for(;k<f;){let e=m.getX(k),t=(d+v-e)%d,n=k+1;for(;n<f&&m.getX(n)===e;)n++;if(t<o)A(r+o-t,1.3559999999999999,0,n,!0);else if(t<o+ja*a){let e=(t-o)/a;A(r-a*Math.sin(e),i+a*Math.cos(e),e,n,!0)}else if(t<2*o+ja*a)A(r+t-o-ja*a,1.318,ja,n,!0);else{let e=(t-o*2)/a;A(r+o-a*Math.sin(e),i+a*Math.cos(e),e,n,!0)}}for(let e=0;e<22;e++){let t=y+e*2*ja/22;A(c-l*Math.sin(t),u+l*Math.cos(t),t,k+g,!1)}for(let e of[D,O])`clearUpdateRanges`in e&&(e.clearUpdateRanges(),e.addUpdateRange(0,k*3)),e.needsUpdate=!0}return b}function La(e,t,n,r,i,a=.007){e.rad(Y,t,n,r,a*1.36,a*.5,`x`,14),e.rad(J,t+i*a*.31,n,r,a,a*.48,`x`,14),e.rad(Da,t+i*a*.56,n,r,a*.54,a*.1,`x`,6)}function Ra(e,t){let n=Fa+t.bogen;e.k(wa,n+.145,1.283,0,.068,.036,1.171,.004),e.rad(J,n+.088,1.286,0,.011,1.153,`z`,16),e.rad(Ea,n+.207,1.295,0,.012,1.147,`z`,20),e.k(Y,n+.249,1.281,0,.035,.029,1.152,.003),e.k(Ta,n+.243,1.309,0,.109,.006,1.013),e.k(J,n+.1888,1.307,0,.002,.007,1.011),e.k(Y,n+.111,1.28,0,.002,.009,1.074),e.k(Ta,n+.11,1.275,0,.002,.002,1.074);for(let t=-5;t<=5;t++){let r=t*.097;e.rad(Y,n+.262,1.312,r,.005,.001,`y`,12),e.rad(J,n+.262,1.3127,r,.004,5e-4,`y`,10),e.rad(Da,n+.262,1.313,r,.002,6e-4,`y`,6)}for(let t of[-1,1]){let r=t*.576;e.k(Oa,n+.139,1.293,r,.213,.067,.03,.007),e.k(Ta,n+.138,1.253,r,.304,.015,.041),e.k(Ea,-.451,1.235,r,.964,.019,.025,.003),e.k(Y,-.451,1.245,r,.961,.004,.015);for(let i of[.088,.207])e.rad(Ta,n+i,1.295,r+t*.016,.023,.014,`z`,18),e.rad(Y,n+i,1.295,r+t*.024,.017,.008,`z`,16),e.rad(Ea,n+i,1.295,r+t*.03,.008,.006,`z`,6);e.k(Oa,n+.125,1.188,t*.602,.134,.066,.045,.006),e.rad(Ta,n+.166,1.221,t*.606,.023,.066,`y`);for(let r=0;r<4;r++)e.k(Ea,n+.121,1.171+.011*r,t*.626,.108,.003,.005);e.schlauch(Da,.007,[[n+.071,1.177,t*.605],[n+.043,1.177,t*.604],[n+.021,1.211,t*.602],[n+.034,1.262,t*.601],[n+.071,1.283,t*.59]])}let r=-1.086;e.rad(J,r,1.218,0,.012,1.225,`z`,24);for(let n of[-1,1]){e.k(wa,r,1.217,n*.601,.092,.073,.029,.006),e.rad(Y,r,1.218,n*.58,.024,.022),e.rad(Ta,r,1.218,n*.566,.019,.009);for(let t of[1.197,1.238])La(e,-1.1320000000000001,t,n*.601,-1);for(let i of[.153,.389]){let a=n*i*t.quer;e.rad(Y,r,1.218,a,.019,.039,`z`,18),e.rad(Ea,r,1.218,a,.022,.032,`z`,18);for(let t of[-1,1])e.rad(J,r,1.218,a+t*.016,.021,.002,`z`,20),e.rad(Da,r,1.218,a+t*.021,.014,.003,`z`,18),e.rad(Ea,r,1.218,a+t*.024,.016,.004,`z`,18),e.rad(J,r,1.218,a+t*.027,.0135,.001,`z`,18);e.k(Y,-1.1078000000000001,1.218,a,9e-4,.0015,.031),La(e,-1.107,1.218,a,-1,.006),e.rad(Ta,-1.0570000000000002,1.307,a,.015,.032,`z`,20),e.rad(Y,-1.0570000000000002,1.307,a,.009,.033,`z`,18),e.rad(J,-1.0570000000000002,1.307,a,.006,.036,`z`,16),e.rad(Da,-1.0570000000000002,1.307,a,.003,.037,`z`,6),La(e,-1.072,1.306,a,-1,.005);for(let t of[-1,1])e.k(J,-1.0770000000000002,1.262,a+.0145*t,.007,.068,.001,0,-.315);e.k(wa,-1.0710000000000002,1.264,a,.012,.096,.029,.002,-.315),e.k(Ea,-.981,1.308,a,.156,.009,.03,.002),e.k(J,-.976,1.313,a,.138,.002,.016),e.k(Ta,-.899,1.294,a,.011,.061,.03,.002),e.k(2373708,-.892,1.294,a,.004,.06,.029),e.k(Ta,-.899,1.327,a,.009,.014,.03,0,.35);for(let t of[.048,.13])e.rad(Y,r+t,1.315,a,.006,.004,`y`,10),e.rad(J,r+t,1.318,a,.004,.003,`y`,6)}let i=n*.579;e.rad(J,-1.0710000000000002,1.15,i,.008,.111,`y`,14),e.rad(wa,-1.0710000000000002,1.093,i,.017,.098,`y`,16);for(let t of[1.05,1.136])e.rad(Y,-1.0710000000000002,t,i,.019,.013,`y`,6);e.k(Ta,-1.0570000000000002,1.04,i,.057,.032,.031,.004),e.schlauch(Aa,.005,[[-1.0530000000000002,1.129,i],[-1.0230000000000001,1.108,i],[-1.0110000000000001,1.035,i],[-1.038,1.007,n*.612]])}for(let t of[-.738,-.342]){e.rad(Ea,t,1.487,0,.019,1.238,`z`,20);for(let n of[-1,1])e.rad(Y,t,1.487,n*.512,.024,.033),e.rad(J,t,1.487,n*.491,.023,.009);for(let n=-4;n<=4;n++)e.rad(Y,t,1.466,n*.106,.01,.013,`y`,6),e.rad(Ta,t,1.458,n*.106,.009,.005,`y`),e.rad(Da,t,1.455,n*.106,.005,.003,`y`)}}function za(e,t,n){let r=n?32:34.5;Ma(e,Da,0,0,t,[[8,6],[12,6],[17,4],[23,1],[r-3,-3.9],[r-1.4,-4.55],[r,-4.45],[r,-3.45],[r-.7,-2.8],[r-3,-1.9],[26,1.5],[22.5,5.5],[21,8.8],[21.7,10.3],[21.6,11.7],[20,12.5],[20,16.8],[22,17.5],[23.5,18.5],[23.5,20],[22,21],[20.5,21.4],[20.5,25.7],[19,27],[9,27],[8,26],[8,6]],`y`,36),e.rad(526603,0,.012,t,.009,.001,`y`,18),e.rad(J,0,.028,t,.02,.004,`y`,32),e.rad(Y,0,.031,t,.019,.002,`y`,28),e.rad(Ea,0,.048,t,.0218,.003,`y`,28),e.rad(J,0,.05,t,.0221,.001,`y`,28),e.rad(J,0,.078,t,.019,.003,`y`,24),e.rad(Aa,0,.082,t,.015,.005,`y`,22),e.rad(ka,.021,.057,t,.009,.01,`x`,6),e.rad(J,.027,.057,t,.007,.004,`x`,18),e.rad(wa,0,.089,t,.016,.009,`y`,24),e.rad(J,0,.094,t,.018,.003,`y`,24),e.rad(Y,0,.098,t,.022,.006,`y`,6),e.rad(Ea,0,.101,t,.023,.002,`y`,22);for(let n of[.0845,.087,.0895,.092])e.rad(J,0,n,t,.0165,.001,`y`,22);for(let n of[-1,1])La(e,.029,.14,t+n*.015,1,.004);if(n){e.rad(Y,.041,.119,t,.017,.009,`x`,24),e.rad(Ta,.047,.119,t,.016,.007,`x`,26),e.rad(Ea,.051,.119,t,.0125,.002,`x`,22),e.k(Da,.0522,.119,t,6e-4,.022,.002);for(let n=0;n<16;n++){let r=n*ja/8;e.k(J,.046,.119+.016*Math.cos(r),t+.016*Math.sin(r),.006,.0013,.0013,0,0,r)}}else La(e,.038,.12,t,1,.008)}function Ba(e,t,n,r){let i=.754+2*t.mitte,a=t.quer/1.01;e.rad(Ea,i-.033,1.339,0,.014,.065,`z`,20),e.rad(Aa,i-.033,1.339,0,.009,.07,`z`,12),e.k(Ta,i-.008,1.327,0,.066,.014,.026,.002,-.43),e.rad(Y,i+.019,1.315,0,.012,.036,`z`,16),e.k(Ea,i+.019,1.292,0,.012,.047,.02,.002),e.k(J,i+.008,1.268,0,.032,.005,.026,.001),e.k(2699322,i+.003,1.264,0,.021,.004,.021),La(e,i+.025,1.293,0,1,.005),e.rad(J,i+.019,1.315,0,.011,.038,`z`,22),e.rad(Ea,i+.019,1.315,0,.008,.041,`z`,16),e.rad(Y,i+.019,1.315,0,.004,.042,`z`,6),e.k(wa,i+.025,1.278,0,.004,.011,.018,.0014),e.k(Ea,i+.002,1.271,0,.023,.002,.023),e.rad(Da,i+.002,1.272,0,.005,.001,`y`,16),e.rad(J,i+.002,1.273,0,.004,.002,`y`,6);for(let t of[-1,1]){let o=t*.171*a,s=t*.259*a,c=.025*t;e.rad(wa,i-.02,1.385,c,.0107,.012,`x`,6),e.rad(J,i-.013,1.385,c,.0094,.004,`x`,18),e.rad(Da,i-.009,1.385,c,.0093,.004,`x`,18),e.rad(Ta,i-.006,1.385,c,.0098,.0028,`x`,18),e.rad(ka,i-.004,1.385,c,.0085,.0015,`x`,18),e.rad(Ea,i-.023,1.348,t*.023,.0048,.006,`x`,6),e.rad(Y,i-.019,1.348,t*.023,.0027,.003,`x`,6),e.k(Ea,i-.022,1.366,t*.027,.006,.04,.008,.002),e.rad(Y,i+.052,1.395,o,.02,.007,`x`,24),e.rad(J,i+.058,1.395,o,.016,.003,`x`,22),e.rad(Ta,i+.067,1.395,o,.009,.002,`x`,18),e.rad(Y,i+.0682,1.395,o,.007,.001,`x`,6),e.rad(Aa,i+.0689,1.395,o,.0053,7e-4,`x`,6),e.rad(Y,i+.034,1.417,o,.012,.011,`y`,6),e.rad(J,i+.035,1.422,o,.01,.006,`y`,18),e.rad(3237771,i+.035,1.426,o,.009,.002,`y`,18),e.rad(Y,i+.031,1.421,t*.377,.014,.009,`y`,6),e.rad(Ea,i+.031,1.426,t*.377,.014,.003,`y`,18),n&&za(n,o,!1),r&&za(r,s,!0);let l=t*.103*a;e.rad(Y,i+.035,1.349,l,.009,.046,`x`,20),La(e,i+.058,1.349,l,1,.007),e.k(Y,i+.055,1.296,l,.004,.049,.021,.0015),e.k(Ea,i+.034,1.273,l,.044,.005,.023,0,-.26);for(let t=-3;t<=3;t++)e.k(t%2==0?J:Ea,i-.002,1.272,l+.004*t,.027,.0018,.0033,0,.36);for(let t of[-1,1]){let n=o+t*.019;e.rad(Y,i+.028,1.361,n,.0125,.007,`y`,6),e.rad(Ea,i+.028,1.351,n,.0105,.006,`y`,14),e.rad(Da,i+.028,1.324,n,.01,.003,`y`,14),e.rad(J,i+.028,1.31,n,.0114,.002,`y`,16),e.rad(ka,i+.015,1.304,n,.0074,.007,`x`,14),e.rad(Da,i+.011,1.304,n,.0048,.0015,`x`,12),e.rad(Ea,i+.035,1.304,n,.0079,.004,`x`,14),La(e,i+.055,1.379,n*1.03,1,.004)}for(let t of[-1,1]){let n=o+.019*t;e.rad(Y,i+.028,1.358,n,.012,.003,`y`,18),e.rad(J,i+.028,1.346,n,.0103,.002,`y`,22),e.rad(Ea,i+.028,1.327,n,.0102,.002,`y`,22),e.rad(J,i+.028,1.322,n,.0109,.0014,`y`,22),e.rad(Y,i+.028,1.309,n,.011,.0014,`y`,22),e.rad(Y,i+.0353,1.304,n,.0074,.003,`x`,22),e.rad(Ea,i+.037,1.304,n,.0067,.0012,`x`,22),e.k(Da,i+.0377,1.304,n,45e-5,.0018,.0124,0,0,.6*t),La(e,i+.0548,1.404,n*1.03,1,.004)}e.rad(Ea,i+.015,1.422,o,.015,.01,`y`,6),e.rad(1988468,i+.015,1.428,o,.012,.003,`y`,14);let u=t*.295*a,d=t*.103*a;e.rad(Ea,i+.056,1.349,d,.0105,.004,`x`,22),e.rad(Y,i+.058,1.349,d,.0082,.004,`x`,16),e.k(Ta,i+.056,1.327,d,.003,.017,.013,8e-4),e.k(Y,i+.0579,1.327,d,.001,.011,.006),e.k(wa,i+.0582,1.327,d,.001,.009,.001);for(let t of[-1,1])e.k(wa,i+.016,1.274,d+.009*t,.018,.001,.003,0,-.23);e.k(Ta,i+.019,1.398,u,.067,.05,.042,.005),e.rad(J,i+.033,1.33,u,.0105,.092,`y`,18),e.rad(Y,i+.033,1.365,u,.015,.009,`y`,6),e.rad(Ea,i+.033,1.354,u,.014,.012,`y`,18),e.rad(ka,i+.033,1.282,u,.014,.019,`y`,6),e.rad(Da,i+.033,1.266,u,.015,.018,`y`,20),e.rad(Ea,i+.033,1.253,u,.013,.009,`y`,16),e.rad(Ea,i+.022,1.261,u,.01,.024,`x`,16),e.k(Y,i+.009,1.261,u,.004,.008,.024,.001),e.k(Da,i+.0068,1.261,u,.001,.003,.016),La(e,i+.052,1.394,u,1,.008),Ma(e,J,i+.033,1.283,u,[[10,-11.8],[13.3,-11.8],[14.9,-10.7],[14.9,-9.1],[13.6,-8.2],[13.6,7.8],[14.7,8.2],[14.7,9.4],[12.3,10.6],[10,10.6]]),e.rad(Y,i+.033,1.296,u,.0115,.004,`y`,26);for(let t=0;t<36;t++){let n=t*ja/18;e.rad(t%2?ka:9728827,i+.033+.014*Math.cos(n),1.283,u+.014*Math.sin(n),.0011,.015,`y`,5)}e.rad(Y,i+.033,1.252,u,.0136,.0026,`y`,24),e.rad(J,i+.033,1.255,u,.0139,.0015,`y`,24),e.rad(Y,i+.033,1.258,u,.0153,.0024,`y`,24),e.rad(Y,i+.033,1.27,u,.0152,.0024,`y`,24);for(let t=0;t<6;t++)e.rad(Ea,i+.033,1.34+.002*t,u,.0109,.001,`y`,20);e.schlauch(2699058,.008,[[i+.02,1.419,u],[i+.043,1.459,u],[i+.04,1.474,t*.352*a],[i-.019,1.447,t*.362*a]]),e.rad(J,i+.02,1.423,u,.012,.008,`y`,6);let f=t*.557;e.rad(Y,.908,1.32,f,.0218,.017,`x`,18),e.rad(Ea,.921,1.32,f,.019,.013,`x`,6),e.rad(ka,.93,1.32,f,.013,.011,`x`,16),e.rad(Aa,.937,1.32,f,.012,.005,`x`,14),e.schlauch(Da,.008,[[.938,1.32,f],[.956,1.322,f],[.976,1.367,t*.536],[.961,1.412,t*.519],[.893,1.44,t*.51],[.838,1.466,t*.531]]);let p=t*.421*a,m=i+.057;e.k(Y,m,1.392,p,.044,.041,.052,.005),e.rad(J,m,1.368,p,.019,.008,`y`,16),e.rad(Ea,m,1.416,p,.019,.011,`y`,6),e.rad(Da,m,1.424,p,.016,.006,`y`,18),e.k(Ea,m-.046,1.42,p,.127,.018,.034,.003),La(e,m+.023,1.391,p,1,.008);for(let t of[-1,1])La(e,m+.0065,1.293,p+t*.021,1,.0047);e.k(Ea,m+.007,1.262,p,.002,.064,.033,8e-4),e.k(Y,m+.0081,1.262,p,.001,.048,.001);for(let t=0;t<9;t++)e.k(2699575,m+.0083,1.242+t*.005,p,.001,8e-4,t%2==0?.029:.018)}}function Va(e,t,n,r,i){t?Ba(e,n,r,i):Ra(e,n)}var Ha=new K;function Ua(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ha.copy(t),Ha[r]=0,Ha.normalize();let l=.5*o/(o+s),u=1-Ha.angleTo(e)/c;return Math.sign(Ha[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Wa=class e extends He{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ua(m,c,`z`,`y`,i,n),f[a+1]=1-Ua(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ua(m,c,`z`,`y`,i,n),f[a+1]=1-Ua(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ua(m,c,`x`,`z`,i,e),f[a+1]=Ua(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ua(m,c,`x`,`z`,i,e),f[a+1]=1-Ua(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ua(m,c,`x`,`y`,i,e),f[a+1]=1-Ua(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ua(m,c,`x`,`y`,i,e),f[a+1]=1-Ua(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Ga=0xc6cfd6,X=0x9baab8,Ka=0xe4e9ef,Z=7701394,qa=1383976,Ja=2172977,Ya=725014,Xa=3292231,Za=2377606,Qa=0xe52518,$a=0xffc316,eo=0xffffff,to=3721614,no=Math.PI,ro=2*no,io=0xdadfe0,Q=3355961,ao=9804702,$=987413,oo=3619392,so=658449,co=0xb9bfc7,lo=[[.37,.18],[.274,.68],[.165,.9],[.53,.035],[.107,.16],[.222,.22]];function uo(e){switch(e){case X:case Z:case ao:case Ka:return 1;case io:case Q:return 2;case $:case Ya:return 3;case so:return 4;case Za:case oo:case co:return 5;default:return 0}}function fo(){let e=[40,0,0,0,220,149],t=lo.flatMap(([t,n],r)=>[e[r],Math.round(255*t),Math.round(255*n),255]),n=new v(new Uint8Array(t),lo.length,1);n.needsUpdate=!0;let r=new ae({vertexColors:!0,metalness:1,roughness:1,roughnessMap:n,metalnessMap:n,clearcoat:1,clearcoatMap:n,clearcoatRoughness:.83,clearcoatRoughnessMap:n}),i=new Uint8Array(262144),a=58211,o=()=>(a=a*48271%0x7fffffff)/0x7fffffff;for(let e=0;e<256;e++){let t=o();for(let n=0;n<256;n++){let r=4*(e*256+n);i[r]=Math.floor(255*(.55*t+.45*o())),i[r+1]=Math.floor(255*o()),i[r+2]=Math.floor(127.5+62*Math.cos(ro*n/256+Math.sin(3*ro*e/256))+63*Math.cos(ro*(n+2*e)/256)),i[r+3]=255}}let s=new v(i,256,256);return s.wrapS=s.wrapT=B,s.minFilter=Fe,s.magFilter=Qe,s.generateMipmaps=!0,s.needsUpdate=!0,Object.assign(r,{lackstruktur:s}),r.onBeforeCompile=e=>{e.vertexShader=`varying vec3 ort, welt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 ort=position; welt=(modelMatrix * vec4(position,1.)).xyz;`),e.uniforms.lackstruktur={value:s},e.fragmentShader=`varying vec3 ort, welt; uniform sampler2D lackstruktur;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      vec2 uvFein=vec2(ort.x+.71*ort.z,ort.y+.49*ort.z);
      vec3 korn=texture2D(lackstruktur,uvFein*vec2(2.8,14.6)).rgb-.5;
      vec2 flaeche=texture2D(lackstruktur,uvFein*1.45).gb-.5;
      float metall=step(.55,texture2D(metalnessMap,vMetalnessMapUv).b);
      vec2 leiste=vec2(ort.z*.73+ort.x,ort.y+.037*ort.z);
      vec3 schliff=texture2D(lackstruktur,leiste*vec2(1.48,4.8)).rgb-.5;
      vec3 spur=texture2D(lackstruktur,uvFein*vec2(16.,13.)).rgb-.5;
      float innen=smoothstep(4.48,4.97,abs(welt.x))*(1.-smoothstep(1.39,1.60,welt.y))
          *(1.-smoothstep(.55,.69,abs(welt.z)))*smoothstep(.81,1.22,welt.y);
      roughnessFactor+=metall*(.089*schliff.r+.074*spur.y)+.043*spur.g;
      diffuseColor.rgb*=1.+metall*(.093*schliff.r+.095*spur.g);
      diffuseColor.rgb*=mix(1.,.84,innen);

      roughnessFactor+=mix(.035*flaeche.x,.121*korn.r,metall)+.023*flaeche.y;
      diffuseColor.rgb*=1.+mix(flaeche.x*.037,korn.r*.046,metall)+.011*flaeche.y;
      `).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec2 relief=.006*vec2(korn.y,flaeche.x)+.008*vec2(flaeche.y,korn.z)+metall*vec2(0.,.017*korn.r);
      relief+=vec2(spur.g,spur.r)*.024+metall*vec2(.011*schliff.g,.031*schliff.r);
      normal=normalize(normal+vec3(relief,0.));
      // Kleine Verformung der grossen Frontbleche an den gekanteten Rändern.
      // Streifenreflexe hängen von Licht und Blickwinkel ab.
      float lackiert = step(.78,vMetalnessMapUv.x);
      float welle=.013*sin(12.*ort.y+.6*sin(ort.x*4.))+.017*cos(6.*ort.y);
      normal=normalize(normal+vec3(0.,lackiert*welle,0.));
      `).replace(`#include <opaque_fragment>`,`
      // Das Leuchtenband im Stapelraum hat endliche Abmessungen.
      // Den reflektierten Sichtstrahl mit dem Unterzug schneiden. Dadurch
      // folgen die Glanzkanten auch der Bewegung jedes Greiferfingers.
      vec3 blick=normalize(vViewPosition);
      vec3 ray=inverseTransformDirection(reflect(-blick,normal),viewMatrix);
      vec3 nW=inverseTransformDirection(normal,viewMatrix);
      if(innen>0.){
        float a=abs(welt.x);
        float pos=welt.x>0.?1.:-1.;
        vec2 ziel=vec2(a,welt.z)+ray.xz*vec2(pos,1.)*(1.475-welt.y)/max(.005,ray.y);
        float naechste=min(abs(ziel.x-5.957),abs(ziel.x-5.158));
        float strahl=(1.-smoothstep(.014,.039+.15*roughnessFactor,naechste))
          *(1.-smoothstep(.42,.67,abs(ziel.y)))*smoothstep(.0,.09,ray.y);
        float rand=1.-smoothstep(.018,.055+.076*roughnessFactor,abs(abs(ray.z)-.76));
        float orientierung=pow(1.-max(dot(normal,blick),0.),4.);
        float spiegel=.032+metall*.55+orientierung*.27;
        float papier=smoothstep(.01,.3,-ray.y)*smoothstep(1.245,1.285,welt.y);
        outgoingLight+=innen*spiegel*(vec3(1.22,1.27,1.32)*strahl+
              vec3(.86,.95,1.)*rand*.285+papier*vec3(.142,.135,.118));
      }
      // Durch das gegenüberliegende Fensterband laufender Reflex im
      // leicht bombierten Lack. Die Streifen bleiben im Raum verankert.
      if(lackiert>0. && abs(ray.z)>.12 && abs(nW.z)>.32){
        vec2 hit=welt.xy+ray.xy*(13.-sign(ray.z)*welt.z)/abs(ray.z);
        float fenster=smoothstep(1.6,2.24,hit.y)*(1.-smoothstep(5.4,6.35,hit.y));
        float rahmen=smoothstep(.05,.52,abs(sin(hit.x*2.71)));
        outgoingLight+=vec3(.058,.077,.101)*fenster*(.36+.64*rahmen);
      }
      #include <opaque_fragment>
      `)},r}function po(){let e=1024,t=new Uint8Array(e*e*4),n=7913,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<e;n++){let i=24*r()+(r()>.86?24:0)+(n%3==0?12:0)+5*Math.sin(n*.22);for(let a=0;a<e;a++){let o=(n*e+a)*4,s=Math.min(255,Math.round(254-i-8*r()+3*Math.cos(a*.08+n*.24)));t[o]=t[o+1]=t[o+2]=s,t[o+3]=255}}let i=new v(t,e,e);i.wrapS=i.wrapT=B,i.generateMipmaps=!0,i.minFilter=Fe,i.magFilter=Qe,i.needsUpdate=!0;let a=new Ke({map:i,color:0xeae7de,roughness:.93});return a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vec3 paket=(instanceMatrix*vec4(position,1.)).xyz;
      vMapUv=vec2(position.x+position.z,2.8*paket.y);
      // Schatten der Stapelöffnung und Streiflicht am oberen Stapelrand.

      float naheOben=exp(-abs(1.26-paket.y)*17.);
      vColor.rgb*=vec3(.95,.96,.97)*(.96+.055*cos(8.*paket.z)+.036*cos(7.*paket.x));
      vColor.rgb*=1.+naheOben*.18-.20*exp(-abs(1.26-paket.y)*105.);

    `)},a}function mo(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=Math.min(n*.37,r*.7,i*.7,.022);function d(n,u,d,f,p){let m=e/2-d,h=t/2-d,g=(n,r,i,l)=>{let d=2*n/e,m=u+a*(1-d*d);o.push(n,r,m);let h=new K(i*Math.sin(f)+4*a*d/e*Math.cos(f),l*Math.sin(f),Math.cos(f)).normalize();s.push(h.x,h.y,h.z);let g=p*(.62+.32*(r/t+.5)+.065*(1-d*d));c.push(g,g,g)};for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,n=e<2?1:-1,a=Math.min((n>0?r:i)-d,m,h),o=t*(m-a),s=n*(h-a);for(let t=0;t<=4;t++){let n=no/2*(e+t/4),r=Math.cos(n),i=Math.sin(n);g(o+a*r,s+a*i,r,i)}let c=(e+1)%4<2?1:-1,l=Math.min((c>0?r:i)-d,m,h);for(let r of[.12,.5,.88])e%2==0?g(o*(1-2*r),n*h,0,n):g(t*m,s*(1-r)+c*(h-l)*r,t,0)}if(n!==0)for(let e=0;e<32;e++){let t=(n-1)*32+e,r=(n-1)*32+(e+1)%32;l.push(t,t+32,r,r,t+32,r+32)}}d(0,0,u,0,1);for(let e=1;e<=3;e++){let t=e*no/6;d(e,u*(Math.cos(t)-1),u*(1-Math.sin(t)),t,1)}d(4,-n,0,no/2,.55),d(5,-n,u,no,.55);for(let e of[!1,!0]){let t=e?160:0;for(let n=0;n<15;n++){let r=t+n,i=r+1,a=t+31-n,o=a-1;e?l.push(r,a,i,a,o,i):l.push(r,i,a,a,i,o)}}let f=new ne;return f.setAttribute(`position`,new dt(o,3)),f.setAttribute(`normal`,new dt(s,3)),f.setAttribute(`color`,new dt(c,3)),f.setIndex(l),f}var ho=class{p=[];n=[];c=[];uv=[];index=[];teile;constructor(e){this.teile=e}teil(e,t){return this.teile.has(e)||this.teile.set(e,t()),this.teile.get(e)}einbau(e,t,n,r,i,a=1,o=1,s=1,c=0,l=0,u=0,d=-1){let f=new le().makeRotationFromEuler(new ce(c,l,u)),p=new F(t),m=(uo(t)+.5)/lo.length,h=e.getAttribute(`color`),g=new K,_=e.getAttribute(`position`),v=e.getAttribute(`normal`),y=this.p.length/3;for(let t=0;t<_.count;++t){g.set(_.getX(t)*a,_.getY(t)*o,_.getZ(t)*s).applyMatrix4(f),this.p.push(g.x+n,g.y+r,g.z+i),g.set(v.getX(t)/a,v.getY(t)/o,v.getZ(t)/s).applyMatrix4(f).normalize(),this.n.push(g.x,g.y,g.z);let c=(h?h.getX(t):1)*(.76+.24*G.smoothstep(g.y,-.95,.35));this.c.push(p.r*c,p.g*c,p.b*c),d>=0?this.uv.push(e.attributes.uv.getX(t),1-(d+.012+(1-e.attributes.uv.getY(t))*.976)/16):this.uv.push(m,.5)}let b=e.index;for(let e=0;e<(b?b.count:_.count);e++)this.index.push(y+(b?b.getX(e):e))}k(e,t,n,r,i,a,o,s=0,c=0,l=0){if(s>0){let u=this.teil([i,a,o,s].join(`/`),()=>new Wa(i,a,o,s<.045?1:2,s));this.einbau(u,e,t,n,r,1,1,1,l,0,c)}else this.einbau(this.teil(`box`,()=>new He),e,t,n,r,i,a,o,l,0,c)}rad(e,t,n,r,i,a,o=`z`,s=i<.022?16:28){this.einbau(this.teil(`r`+s,()=>new b(1,1,1,s)),e,t,n,r,i,a,i,o===`z`?no/2:0,0,o===`x`?no/2:0)}ring(e,t,n,r,i=20){this.einbau(this.teil(`ring`+[n,r,i],()=>new p(n,r,i)),e,0,0,t)}farbvorrat(e,t,n){let r=new L(.334,1.256,34,78).rotateX(-no/2),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getZ(e),a=n*4.51,o=t+.016*Math.sin(7*r+a)+.004*Math.sin(r*21+a*.7),s=.0032*(Math.sin(59*o+a+2*r)+.4*Math.sin(138*o+3*a-r*5))+.0037*Math.cos(t*13+a*.5+r*11),c=.014*Math.exp(-((o+.03)**2)/6e-4),l=.011*Math.exp((Math.abs(t)-.167)/.011)+.007*Math.exp((Math.abs(r)-.628)/.018);i.setY(e,.021+s+c+l)}r.computeVertexNormals(),this.einbau(r,e,-.085,t,0),r.dispose()}farbdose(e,t,n,r,i){let a=new p(1e-5,.071,40,10).rotateX(-no/2),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),r=Math.hypot(t,n)/.071,a=Math.atan2(t,n)+i*2.1+r*3.4,s=(Math.sin(a*3)*.006+.003*Math.sin(a*5-3*r)+.003*Math.cos(a*2+4*r))*Math.sin(no*r);o.setY(e,.006+r**7*.001+s*.48)}a.computeVertexNormals(),this.einbau(a,e,t,n,r),a.dispose()}schild(e,t,n,r,i,a,o=0){this.einbau(this.teil(`schild`,()=>new L),eo,t,n,r,i,a,1,0,o,0,e)}haut(e,t,n,r,i,a,o,s,c,l=.009,u=0){let d=`h`+[i,a,o,s,c,l].join(`/`);this.einbau(this.teil(d,()=>mo(i,a,o,s,c,l)),e,t,n,r,1,1,1,0,u)}schlauch(e,t,n){let r=new C(n.map(([e,t,n])=>new K(e,t,n)));this.einbau(new x(r,3*n.length,t,7,!1),e,0,0,0)}schraube(e,t,n,r=.011){this.rad(Q,e,t,n,r*1.22,.003),this.rad(ao,e,t,n+.0015,r,.003),this.rad($,e,t,n+.003,r*.51,.002,`z`,6)}geo(){let e=new ne;return e.setAttribute(`position`,new dt(this.p,3)),e.setAttribute(`color`,new dt(this.c,3)),e.setAttribute(`normal`,new dt(this.n,3)),this.uv.length&&e.setAttribute(`uv`,new dt(this.uv,2)),e.setIndex(this.index),e}an(e,t,n=!0){let r=new l(this.geo(),t);return r.receiveShadow=r.castShadow=n,e.add(r),r}};function go(){let e=document.createElement(`canvas`);e.width=512,e.height=4096;let t=e.getContext(`2d`),n=(e,n,r,i,a=`#eaf2f9`)=>{t.fillStyle=a,t.font=`600 `+i+`px Arial, sans-serif`,t.fillText(e,n,r)};for(let e=1;e<=6;e++){let n=256*e;t.font=`400 162px Arial`,t.textAlign=`center`,t.fillStyle=`#f1f5fa`,t.fillText(e===6?`L`:String(e),256,n+155),t.font=`500 26px Arial`,t.fillStyle=`#abb8c4`,t.fillText(e===6?`L A C K W E R K`:`D R U C K W E R K`,256,n+237),t.fillStyle=[``,`#aeb7c0`,`#06080b`,`#13bdf9`,`#ff2895`,`#ffdc24`,`#9ddae2`][e],t.fillRect(183,n+191,146,14),t.textAlign=`left`}t.fillStyle=`#e7e9e9`,t.font=`500 68px Arial`,t.fillText(`PRINTSIM`,30,132),t.font=`200 68px Arial`,t.fillText(`76`,392,132),t.font=`400 22px Arial`,t.fillText(`5   +   L`,36,176),t.save(),t.translate(8,2816),t.fillStyle=`#15191e`,t.beginPath(),t.moveTo(0,230),t.lineTo(123,12),t.lineTo(246,230),t.closePath(),t.fill(),t.fillStyle=`#ffc728`,t.beginPath(),t.moveTo(18,220),t.lineTo(123,36),t.lineTo(228,220),t.closePath(),t.fill(),n(`!`,98,202,146,`#191b1e`),t.fillStyle=`#2364be`,t.beginPath(),t.arc(373,130,109,0,ro),t.fill(),t.lineWidth=8,t.strokeStyle=`#fff`,t.strokeRect(305,87,65,89),t.strokeRect(374,87,65,89);for(let e=0;e<4;e++)for(let n of[317,387])t.fillStyle=`#fff`,t.fillRect(n,103+e*16,40,5);t.restore(),t.fillStyle=`#c3c6ca`,t.fillRect(0,3072,512,256),n(`PRINTSIM   76   /   5+L`,21,3137,40,`#191d26`),n(`BOGENOFFSET   /   MODELL`,21,3179,26,`#191d26`);for(let e=0;e<59;e++)t.fillStyle=`#24292b`,t.fillRect(23+7*e,3201,2+e%4,86);for(let e of[9,10]){let n=e*256;t.textAlign=`center`,t.fillStyle=`#d9dfe2`,t.font=`400 54px Arial`,t.fillText(e===9?`A U S L A G E`:`A N L E G E R`,256,n+172),t.font=`600 26px Arial`,t.fillStyle=`#919ca7`,t.fillText(`P R I N T S I M    7 6`,256,n+89)}t.textAlign=`left`,t.save(),t.translate(3,3328);for(let e=0;e<=100;e++){let n=5+e*5;t.fillStyle=`#101319`,t.fillRect(n,0,e%5==0?2:1,e%10==0?103:e%5==0?74:38)}t.restore();for(let e of[14,15]){t.save(),t.translate(0,256*e);let r=e===14?2:7,i=512/r;t.scale(i/44,256/132),t.textAlign=`center`;for(let e=0;e<3*r;e++){t.save(),t.translate(e%r*44,Math.floor(e/r)*44),t.fillStyle=e===2?`#154e9a`:e===5?`#0b5b4b`:`#28323e`,t.fillRect(5,5,34,34),t.fillStyle=`#d3e4f067`,t.fillRect(7,6,30,1),t.strokeStyle=`#e5edf1`,t.lineWidth=1.25;let i=e;if(i>=7){let e=[`M12 16V29H32V16 M15 12H29 M22 17V26 M18 22L22 26L26 22`,`M12 16V29H32V16 M15 12H29 M22 17V26 M18 21L22 17L26 21`,`M12 12H32V32H12Z M17 22H27M22 17V27`,`M11 12H33L22 31Z`,`M12 24A10 10 0 1 0 22 12V18L16 12L22 7`,`M11 17H20L31 11V32L20 26H11Z M20 17V26`,`M14 20A8 8 0 1 0 30 20A8 8 0 1 0 14 20M22 30V35`,`M12 31V13L24 22Z M27 31V13L37 22Z`,`M11 13V31H31V13Z M15 17V27H27V17Z`,`M12 18H32 M12 26H32 M22 9V35 M18 13L22 9L26 13 M18 31L22 35L26 31`,`M12 11H32V23H12Z M17 33H27M22 23V33`,`M13 13L31 31 M31 13L13 31 M22 11V33 M11 22H33`,`M9 22L15 22L20 13L24 31L29 22H35`,`M14 23V17A8 8 0 0 1 30 17V23L34 27H10Z M19 31H25`][i-7];t.stroke(new Path2D(e))}else if(i<4){let e=i%2==0;for(let e=0;e<4;e++)t.stroke(new Path2D(`M12 `+(15+e*3.2)+`h17`));i<2?(t.translate(0,e?0:44),t.scale(1,e?1:-1),t.stroke(new Path2D(`M29 14l3 -4 3 4 M32 11v15 M11 30h22`))):t.stroke(new Path2D(e?`M15 33h14m-10 -4 -5 4 5 4`:`M15 33h14m-4 -4 5 4 -5 4`))}else if(i===6)t.strokeRect(9,15,26,14),n(`123`,22,26,10);else{for(let e of[17,27])t.beginPath(),t.arc(21,e,4.8,0,ro),t.stroke();t.stroke(new Path2D(i===4?`M31 28V12m-3 4 3 -4 3 4`:`M31 12V28m-3 -4 3 4 3 -4`))}t.restore()}t.restore()}let r=new h(e);return r.colorSpace=Ge,r.anisotropy=4,new vt({map:r,alphaTest:.35})}function _o(e,t){let n=e?-.117:-.98,r=e?.98:.007,i=.161,a=t-i,o=[],s=[],c=[],l=[],u=[],d=new F(oo),f=(uo(oo)+.5)/lo.length,p=[];for(let e of[1,-1]){let t=[[1.453,.913,-.65,.76],[1.459,.919,0,1]];for(let e=0;e<=14;e++){let n=e*no/28,r=Math.sin(n),o=Math.cos(n);t.push([a+r*i,.758+o*i,r,o])}for(let[n,r,i,a]of e>0?t:t.reverse())p.push([n,r*e,i,a*e])}let m=(e,n,r,i)=>{let a=o.length/3;for(let[a,u,m,h]of p){o.push(e,a+m*n,u+h*n),s.push(Math.sin(r),m*Math.cos(r),h*Math.cos(r));let p=i*(.72+.26*G.smoothstep(a,1.45,t));c.push(d.r*p,d.g*p,d.b*p),l.push(f,.5)}if(a)for(let e=a;e<o.length/3-1;e++){let t=e-p.length;u.push(t,e,t+1,t+1,e,e+1)}};m(n,-.02,-no/2,.22),m(n,-.005,-no/2,.76),m(n+.005,0,-.018,1),m(n+.3,.002,-.01,1),m(r-.32,.003,.009,1),m(r-.194,.001,.019,.96),m(r-.191,-.002,1.19,.25),m(r-.186,-.002,-1.19,.18),m(r-.183,.001,-.026,1),m(r-.006,.001,.028,1),m(r,-.005,no/2,.73),m(r,-.02,no/2,.22);let h=new ne;return h.setAttribute(`position`,new dt(o,3)),h.setAttribute(`normal`,new dt(s,3)),h.setAttribute(`color`,new dt(c,3)),h.setAttribute(`uv`,new dt(l,2)),h.setIndex(u),h}function vo(e,t,n,r){let i=document.createElement(`canvas`);i.width=768,i.height=450;let a=i.getContext(`2d`);a.scale(i.width/512,i.height/256);let o=(e,t,n,r,i=`#192332`)=>{a.font=`600 `+r+`px Arial, sans-serif`,a.fillStyle=i,a.fillText(e,t,n)};a.fillStyle=`#e2e7e9`,a.fillRect(0,0,512,256);let s=a.createLinearGradient(0,0,36,0);s.addColorStop(0,`#1762bb`),s.addColorStop(1,`#094397`),a.fillStyle=s,a.fillRect(0,0,35,256),a.lineWidth=1.4,a.strokeStyle=`#8a9cad`,a.strokeRect(39,1,431,31),a.strokeRect(39,223,431,32);for(let e=0;e<8;e++){a.fillStyle=`#eff4fc`,a.fillRect(1,e*32,34,1),a.strokeStyle=`#ffffff`;let t=[`M7 18L17 8L27 18M10 16V25H24V16`,`M7 22H27M8 18L26 11`,`M9 9H25V23H9ZM9 16H25M17 9V23`,`M10 11H24V24H10ZM6 15H28M17 6V27`,`M9 8L25 24M25 8L9 24`,`M6 16H27M17 7V25`,`M6 11L19 6 24 14M13 13L24 25`,`M12 12Q17 3 22 12L17 18V21M17 23V25`][e];a.save(),a.translate(0,e*32),a.stroke(new Path2D(t)),a.restore(),a.strokeStyle=`#899aa7`,a.strokeRect(476,1+e*32,34,31),e>1&&(a.strokeStyle=`#263949`,a.beginPath(),a.arc(493,16+e*32,e%2?9:5,0,ro),a.stroke(),a.strokeRect(488,11+e*32,10,10))}for(let e of[40,83,217,394,436]){a.strokeStyle=`#718798`,a.strokeRect(e,224,33,29),a.strokeStyle=`#263949`;for(let t=0;t<4;t++)a.beginPath(),a.moveTo(e+7,237+t*3),a.lineTo(e+26,237+t*3),a.stroke();a.beginPath(),a.moveTo(e+10,232),a.lineTo(e+22,232),a.stroke()}let c=e?-1:1;a.save(),a.translate(229,123),a.scale(c*.91,.89);let u=a.createLinearGradient(-92,0,76,0);u.addColorStop(0,`#677182`),u.addColorStop(.09,`#ced2d5`),u.addColorStop(.83,`#9da9b7`),u.addColorStop(1,`#526073`),a.fillStyle=u,a.beginPath(),a.moveTo(-85,52),a.lineTo(-85,-57),a.lineTo(34,-57),a.lineTo(87,-44),a.lineTo(87,45),a.lineTo(40,63),a.closePath(),a.fill(),a.fillStyle=`#243041`,a.fillRect(-85,-57,119,36),a.fillStyle=`#162331`,a.fillRect(-66,-28,76,85),a.fillStyle=`#b3b9be`,a.fillRect(-61,-20,66,72),a.fillStyle=`#464c50`,a.fillRect(-61,47,66,7),a.fillStyle=e?`#515d6b`:`#153a84`,a.beginPath(),a.moveTo(34,-57),a.lineTo(63,-50),a.lineTo(63,54),a.lineTo(34,62),a.closePath(),a.fill(),a.restore(),a.textAlign=`center`,o(e?`Anleger`:`Auslage`,233,212,15);for(let[e,t]of[[100,n],[126,r]])a.fillStyle=`#f4f6f8`,a.fillRect(340,e-16,63,21),a.strokeStyle=`#94a1a9`,a.strokeRect(340,e-16,63,21),o(String(t),372,e,15,`#134f9f`),o(`mm`,420,e,12,`#506579`);o(`Bogen/h`,108,58,16),o(`Bogen`,342,185,14),a.strokeStyle=`#7e8c9a`,a.strokeRect(156,47,183,10),a.lineWidth=2,a.stroke(new Path2D(`M446 184v-12m-5 5 5-5 5 5`));let d=new h(i);d.colorSpace=Ge,d.anisotropy=4;let f=new l(new L(.331,.194),new vt({map:d,toneMapped:!1}));f.position.set(t,1.54,.988);let p=``;return{lcd:f,aktuell:t=>{let n=t.laeuft?Math.round(t.tempo):0,r=t.alarm||t.stolpern,i=r?`Störung`:t.offen.length?`Schutz offen`:t.laeuft?t.anleger?`Maschinenlauf`:`Anleger aus`:`Stillstand`,s=t.bogen,l=Math.round(45*G.clamp(e?t.hinten:t.vorne,0,1)),u=[n,i,s,l].join();u!==p&&(p=u,a.fillStyle=`#e2e7e9`,a.fillRect(114,3,292,28),a.fillRect(157,48,181,8),a.fillRect(344,37,102,30),a.fillRect(372,165,67,29),a.save(),a.translate(229,123),a.scale(c*.91,.89),a.fillStyle=`#162331`,a.fillRect(-61,-4,66,57),a.fillStyle=`#f5f4ed`,a.fillRect(-61,-4,66,l),a.fillStyle=`#008f85`,a.fillRect(-61,l-4,66,8),a.restore(),a.fillStyle=`#4378a4`,a.fillRect(157,48,181*Math.min(n/18e3,1),8),o(i,255,23,18,r?`#a0140c`:`#172734`),o(n.toLocaleString(`de-CH`),386,58,18),o(s?.toLocaleString(`de-CH`)??``,406,185,18),d.needsUpdate=!0)}}}function yo(e,t,n,r){e.rad($,t,n,r,.054,.008,`z`,28),e.rad($a,t,n,r+.009,.051,.014,`z`,28),e.rad(0xeab311,t,n,r+.018,.046,.007,`z`,28),e.rad(Ja,t,n,r+.024,.028,.013,`z`,24),e.rad(Qa,t,n,r+.035,.027,.019,`z`,24),e.rad(0xd11f15,t,n,r+.049,.035,.019,`z`,28),e.rad(0xfa3321,t,n,r+.06,.031,.005,`z`,28),e.rad(0xe22517,t,n,r+.063,.024,.002,`z`,24);for(let i=0;i<14;i++){let a=ro*i/14;e.k(0xc52014,t+.034*Math.cos(a),n+.034*Math.sin(a),r+.047,.003,.004,.02,0,a)}for(let i of[.18,no+.18]){for(let a=0;a<9;a++){let o=i+a*.16;e.k(0xf3e5d0,t+.017*Math.cos(o),n+.017*Math.sin(o),r+.064,.0012,.003,6e-4,0,o)}e.k(0xf3e5d0,t+.017*Math.cos(i),n+.017*Math.sin(i),r+.064,.004,.002,6e-4,0,i-.42)}}function bo(e,t,n,r,i,a){e.k(Ya,t,n,r,.044*i+.017,.044*a+.017,.015,.006);for(let o=0;o<i*a;o++){let s=t+(o%i-(i-1)/2)*.044,c=n+((a-1)/2-Math.floor(o/i))*.044;e.k(o===2?1469639:o===5?33885:Xa,s,c,r+.011,.039,.039,.012),e.k(ao,s,c+.018,r+.017,.036,.0014,.002)}}function xo(e,t,n,r,i){e.rad(io,t,n,r,.012,i,`x`);for(let a of[-1,1])e.rad(Z,t+a*(i/2-.015),n,r-.028,.014,.058)}function So(e,t,n,r,i,a){e.k(qa,t,n-.013,r,i,.026,a);for(let o=0;o<i-.014;o+=.03)e.k(Z,t-i*.5+o+.012,n+.002,r,.011,.006,a);for(let o of[-1,0,1])e.k(X,t,n+.005,r+o*(a/2-.01),i,.012,.019)}function Co(e,t){e.k(Ja,0,.783,-1.337,1.2,.077,.808),So(e,0,.825,-1.339,1.177,.775),e.k(Xa,0,.835,-1.742,1.2,.108,.033),e.k(X,0,.893,-1.741,1.2,.012,.043);for(let t of[-.44,.44])e.k(X,t,.748,-1.386,.044,.053,.713),e.k(Z,t,.54,-1.235,.042,.065,.757,0,0,.583);for(let n of t===6?[-.581,.578]:[.578]){e.k(Xa,n,1.3,-1.724,.041,1.079,.04,.009),e.k(Z,n,.896,-1.723,.082,.172,.063,.008);for(let t of[.863,.935])e.rad(X,n,t,-1.757,.011,.016,`z`,6)}for(let n of[1.291,1.824])e.rad(n>1.5?X:Ja,0,n,-1.729,.024,1.201,`x`),t===6&&e.rad(n>1.5?X:Ja,-.581,n,-1.334,.024,.787);if(t===1){for(let t=0;t<4;t++){let n=.735+t*.273,r=.662-.165*t;So(e,n,r,-1.339,.259,.741),e.k(X,n+.128,r-.021,-1.339,.025,.051,.761),e.k($a,n+.117,r+.004,-1.339,.022,.009,.689)}for(let t of[-1.726,-.955])e.k(Xa,1.087,.393,t,1.32,.107,.034,.012,-.548),e.k(X,1.086,1.507,t,1.2,.043,.043,.018,-.548),e.k(Ja,1.086,1.014,t,1.2,.03,.032,.012,-.548),e.k(Xa,1.587,.604,t,.042,1.205,.039,.009),e.k(Z,1.587,.022,t,.167,.044,.077,.006),e.k(Xa,.582,1.303,t,.039,1.04,.039,.009)}}function wo(e,t){e.k(Xa,0,.205,1.171,1.198,.305,.386,.012),e.k(Z,0,.35,1.213,1.199,.076,.526,.009),e.k(Ya,0,.361,1.465,1.187,.018,.019),e.k(io,0,.382,1.477,1.192,.012,.01),e.k(oo,0,.395,1.213,1.199,.021,.514);for(let t of[-.466,.466])e.k(Q,t,.167,1.281,.072,.271,.135,.011),e.k(Ya,t,.021,1.285,.112,.042,.155,.008),e.schraube(t,.277,1.354,.01),e.k(Z,t,.295,1.363,.051,.077,.13,0,0,-.48);for(let t=0;t<4;t++){let n=1.064+t*.105;e.k(ao,0,.408,n,1.19,.011,.101);for(let t of[-1,0,1])e.k(Q,0,.414,n+t*.031,1.178,.002,.007)}for(let t of[-.563,.563])e.rad(Xa,t,.417,1.22,.009,.003,`y`,6);e.k(ao,0,.207,1.374,1.181,.27,.023,.008),e.k(Ja,0,.068,1.368,1.183,.017,.024);for(let t of[-1,1])e.rad(Xa,t*.535,.27,1.388,.009,.007,`z`,6),e.rad(Xa,t*.535,.122,1.388,.009,.007,`z`,6);if(t!==1&&t!==6)return;let n=t===1?1:-1;e.k(Ja,n*.751,.102,1.241,.307,.194,.387,.013),e.k(Z,n*.742,.189,1.228,.307,.049,.461,.007),e.k(ao,n*.744,.211,1.233,.304,.017,.456);for(let t=0;t<6;t++)e.k(Xa,n*(.625+t*.049),.22,1.249,.014,.003,.394);e.k(Q,n*.905,.091,1.246,.027,.148,.347,.007);let r=1.458;for(let t of[.31,.841]){let i=t<.5?.348:.145;e.k(Xa,n*t,i-.033,r,.083,.112,.086,.006),e.rad(io,n*t,i-.039,1.501,.013,.011,`z`,6),e.rad(Q,n*t,i+.028,r,.027,.036,`y`)}e.schlauch(io,.019,[[n*.31,.35,r],[n*.31,.96,r],[n*.31,1.237,r],[n*.315,1.29,r],[n*.341,1.313,r],[n*.386,1.309,r],[n*.775,1.065,r],[n*.826,1.016,r],[n*.841,.957,r],[n*.841,.821,r],[n*.841,.146,r]]),e.k(ao,n*.576,.753,r,.631,.025,.025,.009,-.559*n)}function To(e,t,n,r,i,a){let o=new ho(new Map),s=2.305;e.k(Ja,-.098,2.2230000000000003,0,.352,.143,1.38,.023,.112),e.k(Z,-.144,s-(r===1?.005:.044),0,.228,.078,1.319,.016,.073),e.k(X,-.262,2.327,0,.022,.116,1.368,.009);for(let n of[-.668,.668]){let r=n>0?t:e;r.k(X,-.036,2.31,n,.533,.172,.081,.023),r.k(Ga,-.036,2.3960000000000004,n,.508,.015,.074,.007);for(let e of[-.254,.126,.177])r.rad(Ja,e,2.407,n,.009,.009,`y`,6);r.rad(Z,.117,s,n,.048,.118),r.rad(Ka,.117,s,n,.027,.132)}r===1?e.rad(X,.116,s,0,.0605,1.244,`z`,36):(o.farbvorrat(i,s,r),o.rad(i,.116,s,0,.0618,1.244,`z`,64));for(let t=0;t<25;t++){let n=(t-12)*.05;e.k(Z,-.296,2.319,n,.059,.044,.047),e.k(Ka,-.293,2.343,n,.043,.009,.046)}for(let t of[-1,1]){let n=t===1?.357:-.401;e.k(Xa,n,2.298,0,t===1?.31:.216,.059,1.44,.018),e.k(qa,n,2.331,0,.174,.011,1.269,.005);for(let t=0;t<49;t++)e.k(Z,n,2.339,-.623+t*.026,.175,.007,.013);for(let t of[-.085,0,.085])e.k(X,n+t,2.341,0,.008,.011,1.282);e.k(X,.332,2.378,t*.405,.018,.075,.023)}e.rad(Ka,.332,2.4170000000000003,0,.015,.843),e.rad(X,-.369,2.4200000000000004,0,.016,.928);for(let t of[-.449,.449])e.rad(X,-.369,2.3810000000000002,t,.015,.077,`y`);if(e.k(Z,-.023,2.342,-.792,.902,.053,.226,.009),e.k(X,-.023,2.383,-.899,.899,.039,.016,.005),r>1){let t=r%2==0?.247:-.266,c=-.796;e.rad(Z,t,2.45,c,.077,.157,`y`,28),e.rad(Ka,t,2.4530000000000003,c,.078,.135,`y`,28),e.rad(i,t,2.46,c,.079,.072,`y`,28);for(let n of[.071,.218])e.rad(X,t,s+n,c,.082,.012,`y`,28);if(e.rad(Ja,t,2.531,c,.074,.003,`y`,28),o.farbdose(i,t,2.5300000000000002,c,r),r===3||r===4){let t=r===4?-1:1,n=t*.194;e.rad(Z,n,2.3760000000000003,c,.082,.014,`y`,28),e.rad(X,n,2.3850000000000002,c,.078,.006,`y`,28),e.rad(i,n,2.3890000000000002,c,.072,.003,`y`,28),e.k(Ga,n-.09*t,2.4170000000000003,c,.149,.009,.056,.003,t*.12),e.k(i,n-.027*t,2.43,c,.047,.005,.053,.002,t*.12),e.k(Ja,n-.222*t,2.398,c,.142,.026,.041,.011,t*.12),e.rad(Z,n-.222*t,2.4120000000000004,c,.006,.007,`y`,12)}let{position:l,normal:u,color:d}=o.an(n,a,!1).geometry.attributes,f=new F(i);for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getY(e)-s,r=u.getX(e),i=u.getY(e);if(Math.abs(l.getZ(e))>.63){d.setXYZ(e,.31*f.r,.31*f.g,.31*f.b);continue}if(n<.002||i<=0)continue;let a=t>.051,o=a?Math.exp(-((r+.489)**2)/.009)*.52+Math.exp(-((r-.14)**2)/.022)*.17:Math.exp(-((r+.287)**2)/.025)*.063,c=a?.29+.29*i:.19+.2*i;d.setXYZ(e,f.r*c+o,f.g*c+o,f.b*c+o)}}}function Eo(e,t){let n=.738,r=1.534;for(let[i,a]of[[.4,n],[r,t-.02]]){let t=a-i,n=(i+a)/2;e.k(Ja,.469,n,-.018,.113,t,1.702,.024),e.k($,.517,n,-.018,.05,t-.018,1.635,.017),e.haut(co,.546,n,-.012,1.536,t-.036,.042,.036,.025,.009,no/2);for(let t of[-.704,.684])for(let n of[i+.068,a-.068])e.rad(Q,.551,n,t,.011,.012,`x`,20),e.rad($,.558,n,t,.006,.003,`x`,6)}let i=.796;for(let t of[-1,1]){let n=t*.718,r=t>0?.372:.504;e.k(oo,r-.052,1.1360000000000001,n,.171,.8390000000000001,.179,.022),e.k(X,r+.032,1.1360000000000001,n,.016,i,.155,.006),e.k($,r+.04,1.1360000000000001,n-t*.069,.009,i,.019,.002);for(let t of[.8,1.472])e.rad(Q,r+.042,t,n,.014,.009,`x`),e.rad(X,r+.047,t,n,.009,.006,`x`,6)}for(let t of[n,r])e.k(oo,.461,t,0,.21,.035,1.526,.008),e.k(ao,.558,t,0,.022,.016,1.49,.003);e.k(Q,.507,1.5070000000000001,0,.079,.022,1.105,.004),e.k(Ka,.511,1.496,0,.056,.004,1.078,.001);for(let n=0;n<12;n++)e.k(Ja,.557,t-.39+n*.022,0,.009,.01,.88)}function Do(e,t,n,r=!1,i=750,a=530){let o=qi(i,a),s=o.quer/1.01,c=new Map,u=()=>new ho(c),d=fo(),p=new Ke({vertexColors:!0,metalness:.12,roughness:.19,envMapIntensity:.42}),m=go(),g=new Ke({color:1251872,transparent:!0,opacity:.91,metalness:.28,roughness:.145,depthWrite:!1}),_=po(),v=[],y=new rt,b=[];e.add(y);let x=Ca(e,y,u,d,t,n,i,a),S;v.push(e=>{let t=!!e.bogenweg;if(t!==S){S=t;for(let e of[...b,y])e.visible=e===y?t:!t,e.traverse(t=>t.layers.set(e.visible?0:31))}x(e)});function C(t,n){let r=new rt;return r.name=`Station `+t,r.userData.ort=t,r.position.x=n,e.add(r),r}function w(e,t,n,r,i,a){let o=new rt;o.position.set(t,n,r),o.name=`Schutz `+e.userData.ort,e.add(o);let s=0;return v.push((t,n)=>{let r=t.offen.includes(e.userData.ort);s=G.clamp(s+(r?1:-1)*n*2.15,0,1),o.rotation[i]=a*s*s*(3-2*s)}),o}let T=u();T.rad(eo,0,0,0,1,1,`z`,28),T.ring(7174531,.502,.694,.847,28),T.k(2239285,0,.834,.509,.085,.309,.01),T.k(3291459,0,.996,0,.1,.014,1);let E=T.geo(),D=u();D.rad(Z,0,0,.517,.702,.034,`z`,24),D.ring(io,.536,.649,.69,24),D.ring(Q,.536,.295,.38,20),D.rad(io,0,0,.544,.304,.023,`z`,20),D.ring(Q,.558,.052,.2,16),D.rad(Z,0,0,.559,.117,.009,`z`,6),D.rad($,0,0,.565,.061,.004,`z`,6);for(let e of[-.503,.503])D.rad(Q,e,0,.537,.083,.006,`z`,8),D.rad(ao,e,0,.544,.064,.012,`z`,6);let O=D.geo(),k=u(),A=-.96,ee=1.65,j=.145;for(let e of[-1.5539999999999998,-.366]){k.k(Za,e,.94,1.135,.047,1.65,.056,.008),k.k(Za,e,.146,1.35,.067,.075,.575,.012);for(let t of[1.16,1.54])k.rad($,e,.072,t,.067,.042,`x`),k.rad(Z,e,.072,t,.041,.051,`x`),k.k(Z,e,.13,t,.054,.058,.065);for(let t=0;t<6;t++){let n=ee-j*t-.058;k.k(Z,e,n,1.375,.041,.027,.475,.006),k.k($,e,n+.015,1.391,.045,.012,.435),k.k(Za,e,n+.023,1.608,.042,.061,.027,.006),k.schraube(e,n+.027,1.623,.008)}}k.k(Za,A,1.753,1.135,1.24,.072,.058,.009),k.k(Z,A,.31,1.135,1.2,.046,.049),k.k(Z,A,.83,1.135,1.2,.046,.049),k.k(Xa,A,.476,1.33,1.21,.042,.488,.009),k.k(Za,A,.497,1.571,1.222,.078,.025);for(let e of[-1,1])k.k(X,A+e*.535,1.754,1.166,.095,.018,.004),k.schraube(A+e*.59,1.752,1.165);let M=k.geo(),N=O.getAttribute(`color`),te=O.getAttribute(`position`);for(let e=0;e<N.count;e++){let t=Math.atan2(te.getY(e),te.getX(e)),n=.59+.24*Math.cos(2*t)+.17*Math.sin(4*t);N.setXYZ(e,N.getX(e)*n,N.getY(e)*n,N.getZ(e)*n)}for(let e=1;e<=6;e++){let t=e===6,n=t?`L`:`W`+e,i=C(n,3.05-(e-1)*1.2),a=u(),o=u(),s=[0,r?13700:8686743,2369329,42201,0xd00b68,0xf8c415,9151413][e],c=t?2.24:2.55,f=t?c:2.32,h=new rt;h.position.y=.21,i.add(h);let _=u();a.k(Ya,0,.073,0,1.2,.144,1.796,.019),a.k(Xa,0,.24,0,1.197,.317,1.896,.019),a.haut(co,0,.25,.971,1.19,.257,.042,.017,.014,.003),a.k(Q,0,.396,.95,1.2,.031,.109,.006),a.k(Z,0,.414,.97,1.2,.008,.073),a.k($,0,.107,.939,1.2,.024,.076);for(let t of[-1,1])a.schraube(t*.539,.321,.974),a.schraube(t*.539,.172,.974),(e!==1||t!==1)&&(_.k($,t*.561,.672,0,.046,.484,1.333),_.k(Xa,t*.561,.918,0,.05,.063,1.36));a.k(Ja,0,(f+.32)/2,-.745,1.04,f-.42,.26,.055),a.haut(co,0,(f+.3)/2,-.932,.992,f-.46,.088,.061,.029,.009,no),a.k(qa,0,1.17,-.943,.967,.009,.008);for(let e of[-.419,.419])a.rad(Z,e,f-.224,-.944,.011,.011,`z`,6);a.rad(Z,0,.677,-.95,.027,1.2,`x`);for(let e=0;e<9;e++)a.k(Ja,0,f-.35+e*.022,-.944,.55,.008,.012);for(let e of[-.367,.367])a.rad(Z,e,1.37,-.944,.022,.025),a.k(Ja,e,1.435,-.958,.031,.154,.025,.01);for(let e of[1.15,1.35,1.55])_.k(Z,-.46,e,.426,.044,.026,.352);_.k(Ja,-.32,.778,.703,.158,.759,.078,.027),_.k(Z,-.28,.825,.744,.117,.495,.024,.012,.19),Co(a,e),wo(_,e);for(let t of[-1,1])if(e===1&&t===1)Eo(_,f);else{_.k(X,t*.478,(f+.369)/2,-.018,.118,f-.39,1.72,.046),_.k(Ja,t*.47,1.09,.606,.087,1.22,.32,.035),_.k(qa,t*.516,(f+.34)/2,.032,.048,f-.422,1.63,.023),_.haut(co,t*.546,(f+.38)/2,-.012,1.536,f-.483,.042,.074,.021,.009,t*no/2),_.k(oo,t*.558,1.256,-.027,.006,.009,1.49);for(let e of[-.656,.659])for(let n of[.988,1.329,f-.211])_.rad(Q,t*.558,n,e,.009,.013,`x`,6);for(let e=0;e<12;e++)_.k(Ja,t*.557,f-.39+e*.022,0,.009,.01,.88)}let y=u();if(t)y.k(X,0,c-.074,0,1.024,.129,1.75,.053),So(y,0,c-.004,0,.67,1.46);else{To(a,y,i,e===1&&r?3:e,s,p),y.k(Ja,0,2.335,.772,.996,.166,.143,.021),y.k(Xa,0,2.43,.746,.951,.113,.064,.014);for(let e=0;e<24;e++)y.k(qa,-.429+e*.037,2.43,.711,.017,.068,.004);y.k(Ja,0,2.317,.736,.98,.185,.177,.013)}y.haut(oo,0,c-.171,.953,1.108,.342,.244,.149,.013,.018),y.k(Q,0,c-.326,.959,1.028,.009,.018),y.k(X,0,c-.321,.967,.953,.002,.006),o.schild(e,.305,c-.187,.972,.392,.196),y.haut($,-.083,c-.186,.974,.507,.079,.012,.025,.025,.002),y.haut(so,-.083,c-.186,.977,.501,.069,.012,.024,.024,.002),y.k(s,-.236,c-.185,.98,.088,.01,.002),y.k(Q,0,c-.337,.955,1.059,.008,.018),y.k(ao,0,c-.334,.967,1.051,.002,.003);for(let e of[-1,1])y.k($,e*.516,c-.241,.732,.051,.161,.048,.012),y.k(Z,e*.516,c-.244,.729,.049,.135,.044,.009);for(let e of[-.458,.462])y.rad(Q,e,c-.257,.968,.011,.006,`z`),y.rad(ao,e,c-.257,.972,.007,.003,`z`,6);y.k($,0,c-.342,.794,1.096,.014,.273),_.haut(oo,0,.509,.959,1.108,.184,.192,.015,.057,.014),_.k($,.032,.599,.908,.824,.016,.096),_.haut(oo,-.441,(c+.259)/2,.94,.224,c-.352-.608,.201,.014,.012,.013),_.haut(oo,.494,(c+.259)/2,.94,.119,c-.352-.608,.201,.014,.012,.011),_.haut($,-.435,1.474,.955,.162,.703,.013,.018,.018,5e-4),_.haut(so,-.435,1.474,.958,.149,.691,.01,.014,.014,5e-4),yo(_,-.436,1.708,.961),bo(_,-.436,1.514,.963,2,3);for(let e=0;e<3;e++){let t=1.33-e*.068;_.rad(Q,-.436,t,.963,.028,.008),_.rad(X,-.436,t,.969,.025,.009),_.rad($,-.436,t,.975,.023,.005),_.rad([eo,to,Qa][e],-.436,t,.979,.02,.01),e===1&&_.k(eo,-.436,t,.985,.002,.013,.002),e===2&&_.rad(eo,-.436,t,.985,.006,.002)}let x=u();x.schild(14,-.436,1.514,.982,.088,.132),x.schild(11,-.438,1.068,.955,.103,.053);for(let e of[.693,c-.427])_.rad(Q,.43,e,.941,.017,.139,`y`),_.rad(Z,.43,e,.941,.0175,.081,`y`),_.schraube(.486,e,.952,.009),_.schraube(-.428,e,.955,.009);let S=w(i,.429,(c+.257)/2,.946,`y`,1.65),T=u(),D=c-.97,k=.752,N=-.38,te=.048,ne=-.0595,re=.1555,ie=D/2+ne,ae=D/2-re;T.haut(oo,N,-D/2+ie/2,.015,k,ie,.092,.013,.012,.014),T.haut(oo,N,D/2-ae/2,.015,k,ae,.092,.013,.014,.014);for(let e of[.1695,-.0735])T.k($,N,e,.023,.731,.01,.011),T.k(Z,N,e,.03,.649,.003,.003);for(let e of[-.7230000000000001,-.03699999999999998])T.k($,e,te,.014,.019,.23199999999999998,.012,.002),T.rad(Q,e,.2025,.023,.009,.009,`z`,6);T.k(Q,-.046999999999999986,-.385,.021,.009,.483,.012,.002),T.k(Xa,-.03899999999999998,-.385,.022,.007,.482,.012,.003),T.rad($,-.09600000000000003,-.418,.031,.022,.01,`z`),T.rad(ao,-.09600000000000003,-.418,.037,.016,.009,`z`),T.rad(Q,-.09600000000000003,-.418,.042,.008,.006,`z`,6);for(let e of[-.734,-.026000000000000023])T.k(oo,e,te,-.034,.04,.229,.082,.008),T.k(Z,e,te,.008,.002,.212,.002);let se=new l(new He(.684,.227,.009),g);se.position.set(N,te,.016),S.add(se);for(let e of[re,ne])T.k(Ya,N,e,e>0?.018:.019,.693,.011,.016);T.haut($,N,D/2-.074,.028,.488,.029,.012,.008,.008,.001),T.k(ao,N,D/2-.059,.031,.455,.002,.004),T.k(Ja,N,D/2-.089,.033,.459,.004,.003);for(let e of[-.603,-.157])T.rad(Z,e,D/2-.074,.031,.004,.003,`z`,6);T.k(Q,N,D/2-.085,.031,.47,.005,.007),T.k(Z,N,D/2-.079,.035,.456,.002,.002);for(let e of[-.465,-.123])T.rad(ao,-.684,e,.036,.016,.011,`z`,20),T.rad(Q,-.684,e,.042,.013,.004,`z`,20);for(let e=0;e<7;e++)T.k($,N,-D/2+.091+e*.016,.028,.479,.008,.007),T.k(Xa,N,-D/2+.09+e*.016,.031,.478,.003,.006);T.schlauch(io,.0125,[[-.684,-.465,.018],[-.684,-.455,.057],[-.684,-.436,.069],[-.684,-.354,.072],[-.684,-.22,.072],[-.684,-.152,.069],[-.684,-.133,.057],[-.684,-.123,.018]]);for(let e of[-.465,-.123])T.rad(Q,-.684,e,.022,.022,.008);for(let e of[-D/2+.04,D/2-.04])T.k(Xa,N,e,-.082,.713,.035,.021,.004),T.schraube(-.699,e,.021,.008),T.schraube(-.055,e,.022,.008);for(let e of[.196,-.192])T.k(Z,-.655,e,-.097,.081,.092,.041,.005);T.k(Ja,N,-D/2+.135,-.091,.553,.152,.014),xo(T,N,D/2-.144,-.052,.44),T.an(S,d),_.k(Xa,.032,.615,.693,.698,.143,.169,.01);for(let e=0;e<5;e++)_.k(X,.022,.579+e*.02,.781,.624,.01,.015);b.push(S,_.an(i,d),x.an(i,m,!1)),a.k(Xa,0,.461,-.59,1.2,.095,.213),a.k(Z,0,.442,.57,1.2,.052,.108,.009);for(let e of[-.45,-.35,.24,.34])a.schraube(e,.449,.626);a.an(i,d);let ce=o.an(i,m,!1),P=[[-.13,.84,.307,Z,.5],[.075,1.252,.153,3698036,-1]];if(t)P.push([.014,1.517,.117,X,1.31]);else{P.push([.075,1.559,.153,Ga,1]);let e=new Set([`duktor`,`f15`,`f16`,`f13`,`f8`,`f14`,`f11`,`f5`,`uebertrag`,`bruecke`,`reiter`]);for(let t of Se){let n=t.durchmesser;P.push([.075+(t.x-420)*.00133,1.559+(752-t.y)*.00133,n*665e-6,t.gruppe===`wasser`?6204369:s,(e.has(t.id)?1:-1)*230/n])}}let I=u();if(!t)I.k(3703969,.371,1.327,0,.135,.039,1.245,.012);else{I.k(Z,-.183,1.52,0,.16,.149,1.26,.023),I.rad(X,-.107,1.413,0,.014,1.3),I.k(Ga,-.09,1.789,0,.254,.108,1.26,.018);for(let e of[-.25,.295])I.rad(Za,e,1.72,0,.03,1.34),I.rad(X,e,1.72,.673,.017,.013);for(let e of[-.598,.598])I.k(Z,0,1.72,e,.694,.081,.058,.017),I.k(X,-.158,1.613,e,.061,.221,.052,.012),I.k(Z,.306,1.57,e,.052,.356,.048,.013);I.rad(Za,.254,1.438,0,.023,1.34),I.k(X,.202,1.446,0,.158,.057,1.2,.012,.53),I.rad(Ja,-.2,1.533,.687,.087,.04,`z`,24),I.rad(X,-.2,1.533,.72,.025,.047),I.k(Ga,-.2,1.533,.717,.135,.018,.028,.006,.41)}I.rad(Z,-.106,1.14,.61,.018,.261,`x`),I.rad(X,-.218,1.278,.61,.018,.276,`y`),I.k(Ja,-.211,1.434,.58,.117,.115,.214,.014),I.rad(to,-.211,1.434,.694,.029,.026),I.rad(X,-.348,1.34,.436,.026,1.649,`y`);for(let e of[1.2,1.59,1.97])I.rad(Za,-.348,e,.436,.038,.044,`y`),I.k(Z,-.397,e,.439,.101,.043,.039);for(let e of[-1,1]){I.k(Xa,e*.391,1.28,.505,.038,.917,.099);for(let t of[1.058,1.277,1.491])I.rad(io,e*.386,t,.576,.025,.031,`z`,6),I.rad($,e*.386,t,.601,.016,.024)}for(let e=0;e<3;e++){let t=e*.019;I.schlauch(e===0?2644369:$,.0078,[[-.386,1.491,.616],[-.362,1.468-t,.653],[-.32,1.451-t,.671],[-.274,1.427-t,.675],[-.246,1.399,.657]]),I.schlauch(e===2?3234181:$,.0081,[[.386,1.491,.616],[.356-t,1.422,.645],[.349-t,1.164,.654],[.311-t,.91,.623],[.246-t,.838,.561],[.19,.847,.343]])}I.k(Z,.359,1.184,.659,.099,.048,.029,.006),I.schraube(.367,1.184,.674),I.k(Z,-.206,1.314,.684,.038,.049,.042,.007);for(let e of[-.24,-.18])I.schraube(e,1.47,.688,.006);I.k(X,-.219,1.897,.522,.283,.051,.091,.009),I.k(Q,-.219,1.891,.572,.219,.031,.01);for(let e=0;e<10;e++)I.k(Z,-.31+e*.02,1.893,.579,.008,.017,.006);let L=y.an(i,d),R=I.an(h,d),z=new Ye(E,d,P.length),ue=new Ye(O,d,P.length);t||(z.userData.walzen=ue.userData.walzen=tt);let B=new l(M,d);B.name=`Walzenwagen `+n,B.visible=!1,i.add(B);let de=new le,fe=new K;z.instanceMatrix.setUsage(ye);for(let e=0;e<P.length;e++){let[t,n,r,i]=P[e];z.setColorAt(e,new F(i)),ue.setMatrixAt(e,de.makeScale(r,r,1.28).setPosition(t,n,0))}z.boundingSphere=ue.boundingSphere=new oe(new K(-.48,1.28,.47),2.08),h.add(z,ue);let V=new Float32Array(P.length),H=new Int8Array(P.length),pe=-1,U,W=!1,me=!1;v.push((e,t)=>{let r=e.walzen===n;L.visible=!r,ce.visible=!r,ce.layers.set(r?31:0),L.layers.set(r?31:0),R.visible=!e.bogenweg&&S.rotation.y>.003,z.count=ue.count=R.visible||e.bogenweg?P.length:3,h.scale.z=e.bogenweg?.69:1;let i=e.walzenwagen?.[n],a=U!==i||W!==r||me;if(pe!==e.phase||a){pe=e.phase,U=i,W=r,me=!1;for(let n=0;n<P.length;n++){let[o,s,c,,l]=P[n],u=i?.indexOf(tt[n])??-1;u>=0&&(H[n]=u);let d=+(u>=0);if(V[n]=!r||e.sprung?d:G.clamp(V[n]+(d?t:-t)*2.15,0,1),V[n]!==d&&(me=!0),V[n]>0){let e=G.smoothstep(V[n],.36,1),t=G.smoothstep(V[n],0,.55)*(1.24+Math.floor(H[n]/6)*.155),i=ee-j*(H[n]%6)-.21;de.makeRotationY(e*no/2).scale(fe.set(c,c,1.28)).setPosition(G.lerp(o,A,e),r?G.lerp(s,i,e):-10,t),z.setMatrixAt(n,de),ue.setMatrixAt(n,de)}else z.setMatrixAt(n,de.makeRotationZ(ro*e.phase*l).scale(fe.set(c,c,1.28)).setPosition(o,s,0)),a&&ue.setMatrixAt(n,de.makeScale(c,c,1.28).setPosition(o,s,0))}B.visible=r&&(me||!!i?.length),a&&(ue.instanceMatrix.needsUpdate=!0),z.instanceMatrix.needsUpdate=!0}})}let ne=new Ke({color:5400705,opacity:.084,transparent:!0,depthWrite:!1,metalness:.47,roughness:.129}),re=new vt,ie=new vt({transparent:!0,blending:2,depthWrite:!1,opacity:.13}),ae=new Ke({map:t,roughness:.72,side:2}),se={value:new Ae(-1,0)};ae.onBeforeCompile=e=>{e.uniforms.anflug=se,e.fragmentShader=`uniform vec2 anflug;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float schatten=1.-smoothstep(anflug.x-.05,anflug.x+.08,1.-vMapUv.y);
      diffuseColor.rgb*=1.-anflug.y*schatten;
    `)},v.push(e=>{let t=e.fall??0;se.value.set(Math.min(1.3,.86+t*.81),.36*(1-G.smoothstep(t,.53,.78)))});for(let e of[!0,!1]){let t=C(e?`anleger`:`auslage`,e?4.95:-4.8),n=e?1:-1,r=u(),c=u(),p=u(),g=u(),y=e?.38:-.51,x=y+o.mitte,S=n*1.185,T=e?.9:.23,E=e?1.95:2.19;r.k(Z,y,.025,0,1.243,.05,1.455,.015);for(let e of[-.546,.546]){r.k(Q,y,.051,e,1.19,.005,.061),r.k(ao,y,.054,e,1.18,.006,.045);for(let t of[-.5,0,.5])r.rad($,y+t,.058,e,.008,.003,`y`,6)}for(let e=0;e<5;e++)r.k(ao,y,.051,(e-2)*.154,1.2,.004,.142);for(let t of[-1,1]){let i=t*.79;r.k(Ja,0,.075,i,2.31,.148,.21,.034),r.rad(Z,S*.93,.052,i,.069,.096,`y`);for(let e of[y-n*.616,S*.89]){let a=t>0&&e===y-n*.616?g:r;a.k(Xa,e,.798,i,.186,1.42,.197,.032),a.rad(X,e-n*.072,.745,t*.655,.022,1.391,`y`),a.rad(Ja,e-n*.129,.745,t*.655,.017,1.391,`y`)}let a=t>0?g:r,c=e?.557:.588;a.rad(X,y,1.32,t*c,.021,1.05,`x`);for(let e=0;e<7;e++)a.rad(Za,y-.39+e*.13,1.318,t*(c-.011),.012,.036);for(let e of[y-n*.569,y+n*.565]){a.k(Ja,e,.744,t*.621,.035,1.18,.039),a.k(Z,e,.748,t*.62,.041,.437,.043);for(let n of[.213,1.054])a.k(X,e,n,t*.679,.042,.028,.146),a.rad(Ja,e,n,t*.75,.009,.015)}let l=y+n*.367,u=t*.586;a.k(Z,l,1.407,u,.154,.067,.056,.009),a.rad(Q,l,1.406,u,.033,.137,`x`);for(let e=0;e<3;e++){let r=l+n*(e-1)*.047;a.rad(X,r,1.369,u,.017,.02,`y`,6),a.rad(2185354,r,1.354,u,.015,.013,`y`),a.schlauch(e===0?2118534:$,.006,[[r,1.352,u],[r,1.334,u],[r-n*.021,1.311,u],[y+n*(.18+e*.078),1.291,u],[y+n*(.13+e*.13),1.291,t*(c+.009)],[y+n*(.13+e*.13),1.317,t*c]])}for(let e of[-.318,.062]){let r=y+n*e;a.rad(Q,r,1.321,t*c,.029,.031,`x`),a.k(Z,r,1.37,t*c,.028,.117,.024),a.rad(io,r,1.429,t*c,.017,.03,`x`)}if(!e)continue;let d=y+.431+2*o.mitte;r.rad(X,d,1.35,t*.421*s,.014,.23,`y`),r.k(X,d-n*.01,1.283,t*.421*s,.032,.109,.066),r.k($,d-n*.03,1.278,t*.421*s,.009,.092,.054),r.rad(Q,d+n*.012,1.306,t*.421*s,.011,.015,`x`,6),r.rad(ao,d,1.353,t*.421*s,.017,.018,`y`,6)}for(let e of[-1,1]){let t=e*.661;r.k(Q,n*.985,.771,t,.052,1.292,.037);for(let e of[-1,1])r.k(ao,n*.985,.762,t+e*.018,.056,1.289,.004);r.rad(Z,n*.988,1.403,t,.046,.034,`z`,20);for(let e=0;e<32;e++)r.k(Z,n*1.012,.161+.038*e,t,.016,.033,.018),r.k(e%2?X:ao,n*1.021,.165+.038*e,t,.007,.009,.023)}let D=E-1.453,O=new l(_o(e,E),d);O.castShadow=O.receiveShadow=!0,t.add(O),b.push(O),r.haut(oo,n*1.192,E-D/2,0,1.856,D,.224,.161,.013,.012,n*no/2),r.haut($,n*1.207,1.651,0,1.501,.281,.034,.039,.024,.004,n*no/2),r.haut(so,n*1.213,1.651,0,1.468,.255,.017,.031,.02,.004,n*no/2),r.rad(ao,S*.984,1.491,0,.017,1.397),c.schild(e?10:9,n*1.219,1.658,0,.515,.202,n*no/2),r.k(Q,n*1.21,1.516,0,.016,.014,1.404,.003),r.k(ao,n*1.218,1.519,0,.004,.003,1.367);for(let e of[-1,1])r.k($,n*1.203,1.653,e*.789,.008,.356,.004),r.k(Q,n*1.205,1.653,e*.795,.004,.339,.003);r.k(Ya,n*1.209,1.8,0,.011,.008,1.41);for(let e of[-1,1])r.rad(ao,n*1.214,1.651,e*.623,.033,.015,`x`,24),r.rad(Q,n*1.223,1.651,e*.623,.028,.014,`x`,24),r.rad($,n*1.231,1.651,e*.623,.012,.007,`x`,12),r.k(Z,n*1.232,1.651,e*.623,.009,.003,.021),r.k(Ya,n*1.207,1.481,e*.485,.023,.023,.126,.007);let k=e?-.113:-.003;g.haut(Ja,k,E-D/2,0,1.814,D-.016,.058,.152,.025,.005,-n*no/2),r.k(oo,y,E-.131,0,1.286,.245,1.585,.064),r.k($,y,E-.004,0,1.091,.014,1.311,.006),So(r,y,E+.009,0,1.056,1.287);for(let e of[-.696,.696])r.rad(io,n*1.191,1.462,e,.018,.104),r.rad(Q,n*1.195,1.462,e,.019,.054),r.rad(ao,n*1.205,1.652,e,.012,.013,`x`,6),r.rad(Z,n*1.199,1.826,e,.012,.013,`x`,6);for(let t of[-1,1]){r.k(co,n*1.047,.784,t*.789,.293,1.373,.288,.051),r.k($,n*1.047,1.432,t*.789,.296,.048,.289,.018),r.k(co,n*1.047,1.394,t*.789,.295,.064,.287,.017),r.k(qa,n*1.047,.175,t*.788,.285,.012,.288,.006),r.k(Z,n*1.047,.107,t*.789,.296,.045,.283,.013);let i=e?.434:-.486,a=e?1.092:.979,o=t>0?g:r;o.k(Xa,i,E-D*.61,t*.818,a,D*.758,.176,.023),o.k($,i,1.47,t*.919,a,.014,.019),o.k(Z,i,1.48,t*.921,a,.005,.015),o.k(Ya,i,1.785,t*.924,a,.005,.009);for(let e of[1.524,1.737])o.rad(Q,n*.96,e,t*.924,.009,.012,`z`,6),o.rad(ao,n*.96,e,t*.93,.006,.004,`z`,6);r.rad(Z,n*1.035,.219,t*.938,.014,.012,`z`,6),r.rad(Q,n*1.035,1.278,t*.938,.014,.012,`z`,6),r.k(oo,n*.947,.749,t*.633,.041,1.195,.036),r.k(io,n*.944,.749,t*.611,.013,1.188,.013),r.k(Xa,n*.951,1.241,t*.612,.088,.127,.072,.009),r.k($,n*.951,1.243,t*.57,.069,.077,.016,.007),r.rad(X,n*.951,1.238,t*.557,.025,.011),r.rad(2174513,n*.951,1.238,t*.55,.019,.007),r.rad(io,n*.951,1.314,t*.612,.017,.035,`y`,6),o.schlauch($,.007,[[n*.951,1.329,t*.612],[n*.951,1.36,t*.612],[n*.933,1.395,t*.628],[n*.904,1.412,t*.641],[n*.853,1.426,t*.644],[n*.811,1.463,t*.646],[n*.774,1.551,t*.652]]);for(let r of[0,1])o.schlauch(r===0?$:3428979,.009,[[n*1.12,1.481,t*.621],[n*1.025,1.418,t*(.562+r*.026)],[y+n*.31,1.388+r*.018,t*.552],[y+n*.252,1.359,t*(e?.557:.588)],[y+n*.252,1.318,t*(e?.557:.588)]]);r.k(qa,n*.894,.845,t*.636,.043,1.227,.039),r.k(Z,n*.887,.823,t*.636,.011,1.188,.045),r.k(ao,n*1.195,.776,t*.711,.008,1.182,.048),r.k($,n*1.201,.776,t*.711,.006,1.154,.031);for(let e of[.248,1.283])r.rad(Q,n*1.204,e,t*.711,.012,.007,`x`),r.rad(e>1?2644369:ao,n*1.208,e,t*.711,.008,.004,`x`),r.rad(Z,n*1.195,e,t*.839,.01,.009,`x`,6);r.k(Q,n*1.047,.161,t*.791,.296,.008,.289),r.k(Z,n*1.047,.134,t*.791,.287,.05,.292,.008),r.k(ao,n*1.123,.756,t*.934,.005,1.115,.005);for(let e=0;e<4;e++)r.k(Xa,n*1.036,.287+e*.019,t*.934,.115,.007,.003);r.k($,n*1.011,.109,t*.804,.301,.04,.185,.014)}for(let e=0;e<9;e++)g.k(Ya,y-.084,1.551+e*.019,.927,.449,.008,.006),g.k(Xa,y-.084,1.554+e*.019,.929,.449,.004,.007);g.schraube(y-.409,1.634,.924),g.schraube(y+.188,1.634,.926),c.schild(11,n*1.036,1.157,.939,.123,.066);for(let e of[-.842,.842]){r.k(Q,n*1.195,.763,e,.005,.815,.031,.002),r.k(X,n*1.199,.763,e,.005,.803,.027);for(let t=0;t<41;t++){let i=t%5==0?.021:.011;r.k($,n*1.202,.369+t*.0197,e+n*(.012-i*.5),.001,.0021,i)}}if(r.k(X,y,.129,.899,.578,.029,.009,.004),c.schild(13,y,.129,.905,.563,.023),e){g.haut(oo,y-.606,.753,.921,.224,1.287,.212,.026,.039,.006);for(let e of[.209,1.05])g.schraube(y-.603,e,.929)}if(!e){let e=document.createElement(`canvas`);e.width=320,e.height=72;let n=e.getContext(`2d`),r=new h(e);r.colorSpace=Ge;let i=new l(new L(.46,.104),new vt({map:r}));g.haut($,y,2.066,.926,.49,.13,.011,.011,.011,.001),g.haut(so,y,2.066,.93,.478,.118,.008,.009,.009,.001),i.position.set(y,2.066,.932),t.add(i),b.push(i);let a=-1;v.push(e=>{let t=e.laeuft?e.tempo:0;t!==a&&(a=t,n.fillStyle=`#151923`,n.fillRect(0,0,320,72),n.font=`bold 54px monospace`,n.fillStyle=`#ff4937`,n.textAlign=`right`,n.fillText(String(t),238,54),n.font=`24px Arial`,n.fillText(`B/h`,304,52),r.needsUpdate=!0)});for(let e of[-1,0,1]){let n=u();n.k(X,0,.018,0,.112,.094,.015,.005),n.k(Za,0,.043,0,.119,.031,.031,.006),e===0?(n.k(Q,0,.012,.025,.047,.061,.042,.005),n.rad(io,0,.013,.051,.009,.098,`x`,18)):(n.rad(io,0,.116,0,.012,.107,`y`),n.rad(Z,0,.168,0,.023,.058,`y`),n.rad(ao,0,.148,0,.023,.016,`y`,6));for(let e of[-.043,.043])n.rad(ao,e,.043,0,.009,.036,`z`,6),n.k(io,e,.011,0,.004,.061,.019);e!==0&&Pa(n,-e);let r=n.an(t,d);r.rotation.y=e===0?no/2:0;let i=e===0?r.clone():null;i&&t.add(i),v.push(t=>{let n=[t.links,t.laenge,t.rechts][e+1]*.006+(t.stosser[e+1]?(1+Math.cos(t.phase*ro))*.009:.068),a=va(t),s=yt(o.bogen,n,a.x,a.winkel),c=o.quer/2+Math.max(.023+n,.019-e*(a.z+.116*a.winkel));i?(r.position.set(s,1.274,o.quer*.22),i.position.set(s,1.274,-o.quer*.22)):r.position.set(x-.116,1.276,-e*c)})}}if(e){r.k(qa,-1.089,1.354,0,.077,.058,1.454,.013);for(let e=-2;e<=2;e++)r.k(Z,-1.09,1.294,e*.222,.043,.087,.039),r.rad(Qa,-1.09,1.242,e*.222,.014,.017,`y`);for(let e of[-.689,.689])(e>0?g:r).rad(Z,-1.09,1.26,e,.023,.215,`y`);v.push(Fi(r,t,o.quer)),v.push(Pi(t,x,o.quer,o.bogen));for(let e of[-.66,.66]){let t=e>0?g:r;t.k(Ka,-.741,1.189,e,1.075,.096,.093,.03,.16),t.rad(X,-.845,1.385,e,.018,.334,`y`)}r.rad(X,-.845,1.495,0,.037,1.461),r.k(Xa,-.357,.606,0,.277,.94,1.62,.035),r.k($,-.518,.092,0,.296,.076,1.644,.008),r.k(Xa,-.544,.563,0,.462,1.017,1.628,.022),r.haut(co,-.543,.562,.851,.443,1.016,.087,.041,.017,.01);for(let e of[-.711,-.371])for(let t of[.137,.934])r.schraube(e,t,.856);for(let e=0;e<10;e++)r.k(oo,-.547,.266+e*.018,.863,.234,.01,.004);r.k($,-.574,.095,.644,1.326,.069,.247,.013),g.haut(oo,-.938,.521,.731,.341,.694,.076,.022,.015,.007);for(let e of[-1.036,-.862])g.schraube(e,.741,.744);for(let e of[-.325,.325]){r.schlauch($,.021,[[.431,1.456,e],[.503,1.496,e],[.68,1.556,e],[.796,1.637,e],[.85,1.721,e]]),r.schlauch(Za,.008,[[.491,1.43,e],[.365,1.502,e],[.172,1.497,e],[.064,1.594,e],[.064,1.632,e]]);for(let t of[-.801,-1.047])r.rad(Q,t,1.33,e,.017,.103,`y`);r.rad(Z,y,1.632,e,.029,.961,`x`),r.rad(X,y+.14,1.53,e,.055,.307,`y`)}r.rad(X,y+.144,1.46,0,.054,.973);let e=y+.374+2*o.mitte,n=u(),i=u();r.k(oo,e-.082,1.484,0,.199,.119,.781,.016),r.k(Z,e-.004,1.457,0,.068,.049,.722,.006),r.rad(ao,e-.011,1.429,0,.019,.799),r.k(Q,e-.069,1.375,0,.09,.085,.068,.006),r.k(X,e-.069,1.326,0,.025,.046,.027);for(let t of[-1,1]){let a=t*.171*s,o=t*.259*s;r.k(ao,e+.015,1.392,a,.079,.054,.074,.006),r.rad(Q,e+.051,1.395,a,.019,.018,`x`,6),r.rad(X,e+.062,1.395,a,.012,.009,`x`,6);for(let t of[-1,1])r.rad(io,e+.028,1.341,a+t*.019,.009,.067,`y`),r.rad(3495296,e+.028,1.315,a+t*.019,.011,.014,`y`),r.rad(Q,e+.023,1.304,a+t*.019,.008,.022,`x`);r.k(Z,e+.035,1.345,t*.103*s,.039,.172,.021,.006),r.k($,e+.011,1.274,t*.103*s,.009,.037,.051),r.k(io,e+.008,1.283,t*.103*s,.042,.003,.046,0,.38),r.schlauch(2971270,.007,[[e+.035,1.417,a],[e+.071,1.446,a],[e+.081,1.451,t*.063],[e+.065,1.397,t*.027],[e-.032,1.385,t*.025]]),r.schlauch($,.011,[[e+.037,1.417,a],[e+.113,1.465,t*.235],[e+.098,1.435,t*.316],[e+.029,1.408,t*.377],[e-.02,1.438,t*.41]]);for(let[e,t]of[[n,a],[i,o]])e.rad(io,0,.084,t,.014,.122,`y`),e.rad(Q,0,.063,t,.021,.03,`y`),e.rad(ao,0,.039,t,.023,.017,`y`,6),e.schlauch(2449290,.006,[[.016,.052,t],[.053,.071,t],[.04,.121,t],[0,.153,t]]),e.k(oo,0,.125,t,.058,.056,.046,.004),e.rad(ao,.03,.12,t,.011,.018,`x`,6);r.rad(Q,e-.215,1.442,o,.014,.283,`x`)}i.rad(ao,0,.117,0,.012,.609*s),n.rad(ao,0,.118,0,.012,.418*s),Va(r,!0,o,n,i);let a=i.an(t,d),c=new L(o.bogen*.999,o.quer*.998,18,6).rotateX(-no/2),f=new l(c,new Ke({color:0xf2f1e8,side:2,roughness:.86}));f.position.set(x,1.266,0),f.castShadow=!0,t.add(f);let p=n.an(t,d);v.push(t=>{let n=t.einzel?Math.min(1,t.phase):t.phase%1,r=t.anleger||t.einzel?gt(n,t.heben??0):.046,i=Math.max(0,-(t.trennen??0),t.heben??0)*r*(1-G.smoothstep(n,.17,.44));if(f.visible=t.hinten>0&&i>.001&&(t.anleger||!!t.einzel),f.visible){let e=c.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getZ(t);e.setY(t,.78*i*G.smoothstep(n,-.36,.05)*(1-.45*r*r))}e.needsUpdate=!0,c.computeVertexNormals(),f.position.x=x-i}let o=t.anleger||t.einzel,{weiter:s,uebergabe:l}=ue(n,o);p.position.set(e-.071-.044*s,1.273+r,0),a.position.set(e-.15-.177*s,1.331-.012*l+Math.max(0,r-.043),0)})}else{p.k(Ja,.567,.696,0,1.25,1.109,1.646,.036),p.k(ao,.945,1.102,0,.5,2.065,1.717,.052),r.k(Ja,.274,2.064,0,.788,.201,1.579,.064);for(let e of[-1,1]){let t=e<0?no:0,n=e>0?g:r;n.haut(co,.941,1.121,e*.898,.502,2.106,.144,.099,.055,.017,t),n.haut(Za,.233,1.127,e*.92,.823,2.139,.218,.106,.057,.016,t),n.k($,.668,1.098,e*.891,.049,2.004,.041),n.k(Q,.941,1.307,e*.912,.482,.007,.007),n.k(1452881,.231,.591,e*.934,.788,.006,.011),n.k(1452881,.231,1.894,e*.934,.783,.005,.011)}g.haut(so,.233,1.504,.941,.518,.779,.053,.034,.018,.006),c.schild(0,.23,2.015,.944,.587,.211),c.schild(12,.975,.355,.919,.201,.101);for(let e of[.21,1.21,1.409,2.003])for(let t of[.77,1.113])r.schraube(t,e,.912);for(let e of[-.418,.418]){r.rad(Q,.671,2.161,e,.177,.07,`y`,40),r.rad(ao,.671,2.194,e,.157,.018,`y`,40),r.rad(Ja,.671,2.292,e,.138,.198,`y`,32);for(let t=0;t<7;t++)r.rad(Z,.671,2.217+t*.025,e,.142,.007,`y`,32);r.rad(io,.671,2.388,e,.147,.019,`y`,40),r.rad(qa,.671,2.4,e,.136,.013,`y`,40);for(let t=-6;t<=6;t++){let n=t*.0196;r.k(Z,.671+n,2.408,e,.007,.009,2*Math.sqrt(.133**2-n*n))}for(let t=0;t<6;t++){let n=t*no/3;r.rad(X,.671+.164*Math.cos(n),2.199,e+.164*Math.sin(n),.007,.009,`y`,6)}}for(let e=0;e<13;e++)g.k(530741,.242,.239+e*.018,.936,.508,.011,.011),g.k(3692158,.242,.232+e*.018,.939,.508,.005,.008);g.k(Q,.942,.712,.917,.046,.307,.008,.003);for(let e of[.573,.846])g.rad(Z,.942,e,.931,.014,.036);g.rad(io,.942,.71,.948,.011,.291,`y`);let e=new l(new He(.029,1.996,.036),re);e.position.set(.661,1.106,.927);let n=new l(new L(.054,1.996),ie);n.position.set(.661,1.106,.948),t.add(e,n),b.push(e,n,p.an(t,d)),v.push(e=>{let t=e.alarm||e.stolpern,n=t&&Math.sin(e.zeit*4)>0;re.color.setHex(t?n?Qa:6888470:e.offen.length?$a:e.laeuft?eo:3247871).multiplyScalar(n||e.laeuft?2.7:1.6),ie.color.copy(re.color)}),Va(r,!1,o);let i=u(),a=Ia(i,o),s=i.geo(),m=Array.from({length:3},()=>{let e=new l(s,d);return e.receiveShadow=e.castShadow=!0,t.add(e),e});v.push(e=>{a(s,e);for(let t=0;t<3;t++)m[t].position.z=f(t,o.quer,e.sauger?.[t]??0)});for(let e=0;e<4;e++)r.rad(Z,y,1.808,-.357+e*.238,.094,.177,`y`),r.rad(qa,y,1.706,-.357+e*.238,.082,.043,`y`)}let A=g;A.k(Ja,T,1.53,.934,.468,.639,.074,.029),A.haut(so,T,1.54,.976,.456,.285,.018,.013,.013,.001),A.k($,T,1.54,.974,.387,.238,.019,.008),A.haut(so,T,1.54,.984,.368,.226,.012,.006,.006,.001);for(let e of[-1,1])A.k(Q,T,1.54+e*.1,.987,.335,.004,.002),A.k(Q,T+e*.168,1.54,.987,.004,.202,.002),A.k(Ya,T,1.54+e*.146,.969,.438,.003,.005);let ee=vo(e,T,i,a);t.add(ee.lcd),v.push(ee.aktuell),b.push(ee.lcd),yo(A,T-.125,1.75,.982),A.rad($,T+.012,1.75,.981,.032,.007),A.rad(ao,T+.012,1.75,.987,.029,.009),A.rad(36175,T+.012,1.75,.996,.024,.021),A.rad(Qa,T+.012,1.75,1.012,.027,.023),A.rad(0xd71812,T+.012,1.75,1.025,.022,.005);for(let e of[-.18,no-.18]){for(let t=0;t<7;t++){let n=e+t*.186;A.k(0xffbeaa,T+.012+.015*Math.cos(n),1.75+.015*Math.sin(n),1.028,.001,.003,7e-4,0,n)}A.k(0xffbeaa,T+.012+.015*Math.cos(e),1.75+.015*Math.sin(e),1.028,.005,.002,7e-4,0,e-.55)}A.k(Q,T+.012,1.803,.973,.057,.03,.005,.002),A.k(Ka,T+.012,1.803,.976,.053,.026,.002);for(let e=-1;e<=1;e++)A.k(qa,T+.022,1.803+e*.005,.978,.019,.002,.0015);A.rad(qa,T,1.803,.978,.01,.001),A.rad(Ka,T,1.803,.979,.008,.001),A.rad(qa,T,1.803,.98,.007,.001,`z`,3);for(let e of[-.202,.202])for(let t of[1.242,1.799])A.schraube(T+e,t,.969,.006);bo(A,T,1.318,.977,7,3),c.schild(15,T,1.318,.996,.308,.132),r.an(t,d);let j=c.an(t,m,!1);b.push(j,g.an(t,d));let M=w(t,S,1.494,0,`z`,n*1.64),N=u();for(let e of[-.607,.607])N.k(Z,0,-.208,e,.035,.416,.04,.012);N.k(X,0,-.411,0,.039,.034,1.252),N.rad(Ja,.047*n,-.408,0,.019,.431);for(let e of[-.2,.2])N.rad(Z,.026*n,-.408,e,.012,.05,`x`);N.k($,-.006*n,-.015,0,.023,.013,1.196),N.k($,-.006*n,-.391,0,.023,.012,1.196);for(let e of[-1,1])N.k($,0,-.205,e*.583,.023,.394,.01),N.rad(X,0,-.011,e*.606,.035,.056),N.rad(Q,0,-.011,e*.606,.036,.035),N.rad(Z,n*.019,-.384,e*.606,.01,.009,`x`,6),N.rad(Z,n*.019,-.081,e*.606,.01,.009,`x`,6),N.k(X,n*.011,-.402,e*.601,.028,.049,.054,.005),N.rad(Q,.047*n,-.408,e*.207,.022,.023),N.rad(io,.047*n,-.408,e*.219,.018,.006);N.an(M,d);let te=new l(new He(.013,.4,1.191),ne);te.position.y=-.206,M.add(te);let oe=e?`anleger`:`auslage`,se=new rt,ce=new rt;t.add(se),se.add(ce);let P=u(),I=u();I.k(Z,0,-.134,0,1.088,.048,1.275,.012);for(let e of[-.463,0,.463]){P.k(1412234,0,-.071,e,.934,.085,.107,.007);for(let t of[-1,1])P.k(1138785,.468*t,-.076,e,.003,.042,.068)}P.k(1545871,0,-.022,0,.955,.042,1.105,.009);for(let e of[-1,1])for(let t=-7;t<=7;t++){let n=t*.065;P.k(0xf7874,e*.478,-.022,n,.002,.016,.04),P.k(676690,e*.479,-.021,n,.002,.011,.035),P.k(1261122,e*.48,-.018,n,.001,.005,.035),P.k(3186577,e*.479,-.03,n,.003,.002,.04)}for(let e of[-.567,.567]){I.k(Z,0,-.111,e,1.104,.074,.055);for(let t of[-1,1])I.k(Z,.551*t,-.117,e,.051,.056,.155),I.rad(X,.559*t,-.111,e,.028,.04);I.rad(Z,0,-.122,e,.028,1.05,`x`)}I.an(se,d).userData.palette=oe,se.position.x=y,P.an(ce,d).userData.palette=oe;let R=0;if(!e){let e=new l(new L(o.bogen*.999,o.quer*.998).rotateX(-no/2),ae);e.receiveShadow=!0,e.userData.palette=oe,ce.add(e),v.push(t=>{e.visible=R>0;let n=va(t);e.position.set(x-y+n.x,R+.001,n.z),e.rotation.y=n.winkel})}let z=new Ye(new He(o.bogen,1,o.quer),_,96);z.castShadow=z.receiveShadow=!0;for(let e=0;e<z.count;e++){let t=(e+.5)/z.count,n=.84+.151*Math.sin(no*t)**.61+.023*Math.cos(e*11.41);z.setColorAt(e,new F(eo).multiplyScalar(n))}z.frustumCulled=!1,z.userData.palette=oe,ce.add(z);let B=new le,de=new K,fe=``,V=-1,H=-10,pe=0;v.push(t=>{let r=t.hub?e?t.hub.an:t.hub.aus:(e?t.hinten:t.vorne)*1.014;V>=0&&(e?r>V:r<V)&&(pe=V,H=t.zeit),V=r,(t.sprung||t.laeuft||t.einzel)&&(H=-10);let i=(t.zeit-H)/2,a=R=i<.5?pe:r,o=.235;se.position.y=o+(1.26-a-o)*(1-G.smoothstep(i,0,.24)+G.smoothstep(i,.76,1)),ce.position.x=n*1.95*(G.smoothstep(i,.24,.5)-G.smoothstep(i,.5,.76));let s=e?0:t.schief,c=e?{winkel:0,x:0,z:0}:va(t),l=[a,s,c.x,c.z,c.winkel].join(`/`);if(fe!==l&&(fe=l,z.visible=a>0,z.visible)){for(let e=0;e<z.count;e++){let t=(e+.5)/z.count,n=.6*Math.sin(.37*e)+.3*Math.sin(.152*e)+.1*Math.sin(55.47*e),r=.7*Math.sin(.219*e)+.3*Math.sin(1.711*e),i=e/(z.count-1),o=s*Math.sin(no*i),l=x+c.x*i+o*.014*n+85e-6*Math.sin(37*e),u=c.z*i+o*.015*r+8e-5*Math.sin(13*e);z.setMatrixAt(e,B.makeRotationY(c.winkel*i+o*.018*n).scale(de.set(1,a/z.count,1)).setPosition(l-y,a*t,u))}z.instanceMatrix.needsUpdate=!0,z.boundingSphere=null}})}c.clear();let ce=-1;return e=>{let t=ce<0?1:G.clamp(e.zeit-ce,0,.09);ce=e.zeit;for(let n of v)n(e,t)}}function Oo(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ne,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ko(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ko(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function ko(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new M(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Ao=1252132,jo=2240319,Mo=3425110,No=5663616,Po=0x9aa8b5,Fo=0xccd8e1,Io=527378,Lo=1523853,Ro={K:`#202936`,C:`#00a9e7`,M:`#e31276`,Y:`#ffcf00`,S:`#ef6832`},zo=`#fff`,Bo=`#1a2a3c`,Vo=`#144ba4`,Ho=Math.PI/2,Uo=[.037,.286];function Wo(e,t){let n=[[],[],[],[]],r=!1;function i(e,t,i,a,o,s=0,c=0){if(e.index){let t=e;e=e.toNonIndexed(),t.dispose()}let l=new F(t),u=new Float32Array(e.getAttribute(`position`).count*3);for(let e=0;e<u.length;e+=3)l.toArray(u,e);e.setAttribute(`color`,new M(u,3)),e.rotateX(s).rotateY(c).translate(i,a,o),n[r?3:t===Po||t===Fo||t===No?1:t===Lo||t===0xdf271b||t===0xff4831||t===1593302?2:0].push(e)}function a(e,t,n,r,a,o,s,c=0,l=0,u=0){i(c?new Wa(a,o,s,1,c):new He(a,o,s),e,t,n,r,l,u)}function o(e,t,n,r,a,o,s=0){i(new b(a,a,o,24),e,t,n,r,s)}for(let e of[-1,1]){let t=e*.863;a(Io,t,.047,-.01,.519,.094,.886,.012),a(Ao,t,.45,-.01,.564,.756,.965,.026),a(Mo,t,.102,.472,.51,.011,.007);for(let e of[-1,1])a(No,t+e*.27,.457,.47,.007,.704,.005);for(let e=0;e<3;e++){let n=.23+e*.234;a(jo,t,n,.482,.519,.222,.028,.009),a(Io,t,n+.065,.498,.323,.035,.009,.004),a(No,t,n+.076,.505,.32,.009,.011,.003),a(Po,t,n+.079,.509,.305,.002,.006),a(Ao,t,n+.046,.499,.303,.004,.008),a(Mo,t-.167,n-.042,.497,.126,.032,.006,.003),a(No,t-.167,n-.042,.501,.109,.018,.002),a(Fo,t-.191,n-.042,.503,.054,.004,.001)}o(Po,t+.21,.766,.5,.011,.007,Ho),a(Ao,t+.21,.766,.505,.003,.012,.002);for(let t=0;t<9;t++)a(Io,e*1.146,.247+t*.021,-.07,.009,.008,.47);for(let e of[-1,1]){o(Io,t+e*.182,.021,.424,.043,.042),o(Po,t+e*.182,.034,.424,.041,.011);for(let n of[.123,.784])o(Po,t+e*.246,n,.497,.005,.004,Ho)}}a(jo,0,.474,-.451,1.32,.68,.082,.012),a(Io,0,.756,-.025,1.27,.145,.93,.012),a(Mo,0,.75,.44,1.14,.116,.019,.009),a(Io,0,.754,.451,.42,.033,.012,.004),a(Po,0,.765,.457,.419,.007,.007),a(Mo,0,.188,-.16,1.218,.068,.32,.012,-.19);for(let e=0;e<7;e++)a(Ao,0,.224+e*.007,-.285+e*.037,1.17,.006,.012);a(Ao,0,.863,0,2.4,.098,1.2,.035),a(No,0,.85,.601,2.31,.007,.003),a(Mo,0,.89,.601,2.315,.016,.008,.003),a(Po,0,.881,.603,2.311,.002,.007);for(let e of[-1,1])a(Po,1.154*e,.926,.066,.012,.006,.982,.003),a(Ao,1.129*e,.924,.55,.054,.009,.039,.003),o(Fo,1.129*e,.93,.55,.008,.003);a(jo,0,.914,0,2.37,.021,1.173,.01),a(Io,-.263,.932,.031,1.551,.018,.861,.008),a(No,-.263,.943,.025,1.523,.009,.833),a(8688288,-.263,.949,.023,1.481,.005,.806);for(let e of[-1,1])a(Fo,-.263+e*.748,.956,.026,.012,.014,.83,.004),a(Mo,-.263+e*.762,.949,.026,.009,.012,.836);a(Mo,-.263,.967,-.34,1.47,.034,.074,.007),a(Po,-.263,.985,-.34,1.448,.009,.058),a(Ao,-.263,.991,-.343,1.438,.004,.014),r=!0,a(jo,-.873,.997,-.322,.142,.09,.13,.017),a(Ao,-.873,.979,-.271,.123,.046,.072,.008),a(Po,-.873,.997,-.233,.088,.006,.004);for(let e of[-1,1])a(No,-.873+e*.065,1.007,-.31,.012,.047,.106,.005),o(Fo,-.873+e*.053,.996,-.247,.005,.006,Ho);a(Lo,-.873,1.043,-.319,.117,.009,.096,.004),a(3587755,-.873,.994,-.256,.071,.009,.004),r=!1;for(let e of[-1,1])a(Po,-.216+e*.495,.953,-.22,.038,.004,.059,.001);a(jo,0,1.455,-.54,2.32,1.11,.103,.025),a(Ao,0,1.461,-.482,2.213,1.023,.021,.008);for(let e of[-1,1])a(Mo,e*1.124,1.465,-.468,.084,1.1,.172,.015),a(No,e*1.124,1.461,-.382,.044,1.05,.004),a(Mo,e*1.124,1.827,-.241,.05,.051,.491,.009,-.82),a(Ao,e*1.124,1.984,-.052,.076,.058,.131,.011);a(Ao,0,2.05,-.156,2.4,.119,.88,.029),a(Mo,0,2.055,.284,2.348,.076,.016,.007),a(Po,0,2.019,.29,2.314,.006,.009),a(Io,0,1.99,-.132,2.306,.014,.745,.006);for(let e=0;e<6;e++)a(No,0,1.98,-.45+e*.13,2.231,.009,.017);for(let e=0;e<28;e++)a(Mo,-.94+e*.068,1.944,-.467,.035,.021,.004,.002);a(Po,-.257,1.467,-.377,1.471,.856,.019,.009),a(Mo,-.257,1.467,-.417,1.476,.862,.096,.027),a(Io,-.257,1.467,-.367,1.449,.839,.022,.01),a(4578242,.404,1.062,-.353,.028,.004,.003),a(Mo,.813,1.259,-.4,.102,.34,.17,.02),o(No,.819,1.263,-.322,.044,.11,Ho),a(Ao,.824,1.267,-.232,.585,.392,.077,.018,-.18,-.18),a(Mo,.824,1.264,-.229,.592,.398,.063,.015,-.18,-.18),a(Mo,.808,1.746,-.442,.462,.156,.071,.014),a(Io,.808,1.746,-.405,.443,.14,.013,.005);for(let e of[-1,1])o(No,.808+e*.208,1.746,-.397,.005,.004,Ho);a(No,.811,1.575,-.457,.386,.076,.028,.006);for(let e=0;e<8;e++)a(e===6?Lo:Ao,.648+e*.046,1.575,-.438,.04,.056,.017,.003);for(let e of[-1,1])o(No,.824+e*.258,1.446,-.2+e*.046,.004,.006,Ho);a(Io,.782,.941,.083,.494,.033,.222,.014);for(let e=0;e<5;e++){let t=.002+e*.041;for(let n=0;n<13;n++)e===4&&n>=3&&n<=8||a(n===12&&e===2?Lo:e===0?No:Mo,.556+n*.0376,.961,t,.033,.012,.034,.003);e===4&&a(Mo,.763,.961,t,.218,.012,.034)}a(Ao,1.106,.947,.09,.132,.047,.214,.017),o(Po,1.106,.971,.112,.055,.012),o(Io,1.106,.978,.112,.047,.007),i(new g(.042,24,14),1593302,1.106,.979,.112);for(let e of[-1,1])a(No,1.106+e*.03,.976,.02,.05,.012,.04,.004);a(Ao,.852,.934,.401,.622,.021,.311,.008);for(let e=0;e<3;e++)for(let t=0;t<5;t++){let n=.587+t*.064,r=.32+e*.077;a(t===1&&e===0?Lo:Mo,n,.953,r,.057,.024,.061,.005),a(Fo,n,.966,r,.021,.002,.003),e===0&&a(Fo,n,.966,r,.003,.002,.021)}for(let e of[0,1]){let t=.936+e*.177;o(No,t,.953,.31,.041,.019),o(e?0xd92d25:39284,t,.968,.31,.031,.022)}o(Io,.98,.952,.453,.092,.023),o(0xffbd00,.98,.966,.453,.087,.023),o(Io,.98,.988,.453,.044,.036),o(0xdf271b,.98,1.026,.453,.059,.056),o(0xff4831,.98,1.042,.453,.061,.019),o(0xff4831,.98,1.056,.453,.053,.009),a(Io,-.263,.934,.518,1.526,.02,.126,.008);let s=1.502/t;for(let e=0;e<t;e++){let t=-.263+(e+.5)*s-.751;for(let e of[.488,.547])a(Mo,t,.947,e,s-.003,.01,.055,.003)}let[c,u]=Uo;for(let e of[-1,1]){a(Io,c+e*.035,.958,u,.006,.006,.077,.001),a(Io,c,.958,u+e*.035,.071,.006,.006,.001),a(Ao,c+e*.032,.99,u-.035,.009,.068,.01,.001),o(Po,c+e*.032,1.022,u-.035,.0057,.013,Ho);for(let t of[-1,1])o(jo,c+e*.032,1.022,u-.035+t*.004,.00584,7e-4,Ho),o(Fo,c+e*.032,1.022,u-.035+t*.0051,.00584,5e-4,Ho);o(Mo,c+e*.032,1.022,u-.028,.0041,.001,Ho),o(Po,c+e*.032,1.022,u-.027,.0025,.001,Ho);for(let t of[-1,1]){let n=u+.032*t;o(Io,c+e*.031,1.0221,n,.0029,4e-4),o(Po,c+e*.031,1.0224,n,.0024,35e-5),a(Ao,c+e*.031,1.02265,n,.0036,2e-4,6e-4,0,0,e*.6)}a(Mo,c+e*.032,1.019,u,.01,.006,.069,.002),a(Mo,c,1.019,u+e*.033,.073,.006,.011,.002)}i(new W(.029,.004,10,64),Ao,c,1.02,u,Ho),i(new W(.025,.001,8,64),Fo,c,1.022,u,Ho),i(new W(.0317,6e-4,6,64),Po,c,1.0228,u,Ho);for(let e=0;e<88;e++){let t=e*2*Math.PI/88;a(jo,c+.0301*Math.sin(t),1.0239,u+.0301*Math.cos(t),65e-5,47e-5,.0019,0,0,t)}for(let e=-5;e<=5;e++)a(Fo,c+e*.005,.9615,u+.035,8e-4,7e-4,e%5?.003:.005);let d=[new Ke({vertexColors:!0,metalness:.23,roughness:.39}),new Ke({vertexColors:!0,metalness:.71,roughness:.26}),new Ke({vertexColors:!0,metalness:.12,roughness:.16})],f=new rt;return e.add(f),n.forEach((t,n)=>{let r=new l(Oo(t),d[n]??d[0]);for(let e of t)e.dispose();r.name=`Prüftisch · `+[`Gehäuse`,`Metall`,`Taster`,`Messkopf`][n],r.castShadow=r.receiveShadow=!0,n===3?f.add(r):e.add(r)}),f}function Go(e,t,n,r,i,a,o,s,c=0,u=0,d=!1){let f=document.createElement(`canvas`);f.width=i,f.height=Math.round(i*r/n);let p=f.getContext(`2d`),m=new h(f);m.colorSpace=Ge,m.anisotropy=4;let g=new l(new L(n,r),new vt({map:m,toneMapped:!1,transparent:d,depthWrite:!d}));return g.name=t,g.rotation.set(c,u,0,`YXZ`),g.position.set(a,o,s),e.add(g),{g:p,map:m,rect:(e,t,n,r,i)=>{p.fillStyle=i,p.fillRect(e,t,n,r)},text:(e,t,n,r,i=Bo)=>{p.fillStyle=i,p.font=`600 `+r+`px "IBM Plex Sans", system-ui, sans-serif`,p.fillText(e,t,n)}}}function Ko(e,t){let{rect:n,text:r}=e;n(0,0,660,144,`#eef3f7`),n(18,99,624,23,`#4b5564`),n(20,120,622,6,`#262c33`),n(18,49,147,71,`#343e4c`),n(29,80,51,40,`#fefefe`),n(90,49,51,71,`#214881`),n(99,60,32,4,`#bfd3e8`),n(99,71,32,4,`#bfd3e8`),n(153,85,420,32,`#293543`),n(559,52,84,69,`#586573`),n(574,78,49,43,`#e9eef3`);for(let e=0;e<=5;e++){let i=182+e*60,a=t.model.inkUnits.findIndex(t=>t.number===6-e),o=a<0?`#97a4b2`:Ro[t.model.colors[a]];a===t.werk&&n(i-6,1,58,107,`#b9d8f9`),r(e===0?`L`:String(6-e),i+17,22,21),n(i+1,29,43,6,o),n(i,42,45,66,e===0?`#707e89`:`#151c26`),n(i+3,44,6,60,`#495565`)}n(157,109,393,11,`#aeb8c3`)}function qo(e,t,n){let{g:r,text:i,rect:a,map:o}=e,s=t.sim.state,c=s.running&&!t.pause;a(0,0,1024,576,`#eef2f6`),a(0,0,1024,57,`#132232`),[`#08beeb`,`#f1297c`,`#ffdf2d`].forEach((e,t)=>a(20,14+t*10,30,7,e)),i(`PrintSim`,61,38,27,zo),a(191,14,1.5,30,`#637486`),i(`Farbkontrolle`,215,38,25,`#e8f0f9`),r.textAlign=`right`,i((c?s.speed:0).toLocaleString(`de-CH`)+` Bogen/h`,1e3,38,24,zo),r.textAlign=`left`,r.save(),r.translate(282,65),r.scale(.7,.7),Ko(e,t),r.restore(),r.fillStyle=c?`#0d9378`:`#c27917`,r.beginPath(),r.arc(32,99,8,0,Math.PI*2),r.fill(),i(t.pause?`Pause`:c?`Maschinenlauf`:`Stillstand`,53,107,23),i(`Bogen `+s.sheetNo.toLocaleString(`de-CH`),25,141,21,`#36516b`),i(t.aktuell?`Prüfbogen`:`Vorlage`,801,100,20,`#36516b`),i(t.aktuell?`Nr. `+t.aktuell.nr:`Soll`,801,136,26);let l=[`Y`,`M`,`C`,`K`,`S`].filter(e=>t.model.colors.includes(e)),u=992/l.length;for(let e=0;e<2;e++){let r=170+e*180;a(0,r,1024,33,`#d4dfe9`),i(e?t.aktuell?`Schichtdicke · Prüfbogen `+t.aktuell.nr+`  ·  µm`:`Schichtdicke · Sollbogen  ·  µm`:`Farbzonenöffnung · aktuell  ·  %`,22,r+23,20),l.forEach((o,c)=>{let l=t.model.colors.indexOf(o),d=e?n[l]:s.units[l].opening,f=e?2*t.model.data.machine.inking.hRefUm:1,p=20+c*u,m=u-8,h=m/d.length;a(p,r+40,m,130,zo),l===t.werk&&a(p,r+40,m,31,`#d9ebfc`),a(p,r+40,m,4,Ro[o]);for(let e=0;e<5;e++)a(p,r+167-e*23,m,1.4,`#ced8e0`);let g=0;d.forEach((e,t)=>{let n=Math.min(92,Math.max(0,e*92/f));g+=e,a(p+t*h+.2,r+167-n,Math.max(1,h-1.4),n,Ro[o])});let _=g/d.length;i(`W`+{Y:5,M:4,C:3,K:2,S:1}[o]+` · `+o+`   `+(e?_.toFixed(2).replace(`.`,`,`)+` µm`:Math.round(_*100)+` %`),p+7,r+66,20)})}[`Auftrag`,`Werke`,`Feuchtung`,`Farbwerk`,`Farbzonen`,`Messen`,`Register`,`Waschen`].forEach((e,t)=>{a(t*128,534,126,42,t===5?`#d3e0ee`:Vo),r.textAlign=`center`,i(e,t*128+63,561,19,t===5?Bo:zo)}),r.textAlign=`left`,o.needsUpdate=!0}function Jo(e,t){let{g:n,text:r,rect:i,map:a}=e,o=t.sim.state;i(0,0,640,400,`#eef2f5`),i(0,0,640,46,`#dce4eb`),r(t.pause?`Pause`:o.running?`Maschinenlauf`:`Stillstand`,213,31,24),n.save(),n.translate(127,51),n.scale(.61,.61),Ko(e,t),n.restore();let s=[`Farbduktor`,`Hebertakt`,`Feuchtwerk`],c=[o.units.map(e=>100*e.fountain),Array.from(o.ductorStroke,e=>e*100),Array.from(o.dampSetting,e=>e*100)];for(let e=0;e<3;e++){let a=162+e*68;r(s[e],69,a+28,21),i(61,a+51,550,1,`#96a5af`);for(let o=0;o<5;o++){let s=t.model.inkUnits.findIndex(e=>e.number===5-o),l=228+o*74;i(l,a,60,39,`#a3b0bd`),i(l+2,a+2,56,35,zo),s>=0&&(i(l,a,60,4,Ro[t.model.colors[s]]),n.textAlign=`center`,r(String(Math.round(c[e][s])),l+30,a+28,21),n.textAlign=`left`)}}[`⌂`,`≡`,`+`,`−`,`↔`,`?`].forEach((e,t)=>{i(0,t*63,54,61,Vo),r(e,15,t*63+42,31,zo)}),a.needsUpdate=!0}function Yo(e,t,n,r,i){let[a,o]=Uo,{sheetW:s,sheetH:c}=t.model.layout,l=(.5+(a+.216)/r)*s,u=(.5-(o-.075)/i)*c,d=3.2,{g:f,map:p}=Go(e,`Fadenzähler`,.051,.051,256,a,1.022,o,-Ho,0,!0),m=Go(e,`Bogen unter der Lupe`,.046,.0059,384,a,1.02242,o+.0348,-Ho,0,!0);m.g.textAlign=`center`;let h;return e=>{let i=n.g,a=i.canvas.width/r;i.save(),i.translate(l/s*i.canvas.width,(1-u/c)*i.canvas.height),i.strokeStyle=`#111a2485`,i.shadowBlur=3,i.shadowColor=`#060c1ace`,i.shadowOffsetX=1.6,i.shadowOffsetY=2.2,i.lineWidth=.006*a,i.strokeRect(-.035*a,-.035*a,.07*a,.07*a),i.restore(),m.g.clearRect(0,0,384,50),m.text(t.aktuell?`PROBE  `+t.aktuell.nr:`S O L L`,192,36,34,`#eef5ff`),m.map.needsUpdate=!0;let o=t.umgebung,g=(t.model.sides&&t.sim.state.perfecting?.pass===`back`?h??=Et(t.model,o.display,o.colorPath):o.loupe).renderSheet(e,{xMm:l,yMm:u,pxPerMm:256/d,width:256,height:256});de(f.canvas,o.space,g),f.save(),f.globalCompositeOperation=`destination-in`,f.fillStyle=`#fff`,f.beginPath(),f.arc(128,128,127,0,2*Math.PI),f.fill(),f.globalCompositeOperation=`source-atop`;let _=f.createRadialGradient(128,128,0,128,128,128);_.addColorStop(0,`#b6dff70d`),_.addColorStop(.8,`#c6e6fd16`),_.addColorStop(1,`#0a213dd6`),f.fillStyle=_,f.fillRect(0,0,256,256),f.fillStyle=`#0d2034e6`,f.fillRect(69,199,118,25),f.fillStyle=`#ffffff`,f.fillRect(76,210,128/d,3),f.fillRect(76,206,2,11),f.fillRect(114,206,2,11),f.font=`600 16px "IBM Plex Sans", sans-serif`,f.fillText(`0,5 mm`,123,216),f.strokeStyle=`#ffffffa8`,f.lineCap=`round`,f.lineWidth=7,f.beginPath(),f.arc(128,128,111,3.55,4.53),f.stroke(),f.restore(),p.needsUpdate=!0}}function Xo(e){let t=Go(e,`Leiste am Lichtdach`,2.302,.061,2048,0,2.055,.294);t.rect(0,0,2048,56,`#263342`),t.rect(0,0,2048,1,`#708198`),[`#06bdea`,`#f1297c`,`#ffdf2d`].forEach((e,n)=>t.rect(32,10+n*12,41,9,e)),t.text(`PrintSim`,88,41,38,`#f3f8fa`),t.text(`F A R B K O N T R O L L E`,768,38,26,`#cfd9e7`),t.text(`76    /    5 + L`,1828,39,30,`#f3f8fa`);let n=Go(e,`Prüflicht`,2.213,.622,512,0,1.974,-.126,Ho);n.rect(0,0,512,144,`#f7fcff`);for(let e=1;e<5;e++)n.rect(0,e*29,512,2,`#becbd5`);let r=Go(e,`Tastatur`,.489,.205,1040,.7816,.968,.084,-Ho,0,!0),i=[`1 2 3 4 5 6 7 8 9 0 ' ^ ←`,`⇥ Q W E R T Z U I O P Ü ¨`,`⇪ A S D F G H J K L Ö Ä ↵`,`⇧ < Y X C V B N M , . - ⇧`,`Ctrl fn Alt       Alt ← ↓ →`];r.g.textAlign=`center`,i.forEach((e,t)=>e.split(` `).forEach((e,n)=>r.text(e,40+80*n,51+t*87,26,`#eceff5`)));let a=Go(e,`Tastenfeld`,.32,.23,512,.715,.968,.397,-Ho,0,!0);a.g.textAlign=`center`,[`▶`,`Ⅰ`,`Ⅱ`,`Ⅲ`,`Ⅳ`,`+`,`−`,`↔`,`↕`,`✓`,`◀`,`■`,`↻`,`∑`,`↗`].forEach((e,t)=>{let n=51+t%5*102.4,r=73+Math.floor(t/5)*116;a.rect(n-35,r-56,70,83,t===0?`#1454b5`:`#344758`),a.text(e,n,r,42,`#f8fbff`)});let o=Go(e,`Messkante`,1.441,.033,2048,-.263,.99,-.324,-Ho);o.rect(0,0,2048,48,`#cbd6dc`),o.g.textAlign=`center`;for(let e=-140;e<=140;e++){let t=1024+e*7.1;o.rect(t,0,e%10==0?2:1,e%10==0?21:e%2==0?14:9,`#132232`),e%10==0&&o.text(String(e*5),t,41,17,`#24374b`)}let s=Go(e,`Auflage`,1.467,.762,1536,-.263,.952,.025,-Ho),c=s.g.createLinearGradient(0,0,1536,0);[`#566a78`,`#a0afbc`,`#c6d2de`,`#bdcbd4`,`#92a4b0`,`#425767`].forEach((e,t)=>c.addColorStop([0,.035,.35,.65,.94,1][t],e)),s.g.fillStyle=c,s.g.fillRect(0,0,1536,800);for(let e of[58,1478]){s.rect(e,0,2,800,`#435563`);for(let t=0;t<=70;t++){let n=e<100?1:-1;s.rect(e,53+t*10,n*(t%10==0?34:t%5==0?21:12),1.5,`#293d4c`),t%10==0&&s.text(String(t*10),e+(e<100?39:-76),60+t*10,17,`#273c4f`)}}for(let e=0;e<7;e++)s.rect(321-e,104-e,990+2*e,699+2*e,`#14284009`)}function Zo(e,t){let{g:n,map:r,rect:i,text:a}=e,o=t.sim.state;i(0,0,640,191,`#090f16`);let s=o.running&&!t.pause,c=s?`#75f3d0`:`#ffd575`;n.textAlign=`right`,a((s?o.speed:0).toLocaleString(`de-CH`),408,138,126,c),a(`Bogen/h`,607,124,41,`#e1ecf6`),i(38,18,564,4,`#2d434f`),i(38,18,564*Math.min(1,s?o.speed/t.model.data.machine.speed.max:0),4,c),r.needsUpdate=!0}function Qo(e,t){let n=t.sim.state.units[0].opening.length,r=Wo(e,n);Xo(e);let i=Go(e,`Drehzahl`,.394,.116,640,.808,1.746,-.397),a=Go(e,`Kontrollmonitor`,1.394,.784,1536,-.257,1.467,-.354);a.g.scale(1.5,1.5);let o=Go(e,`Touchscreen`,.531,.3186,960,.816,1.275,-.19,-.18,-.18);o.g.scale(1.5,1.5);let{sheetW:s,sheetH:c}=t.model.layout,l=Math.min(.957,.668*s/c),u=Go(e,`Prüfbogen`,l,l*c/s,1024,-.216,.954,.075,-Ho),d=Yo(e,t,u,l,l*c/s),f=Go(e,`Farbzonen`,1.502,.119,1536,-.263,.953,.518,-Ho,0,!0),p=1536/n;f.g.textAlign=`center`;for(let e=0;e<n;e++){let t=e*p;for(let n=0;n<2;n++){let r=3+n*60;f.rect(t+4,r+2,p-8,50,`#15273c55`),f.rect(t+4,r+2,p-8,2,`#73859a`),f.rect(t+p/2-8,r+16,16,3,zo),n||f.rect(t+p/2-1.5,r+9,3,17,zo),f.text(String(e+1),t+p/2,r+46,17,`#e7f0f8`)}}let m=-1,h=-1/0,g=!matchMedia(`(prefers-reduced-motion: reduce)`).matches,_,v=-1/0,y=null;function b(){let e=performance.now();if(g&&_!==t.aktuell?.nr&&(_=t.aktuell?.nr,_!==void 0&&(v=e)),e-v<3200){let t=(e-v)/3200;r.position.x=.602*(1-Math.cos(Math.PI*2*t))}else r.position.x=0;if(t.version===m||e-h<200)return;h=e,m=t.version;let n=t.blatt(`bogen`)??t.blatt(`soll`);if(n){if(n!==y){y=n;let{width:e,height:r}=u.g.canvas,i=t.renderer.render(n,{xMm:0,yTopMm:c,width:e,height:r,pxPerMm:e/s},{dither:!1,overlay:!0});de(u.g.canvas,t.umgebung.space,i),u.map.needsUpdate=!0,d(n)}Zo(i,t),t.freierLauf&&!t.pruefung?(Xe(a.g,t),a.map.needsUpdate=!0):qo(a,t,n.zoneLayer),Jo(o,t)}}return b(),b}function $o(e){let t=new Ae,n=new Ce(1,1,{type:ut,minFilter:Qe,magFilter:Qe,depthTexture:new ve(1,1,_e),samples:Math.min(4,e.capabilities.maxSamples)}),r=new Ue,i=new se(-1,1,1,-1,0,2),a={bild:{value:n.texture},tiefe:{value:n.depthTexture},pixel:{value:new Ae},makro:{value:0},proj:{value:new Ae},bereich:{value:new Ae}},o=new Ce(1,1,{format:c,depthBuffer:!1,minFilter:Qe,magFilter:Qe}),s=new N({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 ort;
      void main(){ort=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      varying vec2 ort;
      uniform sampler2D bild,tiefe;
      uniform vec2 pixel,proj,bereich;
      vec3 raum(vec2 p){
        float d=texture2D(tiefe,p).r;
        float z=bereich.x*bereich.y/(bereich.y-d*(bereich.y-bereich.x));
        return vec3((p*2.-1.)*proj,-1.)*z;
      }
      vec3 richtung(vec3 a,vec3 b){return abs(a.z)<abs(b.z)?a:b;}
      float okklusion(vec3 p, vec2 uv0, float seed){
        vec2 u=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
        vec3 dx=richtung(raum(uv0+u)-p,p-raum(uv0-u));
        vec3 dy=richtung(raum(uv0+v)-p,p-raum(uv0-v));
        vec3 n=normalize(cross(dx,dy));
        float radius=clamp(-p.z*.065,.052,.59);
        vec2 faktor=.50*radius/(-p.z*proj);
        vec2 dir=vec2(cos(seed*6.283),sin(seed*6.283));
        float summe=0.;
        for(int i=0;i<14;i++){
          float r=(float(i)+.65)/14.;
          vec3 dif=raum(uv0+dir*faktor*(.025+r*r))-p;
          float dist=length(dif);
          float gewicht=1.-smoothstep(radius*.24,radius*1.6,dist);
          summe+=max(0.,dot(n,dif)/max(.0001,dist)-.06)*gewicht;
          dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
        }
        return clamp(1.-summe*.226,.21,1.);
      }
      void main(){
        vec2 uv0=(floor(ort/pixel)+.5)*pixel;
        vec3 p=raum(uv0);
        float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        float licht=-p.z<40.?okklusion(p,uv0,seed):1.;
        gl_FragColor=vec4(licht,licht,licht,1.);
      }
    `}),u=new N({uniforms:{...a,schatten:{value:o.texture}},depthTest:!1,depthWrite:!1,vertexShader:s.vertexShader,fragmentShader:`
      varying vec2 ort;
      uniform sampler2D bild,schatten,tiefe;
      uniform vec2 pixel,bereich;
      uniform float makro;
      // Fokus in Kamerakoordinaten. In der Nahaufnahme bleiben die
      // Kontaktlinien scharf, das Metall dahinter wird weich abgebildet.
      float unschaerfe(vec2 p){
        float z=texture2D(tiefe,p).r;
        float inverse=(bereich.y-z*(bereich.y-bereich.x))/(bereich.x*bereich.y);
        return clamp((abs(1.-makro*inverse)-.125)*10.,0.,6.);
      }
      vec3 linse(vec2 p, vec3 mitte){
        float r=unschaerfe(p);
        if(r<.45)return mitte;
        vec2 d=vec2(1.,0.);
        vec3 summe=mitte;
        float total=1.;
        for(int i=0;i<16;i++){
          vec2 pos=p+pixel*d*sqrt((float(i)+.3)/16.)*r;
          float w=smoothstep(0.,r*.6,unschaerfe(pos));
          summe+=texture2D(bild,pos).rgb*w;
          total+=w;
          d=mat2(-.737369,.67549,-.67549,-.737369)*d;
        }
        return summe/total;
      }
      void main(){
        float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        vec2 v=pixel*vec2(1.,-1.);
        float licht=(texture2D(schatten,ort).r*2.+
          texture2D(schatten,ort+v).r+texture2D(schatten,ort-v).r+
          texture2D(schatten,ort+pixel).r+texture2D(schatten,ort-pixel).r)/6.;
        vec3 rgb=texture2D(bild,ort).rgb;
        // Optische Streuung eng begrenzter Lichtspitzen.
        vec2 r=pixel*3.8;
        vec3 l=(texture2D(bild,ort+r).rgb+texture2D(bild,ort-r).rgb+
          texture2D(bild,ort+r*vec2(-1.,1.)).rgb+texture2D(bild,ort+r*vec2(-1.,1.)).rgb)*.25;
        if(makro>.0){
          float b=unschaerfe(ort);
          rgb=linse(ort,rgb)*vec3(1.035,1.,.967);
          licht=mix(licht,1.,.42*smoothstep(.0,3.,b));
        }
        rgb*=licht;
        rgb+=clamp(l-1.,0.,4.)*.014;
        rgb*=vec3(1.,1.005,1.018);
        vec2 d=(ort-.5)*1.65;
        rgb*=1.-smoothstep(.15,1.5,dot(d,d))*(makro>0.?.34:.19);
        gl_FragColor=vec4(rgb,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(seed-.5)*.014;
      }
    `}),d=new l(new L(2,2),s);d.frustumCulled=!1,r.add(d);let f=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);function p(c,l,p=0){if(e.getDrawingBufferSize(t),!f||t.x*t.y>48e5){e.render(c,l);return}n.setSize(t.x,t.y);let m=l.projectionMatrix.elements;a.makro.value=p,a.pixel.value.set(1/t.x,1/t.y),a.proj.value.set(1/m[0],1/m[5]),a.bereich.value.set(l.near,l.far),e.setRenderTarget(n),e.render(c,l),o.setSize(Math.ceil(t.x/2),Math.ceil(t.y/2)),d.material=s,e.setRenderTarget(o),e.render(r,i),d.material=u,e.setRenderTarget(null),e.render(r,i)}return{zeichnen:p,ende:()=>{n.dispose(),o.dispose(),s.dispose(),u.dispose(),d.geometry.dispose()}}}var es=new URL(`licht-CXwUFLPW.jpg`,import.meta.url).href;function ts(){let e=new Uint16Array(1179648),t=Math.PI,n=O.toHalfFloat;for(let r=0;r<384;r++)for(let i=0;i<768;i++){let a=((r+.5)/384-.5)*t,o=((i+.5)/768-.5)*2*t,s=Math.cos(o)*Math.cos(a),c=Math.sin(a),l=Math.sin(o)*Math.cos(a),u=3.8/Math.max(c,.001),d=s*u,f=l*u,p=(l>0?10.1:8.7)/Math.max(.001,Math.abs(l)),m=s*p,h=c*p,g=c>0?.174+.135*c:.067-.19*c,_=.08;c>0&&Math.abs(d)<14&&Math.abs(f)<10?(Math.abs(Math.sin(f*t/3.6))<.19&&Math.abs(Math.sin(d*t/4))>.19&&(g=9,_=.02),Math.abs(Math.sin(f*t/3.6))<.075&&Math.abs(Math.sin(d*t/4))>.25&&(g=28),Math.abs(Math.sin((d+1)*t/2))<.08&&(g*=.32)):Math.abs(m)<14&&h>-.3&&h<3.5?(g=(l>0?2.15:4.3)*(1-h*.066),_=.14,(Math.abs(Math.sin(m*t/1.5))<.11||Math.abs(h-1.55)<.08)&&(g=.09)):Math.abs(c)<.15&&(g*=.4),l>.43&&Math.abs(m)<14&&((Math.abs(h-3.8)<.1||Math.abs(h-4.1)<.08)&&(g=4.6),Math.abs(m-3.8)<.47&&h>-.1&&h<3.7&&(g=6),Math.abs(h+.97)<.15&&Math.abs(m)<9&&(g=.78)),c<0&&(g*=.53+.47*Math.min(1,-c*3.5),h>-1.4&&h<-.42&&Math.abs(Math.sin(1.26*m))>.1&&(g+=.24),h>-1.3&&h<.16&&Math.abs(m-2.9)<1.57&&(g*=.44));let v=4*(r*768+i);e[v]=n(g*(1-_)),e[v+1]=n(g),e[v+2]=n(g*(1+_)),e[v+3]=n(1)}let r=new v(e,768,384,pe,ut);return r.mapping=303,r.needsUpdate=!0,r}function ns(e){let t=ts(),n=new Image;e.environment=t;let r,i=!0;return n.onload=()=>{if(!i)return;let a=1024,o=document.createElement(`canvas`);o.width=a,o.height=512;let s=o.getContext(`2d`);if(!s)return;s.drawImage(n,0,0,a,512);let c=s.getImageData(0,0,a,512).data,l=new Uint16Array(a*512*4),u=Array.from({length:256},(e,t)=>new F().setRGB(t/255,t/255,t/255,Ge).r),d=O.toHalfFloat,f=d(1);for(let e=0;e<512;e++){let t=G.smoothstep(e/512,.47,.72);for(let n=0;n<a;n++){let r=4*((511-e)*a+n),i=4*(e*a+n),o=u[c[r]],s=u[c[r+1]],p=u[c[r+2]],m=.25*o+.63*s+.12*p,h=.55+m*.54+(.58+t*1.4)*m**3+(3.7+t*8)*m**15;l[i]=d(o*h*.99),l[i+1]=d(s*h),l[i+2]=d(p*h*1.06),l[i+3]=f}}r=new v(l,a,512,pe,ut),r.mapping=303,r.magFilter=Qe,r.minFilter=Qe,r.needsUpdate=!0,e.environment=r,t.dispose()},n.src=es,()=>{i=!1,n.onload=null,r?r.dispose():t.dispose()}}function rs(e,t,n){t.toneMapping=4,t.toneMappingExposure=1.12;let r=ns(e);e.environmentIntensity=.89;let i=new ge(0xfffaf3,1.77);i.position.set(4.75,8.2,-8.3),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-8,right:8,top:8,bottom:-7,near:.1,far:26}),i.shadow.normalBias=.009,i.shadow.bias=-13e-5,i.shadow.radius=3;let a=new ge(0xe1eeff,.82);a.position.set(-3,6,4);let o=new ge(0xfff1e1,.45);o.position.set(-9,1,3),e.add(i,a,o,new De(0xe0ebff,0xb1a698,.18));let s=new ee(0xfff6e9,.34,1.85,1.13,.62,1.35);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=.045,s.shadow.camera.far=1.8,s.shadow.bias=-32e-5,s.shadow.normalBias=6e-4,s.shadow.radius=2.3,e.add(s,s.target);let c=new T,l=new Ce(512,256,{minFilter:Fe,generateMipmaps:!0}),u=new le,d=new le,f=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);n.material.onBeforeCompile=e=>{e.uniforms.reflex={value:l.texture},e.uniforms.projektion={value:u},e.vertexShader=`uniform mat4 projektion; varying vec4 gespiegelt;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
 gespiegelt = projektion * modelMatrix * vec4(position,1.);`),e.fragmentShader=`uniform sampler2D reflex; varying vec4 gespiegelt;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec2 uvBoden=gespiegelt.xy/gespiegelt.w;
      // Oberflächennormale in Hallenkoordinaten, damit das Spiegelbild
      // auch bei einem Schwenk in der Kontaktlinie verankert bleibt.
      vec2 stoerung=(normal*mat3(viewMatrix)).xz;
      float schlierig=clamp(dot(stoerung,stoerung)*120.,0.,1.);
      vec3 refl=textureLod(reflex,uvBoden+stoerung*.15,1.3+schlierig).rgb;
      float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      outgoingLight=mix(outgoingLight,min(refl,vec3(1.26)),.125+.31*fres);
      #include <opaque_fragment>`)};let p=-1e3,m=new K;function h(r,i){let a=r.position.y<2.45&&Math.abs(r.position.x)>3.75&&Math.abs(r.position.x)<8&&Math.abs(r.position.z)<2.8;if(s.intensity=a?.66:0,s.shadow.autoUpdate=a,a){let e=r.position.x>0;s.position.set(e?5.962:-5.86,1.437,-.505),s.target.position.set(e?5.53:-5.31,1.254,.162)}if(a&&r.position.y<1.52&&Math.abs(r.position.z)<.61&&i-p<900||i-p<70||d.equals(r.matrixWorld)&&i-p<900)return;p=i,d.copy(r.matrixWorld),c.copy(r),c.position.y*=-1,r.getWorldDirection(m),m.y*=-1,c.up.set(0,-1,0),c.lookAt(m.add(c.position)),c.updateMatrixWorld(),u.copy(f).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse),n.visible=!1;let o=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setRenderTarget(l),t.render(e,c),t.setRenderTarget(null),t.shadowMap.enabled=o,n.visible=!0}return{reflektieren:h,ende:()=>{l.dispose(),r()}}}var is=new URL(`fenster-CtsB-RYG.jpg`,import.meta.url).href;function as(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new h(r);return i.colorSpace=Ge,i.anisotropy=4,i}function os(e,t=[]){e.background=new F(0xd9e7f1),e.fog=new ct(0xb0bec8,.007);let n=as(1024,1024,e=>{e.fillStyle=`#555b60`,e.fillRect(0,0,1024,1024);let t=71,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<140;t++){let r=n()*1024,i=n()*1024,a=20+n()*160,o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,t%2?`#bec7cd14`:`#14213012`),o.addColorStop(1,t%2?`#bec7cd00`:`#14213000`),e.fillStyle=o,e.fillRect(r-a,i-a,2*a,2*a)}for(let t=0;t<46080;t++)e.fillStyle=n()>.47?`#0a172020`:`#d7efff22`,e.fillRect(n()*1024,n()*1024,2,2);for(let t=0;t<165;t++){let r=100+824*n(),i=100+824*n(),a=6*n();e.beginPath(),e.moveTo(r,i),e.lineTo(r+36*n()*Math.cos(a),i+36*n()*Math.sin(a)),e.lineWidth=1,e.strokeStyle=t%3?`#12293725`:`#ffffff33`,e.stroke()}for(let t=0;t<7;t++){e.save(),e.translate(180+664*n(),180+664*n()),e.rotate(6*n());for(let t=0;t<27;t++)e.beginPath(),e.arc(0,-211,196+n()*12,1.16+n()*.26,1.43+n()*.27),e.lineWidth=.8,e.strokeStyle=`#11293713`,e.stroke();e.restore()}for(let t=0;t<1024;t+=512)e.fillStyle=`#37465577`,e.fillRect(t,0,1,1024),e.fillRect(0,t,1024,1),e.fillStyle=`#ffffff3b`,e.fillRect(t+1,0,1,1024),e.fillRect(0,t+1,1024,1)});n.wrapS=n.wrapT=B,n.repeat.set(5,5);let r=new l(new L(32,32),new Ke({map:n,roughness:.42,bumpMap:n,bumpScale:.0035}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r);let i=[],a=[];function s(e,t,n,r,o,s,c,l=0){i.push(new le().makeRotationZ(l).scale(new K(r,o,s)).setPosition(e,t,n)),a.push(new F(c))}let c=as(512,512,e=>{e.shadowBlur=64,e.shadowColor=`#001724`,e.fillStyle=`#001724`,e.shadowOffsetX=600,e.fillRect(-536,64,384,384)}),u=[],f=[];function p(e,t,n,r,i=.42){u.push(new le().makeRotationX(-Math.PI/2).scale(new K(n*1.35,r*1.35,1)).setPosition(e,.004,t)),f.push(new F(i,i,i))}p(0,0,12.2,2.02,.9),p(0,0,13.7,3.4,.37),p(-10.02,0,1.8,2.85,.35),p(-10.02,0,1.28,2.45),p(0,-7.7,11,1.2),p(0,1.22,7.5,.53,.52),p(0,-1.27,8.4,.91,.5);for(let e of[-1,1])p(3.95*e,1.27,.88,.61,.55),p(0,e<0?-8.22:12.28,27,1.1,.59);let m=3687760,h=0xd8dedf,g=0xdaa336,_=new o().load(is);_.colorSpace=Ge,_.anisotropy=8;let v=new vt({map:_});v.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      float scheibe=smoothstep(.268,.286,vMapUv.y)*(1.-smoothstep(.86,.91,vMapUv.y));
      vec3 tageslicht=vec3(1.24,1.35,1.51)*(1.05+1.49*smoothstep(.048,.94,diffuseColor.g));
      diffuseColor.rgb*=mix(vec3(.86,.91,.96),tageslicht,scheibe);
    `)};let y=new L(14,6.8);for(let t of[-9,13]){let n=t<0?1:-1;s(0,3.5,t,31,7,.2,h);for(let r of[-7,7]){let i=new l(y,v);i.position.set(r,3.4,t+.115*n),i.rotation.y=t<0?0:Math.PI,e.add(i)}for(let e=-14;e<=14;e+=3.5)s(e,3.3,t+.24*n,.185,6.6,.248,7107710),s(e,3.3,t+.37*n,.261,6.6,.038,9805478),s(e,.265,t+.265*n,.295,.53,.31,3555404),s(e,6.04,t+.23*n,.254,.52,.72,5462626);s(0,1.841,t+.142*n,28,.061,.152,6318192),s(0,1.872,t+.137*n,28,.015,.16,h)}for(let e of[-14,14]){s(e,3.5,2,.2,7,22,0xc8d1d6),s(e*.99,1,2,.1,2,22,7111051);for(let t=-8;t<13;t+=4)s(e*.98,3.3,t,.23,6.6,.28,0xa8b4bc);s(e*.98,2,0,.12,4,4.1,m);for(let t=0;t<25;t++)s(e*.97,.09+t*.155,0,.09,.146,3.92,7635596);for(let t of[-1.9,1.9])s(e*.96,1.92,t,.12,3.84,.105,4411485);for(let t=-2;t<=2;t++)s(e*.966,1.62,t*.71,.066,.3,.545,2505029);for(let t=-8;t<=12;t+=.48)s(e*.989,4.18,t,.14,4.36,.016,8950164);for(let t of[-4.12,4.12])s(e*.973,1.32,t,.14,2.64,1.39,m),s(e*.967,1.29,t,.05,2.53,1.26,7635597),s(e*.962,1.61,t,.03,.81,.72,1386550),s(e*.961,1.1,t-.42,.05,.034,.23,0xd7d7cb),s(e*.966,2.86,t,.08,.2,.44,1410914),s(e*.962,2.86,t,.03,.06,.18,0xeaffed)}s(0,6.75,2,31,.2,22,6648698);for(let e=0;e<72;e++)s(0,6.61,12-e*.29,28,.12,.08,4675169);let b=new vt({color:new F(6,6.6,7.35)}),x=new He(3.29,.04,.092),S=new Ye(x,b,84),C=0;e.add(S);for(let e=-8;e<=12;e+=4){for(let t of[5.7,6.44])s(0,t,e,28,.1,.14,6846851);for(let t=-13;t<=13;t++)s(t,6.07,e,1.22,.061,.08,8557728,t%2?.63:-.63);for(let t=-12;t<=12;t+=4){s(t,5.48,e,3.36,.12,.44,6913419);for(let n of[-.129,.129])S.setMatrixAt(C++,new le().makeTranslation(t,5.411,e+n)),s(t+n*9,5.61,e,.02,.25,.02,3686986)}}for(let e of[-3.1,4.9]){s(0,5.1,e,28,.37,.48,8952230);for(let t=0;t<4;t++)s(0,5.28+t*.092,e+.57,28,.044,.075,t===0?0xb74e33:5398897);for(let t=-13;t<=13;t+=1.55)s(t,5.1,e,.05,.4,.52,5926525)}for(let e=-5;e<=5;e++){s(e,1.12,-7.7,.992,2.24,.94,4938085),s(e,1.14,-7.2,.977,2.11,.07,0x99a7b3),s(e+.38,1.13,-7.132,.045,.25,.075,m);for(let t=0;t<12;t++)s(e,1.76+.024*t,-7.153,.68,.013,.012,3950931);s(e-.33,1.45,-7.156,.105,.07,.014,g),s(e-.33,1.45,-7.14,.02,.036,.011,m);for(let t=0;t<3;t++)s(e+.31-t*.08,1.48,-7.155,.043,.044,.026,[1214070,2372411,9191223][t]);for(let t=0;t<8;t++)s(e,.22+.022*t,-7.153,.65,.011,.01,m);s(e,.069,-7.12,.993,.129,.08,2372416),s(e,2.27,-7.52,.99,.064,.752,4410707),s(e,1.1,-8.19,.965,2.05,.08,0xaab4bd)}for(let e of[-6.75,6.75])s(e,.008,0,.065,.006,5.25,g);for(let e of[-2.6,2.6])s(0,.008,e,13.5,.006,.065,g);for(let e of[-7.8,7.8])for(let t of[-3,6]){s(e,.45,t,.13,.9,.13,g);for(let n of[.23,.6])s(e,n,t,.14,.13,.14,m)}function w(e,t,n,r=0){r||(p(e,t,1.28,1.05,.84),p(e,t,1.7,1.42,.29));for(let n of[-.5,0,.5])s(e+n,r+.064,t,.15,.128,.93,0xad7848);s(e,r+.142,t,1.2,.046,.95,0xd0a373);for(let i=0;i<10;i++)s(e,r+.166+n*(i+.5)/10,t,1.134,n/10-.003,.876,0xf8f4e6);s(e,r+.16+.66*n,t+.44,.26,.15,.006,0xcad6dd),s(e,r+.19+.66*n,t+.445,.18,.04,.008,m),s(e,r+.17+n,t,1.15,.017,.88,0xae9471);for(let i of[-.43,.43])s(e+i,r+.17+n/2,t,.018,n+.03,.895,4675932),s(e+i,r+.187+n,t,.02,.009,.896,4681833);for(let i=0;i<13;i++)s(e-.106+i*.008,r+.147+.66*n,t+.445,.004,.031,.005,m)}function T(n,r,o,s=!1){let c=i.length,l=u.length;w(n,r,o),s&&w(n,r,.44,1.06);let f=i.splice(c),p=a.splice(c),m=new Ye(new He,new d,f.length);f.forEach((e,t)=>{m.setMatrixAt(t,e),m.setColorAt(t,p[t])}),m.userData.ort=`anleger`,m.userData.palette=`lager`,m.userData.fach=t.length,m.userData.schatten=l,t.push(m),e.add(m)}for(let e=0;e<3;e++)T(9,2+e*1.55,1.04);for(let e=0;e<5;e++)T(7+e*1.38,-5,.88,e!==2),w(-11+e*1.4,8,.78);for(let e=0;e<3;e++)w(-10,-6.5+e*1.5,.74);for(let e=0;e<6;e++){s(6.19+1.4*e,1.86,-6.35,.115,3.72,.12,4214617);for(let t of[.18,1.35,2.53,3.66])s(6.9+1.4*e,t,-6.37,1.4,.11,.14,0x9b6230)}for(let t of[-13.46,13.46]){let n=as(768,160,e=>{e.fillStyle=`#293742`,e.fillRect(0,0,768,160),e.fillStyle=`#f1f6f7`,e.font=`bold 83px Arial`,e.fillText(t>0?`PAPIER   01`:`VERSAND   02`,78,110)}),r=new l(new L(3.72,.78),new vt({map:n}));r.position.set(t,4.48,0),r.rotation.y=t>0?-Math.PI/2:Math.PI/2,e.add(r)}let E=new Ye(new He,new d,i.length);i.forEach((e,t)=>{E.setMatrixAt(t,e),E.setColorAt(t,a[t])}),e.add(E);let D=new vt({map:c,transparent:!0,depthWrite:!1});D.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.a *= vColor.r;`)};let O=new Ye(new L,D,u.length);u.forEach((e,t)=>{O.setMatrixAt(t,e),O.setColorAt(t,f[t])});for(let e of t){let t=e.userData.schatten;e.userData.belegen=n=>{if(e.visible!==n){e.visible=n;for(let e=t;e<t+2;e++)O.setColorAt(e,n?f[e]:new F(0));O.instanceColor.needsUpdate=!0}}}return e.add(O),r}function ss(e,t,n,r){let i=ze[e];if(t===`Walzen`)return[[i-.023,1.58,3.4],[i+.15,1.62,.65]];if(t===`Bogenweg`)return e===`halle`?[[.15,3.55,10.5],[.15,1.11,.08]]:e===`anleger`?[[4.46,2.08,3.19],[4.64,1.16,0]]:e===`auslage`?[[-4.47,2.02,3.19],[-4.52,1.12,0]]:[[i-.55,1.98,3.12],[i-.26,1.09,0]];if(e===`halle`)return t===`Panorama`?[[6.95,4.11,11.94],[-.33,1.21,.24]]:t===`Rückseite`?[[3.12,3.76,-6.87],[.82,1.18,-.49]]:t===`Galerie`?[[-3.75,4.42,-1.31],[.21,2.1,0]]:[[-8.25,3.64,11.58],[-2.83,1.15,.5]];if(e===`leitstand`&&t===`WallScreen`)return[[i+1.49,1.467,.257],[i-.354,1.467,.257]];if(e===`leitstand`)return t===`Umdrehen`?[[-7.54,1.74,0],[-5.41,1.21,0]]:[[-7.54,1.74,0],[i,1.32,0]];if(t===`Dosen`)return[[i+.38,3.53,-1.72],[i,2.22,-.25]];if(t===`Rückseite`)return[[i+.72,2.3,-4.7],[i,1.35,-.5]];if(e===`anleger`||e===`auslage`){let a=e===`anleger`?1:-1;if(t===`Papierlager`)return[[5.33,1.76,3.42],[9,.65,3.55]];if(t===`Stapeltisch`)return[[a*8.18,1.06,.71],[i,.9,0]];if(t===`Pult`)return[[a===1?5.85:-4.57,1.62,2.25],[a===1?5.85:-4.57,1.54,.99]];let o=4.954+n,s=-5.685+n;return t===`Nah`?a===1?[[6.55,1.405,-.083],[o-.042,1.307,0]]:[[-6.54,1.426,.129],[-5.47,1.29,0]]:t===`Detail`?a===1?[[o+.468,1.301,.264*r],[o-.093,1.303,.115*r]]:[[s-.29,1.333,.604*r],[s+.077,1.327,.431*r]]:t===`Galerie`?[[a*4.01,3.35,-.92],[a*4.6,1.35,0]]:[[a*8.04,1.86,3.46],[i*.968,1.16,0]]}return t===`Galerie`?[[i-.59,3.99,-1.21],[i,2.3,.04]]:t===`Nah`?[[i-.14,1.58,2.54],[i,1.36,.76]]:[[i-.39,1.63,4.46],[i,1.34,.55]]}function cs(e,n,r,i,a,o,s=()=>null,c=()=>null,u=()=>null,d=()=>void 0,f,p){let m=new ji({canvas:e,antialias:!0,alpha:!1});m.setPixelRatio(Math.min(window.devicePixelRatio,1.6)),m.shadowMap.enabled=!0,m.shadowMap.type=1;let g=new Ue,_=new T(42,1,.065,55),v=$o(m),y=[],b=rs(g,m,os(g,y)),{an:x,aus:S}=t(n),C=new rt,E=new rt;g.add(C,E),E.userData.ort=`leitstand`,E.position.set(ze.leitstand,0,0),E.rotation.y=Math.PI/2;let D=document.createElement(`canvas`),{sheetW:O,sheetH:k}=n.model.layout,A=qi(O,k);D.width=448,D.height=Math.round(D.width*k/O);let j=[1,2,3,0].map(()=>{let e=document.createElement(`canvas`);e.width=D.width,e.height=D.height;let t=new h(e);return t.colorSpace=Ge,t.anisotropy=8,t}),M=new h(D);M.colorSpace=Ge,M.anisotropy=8,M.center.set(.5,.5),M.rotation=Math.PI/2;let N=-1,te=-1/0,ne=!1,re=!1,ie=Do(C,M,j,n.model.colors.includes(`S`),n.model.layout.sheetW,n.model.layout.sheetH),ae=Qo(E,n),oe=e.parentElement.querySelector(`[data-treppe]`),se=Array.from(e.parentElement.querySelectorAll(`[data-tinte]`)),ce=Array.from(e.parentElement.querySelectorAll(`[data-pin]`)),F=new K,L=new K,R=new K,le=new w,ue=matchMedia(`(prefers-reduced-motion: reduce)`).matches,B=``,fe=!1,V=1,H=1,pe=null,U=!1,W=new ResizeObserver(()=>{V=Math.max(e.clientWidth,1),H=Math.max(e.clientHeight,1),_.aspect=V/H,m.setSize(V,H,!1),B=``});W.observe(e);let me=Array.from(e.parentElement.querySelectorAll(`[data-gehen]`));for(let e of me)e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),i.druecken(e.dataset.gehen,!0)},e.onpointerup=e.onpointercancel=()=>i.druecken(e.dataset.gehen,!1);let he=new z;function _e(t){let i=e.getBoundingClientRect();he.setFromCamera(new Ae((t.clientX-i.left)*2/V-1,1-(t.clientY-i.top)*2/H),_);let o=[C];E.visible&&o.push(E),n.saal===r&&x.aktiv&&o.push(...y);let s=he.intersectObjects(o,!0).find(e=>{for(let t=e.object;t;t=t.parent)if(!t.visible)return!1;return!0}),c=s?.object??null,l=!1;for(;c&&!c.userData.ort;)c.name.startsWith(`Schutz `)&&(l=!0),c=c.parent;if(!c||!s)return;let u=c.userData.ort,d=c.worldToLocal(s.point.clone()),f=u===`leitstand`,p=u===`anleger`||u===`auslage`,m=(e,t,n,r)=>Math.hypot(d.x-e,d.y-t,d.z-n)<r,h=f?m(.98,1.026,.453,.095):p?m(u===`anleger`?.775:.105,1.75,1.003,.068):m(-.436,1.708,.976,.063),g=f?m(.936,.968,.31,.048):!p&&m(-.436,1.262,.968,.033),v=f?m(1.113,.968,.31,.048):!p&&m(-.436,1.194,.968,.033),b=u.startsWith(`W`)&&(u!==`W1`||n.model.colors.includes(`S`))&&(m(Number(u[1])%2==0?.247:-.266,2.47,-.796,.148)||(a()===`Dosen`||a()===`Galerie`)&&Math.abs(d.x)<.28&&d.y>2.27&&Math.abs(d.z)<.65),S=f&&s.object.name===`Kontrollmonitor`||p&&Math.abs(d.x-(u===`anleger`?.9:.23))<.174&&Math.abs(d.y-1.54)<.104&&Math.abs(d.z-.988)<.017,w=s.instanceId!==void 0&&r.offen.includes(u)&&n.model.unitIds.includes(u)?s.object.userData.walzen?.[s.instanceId]:void 0;return{n:u,stufen:u===`W1`&&(d.x>-.59&&d.x<1.73&&d.y<1.97&&d.z<-1.01&&d.z>-1.8||d.x>.28&&d.x<.93&&d.y<1.36&&d.z>1.03&&d.z<1.52),schutz:l,not:h,start:g,stopp:v,dose:b,terminal:S,walze:w,palette:s.object.userData.palette,fach:s.object.userData.fach}}e.onpointerdown=t=>{pe=t,U=!1,e.setPointerCapture(t.pointerId)},e.onpointermove=t=>{if(!pe){e.style.cursor=_e(t)?`pointer`:`grab`;return}let n=t.clientX-pe.clientX,r=t.clientY-pe.clientY;!U&&Math.hypot(n,r)<5||(U=!0,pe=t,e.style.cursor=`grabbing`,a()===`Gehen`||a()===`Galerie`?i.drehen(n,r):(le.theta-=n*.005,le.phi=G.clamp(le.phi-r*.005,.24,1.68)))},e.onpointerup=t=>{if(pe&&!U&&s()===null&&u()===null){let e=_e(t);e&&(e.stufen&&p?p():n.saal===r?e.walze?o(e.n,!1,!1,e.walze):e.not?(r.halt(n),r.nothalt=e.n,n.melde()):e.stopp?r.halt(n):e.start?n.startDruecken():e.palette&&f&&x.aktiv?f(e.palette,e.fach):e.n===r.ort&&e.schutz&&!n.laeuft&&!n.anlaufwarnung?r.schutz(n):o(e.n,e.dose,e.terminal):o(e.n))}pe=null,e.style.cursor=`grab`},e.onpointercancel=()=>{pe=null},e.onwheel=e=>{e.preventDefault(),le.radius=G.clamp(le.radius*Math.exp(e.deltaY*.001),a()===`Detail`?.2:r.ort===`halle`?2:.56,14)};let ve=0,ye=0,be=0,xe=new K,Se=new K;function Ce(t){let o=n.sim.state,l=Math.min((t-ye)/1e3,.12),f=ft(n),p=qe(n).wert/100,m=u(),h=d(),C=h!==void 0&&m!==null,w=m!==null,T=s(),ee=T===null?null:_a(T,f.blasrohr/100,n.model.layout.sheetH,p,f.ablage/100),I=C?`AnlageSIS`:ee?`lehrfahrt`:r.ort+a();if(B!==I){fe=!!B&&(C||I.endsWith(`Papierlager`)||B.endsWith(`Papierlager`)||I.endsWith(`Stapeltisch`)||B.endsWith(`Stapeltisch`)||B===`AnlageSIS`||B.endsWith(`Detail`)||I.endsWith(`Detail`)||B.endsWith(`Gehen`)||I.endsWith(`Gehen`)||B.endsWith(`Rückseite`)||I.endsWith(`Rückseite`)||B.startsWith(`leitstand`)||I.startsWith(`leitstand`)||B.endsWith(`Galerie`)||I.endsWith(`Galerie`)||B.endsWith(`Dosen`)||I.endsWith(`Dosen`));let[e,t]=C?[[4.19,1.31,1.68],[3.86,1.1,.28]]:ee?[[.39,2.25,3.13],[0,1.11,0]]:ss(r.ort,a(),A.bogen,A.quer);F.set(...t),le.setFromVector3(L.set(...e).sub(F));let n=I===`anlegerNah`||I===`auslageNah`,i=I.endsWith(`Galerie`)?29:I===`leitstandWallScreen`?16:C?14:n?13.4:I===`anlegerDetail`?14.6:I===`auslageDetail`?14.9:I===`hallePanorama`?17:I===`leitstandUmdrehen`?27:21,o=I===`leitstandWallScreen`?1.65:I.endsWith(`Papierlager`)?1.73:C?1.55:n?1.81:I.endsWith(`Detail`)?1.48:I===`leitstandUmdrehen`?2.08:I===`leitstandSeite`?1.9:I===`halleBogenweg`?1.78:I===`halleRückseite`?2.52:I===`halleSeite`?1.82:I===`hallePanorama`?2.05:1.19;_.near=C||I.endsWith(`Detail`)?.016:.065,_.fov=Math.min(90,2*Math.atan(Math.tan(i*Math.PI/180)*Math.max(1,o/_.aspect))*180/Math.PI),_.updateProjectionMatrix(),B=I}let z=T===null?0:G.smoothstep(T,.48,.99)*(1-G.smoothstep(T,1.61,2.34)),pe=ee&&z>0?pa(ee.phase):null;if(ee&&(F.set(ee.x,1.07+.3*(ee.h-1.07),0),pe&&(F.x+=(pe.x-ee.x)*.79*z,F.y+=(pe.y-F.y)*.76*z,F.z=.26*z)),C){let e=G.smoothstep(m,.25,.92);F.set(3.57+.58*(1-G.smoothstep(m,0,.24))-.395*e,1.1-.09*e+.125*G.smoothstep(m,.63,.96),.28)}if(L.setFromSpherical(le).multiplyScalar(1-.52*z).add(F),z&&T!==null){let e=G.smoothstep(T,1.06,1.25)*(1-G.smoothstep(T,1.39,1.67));L.y-=(.075+.143*e)*z*le.radius,L.x-=.081*G.smoothstep(T,1.12,1.55)*z*le.radius}if(C){let e=G.smoothstep(m,.28,.54)*(1-G.smoothstep(m,.68,.96));L.y-=e*.31*le.radius,L.x-=G.smoothstep(m,.44,.82)*.2*le.radius}L.x=G.clamp(L.x,-12.8,12.8),L.y=G.clamp(L.y,.36,5.23),L.z=G.clamp(L.z,-6.98,12.2),i.schritt(l,L,F);let U=ye&&!ue&&!fe&&(!ee||Math.abs(xe.x-L.x)<1.3)?1-Math.exp(-(a()===`Gehen`?14:7.4)*l):1;fe=!1,xe.lerp(L,U),Se.lerp(F,U),_.position.copy(xe),_.lookAt(Se),_.updateMatrixWorld();let W=a()===`Film`?c():null;if(W){let[e,t]=Dt[W.name],n=W.wert/100,r=.53*n+.47*n*n*(3-2*n),i=n=>e[n]+r*(t[n]-e[n]);_.position.set(i(0),i(1),i(2)),_.lookAt(i(3),i(4),i(5)),_.fov=2*Math.atan(Math.tan(i(6)*Math.PI/360)*Math.max(1,1.47/_.aspect))*180/Math.PI,_.updateProjectionMatrix(),_.updateMatrixWorld()}let me=C||a()===`Bogenweg`||W?.name===`Greifer`||W?.name===`Auslauf`;E.visible=W?W.name!==`Stapel`&&!me:!me&&!(xe.distanceTo(E.position)<2.95&&r.ort!==`leitstand`&&a()!==`Gehen`);let he=!w&&o.running&&!n.pause&&!n.hilfeOffen&&!n.handbuchOffen;he&&(be+=l*Math.min(me?.85:1/0,o.speed/3600)*Math.min(1,n.zeitraffer));let ge=o.parts.machine,_e=ge.feeder?.pileLevel??x.max,we=ge.delivery?.pileSheets??0;for(let e of y)e.userData.belegen(e.userData.fach!==r.belegtePalette);let Ee=P(_e,we,x.max,S.max),De=r.ort===`auslage`||W?.name===`Stapel`||W?.name===`Auslauf`,Oe=De!==re;if(Oe&&(re=De,D.width=De?1024:448,D.height=Math.round(D.width*k/O),M.dispose()),Oe||me&&!ne||ee&&o.sheetNo!==N||o.sheetNo!==N&&t-te>950&&(me||N<0||r.ort===`auslage`||r.ort===`halle`)){N=o.sheetNo,te=t;let e=n.renderer.prepare(n.sim.snapshot),i=(t,r)=>{let{width:i,height:a}=t.image,o={xMm:0,yTopMm:k,width:i,height:a,pxPerMm:i/O},s=n.renderer.render(e,o,{dither:!1,overlay:!0,inkMask:r});de(t.image,n.umgebung.space,s),t.needsUpdate=!0};(me||r.offen.length||!ne&&j[0].version===1)&&j.forEach((e,t)=>i(e,_t(n,t===3?0:t+1))),i(M)}ne=me;let{heben:ke,trennen:Ae}=Te(n),je=C?ha(m):m===null?be:ga(r.ort===`anleger`,m,p,f.ablage/100,f.blasrohr/100);if(ie({sis:h,bogen:o.sheetNo,alarm:r.stau||!!r.nothalt,heben:ke,trennen:Ae,walzen:a()===`Walzen`?r.ort:void 0,greifer:p,ablage:f.ablage/100,rollen:f.rollen,sauger:f.sauger,laengs:r.laengs,drehung:r.drehung,phase:ee?.phase??je,einzel:!!ee||w,taktansicht:w&&!C,bogenweg:me,tempo:o.speed,trennluft:(ge.feeder?.separationAir??50)/100,links:f.links,rechts:f.rechts,laenge:f.laenge,stosser:f.stosser,bremse:f.saugbremse/100,zeit:t/1e3,laeuft:he,anleger:!n.anlegerAus&&(ge.feeder?.pileLevel??1)>0,hinten:_e/x.max,hub:Ee,sprung:ue,vorne:we/S.max,schief:r.schief,versatz:r.versatz,offen:r.offen,walzenwagen:r.walzenwagen,stolpern:r.stau&&r.stauOrt===`auslage`,luft:f.blasrohr/100}),a()===`Walzen`){let t=e.parentElement?.querySelectorAll(`[data-walzenpunkt]`);for(let e of t??[]){R.set(ze[r.ort]+Number(e.dataset.x),Number(e.dataset.y),.724).project(_);let t=Number(e.dataset.d)*.00133*H/(2*Math.tan(_.fov*Math.PI/360)*le.radius);e.hidden=R.z>1||R.z<0||Math.abs(R.x)>1||Math.abs(R.y)>1,e.style.width=e.style.height=Math.max(20,t+4)+`px`,e.style.left=(R.x+1)*V/2+`px`,e.style.top=(1-R.y)*H/2+`px`}}if(ee){let t=e.parentElement?.querySelector(`[data-bogenpunkt]`);if(t){if(R.set(ee.x,ee.h,A.quer*.5),pe){let e=pa(ee.phase,A.bogen*.45*(1-z));R.set(e.x,e.y,A.quer*.5)}R.project(_),t.style.left=(R.x+1)*V/2+`px`,t.style.top=(1-R.y)*H/2+`px`}}if(C){let t=e.parentElement?.querySelector(`[data-kante]`);if(t){let e=pa(je);R.set(e.x,e.y,A.quer*.5).project(_),t.hidden=R.z>1||R.z<0||Math.abs(R.x)>.9||Math.abs(R.y)>.9,t.style.left=(R.x+1)*V/2+`px`,t.style.top=(1-R.y)*H/2+`px`}}if(E.visible&&ae(),oe){let e=xe.z>1.5;R.set(ze.W1+(e?.58:1.14),e?1.29:1.57,e?1.46:-1.74).project(_),oe.hidden=!!W||me||!e&&xe.z>-2&&(xe.z>-1.29||xe.x<4.9)||a()!==`Rückseite`&&a()!==`Gehen`&&a()!==`Seite`&&a()!==`Panorama`||Math.abs(R.x)>.87||Math.abs(R.y)>.7||R.z>1||R.z<0,oe.hidden||(oe.style.transform=`translate(`+(R.x+1)*V/2+`px,`+((1-R.y)*H/2-18)+`px) translate(-50%,-100%)`)}let Me=a()===`Galerie`,Ne=[];Me&&se.sort((e,t)=>Math.abs(ze[e.dataset.tinte]-L.x)-Math.abs(ze[t.dataset.tinte]-L.x));for(let e of se){let t=e.dataset.tinte;if(ee||!(a()===`Dosen`&&r.ort===t||Me)){e.hidden=!0;continue}let i=t===`W1`&&!n.model.colors.includes(`S`);R.set(ze[t]+(i?0:Number(t[1])%2==0?.247:-.266),i?2.4:2.55,-.796).project(_);let o=(R.x+1)*V/2,s=(1-R.y)*H/2;e.hidden=o<74||o>V-74||s<68||s>H-4||R.z>1||R.z<0||Ne.some(e=>Math.abs(o-e.x)<126&&Math.abs(s-e.y)<45),e.hidden||(Ne.push({x:o,y:s}),e.style.transform=`translate(`+o+`px,`+(s-17)+`px) translate(-50%,-100%)`)}for(let e of ce){let t=e.dataset.pin;R.set(ze[t],t===`leitstand`?2.2:2.69,t===`leitstand`?0:.52).project(_),e.hidden=!!W||me||r.ort!==`halle`||a()===`Galerie`||a()===`Gehen`||Math.abs(R.x)>.935||R.z>1||R.z<0||t===`leitstand`&&a()!==`Seite`&&a()!==`Panorama`,e.hidden||(e.style.transform=`translate(`+(R.x+1)*V/2+`px,`+(1-R.y)*H/2+`px) translate(-50%,-100%)`)}b.reflektieren(_,t);let Pe=!C&&a()===`Detail`,Fe=(r.ort===`anleger`||r.ort===`auslage`)&&a()===`Nah`;v.zeichnen(g,_,Pe||Fe?xe.distanceTo(Se):0),ye=t,ve=requestAnimationFrame(Ce)}return Ce(performance.now()),()=>{cancelAnimationFrame(ve),W.disconnect();for(let e of me)e.onpointerdown=e.onpointerup=e.onpointercancel=null;e.onpointerdown=e.onpointerup=e.onpointercancel=e.onpointermove=e.onwheel=null;let t=new Set;g.traverse(e=>{if((e instanceof ge||e instanceof ee)&&e.shadow.dispose(),e instanceof l||e instanceof at||e instanceof I){e.geometry.dispose(),e instanceof Ye&&e.dispose();for(let n of[e.material].flat())t.add(n)}});for(let e of t){for(let t of Object.values(e))t instanceof wt&&t.dispose();e.dispose()}j.forEach(e=>e.dispose()),b.ende(),v.ende(),m.dispose()}}export{cs as aufbauen};