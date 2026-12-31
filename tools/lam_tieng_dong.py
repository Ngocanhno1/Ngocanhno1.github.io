import subprocess,glob,os,re,json,numpy as np
O='/home/claude/facebookincubator/meta-open-sound/corpora/oculus-audio-pack/ogg/'
A='/tmp/r8/'
C=glob.glob('/home/claude/zuujis-cc0/opengameart-sound-effect/150-combat-sound-effects/**/*.wav',recursive=True)
c=lambda n:[f for f in C if os.path.basename(f).startswith(n)][0]
B=A+'basic-sound-effects/'; F=A+'baby-animals-sounds-pack/baby-animals_0/'; V=A+'various-sound-effects/sounds_8/'; D=A+'52-cc0-drums-and-synths/52_cc0_drums_and_synths_/'
SR=44100
def doc(f,toc=1.0):
    p=f if f[0]=='/' else O+f+'.ogg'
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(int(SR/toc)),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(b,np.float32).copy()
    m=np.abs(x).max() or 1
    i=np.where(np.abs(x)>m*0.012)[0]          # cắt lặng đầu/cuối
    return x[max(0,i[0]-60):i[-1]+400]/m
def cat(x,a,b): return x[int(a*SR):int(b*SR)].copy()
def mo(x,ra=0.08,vao=0.002):
    n=min(len(x),int(ra*SR)); x[-n:]*=np.linspace(1,0,n)**1.5
    v=min(len(x),int(vao*SR)); x[:v]*=np.linspace(0,1,v); return x
def tron(*ds):   # (x, lúc bắt đầu giây, âm lượng)
    n=max(int(t*SR)+len(x) for x,t,_ in ds); y=np.zeros(n,np.float32)
    for x,t,g in ds: i=int(t*SR); y[i:i+len(x)]+=x*g
    return y
rng=np.random.default_rng(3)
def loc(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x)).astype(np.float32)
def coi(d):      # còi trọng tài hạt đậu: hai âm cao rung 38 nhịp/giây + tiếng hơi
    t=np.arange(int(d*SR))/SR; r=0.5+0.5*np.sin(2*np.pi*38*t+0.6*np.sin(2*np.pi*3*t))
    f=2750+90*r; ph=2*np.pi*np.cumsum(f)/SR
    x=(np.sin(ph)+0.55*np.sin(ph*1.075)+0.12*np.sin(2*ph))*(0.35+0.65*r)
    x+=loc(rng.normal(size=len(t)),2200,6500)*0.35*(0.5+0.5*r)
    return mo((x/np.abs(x).max()).astype(np.float32),0.05,0.012)
def reo(dai):
    g=doc(A+'cheers-0/cheers_1.ogg'); gi=doc(A+'group-giggling/group_giggling.ogg'); ds=[]
    for i in range(14 if dai else 8):
        toc=rng.uniform(0.84,1.28); ds.append((mo(doc(A+'cheers-0/cheers_1.ogg',toc),0.4),rng.uniform(0,1.1 if dai else .3),rng.uniform(.35,1)))
    return mo(tron(*ds),0.7,0.03)
def phao(k):
    vut=mo(doc('SWSH_Swoosh_OS_0%d'%(k+1),1.5),.1)
    no=mo(cat(doc(B+['explosion_distant_0.mp3','explosion_0.mp3','explosion_distant_0.mp3'][k],[1.25,1.5,1.0][k]),0,1.6),.8)
    ds=[(vut,0,.35),(no,.22,1)]
    pp=[doc(A+'pop-sounds/pop%d.ogg'%i) for i in (2,4,8,9,10)]
    for i in range(46): ds.append((pp[i%5],.42+rng.beta(1.3,2.6)*1.3,rng.uniform(.04,.22)))   # lách tách
    return mo(tron(*ds),.35)
def lan():
    T=[doc(B+'tom%d_0.mp3'%i) for i in (1,3,5)]; cy=doc(D+'cymbal0.ogg'); ds=[]
    for t,k,g in [(0,0,1),(.18,1,.6),(.36,0,.9),(.45,1,.5),(.54,1,.6),(.72,0,1),(.9,2,.7),(1.08,2,.7),(1.17,1,.6),(1.26,1,.6),(1.44,0,1)]: ds.append((T[k],t,g))
    for t in (0,.72,1.44): ds.append((cy,t,.35))
    return mo(tron(*ds),.3)
def chuong():
    w=doc('MUSCChim_WindChimes_LOOP_01'); sh=doc(D+'shaker.ogg'); bell=doc(D+'hihat-open1.ogg'); ds=[]
    for i in range(6): ds+= [(sh,i*.2,.5),(mo(cat(doc(B+'bell2_0.mp3',2.3),0,.22),.15),i*.2,.55 if i%2==0 else .3),(bell,i*.2,.18)]
    return mo(tron(*ds),.15)
