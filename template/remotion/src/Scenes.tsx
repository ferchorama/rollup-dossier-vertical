import React from 'react';
import {Easing, interpolate} from 'remotion';
import {noise2D} from '@remotion/noise';
import {F} from './lib/fonts';
import {C, Figure, Ico, Marker, Paper, Redact, Stamp, Tag, Typed, clamp, ramp} from './lib/kit';
import {Ban, Briefcase, CalendarClock, Cpu, EyeOff, FileSearch, FileText, Gauge, Gavel, Handshake, Hourglass, Landmark, Lock, Mic, Network, Quote, Scale, ScrollText, Server as ServerIco, Ship, TrendingDown, Users, Zap} from 'lucide-react';
import {Beat} from './lib/beats';
import {Take, kw} from './lib/timing';
import {At, Cable, Chip, Dial, Hi, IdCard, Lines, NVDA, Obj, Pic, PriceLine, Print, Server} from './Props';

/**
 * One scene per beat. Every key moment is a spoken word: k(n, 'word') is that word's onset in
 * the active take. Layout lives in x 90..990, y 270..1230 (captions sit at 1262..1392).
 */
type P = {t: number; b: Beat; take: Take};

const HIGH = NVDA.reduce((m, x) => (x[1] > m[1] ? x : m));
const LAST = NVDA[NVDA.length - 1];
const PREV = NVDA[NVDA.length - 2];
const pct = (a: number, b: number) => (100 * (b / a - 1)).toFixed(1);

