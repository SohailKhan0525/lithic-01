// Deterministic, self-contained LITHIC film render. Feed RGB24 frames to ffmpeg.
#include <cmath>
#include <cstdio>
#include <vector>
#include <algorithm>
using namespace std;
struct V{float x,y,z;V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}V operator*(float t)const{return{x*t,y*t,z*t};}};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V unit(V a){return a*(1/sqrtf(dot(a,a)));}
V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
struct Seg{float a,b,r,ri;int m;};
struct Hit{float t=1000;V n{};int m=-1;};
const Seg parts[]={{-1.35,-1.19,.82,.56,2},{-1.19,-.93,.92,.60,0},{-.94,-.89,1.00,.75,2},{-.89,-.82,1.015,.79,1},{-.82,-.16,1.04,.79,3},{-.16,-.10,1.06,.83,1},{-.10,-.045,1.015,.81,2},{-.045,.36,.995,.76,0},{.36,.395,1.012,.74,1},{.395,.50,1.002,.73,2},{.50,.92,1.10,.91,0},{.92,1.01,1.129,.94,1},{1.01,1.085,1.132,.969,2},{.91,.96,.971,.897,0},{.81,.86,.899,.836,1},{.72,.757,.84,.786,2},{.66,.695,.794,.758,1}};
Hit trace(V o,V d){
 Hit h; float A=d.y*d.y+d.z*d.z,B=o.y*d.y+o.z*d.z,C=o.y*o.y+o.z*o.z;
 for(auto s:parts){
  for(int i=0;i<2;i++){
   float r=i?s.ri:s.r, v=B*B-A*(C-r*r);if(v<0)continue;float sq=sqrtf(v);
   for(float z:{-sq,sq}){
    float t=(-B+z)/A,x=o.x+t*d.x;if(t>=h.t||t<=0||x<s.a||x>s.b)continue;
    V p=o+d*t;h={t,V{0,p.y/r,p.z/r}*(i?-1:1),i?2:s.m};
   }
  }
  for(int i=0;i<2;i++){float t=((i?s.b:s.a)-o.x)/d.x;if(t>=h.t||t<=0)continue;float r=C+2*B*t+A*t*t;if(r<s.ri*s.ri||r>s.r*s.r)continue;h={t,{i?1.f:-1.f,0,0},s.m==3?1:s.m};}
 }
 V sc{-1.01,0,0}, oc=o-sc;float b=dot(oc,d),dd=b*b-dot(oc,oc)+1.915f*1.915f;
 if(dd>=0){float t=-b-sqrtf(dd);if(t<0||o.x+d.x*t<.68)t=-b+sqrtf(dd);V p=o+d*t;float rr=p.y*p.y+p.z*p.z;if(t>0&&t<h.t&&p.x>.69&&rr<.756f*.756f)h={t,unit(p-sc),4};}
 return h;
}
unsigned char encode(float a){return (unsigned char)(255*powf(clamp(a,0.f,1.f),.52f)+.5f);}
int main(){
 const int w=800,h=450,F=192;vector<unsigned char> img(w*h*3);
 for(int f=0;f<F;f++){
 float t=f/(F-1.f), angle=.65f+.47f*t;V cam{7.0f*cosf(angle)*(1-.09f*t),2.05f,7.0f*sinf(angle)*(1-.09f*t)}, at{.10f,0,0};
 V forward=unit(at-cam),right=unit(cross(forward,{0,1,0})),up=cross(right,forward);
 V key=unit({.65f,1.1f,.4f-.9f*t}),rim=unit({-.5f,.5f,-.65f}),fill=unit({.32f,-.6f,.4f});
 #pragma omp parallel for schedule(static)
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){
  float sx=(x+.5f)/w*2-1,sy=1-(y+.5f)/h*2;
  V d=unit(forward+right*((sx-.16f)*.78f)+up*(sy*.439f));
  Hit hit=trace(cam,d);float halo=expf(-1.9f*((sx-.2f)*(sx-.2f)+sy*sy));
  V c{.005f+.018f*halo,.004f+.012f*halo,.0034f+.009f*halo};
  if(hit.m>=0){V p=cam+d*hit.t,n=hit.n;
   if(hit.m==4){float rr=sqrtf(p.y*p.y+p.z*p.z),fres=powf(1-clamp(dot(n,d*-1),0.f,1.f),2);
    float streak=expf(-powf((p.y+.25f*p.z-.23f+.25f*t)*12,2)-powf((p.z+.15f)*1.9f,2));
    float ring=expf(-fabsf(rr-.616f)*40.f),hitlight=.1f+.41f*streak+.27f*ring+.25f*fres;
    c={.045f+hitlight*.73f,.018f+hitlight*.24f,.019f+hitlight*.10f};
   }else{
    float a=atan2f(p.y,p.z),tooth=cosf(a*110);
    if(hit.m==3)n=unit(n+V{0,n.z,-n.y}*(.42f*sinf(a*110)));
    float k=max(0.f,dot(n,key)),r=max(0.f,dot(n,rim)),j=max(0.f,dot(n,fill));
    float spec=powf(max(0.f,dot(n,unit(key-d))),hit.m==1?27.f:10.f);
    float base=hit.m==1?.102f:hit.m==2?.029f:hit.m==3?.062f+.023f*tooth:.056f;
    float val=base*(.23f+1.17f*k+.77f*r+.31f*j)+spec*(hit.m==1?.32f:.12f);
    c={val*1.12f,val*.99f,val*.88f};
    if(hit.m==0&&p.x>.049f&&p.x<.247f&&a>1.06f&&a<1.114f)c={.8f,.132f,.037f};
   }
  }
  float grain=(((x*197u+y*821u+(x*y)*43u)^((x+y)*517u))%67)/66.f*.0011f;
  auto j=(y*w+x)*3;img[j]=encode(c.x+grain);img[j+1]=encode(c.y+grain);img[j+2]=encode(c.z+grain);
 }
 fwrite(img.data(),1,img.size(),stdout);
 }
}
