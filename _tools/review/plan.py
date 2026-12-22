"""复习日程：2026-12-22 到 2027-01-17，1 月 18 日预计开考。每天语、数、英各一件。"""
import datetime
def T(k,u=None,p=None,m=15): return dict(k=k,u=u or [],p=p,m=m)
L=lambda *u:T("listen",[f"e{i}" for i in u],m=8)
R=lambda *u:T("yread",[f"y{i}" for i in u],m=5)
O=lambda k:T("oral",[k],m=5)
EW=lambda i:T("ew",[f"e{i}"],m=15); ES=lambda i:T("es",[f"e{i}"],m=15)
ET=lambda *u:T("etest",[f"e{i}" for i in u],m=15)
Y=lambda i,p=None:T("yunit",[f"y{i}"],p,15); YT=lambda *u:T("ytest",[f"y{i}" for i in u],m=15)
M=lambda i,p="a":T("munit",[f"m{i}"],p,15); MX=lambda *u:T("mix",[f"m{i}" for i in u],m=20)
P=T("poem",["y4","y7"],m=10); W=T("write",m=20); X=lambda s:T("wrong",[s],m=10)
DAYS=[ # 恢复期
 [R(1,2),O("mul6"),L(1,2)],[R(3,4),O("mul9"),L(3,4)],[R(5,6),O("div6"),L(5,6)],[R(7,8),O("add2"),L(7,8)],
 # 单元过关 12-26 起
 [Y(1),M(1),EW(1)],[Y(2,"a"),M(1,"b"),ES(1)],[Y(2,"b"),M(2),EW(2)],[Y(3),M(2,"b"),ES(2)],
 [Y(4,"a"),M("a"),EW(3)],[Y(4,"b"),M(3),ES(3)],[YT(1,2,3,4),M(3,"b"),EW(4)],[P,M("b"),ES(4)],
 [Y(5),MX(1,2,3),EW(5)],[Y(6,"a"),M(4),ES(5)],[Y(6,"b"),M(5),EW(6)],[Y(7),M(5,"b"),ES(6)],
 [Y(8),M("c"),EW(7)],[YT(5,6,7,8),M(6),ES(7)],[W,M(6,"b"),EW(8)],[P,MX(4,5,6),ES(8)],
 # 综合
 [YT(1,2,3,4),MX(1,2,3),ET(1,2)],[YT(5,6,7,8),MX(4,5,6),ET(3,4)],[W,MX(1,2,3,4,5,6),ET(5,6)],
 [YT(*range(1,9)),X("sx"),ET(7,8)],[X("yw"),MX(1,2,3,4,5,6),ET(*range(1,9))],
 # 收尾
 [X("yw"),X("sx"),X("en")],[P,O("mul9"),L(*range(1,9))]]
S=datetime.date(2026,12,22)
PHASE=[(0,"恢复期","身体第一，只读、只听、只口算，不默写"),(4,"单元过关","语数英按单元一个一个过"),(20,"综合复习","几个单元混在一起练"),(25,"收尾","只看错题，早点睡")]
def plan():
    out=[]
    for i,d in enumerate(DAYS):
        ph=[p for p in PHASE if p[0]<=i][-1]
        out.append(dict(d=(S+datetime.timedelta(i)).isoformat(),ph=ph[1],t=d))
    assert out[-1]["d"]=="2027-01-17",out[-1]["d"]
    return out