export const Scene: React.FC<P> = ({t, b, take}) => {
  const k = (n: number, w: string, nth = 0) => kw(take, n, w, nth);
  const {from, to} = b;
  switch (b.id) {
    /* 0 — Nvidia is down forty five percent since October. (frame 0 is fully built) */
    case 'hook':
      return (
        <>
          <Obj t={t} from={from} to={to} seed={1} hold>
            <Paper x={110} y={360} w={860} h={860} rot={-2} tone="manila">
              <At x={480} y={40}><div style={{fontFamily: F.label, fontSize: 38, color: C.ink, letterSpacing: '0.03em', whiteSpace: 'nowrap'}}>CASE: NVIDIA CORP.</div></At>
              <At x={470} y={140} w={340}>
                <Paper x={0} y={0} w={340} h={300} rot={3} tone="white">
                  <At x={18} y={14}><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 36, color: C.ink}}>NVDA</div></At>
                  <At x={20} y={80}><PriceLine w={300} h={190} t={t} at={-1} dur={0.1} fromDate="2026-10-01" /></At>
                </Paper>
              </At>
            </Paper>
            <At x={150} y={300} rot={-4}><Print src="img/huang_print.jpg" w={360} h={450} /></At>
            <At x={170 + noise2D('h45', t, 0) * 3} y={905}><Figure text="−45%" t={t} at={-1} size={200} tone="ink" /></At>
            <At x={560} y={830} rot={4}><Tag size={44} I={TrendingDown}>SINCE OCT</Tag></At>
          </Obj>
          {/* the number re-punches on "forty five" */}
          <At x={0} y={0} style={{pointerEvents: 'none'}}>
            <Marker d="M180 1160 C 380 1185, 620 1150, 860 1170" t={t} at={k(0, 'forty')} dur={0.5} width={14} />
          </At>
        </>
      );

    /* 1 — Now we know the clause it kept quiet for six years. */
    case 'clause':
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={2} rot={1.5}>
          <Paper x={140} y={330} w={800} h={860} tone="paper">
            <At x={50} y={50}><div style={{fontFamily: F.grot, fontWeight: 700, fontSize: 40, color: C.ink, letterSpacing: '0.04em'}}>CONDITIONS OF APPROVAL</div></At>
            <At x={50} y={140} w={700}><Lines n={14} w={700} gap={46} seed={2} /></At>
            {[0, 1, 2].map((i) => <Redact key={i} x={50} y={250 + i * 140} w={600 - i * 80} h={40} t={t} at={from + 0.25 + i * 0.12} />)}
            <At x={50 + noise2D('trem', t * 9, 0) * (t > k(1, 'clause') ? 6 : 0)} y={670}>
              <div style={{width: 640, height: 54, background: C.redact}} />
            </At>
            <Marker d="M30 650 L30 745" w={800} h={860} t={t} at={k(1, 'clause')} dur={0.25} width={10} />
            <Marker d="M700 650 L700 745" w={800} h={860} t={t} at={k(1, 'clause') + 0.1} dur={0.25} width={10} />
          </Paper>
          <At x={520} y={1010}><Figure text="6 years" t={t} at={k(1, 'six') - 0.1} size={110} label="KEPT QUIET" icon={<Ico I={EyeOff} size={38} />} /></At>
        </Obj>
      );

    /* 2a — In 2020, Nvidia bought Mellanox, */
    case 'deal':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={3}>
          <At x={360} y={300}><Figure text="2020" t={t} at={from + 0.05} size={150} /></At>
          <Obj t={t} from={k(2, 'Nvidia') - 0.15} to={to + 5} dir="l" seed={31}>
            <Paper x={100} y={620} w={400} h={260} rot={-4} tone="white">
              <At x={40} y={70}><Pic src="img/nvidia.svg" w={320} /></At>
            </Paper>
          </Obj>
          <Obj t={t} from={k(2, 'Mellanox') - 0.15} to={to + 5} dir="r" seed={32}>
            <Paper x={580} y={660} w={400} h={260} rot={3} tone="white">
              <At x={30} y={90}><Pic src="img/mellanox.png" w={340} /></At>
            </Paper>
          </Obj>
          <At x={360} y={960}><Tag size={52} bg={C.red} color={C.white} I={Handshake}>BOUGHT</Tag></At>
        </Obj>
      );

    /* 2b — an Israeli networking firm, */
    case 'israel':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={4}>
          <Paper x={200} y={420} w={680} h={420} rot={2} tone="white">
            <At x={60} y={60}><Pic src="img/mellanox.png" w={560} /></At>
            <At x={60} y={250}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '62%', fontSize: 64, color: C.teal}}>YOKNEAM, ISRAEL</div></At>
          </Paper>
          <Cable d="M120 1180 C 260 1000, 300 900, 420 840 S 760 760, 980 980" t={t} at={k(2, 'networking') - 0.05} dur={0.55} w={22} color="#9AA0A8" />
          <At x={640} y={1010} rot={-3}><Tag size={46} I={Network}>NETWORKING</Tag></At>
        </Obj>
      );

    /* 2c — for six point nine billion dollars. */
    case 'price':
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={5} rot={-1}>
          <Paper x={230} y={340} w={620} h={820} tone="white">
            <At x={50} y={50}><div style={{fontFamily: F.grot, fontWeight: 700, fontSize: 42, color: C.ink}}>PURCHASE RECEIPT</div></At>
            <At x={50} y={120}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink}}>ITEM: MELLANOX</div></At>
            <At x={50} y={190} w={520}><Lines n={5} w={520} gap={44} seed={5} /></At>
            <At x={50} y={470}><div style={{height: 3, width: 520, background: C.ink, opacity: 0.6}} /></At>
            <At x={50} y={500}><div style={{fontFamily: F.body, fontSize: 38, color: C.ink}}>TOTAL</div></At>
          </Paper>
          <At x={280} y={880}><Figure text="$6.9B" t={t} at={k(2, 'six') - 0.05} size={170} tone="ink" /></At>
        </Obj>
      );

    /* 3 — Beijing had to sign off. */
    case 'beijing':
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={6} rot={2}>
          <Paper x={160} y={360} w={760} h={760} tone="paper">
            <At x={50} y={50}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 44, color: C.blue}}>MERGER REVIEW</div></At>
            <At x={50} y={130}><div style={{fontFamily: F.grot, fontWeight: 500, fontSize: 36, color: C.ink, lineHeight: 1.35}}>TO: BEIJING (SAMR)<br />RE: NVIDIA / MELLANOX</div></At>
            <At x={50} y={300} w={660}><Lines n={6} w={660} gap={44} seed={6} /></At>
            <At x={50} y={600}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink}}>SIGN-OFF: ____________</div></At>
            <At x={330} y={520}><Stamp text="SIGN-OFF REQUIRED" t={t} at={k(3, 'sign') - 0.05} size={50} rot={-9} color={C.violet} /></At>
          </Paper>
        </Obj>
      );

    /* 4 — China set seven conditions.   (the real SAMR decision, 2020 No.16) */
    case 'seven':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={7} rot={-1.5}>
          <Paper x={90} y={330} w={900} h={720} tone="white">
            <At x={50} y={40}><Pic src="img/samr_conditions.png" w={800} /></At>
            {[0, 1, 2, 3, 4].map((i) => (
              <Marker key={i} d={`M20 ${[60, 180, 270, 340, 400][i]} l 14 14 l 22 -30`} w={900} h={720} t={t} at={k(4, 'seven') + i * 0.07} dur={0.12} width={7} />
            ))}
          </Paper>
          <At x={700} y={880}><Figure text="7" t={t} at={k(4, 'seven') - 0.05} size={200} label="CONDITIONS" icon={<Ico I={ScrollText} size={38} />} /></At>
        </Obj>
      );

    /* 5 — Two stayed confidential.   (conditions 6 and 7 read 【保密信息】, "confidential information") */
    case 'two':
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={8} rot={1}>
          <Paper x={90} y={300} w={900} h={640} tone="white">
            <At x={50} y={40}><Pic src="img/samr_conditions.png" w={800} /></At>
            <Redact x={160} y={520} w={300} h={42} t={t} at={k(5, 'Two') - 0.05} />
            <Redact x={160} y={563} w={300} h={42} t={t} at={k(5, 'Two') + 0.08} />
            <At x={300} y={430}><Stamp text="CONFIDENTIAL" t={t} at={k(5, 'confidential') - 0.05} size={64} rot={-10} color={C.red} /></At>
          </Paper>
          <At x={340} y={1080} rot={-2}><Tag size={40}>【保密信息】 = "CONFIDENTIAL"</Tag></At>
          <At x={110} y={960}><Figure text="2" t={t} at={k(5, 'Two') - 0.05} size={170} tone="red" label="STAYED SECRET" icon={<Ico I={Lock} size={38} />} /></At>
        </Obj>
      );

    /* 6a — Last week, Nvidia's lawyer told Congress about one:   (the real transcript cover) */
    case 'congress':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={9} rot={-1.5}>
          <Paper x={120} y={300} w={840} h={930} tone="white">
            <At x={30} y={30}><Pic src="img/teter_p1.png" w={780} /></At>
            <Hi x={46} y={436} w={330} h={34} t={t} at={k(6, 'lawyer') - 0.05} />
            <Hi x={286} y={604} w={340} h={34} t={t} at={k(6, 'week') - 0.05} />
          </Paper>
          <At x={150} y={1010} rot={-2}><Tag size={44} bg={C.redact} color={C.paper} I={Mic}>TIM TETER</Tag><br /><Tag size={40} style={{marginTop: 10}} I={Briefcase}>NVIDIA GENERAL COUNSEL</Tag></At>
        </Obj>
      );

    /* 6b — "They didn't want us to move Mellanox to the U.S."   (transcript p.164, line 3) */
    case 'quote':
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={10} rot={1}>
          <Paper x={60} y={380} w={960} h={600} tone="white">
            <At x={20} y={30}><Pic src="img/teter_p164_top.png" w={920} /></At>
            <Hi x={130} y={130} w={760} h={36} t={t} at={k(6, 'They')} dur={take.words[take.sentences[6][3]][2] - k(6, 'They')} />
          </Paper>
          <At x={90} y={1010} w={900}><Typed text="“They didn’t want us to move Mellanox to the U.S.”" t={t} at={k(6, 'They')} dur={take.words[take.sentences[6][3]][2] - k(6, 'They')} style={{fontFamily: F.grot, fontWeight: 700, fontSize: 60, color: C.white, lineHeight: 1.12, textShadow: '0 6px 16px rgba(0,0,0,0.8)'}} /></At>
        </Obj>
      );

    /* 7 — Why it matters.   (chapter turn: whoosh) */
    case 'why':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={11}>
          <At x={170} y={560} rot={-3}>
            <div style={{background: C.manila, padding: '40px 70px 30px', boxShadow: '0 30px 50px rgba(0,0,0,0.6)', clipPath: 'polygon(0 18%, 30% 18%, 36% 0, 100% 0, 100% 100%, 0 100%)'}}>
              <div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 112, lineHeight: 1, color: C.ink, paddingTop: 50}}>WHY IT</div>
              <div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 112, lineHeight: 1.05, color: 'transparent', WebkitTextStroke: `5px ${C.violet}`}}>MATTERS</div>
            </div>
          </At>
        </Obj>
      );

    /* 8 — U.S. rules let China buy only slower Nvidia chips. */
    case 'slower':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={12}>
          <At x={150} y={330} rot={-2}><Stamp text="U.S. EXPORT RULES" t={t} at={k(8, 'rules') - 0.05} size={58} rot={-3} color={C.paper} /></At>
          {[0, 1, 2].map((i) => (
            <Obj key={i} t={t} from={k(8, 'China') - 0.1 + i * 0.1} to={to + 5} dir="b" seed={120 + i}>
              <At x={110 + i * 300} y={560}><Chip s={240} label="SLOW" /></At>
            </Obj>
          ))}
          <At x={390} y={830}><Dial s={300} v={0.18 + 0.04 * ramp(t, k(8, 'slower'), k(8, 'slower') + 0.4)} t={t} label="SPEED" /></At>
          <At x={700} y={430} rot={4}><Tag size={46} bg={C.red} color={C.white} I={Gauge}>SLOWER</Tag></At>
        </Obj>
      );

    /* 9 — Fast networking lets labs chain them into something faster. */
    case 'chain': {
      const ch = k(9, 'chain');
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={13}>
          {Array.from({length: 8}, (_, i) => (
            <At key={i} x={130 + (i % 4) * 215} y={360 + Math.floor(i / 4) * 260}><Chip s={170} glow={ramp(t, ch + i * 0.06, ch + i * 0.06 + 0.3)} /></At>
          ))}
          <Cable d="M215 445 H 860 V 705 H 215" t={t} at={ch - 0.1} dur={0.6} w={14} color={C.green} />
          <Cable d="M300 445 V 705 M 515 445 V 705 M 730 445 V 705" t={t} at={ch + 0.15} dur={0.5} w={10} color={C.green} />
          <At x={390} y={830}><Dial s={300} v={0.2 + 0.72 * ramp(t, k(9, 'faster') - 0.1, k(9, 'faster') + 0.5)} t={t} label="SPEED" /></At>
          <At x={720} y={900} rot={-4}><Tag size={46} bg={C.green} color="#0A0A0A" I={Zap}>FASTER</Tag></At>
        </Obj>
      );
    }

    /* 10a — DeepSeek's own report:   (DeepSeek-V3 technical report, p.11 §3.1) */
    case 'deepseek':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={14} rot={-1}>
          <Paper x={60} y={520} w={960} h={330} tone="white">
            <At x={20} y={40}><Pic src="img/deepseek_31.png" w={920} /></At>
          </Paper>
          <Paper x={260} y={320} w={560} h={170} rot={-3} tone="white">
            <At x={40} y={40}><Pic src="img/deepseek.svg" w={480} h={90} style={{objectFit: 'contain'}} /></At>
          </Paper>
        </Obj>
      );

    /* 10b — two thousand of them, chained with InfiniBand. */
    case 'infiniband': {
      const ib = k(10, 'InfiniBand');
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={15}>
          <Paper x={60} y={340} w={960} h={330} tone="white" rot={1}>
            <At x={20} y={40}><Pic src="img/deepseek_31.png" w={920} /></At>
            <Hi x={514} y={45} w={256} h={26} t={t} at={from + 0.08} dur={0.35} />
            <Hi x={174} y={96} w={146} h={26} t={t} at={ib - 0.05} dur={0.35} />
          </Paper>
          <At x={130} y={720}><Figure text="2,048" t={t} at={from + 0.1} size={170} label="NVIDIA H800 GPUs" icon={<Ico I={Cpu} size={38} />} /></At>
          
        </Obj>
      );
    }

    /* 11 — Nvidia's lawyer called it a "weird provision."   (transcript p.164, line 19) */
    case 'weird':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={16} rot={-1}>
          <Paper x={60} y={420} w={960} h={360} tone="white">
            <At x={20} y={30}><Pic src="img/teter_p164_weird.png" w={920} /></At>
            <Hi x={246} y={128} w={284} h={32} t={t} at={k(11, 'called') - 0.05} dur={0.7} />
          </Paper>
          <At x={150} y={860} rot={-3} style={{opacity: ramp(t, k(11, 'weird') - 0.1, k(11, 'weird') + 0.15), transform: `rotate(-3deg) translateX(${(1 - ramp(t, k(11, 'weird') - 0.1, k(11, 'weird') + 0.25)) * -60}px)`}}><Tag size={66} I={Quote}>“WEIRD PROVISION”</Tag></At>
        </Obj>
      );

    /* 12 — Easy to agree to. */
    case 'agree':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={17} rot={2}>
          <Paper x={170} y={520} w={740} h={420} tone="paper">
            <At x={50} y={50}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 44, color: C.violet}}>AGREED:</div></At>
            <At x={50} y={300}><div style={{height: 3, width: 640, background: C.ink, opacity: 0.6}} /></At>
            <Marker d="M70 280 C 120 160, 160 330, 210 220 S 300 170, 330 260 S 420 300, 470 200 S 560 230, 640 210" w={740} h={420} t={t} at={from + 0.12} dur={0.6} width={7} color="#1B2A6B" />
          </Paper>
        </Obj>
      );

    /* 13 — Then Monday piled on.   (chapter turn: whoosh) */
    case 'monday': {
      const pile = k(13, 'piled');
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={18}>
          <Paper x={250} y={330} w={580} h={620} rot={-2} tone="white">
            <div style={{background: C.red, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 84, color: C.white}}>MONDAY</div>
            <div style={{textAlign: 'center', fontFamily: F.display, fontWeight: 900, fontSize: 260, color: C.ink, lineHeight: 1.3}}>7</div>
          </Paper>
          {([['LAWSUIT', Scale], ['TAIWAN', Ship], ['SENATE', Landmark]] as const).map(([s, I], i) => (
            <Obj key={s} t={t} from={pile - 0.15 + i * 0.12} to={to + 5} dir={i % 2 ? 'r' : 'l'} seed={180 + i}>
              <Paper x={180 + i * 60} y={720 + i * 110} w={720} h={160} rot={(i - 1) * 5} tone="paper">
                <At x={40} y={40}><div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.label, fontSize: 58, color: C.ink}}><I size={62} strokeWidth={2.2} color={C.red} />{s}</div></At>
              </Paper>
            </Obj>
          ))}
        </Obj>
      );
    }

    /* 14a — An investor sued Nvidia's board */
    case 'suit':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={19} rot={-1.5}>
          <Paper x={150} y={330} w={780} h={880} tone="white">
            <At x={50} y={50} w={680}><div style={{fontFamily: F.body, fontSize: 32, color: C.ink, textAlign: 'center', lineHeight: 1.3}}>IN THE COURT OF CHANCERY<br />OF THE STATE OF DELAWARE</div></At>
            <At x={50} y={210} w={680}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '112%', fontSize: 52, color: C.blue, textAlign: 'center'}}>JENNIS v. HUANG</div></At>
            <At x={50} y={300} w={680}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink, textAlign: 'center'}}>C.A. No. 2026-1621</div></At>
            <At x={50} y={400} w={680}><Lines n={8} w={680} gap={46} seed={14} /></At>
            <At x={230} y={640}><Stamp text="FILED DEC 4" t={t} at={k(14, 'sued') - 0.05} size={64} rot={-8} color={C.blue} /></At>
          </Paper>
          <At x={560} y={1120} rot={3}><Tag size={42} bg={C.redact} color={C.paper} I={Gavel}>SHAREHOLDER SUIT</Tag></At>
        </Obj>
      );

    /* 14b — for rehiring Jensen Huang after his affair. */
    case 'rehired':
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={20} rot={2}>
          <At x={270} y={330}><Print src="img/huang2_print.jpg" w={480} h={600} caption="JENSEN HUANG · CEO" /></At>
          <At x={300} y={760}><Stamp text="REHIRED NOV 22" t={t} at={k(14, 'rehiring') - 0.02} size={66} rot={-12} solid color={C.green} /></At>
        </Obj>
      );

    /* 15a — A Taiwan smuggling case resurfaced: */
    case 'taiwan':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={21} rot={-2}>
          <Paper x={170} y={380} w={740} h={700} tone="manila">
            <At x={50} y={60}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '62%', fontSize: 66, color: C.ink, lineHeight: 1.05}}>TAIWAN<br /><span style={{color: C.blue}}>SMUGGLING CASE</span></div></At>
            <At x={50} y={240}><div style={{fontFamily: F.body, fontSize: 38, color: C.ink}}>CHARGED: AUG 2026</div></At>
            <At x={200} y={420}><Stamp text="RESURFACED" t={t} at={k(15, 'resurfaced') - 0.05} size={72} rot={-8} color={C.orange} /></At>
          </Paper>
        </Obj>
      );

    /* 15b — nine charged, one from Nvidia, */
    case 'nine': {
      const one = k(15, 'one');
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={22}>
          {Array.from({length: 9}, (_, i) => (
            <Obj key={i} t={t} from={from + i * 0.05} to={to + 5} dir="t" seed={220 + i}>
              <At x={200 + (i % 3) * 240} y={290 + Math.floor(i / 3) * 235} rot={(i % 2 ? 3 : -3)}>
                <IdCard w={170} tag={i === 4 && t > one - 0.05 ? 'NVIDIA' : undefined} />
              </At>
            </Obj>
          ))}
          <At x={150} y={975} style={{zIndex: 5}}><Figure text="9" t={t} at={k(15, 'nine') - 0.05} size={130} label="CHARGED · 1 FROM NVIDIA" icon={<Ico I={Users} size={38} />} /></At>
        </Obj>
      );
    }

    /* 15c — over seventy four AI servers sent to China. */
    case 'servers': {
      const at = k(15, 'seventy');
      const n = Math.round(interpolate(t, [at - 0.1, at + 0.9], [0, 74], clamp));
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={23}>
          <At x={140} y={330} w={460} h={800} style={{background: '#2A241A', boxShadow: '0 30px 50px rgba(0,0,0,0.6)', border: '10px solid #4A3B26'}}>
            {Array.from({length: Math.min(14, Math.ceil(n / 5.3))}, (_, i) => (
              <At key={i} x={30} y={760 - 52 - i * 50}><Server w={380} /></At>
            ))}
          </At>
          <At x={170} y={360}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 58, color: C.orange, textShadow: '0 4px 14px rgba(0,0,0,0.7)'}}>→ CHINA</div></At>
          <At x={640} y={560}><Figure text={String(n)} t={t} at={at - 0.1} size={190} label="AI SERVERS" icon={<Ico I={ServerIco} size={38} />} /></At>
          
        </Obj>
      );
    }

    /* 16 — Senator Elissa Slotkin wants top chip sales to China stopped. */
    case 'slotkin':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={24} rot={-2}>
          <At x={120} y={320}><Print src="img/slotkin_print.jpg" w={400} h={500} caption="SEN. ELISSA SLOTKIN" /></At>
          <At x={610} y={620}><Chip s={300} label="TOP CHIP" /></At>
          <At x={560} y={700}><Stamp text="STOP" t={t} at={k(16, 'stopped') - 0.05} size={120} rot={-14} color={C.red} /></At>
          <At x={520} y={1040} rot={3}><Tag size={40} I={Ban}>EXPORTS TO CHINA</Tag></At>
        </Obj>
      );

    /* 17 — The stock fell almost six percent.   (ticker tape; numbers from the raw closes) */
    case 'tape':
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={25} rot={-3}>
          <Paper x={290} y={290} w={500} h={940} tone="white">
            <div style={{fontFamily: F.body, fontSize: 44, color: C.ink, padding: '50px 46px', lineHeight: 1.6}}>
              <div style={{fontWeight: 700}}>NVDA</div>
              <div>FRI {PREV[1].toFixed(2)}</div>
              <div>MON {LAST[1].toFixed(2)}</div>
              <div style={{height: 3, background: C.ink, opacity: 0.6, margin: '20px 0'}} />
            </div>
            <At x={46} y={460}><Figure text={`−${Math.abs(Number(pct(PREV[1], LAST[1])))}%`} t={t} at={k(17, 'fell') - 0.05} size={120} tone="red" /></At>
          </Paper>
        </Obj>
      );

    /* 18 — Its delayed filing is due Wednesday.   (Form 12b-25, NT 10-Q filed Dec 4) */
    case 'filing': {
      const wed = k(18, 'Wednesday');
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={26} rot={1.5}>
          <Paper x={110} y={300} w={620} h={760} tone="white">
            <div style={{fontFamily: F.body, color: C.ink, padding: '40px 40px', fontSize: 34, lineHeight: 1.45}}>
              <div style={{fontWeight: 700, fontSize: 40}}>FORM 12b-25</div>
              <div style={{fontWeight: 700}}>NOTIFICATION OF LATE FILING</div>
              <div style={{marginTop: 24}}>☒ Form 10-Q</div>
              <div>Period ended Oct 25, 2026</div>
              <div style={{marginTop: 24, fontWeight: 700}}>NVIDIA CORPORATION</div>
            </div>
            <At x={120} y={520}><Stamp text="DELAYED" t={t} at={k(18, 'delayed') - 0.05} size={72} rot={-8} color={C.orange} /></At>
          </Paper>
          <Paper x={640} y={700} w={330} h={380} rot={5} tone="paper">
            <div style={{background: C.blue, color: C.white, fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 58, textAlign: 'center', padding: '12px 0'}}>WED</div>
            <div style={{fontFamily: F.display, fontWeight: 900, fontSize: 170, textAlign: 'center', color: C.ink, lineHeight: 1.3}}>9</div>
            <Marker d="M40 120 C 100 60, 240 60, 290 130 S 250 330, 150 330 S 30 250, 50 150" w={330} h={380} t={t} at={wed} dur={0.45} width={9} />
          </Paper>
        </Obj>
      );
    }

    /* 19 — Not everyone's panicking.   (chapter turn: whoosh; the pile squares itself) */
    case 'calm': {
      const sq = ramp(t, from + 0.15, from + 0.85, Easing.inOut(Easing.cubic));
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={27}>
          {[0, 1, 2, 3, 4].map((i) => {
            const r0 = [-14, 9, -6, 16, -10][i];
            const x0 = [-80, 70, -40, 90, -60][i];
            return (
              <Paper key={i} x={240 + x0 * (1 - sq)} y={420 + i * 10 - (1 - sq) * i * 30} w={600} h={720} rot={r0 * (1 - sq)} tone={i === 4 ? 'manila' : 'paper'}>
                {i === 4 ? <At x={50} y={60}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 52, color: C.violet}}>FILED.</div></At> : null}
              </Paper>
            );
          })}
        </Obj>
      );
    }

    /* 20a — The Attorney General says   (Todd Blanche, ABC "This Week", Dec 6) */
    case 'ag':
      return (
        <Obj t={t} from={from} to={to} dir="l" seed={28} rot={-1}>
          <Paper x={130} y={360} w={820} h={640} tone="white">
            <At x={50} y={50}><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 40, color: C.ink}}>U.S. ATTORNEY GENERAL</div></At>
            <At x={50} y={130}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '100%', fontSize: 64, color: C.blue}}>TODD BLANCHE</div></At>
            <At x={50} y={330} w={720}><Lines n={6} w={720} gap={46} seed={20} /></At>
          </Paper>
        </Obj>
      );

    /* 20b — there's no evidence, for now, of crimes by Nvidia or Huang. */
    case 'noevidence':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={29} rot={1.5}>
          <Paper x={130} y={360} w={820} h={640} tone="white">
            <At x={60} y={70} w={700}><div style={{fontFamily: F.grot, fontWeight: 500, fontSize: 62, color: C.ink, lineHeight: 1.12}}>“based upon the evidence that we have right now”</div></At>
            <At x={90} y={400}><Stamp text="NO EVIDENCE" t={t} at={k(20, 'no') - 0.02} size={78} rot={-6} color={C.red} /></At>
          </Paper>
          <At x={520} y={1030} style={{opacity: ramp(t, k(20, 'for') - 0.1, k(20, 'for') + 0.12), transform: `rotate(-2deg) translateX(${(1 - ramp(t, k(20, 'for') - 0.1, k(20, 'for') + 0.25)) * 80}px)`}}><Tag size={60} bg={C.red} color={C.white} I={Hourglass}>FOR NOW</Tag></At>
        </Obj>
      );

    /* 21a — Huang's own line: it wasn't a secret,   (Senate Banking hearing, Dec 3) */
    case 'notsecret': {
      const sec = k(21, 'secret');
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={30} rot={-1.5}>
          <Paper x={120} y={420} w={840} h={520} tone="paper">
            <At x={50} y={150}><div style={{fontFamily: F.grot, fontWeight: 700, fontSize: 88, color: C.ink, lineHeight: 1.1}}>“It wasn’t a</div></At>
            <At x={50} y={260}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '125%', fontSize: 108, lineHeight: 1.15, background: `linear-gradient(90deg, ${C.pink}, ${C.violet})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>secret.”</div></At>
            <Marker d="M40 340 L 520 330" w={840} h={520} t={t} at={sec + 0.05} dur={0.3} width={18} />
          </Paper>
        </Obj>
      );
    }

    /* 21b — it's a "non-public agreement." */
    case 'nonpublic':
      return (
        <Obj t={t} from={from} to={to} dir="b" seed={31} rot={2}>
          <Paper x={100} y={480} w={880} h={480} tone="white">
            <At x={50} y={36}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink, opacity: 0.75}}>JENSEN HUANG · DEC 3</div></At>
            <At x={50} y={100} w={780}>
              <Typed text="a “non-public agreement.”" t={t} at={k(21, 'non-public') - 0.1} dur={0.9} style={{fontSize: 78, fontWeight: 700, color: C.ink, lineHeight: 1.15}} />
            </At>
            <At x={470} y={300}><Stamp text="NON-PUBLIC" t={t} at={take.sentences[21][1] - 0.1} size={62} rot={-6} color={C.violet} /></At>
          </Paper>
        </Obj>
      );

    /* 22 — Forty five percent gone.   (chapter turn: whoosh; the whole slide, Oct 6 high -> Dec 7) */
    case 'gone': {
      const at = from + 0.15;
      return (
        <Obj t={t} from={from} to={to} dir="t" seed={32} rot={-1}>
          <Paper x={80} y={330} w={920} h={760} tone="white">
            <At x={46} y={36}><div style={{fontFamily: F.body, fontWeight: 700, fontSize: 42, color: C.ink}}>NVDA · OCT 1 – DEC 7</div></At>
            <At x={60} y={130}><PriceLine w={800} h={480} t={t} at={at} dur={0.9} stroke={9} /></At>
            <At x={46} y={650}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink}}>{`HIGH ${HIGH[1].toFixed(2)} (${HIGH[0].slice(5)})  →  ${LAST[1].toFixed(2)}`}</div></At>
          </Paper>
          <At x={380} y={880}><Figure text={`−${Math.abs(Number(pct(HIGH[1], LAST[1]))).toFixed(0)}%`} t={t} at={k(22, 'gone') - 0.1} size={180} label="SINCE OCT 6" icon={<Ico I={TrendingDown} size={38} />} /></At>
        </Obj>
      );
    }

    /* 23 — Wednesday's filing: the bottom, or the next clause? */
    case 'next': {
      const nx = k(23, 'next');
      return (
        <Obj t={t} from={from} to={to} dir="r" seed={33} rot={1}>
          <Paper x={150} y={330} w={780} h={700} tone="paper">
            <At x={50} y={40}><div style={{fontFamily: F.body, fontSize: 36, color: C.ink, opacity: 0.75}}>NVIDIA · FORM 10-Q · DUE WED</div></At>
            <At x={50} y={100} w={680}><div style={{fontFamily: F.display, fontWeight: 900, fontStretch: '88%', fontSize: 100, lineHeight: 1.02, color: C.ink, letterSpacing: '-0.02em'}}>The bottom, or the <span style={{background: `linear-gradient(90deg, ${C.blue}, ${C.teal})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>next clause?</span></div></At>
            <At x={50} y={455} w={680}><Lines n={2} w={680} gap={50} seed={23} /></At>
            <Redact x={50} y={440} w={620} h={60} t={t} at={nx - 0.05} />
            <Redact x={50} y={520} w={480} h={60} t={t} at={nx + 0.1} />
          </Paper>
          <At x={760} y={820}><Figure text="?" t={t} at={take.sentences[23][1] - 0.3} size={230} tone="red" underline={false} /></At>
          <At x={170} y={1070} rot={-2}><Tag size={46} bg={C.red} color={C.white} I={CalendarClock}>WED · 10-Q DUE</Tag></At>
        </Obj>
      );
    }
  }
  return null;
};