def ong():
    t=np.arange(int(1.1*SR))/SR; f=225+18*np.sin(2*np.pi*2.1*t)+7*np.sin(2*np.pi*9*t); ph=np.cumsum(f)/SR
    x=(2*(ph%1)-1)*(0.75+0.25*np.sin(2*np.pi*27*t)); x=loc(x,180,3200)*np.sin(np.pi*t/1.1)**.6
    return mo((x/np.abs(x).max()).astype(np.float32),.1,.05)
S={
 'bam':lambda:doc('UIClick_CasualPopsConfirm_OS_01'),'mo-hoi':lambda:mo(doc('UIClick_CasualMusicalOpen_OS_01'),.2),
 'dung':lambda:mo(doc('UIClick_CasualMusicalConfirm_OS_01'),.2),'sai':lambda:mo(doc('UIAlert_CasualMusicalError_OS_01'),.2),
 'xu':lambda:mo(doc(A+'gold-coin-6/coin.flac'),.2),'nhieu-xu':lambda:mo(doc(V+'pickup_coins.wav'),.1),
 'nhay':lambda:doc('TOONBoing_BounceCartoony_OS_01'),'gioi':lambda:mo(doc('MUSCStngr_LevelUpMallet_OS_01'),.4),
 'thang':lambda:mo(doc('MUSCStngr_VictoryOrchestral_OS_01'),.4),'len-cap':lambda:mo(doc('MUSCStngr_LevelUpOrchestral_OS_02'),.4),
 'co-len':lambda:mo(doc('MUSCStngr_LossMallet_OS_01'),.5),'suc-manh':lambda:mo(doc('UIMisc_Powerup_OS_02'),.2),
 'lap-lanh':lambda:mo(cat(doc('UIMisc_BelltreeUp_OS_01'),0,1.8),.8),
 'kiem-1':lambda:mo(tron((doc('WEAPSwrd_Sword_OS_01'),0,1),(doc('WHSH_WhooshMedium_OS_01'),0,.6)),.2),'kiem-2':lambda:mo(tron((doc('WEAPSwrd_Sword_OS_02'),0,1),(doc('WHSH_WhooshMedium_OS_02'),0,.6)),.2),
 'lua':lambda:mo(cat(doc(c('Fire Spell Impact 2')),0,2),.6),'set':lambda:mo(cat(doc(c('Lightning Spell Impact 5')),0,2),.6),
 'quai-dau-1':lambda:mo(doc('CREAHmn_OgreHurt_OS_01',1.12)),'quai-dau-2':lambda:mo(doc('CREAHmn_OgreHurt_OS_02',1.12)),'quai-dau-3':lambda:mo(doc('CREAHmn_OgreHurt_OS_03',1.12)),
 'quai-cuoi-1':lambda:mo(doc('CREAHmn_OgreLaugh_OS_01',1.15)),'quai-cuoi-2':lambda:mo(doc('CREAHmn_OgreLaugh_OS_03',1.15)),
 'do-don':lambda:mo(cat(doc('METLImpt_MetalHitSurface_OS_01'),0,1.1),.5),'trung-don':lambda:mo(doc('FGHTImpt_PunchRegular_OS_02'),.15),
 'trong-tran':lambda:mo(cat(doc('MUSCStngr_MarchingSnare_OS_01'),0,2.6),.5),
 'la':lambda:mo(cat(doc('VEGELeaf_MovementThroughBushes_OS_01'),0,.6),.25),'buoc-lat':lambda:mo(cat(doc('CLOTHMvmt_ClothingMovement_OS_02'),0,.6),.2),
 'giay':lambda:mo(cat(doc(V+'turn_page.wav'),0,.9),.2),'mo-bao':lambda:mo(tron((doc('PAPRRip_PaperTear_OS_01'),0,1),(cat(doc('UIMisc_BelltreeUp_OS_01'),0,1.5),.3,.7)),.7),
 'phao-1':lambda:phao(0),'phao-2':lambda:phao(1),'phao-3':lambda:phao(2),'xit':lambda:mo(doc('SWSH_Swoosh_OS_05',.75),.2),'trong-lan':lan,
 'vut-1':lambda:mo(doc('SWSH_Swoosh_OS_01')),'vut-2':lambda:mo(doc('SWSH_Swoosh_OS_03')),'chuong-xe':chuong,
 'trung-qua':lambda:mo(tron((doc(A+'pop-sounds/pop1.ogg'),0,.8),(cat(doc('UIAlert_MusicTone_OS_01'),0,1.3),.03,.9)),.2),'roi-tuyet':lambda:mo(doc('FEETHmn_ShoeSnowLand_OS_01'),.15),
 'sam':lambda:mo(cat(doc(B+'explosion_distant_0.mp3',.7),0,2),1),
 'coi':lambda:coi(.75),'coi-het':lambda:tron((coi(.28),0,.9),(coi(.28),.38,.9),(coi(1.1),.76,1)),
 'sut-1':lambda:mo(tron((doc('FGHTImpt_Kick_OS_01'),0,1),(doc(D+'kick2.ogg'),0,.5)),.15),'sut-2':lambda:mo(tron((doc('FGHTImpt_Kick_OS_03'),0,1),(doc(D+'kick2.ogg'),0,.5)),.15),
 'cot':lambda:mo(cat(doc('METLImpt_MetalHitSurface_OS_04'),0,1.3),.6),'bat-bong':lambda:mo(doc('OBJBag_CanvasCaseDrop_OS_01'),.1),
 'reo':lambda:reo(False),'reo-to':lambda:reo(True),
 'ga':lambda:mo(cat(doc('BIRDFowl_Chicken_OS_01'),0,1.8),.25),'vit':lambda:mo(cat(doc('BIRDFowl_Duck_OS_01'),0,1.6),.2),'bo':lambda:mo(doc(F+'Moo.ogg',.82),.2),
 'cuu':lambda:mo(doc('ANMLFarm_Sheep_OS_01'),.1),'ong':ong,
 'tuoi':lambda:mo(cat(doc('WATRPlmb_FaucetWaterRun_LOOP_01'),2,3.7),.7,.15),
 'gieo':lambda:mo(tron((cat(doc('FEETHmn_ShoeDirtWalk_OS_01'),0,.5),0,1),(cat(doc('VEGELeaf_MovementThroughBushes_OS_02'),0,.5),.12,.6)),.2),
 'thu-hoach':lambda:mo(tron((cat(doc('VEGELeaf_MovementThroughBushes_OS_03'),0,.5),0,.9),(doc(A+'pop-sounds/pop1.ogg'),.22,1),(cat(doc('UIAlert_MusicTone_OS_03'),0,.9),.26,.6)),.4),
 'nuoc':lambda:mo(cat(doc(B+'splash1_0.mp3'),0,1.2),.4),
 'dao':lambda:mo(tron((cat(doc('FEETHmn_ShoeDirtLand_OS_01'),0,.35),0,1),(cat(doc('FGHTImpt_PunchRegular_OS_02',.8),0,.2),0,.4)),.12),
 'vo-da':lambda:mo(tron((cat(doc('GLASBrk_GlassBottleBreak_OS_01',.55),0,.7),0,.5),(cat(doc('FEETHmn_ShoeDirtLand_OS_01',.8),0,.5),0,1)),.3),
 'vo-kinh':lambda:mo(cat(doc('GLASBrk_GlassBottleBreak_OS_01'),0,1.1),.5),
 'mo-cua':lambda:mo(cat(doc('DOORWood_FrontDoorOpen_OS_01'),0,1.6),.4),
 'cheo':lambda:mo(cat(doc('BOATRow_RowboatOarRowing_OS_02'),0,1.3),.4),
 'chuong':lambda:mo(tron((doc(B+'bell2_0.mp3',.62),0,1),(doc(B+'bell2_0.mp3',.31),0,.5)),1.2),
 'tung':lambda:mo(tron((doc(B+'tom1_0.mp3',.8),0,1),(doc(D+'kick2.ogg'),0,.5)),.2),
 'dong-co':lambda:cat(doc('VEHCar_CarEngineHigh_LOOP_01'),0,4),
}
import warnings
LON={'dong-co':-22,'dao':-26,'chuong':-20,'vo-da':-24,'cheo':-25,'mo-cua':-24,'bam':-27,'mo-hoi':-25,'la':-25,'giay':-24,'buoc-lat':-24,'roi-tuyet':-25,'reo':-21,'reo-to':-20,'thang':-20,'phao-1':-21,'phao-2':-21,'phao-3':-21,'tuoi':-27,'coi':-26,'coi-het':-26,'ong':-27,'chuong-xe':-25,'sam':-23,'trong-lan':-21}
for k,f in S.items():
    x=np.asarray(f(),np.float32)
    if k.startswith(('phao','sut','sam','lua','set','trung-don','trong')): x=.6*x+1.6*loc(x,160,9000)   # loa TV không phát được tiếng trầm
    nghe=loc(x,150,16000)
    w=int(.05*SR); n=max(1,len(x)//w); e=np.array([np.mean(nghe[i*w:(i+1)*w]**2) for i in range(n)]); to=np.sort(e)[::-1][:max(1,int(n*.4))].mean()  # to của phần nghe rõ
    x=x*10**((LON.get(k,-22)+3-10*np.log10(to+1e-12))/20)
    x=np.tanh(x/.9)*.9
    x.astype(np.float32).tofile('/tmp/am/t.f32')
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/am/t.f32','-b:a','80k','-map_metadata','-1',f'/tmp/am/ra/{k}.mp3'],check=True)
    print(f'{k} {len(x)/SR:.2f}s đỉnh {np.abs(x).max():.2f}',end=' | ')
