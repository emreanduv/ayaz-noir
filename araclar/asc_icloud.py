# App ID'de iCloud yeteneğini (anahtar-değer deposu, kayıt eşitleme) açar. Kullanım: asc_icloud.py <bundle id>
# Açıksa ya da açılırsa 0, olmazsa 1 döner (iş akışı eşitleme yetkisini o zaman atlar).
import jwt, time, json, os, sys, urllib.request, urllib.error
KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']
KEY=open(os.path.expanduser(f'~/private_keys/AuthKey_{KID}.p8')).read()
def api(m,p,b=None):
    t=jwt.encode({'iss':ISS,'exp':int(time.time())+600,'aud':'appstoreconnect-v1'},KEY,algorithm='ES256',headers={'kid':KID})
    r=urllib.request.Request('https://api.appstoreconnect.apple.com/'+p,method=m,data=json.dumps(b).encode() if b else None,headers={'Authorization':'Bearer '+t,'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r) as f: x=f.read(); return json.loads(x) if x else {}
    except urllib.error.HTTPError as e: print('HATA',m,p.split('?')[0],e.code,e.read().decode()[:300]); return None
bid=sys.argv[1]
r=api('GET',f'v1/bundleIds?filter[identifier]={bid}&limit=20') or {}
b=[x for x in r.get('data',[]) if x['attributes'].get('identifier')==bid]
if not b: print('App ID bulunamadı:',bid); sys.exit(1)
B=b[0]['id']
caps=[x['attributes'].get('capabilityType') for x in (api('GET',f'v1/bundleIds/{B}/bundleIdCapabilities') or {}).get('data',[])]
if 'ICLOUD' in caps: print('iCloud yeteneği zaten açık'); sys.exit(0)
r=api('POST','v1/bundleIdCapabilities',{'data':{'type':'bundleIdCapabilities','attributes':{'capabilityType':'ICLOUD','settings':[{'key':'ICLOUD_VERSION','options':[{'key':'XCODE_6'}]}]},'relationships':{'bundleId':{'data':{'type':'bundleIds','id':B}}}}})
if r is None: sys.exit(1)
print('iCloud yeteneği açıldı')
