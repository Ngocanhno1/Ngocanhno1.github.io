import subprocess,sys,os,json,numpy as np,librosa,warnings;warnings.filterwarnings('ignore')
from multiprocessing import Pool
F='/home/claude/0lhi/freepd/';K='/home/claude/kho-moi/games/anh-chung/nhac/';SR=44100
D={'ukulele':F+'Upbeat/Happy Whistling Ukulele.mp3','limit70':F+'Upbeat/Limit 70.mp3','taketheride':F+'Comedy/Take the Ride.mp3','epicboss':F+'Epic/Epic Boss Battle.mp3','hitnsmash':F+'Epic/Hit n Smash.mp3',
'heroic':F+'Epic/Heroic Adventure.mp3','titans':F+'Epic/Strength of the Titans.mp3','jungle':F+'Comedy/Jungle Mission.mp3','blacksmith':F+'World/Blacksmith.mp3','cumbish':F+'World/Cumbish.mp3','bollywood':F+'World/Bollywood Groove.mp3',
'barnville':F+'Comedy/Barnville.mp3','hillbilly':F+'World/Hillbilly Swing.mp3','merry':F+'Miscellaneous/We Wish You a Merry Christmas.mp3','flyingjack':F+'Epic/Adventures of Flying Jack.mp3','bananas':F+'Comedy/Going Bananas.mp3','rasta':F+'World/Sunny Rasta.mp3',
'shenzhen':F+'World/Shenzhen Nightlife.mp3','tarantella':F+'World/Village Tarantella.mp3','baguette':F+'World/Le Baguette.mp3','pirates':F+'Miscellaneous/Land of Pirates.mp3','rush':F+'Comedy/Rush.mp3','groovin':F+'Miscellaneous/Groovin.mp3',
'bechillin':F+'Upbeat/Be Chillin.mp3','justlikethat':F+'Upbeat/And Just Like That.mp3','funshine':F+'Upbeat/Funshine.mp3',
**{k:K+k+'.mp3' for k in ['voxel','laserpack','neonlaser','electrocabello','blippy','retrofuture','8bitboss','runamok','jaunty','fuzzball','pixelpolka','adventure','sillyfun']}}
def lam(it):
    k,p=it
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
    y=librosa.resample(x.mean(1)[:SR*230],orig_sr=SR,target_sr=22050);o=librosa.onset.onset_strength(y=y,sr=22050)
    t,b=librosa.beat.beat_track(onset_envelope=o,sr=22050,tightness=200);bt=librosa.frames_to_time(b,sr=22050)
    C=librosa.util.sync(librosa.feature.chroma_cqt(y=y,sr=22050),b);M=librosa.util.sync(librosa.feature.mfcc(y=y,sr=22050,n_mfcc=13)[1:],b);R=librosa.util.sync(librosa.feature.rms(y=y),b)[0][1:];C=C[:,1:];M=M[:,1:]
    C=C/(np.linalg.norm(C,axis=0)+1e-9);M=(M-M.mean(1,keepdims=True))/(M.std(1,keepdims=True)+1e-9);M=M/(np.linalg.norm(M,axis=0)+1e-9)
    n=min(C.shape[1],len(bt)-1);S=.6*C.T@C+.4*M.T@M
    med=np.median(R);W=8;tot=[]
    dai=bt[-1]
    for i in range(0,n-W-1):
        if R[i:i+8].mean()<.6*med: continue                       # bỏ đoạn dạo đầu nhỏ
        for j in range(i+32,n-W,1):
            L=bt[j]-bt[i]
            if L<42 or L>100: continue
            if R[i:j].min()<.12*med: continue                     # tránh khoảng lặng giữa bài
            sc=np.mean([S[i+q,j+q] for q in range(-min(4,i),W)])
            sc+=.05*((j-i)%16==0)+.03*((j-i)%8==0)-.06*((j-i)%4!=0)+.0006*L+.03*min(1.2,R[i:j].mean()/med)
            tot.append((sc,i,j))
    if not tot: i,j,sc=0,n-W-1,-1
    else: sc,i,j=max(tot)
    # tinh chỉnh điểm nối theo sóng âm
    m=x.mean(1);a=int(bt[i]*SR);e=int(bt[j]*SR);w=int(.35*SR);r=int(.045*SR);ref=m[a:a+w];best=(-9,0)
    for d in range(-r,r,3):
        s=m[e+d:e+d+w]
        if len(s)<w: continue
        c=float(ref@s/(np.linalg.norm(ref)*np.linalg.norm(s)+1e-9));best=max(best,(c,d))
    e+=best[1];a=max(a,int(.4*SR)) if a<int(.4*SR) else a
    if a!=int(bt[i]*SR): e+=a-int(bt[i]*SR)
    L=x[a:e].copy();xf=int(.05*SR);pre=x[a-xf:a];g=np.linspace(0,1,xf)[:,None]
    L[-xf:]=L[-xf:]*np.cos(g*np.pi/2)**2+pre*np.sin(g*np.pi/2)**2      # nối mượt: cuối vòng chuyển dần vào ngay trước đầu vòng
    out=np.concatenate([L[-int(.2*SR):],L,L[:int(.35*SR)]])
    out.astype(np.float32).tofile(f'/tmp/loop/{k}.f32')
    q=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i',f'/tmp/loop/{k}.f32','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    I=float(q.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0]);gain=-17-I
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',f'/tmp/loop/{k}.f32','-af',f'volume={gain}dB,alimiter=limit=0.93:level=false','-b:a','112k','-map_metadata','-1',f'/tmp/loop/{k}.mp3'],check=True)
    os.remove(f'/tmp/loop/{k}.f32')
    return k,round(len(L)/SR,4),f'khớp {sc:.2f} sóng {best[0]:.2f} từ {a/SR:.1f}s nhịp {float(np.atleast_1d(t)[0]):.0f} phách {j-i} gốc {I:.1f}LUFS {os.path.getsize(f"/tmp/loop/{k}.mp3")//1024}KB'
if __name__=='__main__':
    V={}
    with Pool(2) as p:
        for k,l,s in p.imap(lam,list(D.items())): V[k]=l;print(f'{k:14}{l:8.2f}s',s,flush=True)
    json.dump(V,open('/tmp/loop/vong.json','w'))
