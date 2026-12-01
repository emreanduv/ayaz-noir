# Ayaz TestFlight: grupları kurar (ilk seferde), testçileri ekler, son build'i iç ve dış gruba verir,
# dış test için beta incelemesine gönderir. Örnek: Kurt Yolu araclar/asc_testflight.py ve asc_metadata.py
import jwt, time, json, os, urllib.request, urllib.error
KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']
KEY=open(os.path.expanduser(f'~/private_keys/AuthKey_{KID}.p8')).read()
NOT=os.environ.get('NOT') or 'İlk oynanır dilim: Prolog (Bir Kar Gecesi, Üsküdar) ve 1.1 Tünel (Karaköy); Serbest mod Galata Damları. Ağır çekim ve atlayış (aşağı + A), çay, klasik kumanda.'
out=[]
def ok(s): out.append(s); print(s)
def api(m,p,b=None):
    t=jwt.encode({'iss':ISS,'exp':int(time.time())+600,'aud':'appstoreconnect-v1'},KEY,algorithm='ES256',headers={'kid':KID})
    r=urllib.request.Request('https://api.appstoreconnect.apple.com/'+p,method=m,data=json.dumps(b).encode() if b else None,headers={'Authorization':'Bearer '+t,'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r) as f: x=f.read(); return json.loads(x) if x else {}
    except urllib.error.HTTPError as e: ok(f'HATA {m} {p.split("?")[0]} {e.code} {e.read().decode()[:300]}'); return None
A=api('GET','v1/apps?filter[bundleId]=com.anduv.ayazkopru')['data'][0]['id']
KY=api('GET','v1/apps?filter[bundleId]=com.anduv.kurtyolu')['data'][0]['id']
YAPI=os.environ.get('YAPI','')
d=[]
for _ in range(80):
    tum=(api('GET',f'v1/builds?filter[app]={A}&sort=-uploadedDate&limit=10') or {}).get('data') or []
    d=[x for x in tum if not YAPI or x['attributes'].get('version')==YAPI]
    if d and d[0]['attributes'].get('processingState')=='VALID': break
    print('bekleniyor:', YAPI, d[0]['attributes'].get('processingState') if d else 'henüz görünmüyor'); time.sleep(30)
if not d or d[0]['attributes'].get('processingState')!='VALID': ok('build hazır değil: '+YAPI); raise SystemExit(1)
b=d[0]; B=b['id']; ok('build '+b['attributes']['version']+' '+str(b['attributes'].get('processingState')))
if b['attributes'].get('usesNonExemptEncryption') is None:
    api('PATCH',f'v1/builds/{B}',{'data':{'type':'builds','id':B,'attributes':{'usesNonExemptEncryption':False}}})
TESTCI=['emreanduv@hotmail.com','zeynepbayramcavus@icloud.com','mbayramcavus@icloud.com','mebayramcavus@icloud.com']
mevcut={x['attributes']['name']:x['id'] for x in (api('GET',f'v1/apps/{A}/betaGroups') or {}).get('data',[])}
def grup(ad,internal):
    if ad in mevcut: return mevcut[ad]
    at={'name':ad,'isInternalGroup':internal}
    if internal: at['hasAccessToAllBuilds']=True
    r=api('POST','v1/betaGroups',{'data':{'type':'betaGroups','attributes':at,'relationships':{'app':{'data':{'type':'apps','id':A}}}}})
    if r: ok('grup kuruldu: '+ad)
    return r['data']['id'] if r else None
def testci_ekle(gid,emails):
    var={y['attributes'].get('email') for y in (api('GET',f'v1/betaGroups/{gid}/betaTesters?limit=50') or {}).get('data',[])}
    for e in emails:
        if e in var: continue
        r=api('POST','v1/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':e},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':gid}]}}}})
        if r is not None: ok('testçi eklendi '+e.split('@')[0][:3]+'…')
ic=[k for k,v in mevcut.items() if k.endswith('İç Test') or k=='Mr. Anduv! Ekibi']
ig=mevcut[ic[0]] if ic else grup('Mr. Anduv! İç Test',True)
if ig:
    testci_ekle(ig,['emreanduv@hotmail.com'])
    ok('iç grup tüm build\'lere erişiyor')
eg=grup('Mr. Anduv! Testçiler',False)
bl=api('GET',f'v1/apps/{A}/betaAppLocalizations')
if bl is not None and not bl['data']:
    api('POST','v1/betaAppLocalizations',{'data':{'type':'betaAppLocalizations','attributes':{'locale':'tr','feedbackEmail':'emreanduvart@gmail.com','description':'İstanbul karında noir bir aksiyon oyunu: Üsküdar\'dan Karaköy Tüneli\'ne, ağır çekim ve atlayışla. Bir Mr. Anduv! yapımı.'},'relationships':{'app':{'data':{'type':'apps','id':A}}}}})
src=((api('GET',f'v1/apps/{KY}/betaAppReviewDetail') or {}).get('data') or {}).get('attributes') or {}
bd=api('GET',f'v1/apps/{A}/betaAppReviewDetail')
if bd and src:
    if api('PATCH',f'v1/betaAppReviewDetails/{bd["data"]["id"]}',{'data':{'type':'betaAppReviewDetails','id':bd['data']['id'],'attributes':{
        'contactFirstName':src.get('contactFirstName'),'contactLastName':src.get('contactLastName'),'contactPhone':src.get('contactPhone'),'contactEmail':src.get('contactEmail'),'demoAccountRequired':False}}}) is not None: ok('beta inceleme iletişim bilgisi (Kurt Yolu ile aynı)')
l=api('GET',f'v1/builds/{B}/betaBuildLocalizations')
if l is not None:
    if l['data']: api('PATCH',f"v1/betaBuildLocalizations/{l['data'][0]['id']}",{'data':{'type':'betaBuildLocalizations','id':l['data'][0]['id'],'attributes':{'whatsNew':NOT}}})
    else: api('POST','v1/betaBuildLocalizations',{'data':{'type':'betaBuildLocalizations','attributes':{'locale':'tr','whatsNew':NOT},'relationships':{'build':{'data':{'type':'builds','id':B}}}}})
if eg:
    eski=[x['id'] for x in (api('GET',f'v1/betaGroups/{eg}/builds?limit=50') or {}).get('data',[]) if x['id']!=B]
    if eski and api('DELETE',f'v1/betaGroups/{eg}/relationships/builds',{'data':[{'type':'builds','id':i} for i in eski]}) is not None: ok('dış gruptan eski build çıkarıldı: %d'%len(eski))
    if api('POST',f'v1/betaGroups/{eg}/relationships/builds',{'data':[{'type':'builds','id':B}]}) is not None: ok('dış gruba eklendi')
    testci_ekle(eg,TESTCI)
    st=api('GET',f'v1/builds/{B}/betaAppReviewSubmission')
    if st is not None and not st.get('data'):
        if api('POST','v1/betaAppReviewSubmissions',{'data':{'type':'betaAppReviewSubmissions','relationships':{'build':{'data':{'type':'builds','id':B}}}}}) is not None: ok('dış test beta incelemesine gönderildi')
    elif st: ok('beta inceleme durumu: %s'%st['data']['attributes'].get('betaReviewState'))
open('/tmp/rapor.txt','w').write('\n'.join(out)+'\n')
