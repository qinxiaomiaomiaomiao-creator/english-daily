"""2A 英语 Unit 1–8。单词、词组、句子来自学校闯关单（原项目 24 天抄写默写资料），
原资料有几天跨两个单元，这里按内容归到单元；重点说明为整理。"""
import json
SPLIT = {4:(1,2),6:(2,3),8:(3,4),11:(4,5),19:(6,7),21:(7,8)}
FIRST = { # 跨单元的那几天，属于前一个单元的词句
 4:{"fat","thin","slim","big","family tree"},
 6:{"kitten","piglet","puppy","birdie","Is this a brown dog? No, it's a pig.","We have a happy family.","You have a black bird.","She has a beautiful lamb."},
 8:{"elephant","zebra","sheep","goat","Welcome to Happy Zoo.","You are here."},
 11:{"pumpkins","apples","oranges","potatoes","pears"},
 19:{"guess","say","basketball","football","listen and judge","play basketball","play the piano"},
 21:{"a clean door","make the bed","clean and tidy","Let's go to the zoo."}}
DAYU={1:1,2:1,3:1,5:2,7:3,9:4,10:4,12:5,13:5,16:6,17:6,18:6,20:7,22:8,23:8}
INFO={
 1:("家人","This is my ____.  He's / She's ____.",[("介绍家人","This is my cousin. 男的接着说 He's，女的接着说 She's。"),("问是不是","Is this your uncle? 回答 Yes 或 No。"),("Mr、Mrs、Ms","都放在姓前面，第一个字母大写：Mrs Wang。")],
   ["He's = He is，She's = She is，撇号不要漏。","my（我的）和 your（你的）后面要跟人或东西。","also 放在句子中间：She's also cute."]),
 2:("我的宠物","I have a ____.  It's ____.",[("说自己有什么","I have a rabbit. 然后说样子：It's white. It's small."),("看这个、看这些","Look at my cat. 一个用 It's，好几个用 They are。"),("too 和 also","too 放句末：It's big too. also 放中间。")],
   ["I、you、we 用 have；he、she、it 用 has。","It's 有撇号，是 It is。","一个东西前面要有 a：a cat。"]),
 3:("动物园","Look at the ____.  It has a ____.",[("说动物有什么","It has a long neck. 主语是 It，所以用 has。"),("先指再说","Look at the bear. Oh, it has a short tail."),("long 和 short","反义词，放在名词前面：a long tail。")],
   ["it 后面用 has，不用 have。","giraffe 中间两个 f，monkey 结尾是 ey。","sheep 一只和几只都写 sheep。"]),
 4:("秋天的果实","What are these / those?  They're ____.",[("近的和远的","these 是近处的这些，those 是远处的那些。"),("问和答","What are those? 用 They're 回答，后面的东西加 s。"),("说秋天","It's cool. It's autumn.")],
   ["一个用 this / that，几个用 these / those。","potato 变成几个是 potatoes，加 es；其他多数加 s。","They're = They are，不要写成 there。"]),
 5:("下午茶","Have some ____, please.  How about ____?",[("请人吃喝","Have some yogurt, please."),("问要不要","How about some orange juice? 回答 Yes, please. 或 No, thanks."),("说喜欢","I like tarts and tea.")],
   ["some 后面能数的加 s：some pears；不能数的不加：some juice、some yogurt。","sandwich 变成几个是 sandwiches，加 es。","No, thanks. 的 thanks 有 s。"]),
 6:("我们的学校","We ____ at school.  Let's ____.",[("说在学校做什么","We read and write. We sing and dance."),("提议一起做","Let's play! Let's 后面直接跟动作。"),("每天","every day 分开写两个词，放在句末。")],
   ["Let's = Let us，撇号不要漏。","we 是我们，our 是我们的：our school。","write 开头的 w 不发音，但要写。"]),
 7:("打扫教室","Clean the ____, please.  Let's clean ____.",[("请别人做","Clean the chair, please. 回答 OK."),("一起做","Let's clean up!"),("夸一夸","Well done!")],
   ["clean 可以是“擦、打扫”，也可以是“干净的”。","chair 是椅子，desk 是书桌，table 是桌子。","window 有两个 w：开头一个，结尾一个。"]),
 8:("职业","My ____ is a ____.  He's / She's a ____.",[("介绍家人的工作","My dad is a doctor."),("猜职业","I'm dressed in white. I help people feel well. 是医生或护士。"),("造句","先写 This is my ____. 再写 She's / He's a ____. 最后写 She / He can ____.")],
   ["职业前面要有 a：a nurse；artist 开头是元音，用 an：an artist。","doctor 结尾是 or，teacher、farmer、worker 结尾是 er。","people 已经是“人们”，不加 s。"]),
}
def build(path):
    src=json.load(open(path)); us={i:dict(id=f"e{i}",no=f"Unit {i}",name=INFO[i][0],frame=INFO[i][1],keys=INFO[i][2],traps=INFO[i][3],words=[],phrases=[],sents=[]) for i in range(1,9)}
    for d in src["data"]["days"]:
        k=d["day"]
        for f in ("words","phrases","sents"):
            for en,cn in d.get(f,[]):
                if k in SPLIT: u=SPLIT[k][0] if en in FIRST[k] else SPLIT[k][1]
                else: u=DAYU[k]
                # Day 2-4、6、7 里明显属于邻近单元的
                if f=="phrases":
                    if k==7 and en=="a cool autumn": u=4
                a=src["vidx"].get(f"d{k}",{}).get(en)
                us[u][f].append([en,cn]+([k]+a if a else [0,0,0]))
    us[8]["frames"]=[f for d in src["data"]["days"] for f in d.get("frames",[])]
    return list(us.values())
if __name__=="__main__":
    import sys
    for u in build(sys.argv[1]):
        print("\n",u["no"],u["name"],[len(u[f]) for f in("words","phrases","sents")], "无音频:",[x[0] for f in("words","phrases","sents") for x in u[f] if not x[2]])
        for f in("words","phrases","sents"): print(f,[x[0] for x in u[f]])
