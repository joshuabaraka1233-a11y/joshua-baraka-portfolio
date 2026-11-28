import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Joshua Baraka — Software Engineer", description: "Joshua Baraka builds thoughtful digital products and modern web applications." };
const criticalStyles = `
:root{--bg:#c89a88;--panel:rgba(255,239,225,.16);--line:rgba(91,35,39,.24);--text:#35151c;--muted:#704b4b;--accent-red:#c20e37}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{margin:0!important;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#e9c4aa 0%,#c99886 54%,#9d6262 100%)!important;color:#35151c!important;font-family:Manrope,Arial,sans-serif!important;overflow-x:hidden}
a{color:inherit;text-decoration:none}
button,input,textarea{font:inherit}
.portfolioScene{min-height:100vh;position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(95,25,39,.10),rgba(255,225,198,.18))}
.wrap{max-width:1180px;margin-inline:auto;padding-left:30px;padding-right:30px}
.header{height:82px;max-width:1240px;padding:0 28px;margin:18px auto 0;border:1px solid rgba(255,240,224,.45);border-radius:28px;background:rgba(24,10,16,.90);color:#fff1e8;display:flex;align-items:center;justify-content:space-between;position:sticky;top:14px;z-index:50;box-shadow:0 12px 34px rgba(44,13,18,.24);backdrop-filter:blur(20px)}
.header .brand{display:flex;align-items:center;justify-content:center;width:56px;height:56px;flex:0 0 56px;border-radius:50%;overflow:hidden;background:#171116;border:1px solid #ffffff45;padding:3px}
.header .navMascot{width:100%;height:100%;display:block;object-fit:cover;object-position:center 20%;border-radius:50%}
.nav{display:flex;align-items:center;gap:22px}
.nav a{display:flex;align-items:center;gap:7px;padding:12px 14px;border-radius:18px;color:#d6c1bf;font-size:12px;font-weight:700;transition:.2s}
.nav a.active,.nav a:hover{color:#fff;background:rgba(195,14,55,.22);box-shadow:inset 0 0 0 1px rgba(255,77,106,.65)}
.navIcon{display:flex;align-items:center}.navContact{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:linear-gradient(140deg,#f7d4c0,#b80f35);color:white;border:2px solid #17080d;box-shadow:0 3px 0 #10060a}
.mobile{display:none}
.hero{min-height:660px;display:grid;grid-template-columns:1fr 1fr;align-items:center;position:relative;padding-top:45px;padding-bottom:75px;gap:24px}
.brandPortrait{width:min(100%,250px);aspect-ratio:1/1;margin:0 0 24px;border-radius:30px;overflow:hidden;background:linear-gradient(145deg,#dff5ff,#a9d8ed);border:1px solid #ffffffb0;box-shadow:0 18px 48px #4b1a2b30}
.brandPortrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.eyebrow,.kicker{font:700 10px 'DM Mono',monospace;letter-spacing:1.6px;color:#8e1838}
.eyebrow{display:flex;align-items:center;gap:10px}.eyebrow i{width:7px;height:7px;border-radius:50%;background:#e42c4b;box-shadow:0 0 12px #e42c4b}
.hero h1{font-size:clamp(48px,6.5vw,82px);line-height:.99;letter-spacing:-4px;margin:25px 0 22px;font-weight:900;color:#40141e}
.hero h1 em,.heading h2 em,.contact h2 em{font-style:normal;color:#c20e37;background:none}
.heroText>p{max-width:490px;font-size:14px;line-height:1.9;color:#59363a;font-weight:600}.heroText>p b{color:#321018;font-weight:900}
.actions{display:flex;align-items:center;gap:22px;margin-top:30px;flex-wrap:wrap}
.primary,.plain,.nav .navbtn{display:inline-flex;align-items:center;gap:12px;padding:14px 19px;border:2px solid #090507!important;outline:1px solid #090507;border-radius:22px!important;background:linear-gradient(115deg,#a9092e,#e91f48 55%,#ff6471)!important;color:#fff!important;font-size:11px;font-weight:900;box-shadow:0 4px 0 #090507,0 12px 25px #54122435;cursor:pointer}
.plain{background:rgba(255,241,228,.2)!important;color:#421722!important}
.meta{display:flex;gap:22px;margin-top:46px;font:700 8px 'DM Mono',monospace;letter-spacing:1px;color:#673e43;flex-wrap:wrap}
.visual{height:440px;position:relative;display:grid;place-items:center}
.editor{width:min(100%,480px);background:linear-gradient(145deg,#1b1018,#08080d);color:#f5e8e6;border:1px solid #ffffff55;border-radius:22px;box-shadow:0 28px 70px #35121f55;overflow:hidden;transform:rotateY(-5deg);animation:float 7s ease-in-out infinite;z-index:1}
.editorbar{height:43px;background:#28131d;border-bottom:1px solid #ffffff20;display:flex;align-items:center;justify-content:space-between;padding:0 14px;color:#e9c9c4;font:9px 'DM Mono',monospace}
.editorbar label{display:flex;gap:8px;align-items:center}.editorbar small{font-size:7px;color:#ff9bab}
.code{display:flex;gap:20px;padding:22px 20px;min-height:260px}.code aside{font:10px/2 'DM Mono';color:#a47d83;text-align:right}.code pre{margin:0;font:10px/2 'DM Mono';color:#f1dfe0}.code pre i{color:#f2a9c3;font-style:normal}.code pre b,.code pre strong{color:#ff647f}.code pre u{color:#f2c59c;text-decoration:none}
.editorfoot{height:32px;border-top:1px solid #ffffff20;padding:0 14px;display:flex;justify-content:space-between;align-items:center;color:#c5a3a4;font:8px 'DM Mono',monospace}
.float{position:absolute;background:rgba(45,20,29,.91);color:#fff0e8;border:1px solid #ffffff50;box-shadow:0 15px 40px #35121f55;border-radius:18px;padding:14px;z-index:2}.f1{right:-5px;top:55px;width:210px;display:grid;gap:8px}.f1 small{font:8px 'DM Mono';color:#ff9bab}.f1 b,.f2 b{font-size:11px}.f1 span,.f2 small{font-size:8px;color:#d8b8b5}.f2{bottom:45px;left:-5px;display:flex;align-items:center;gap:10px}.f2>svg{padding:8px;background:#9d1838;color:#fff;width:32px;height:32px;border-radius:10px}.f2 small{display:block;margin-top:4px}
.orb{position:absolute;border:1px solid #a3234b42;border-radius:50%;transform:rotate(-27deg)}.o1{width:390px;height:150px;animation:spin 22s linear infinite}.o2{width:440px;height:220px;transform:rotate(55deg);animation:spin 28s linear infinite reverse}
.scroll{position:absolute;bottom:22px;left:30px;display:flex;align-items:center;gap:12px;color:#673e43;font:700 8px 'DM Mono';letter-spacing:1.5px}
.ticker{min-height:58px;border-block:1px solid #8d50504d;background:rgba(255,234,215,.16);display:flex;align-items:center;justify-content:space-evenly;gap:12px;color:#65383e;font:700 9px 'DM Mono';letter-spacing:1.5px}
.section{padding-top:100px;padding-bottom:90px}.kicker{margin-bottom:30px}
.heading{display:flex;align-items:flex-end;justify-content:space-between;gap:40px;margin-bottom:44px}
.heading h2,.contact h2{font-size:clamp(38px,5vw,60px);line-height:1.08;letter-spacing:-2.5px;margin:0;font-weight:900;color:#3b1720}
.heading p{max-width:410px;color:#68474a;font-size:12px;line-height:1.9;font-weight:600}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.cards article,.project,.skillbox,.contactForm{background:rgba(255,238,222,.19);border:1px solid rgba(255,248,237,.55);border-radius:24px;box-shadow:0 14px 40px rgba(67,26,35,.10);backdrop-filter:blur(16px)}
.cards article{min-height:210px;padding:24px}.cards svg{color:#bd1740;margin-bottom:20px}.cards h3{font-size:18px;line-height:1.35;margin:0 0 12px;font-weight:900}.cards p,.projectInfo p{font-size:11px;line-height:1.9;color:#68474a;font-weight:600}
.aboutStats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:28px;gap:18px}.aboutStats b{font-size:27px;color:#c20e37}.aboutStats span{font:700 8px 'DM Mono';color:#68474a}
.filters{display:flex;gap:9px;margin-bottom:24px}.filters button,.projectInfo label{border:1px solid #9b65635c;background:rgba(255,244,231,.2);color:#542c35;padding:9px 13px;border-radius:999px;font:700 9px 'DM Mono'}
.filters button.selected{background:#bd153c;color:#fff}
.projects{border:0}.project{display:grid;grid-template-columns:34% 1fr 28px;gap:26px;align-items:center;padding:20px;margin-bottom:15px}
.projectArt{height:215px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border:1px solid #ffffff90;border-radius:22px;background:linear-gradient(145deg,#d8a18e,#8c3a48)}
.projectArt.blue{background:linear-gradient(145deg,#edc4a8,#8d394a)}.projectArt.violet{background:linear-gradient(145deg,#e8b39d,#963e4b)}
.projectArt b{font-size:100px;color:#ffffffc9}.projectArt small,.projectArt span{position:absolute;left:17px;right:17px;color:#672a38;font:700 8px 'DM Mono';letter-spacing:1px}.projectArt small{top:15px}.projectArt span{bottom:14px}
.projectBrandMark{position:relative;z-index:1;width:150px;height:150px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#ae1438;background:rgba(255,244,232,.24);border:1px solid rgba(255,239,222,.7);box-shadow:0 0 0 15px rgba(255,239,222,.1),0 0 0 30px rgba(169,14,50,.08)}
.projectBrandMark b{font:900 10px 'DM Mono';color:#5b2029;text-align:center}.projectBrandMark span{position:static;color:#6f3539;text-align:center;font:700 7px 'DM Mono'}
.projectInfo h3{font-size:20px;margin:10px 0;font-weight:900}.projectInfo>small{font:700 9px 'DM Mono';color:#a81638}.projectInfo label{display:inline-block;margin:0 6px 5px 0;padding:7px 9px}.caseLink{display:inline-flex;align-items:center;gap:7px;margin:12px 15px 0 0;color:#a90e37;font:700 9px 'DM Mono'}
.projectArrow{color:#c02b4b}.note{font-size:10px;color:#68474a;margin-top:20px}
.skills{background:rgba(255,228,208,.13)}.skillbox{padding:24px}.skillbox>div:first-child{font:700 9px 'DM Mono';color:#713d45;padding-bottom:20px;border-bottom:1px solid #9b65634a}.skillbox svg{color:#c20e37}.skillbox small{float:right;color:#8c4c55}.chips{display:flex;flex-wrap:wrap;gap:10px;padding-top:22px}.chips span{border:1px solid #a36a6a65;background:rgba(255,244,231,.25);padding:11px 13px;border-radius:999px;font-size:10px;color:#542b34;font-weight:800}.chips i{font:8px 'DM Mono';color:#b51a40;font-style:normal;margin-right:9px}
.contact{min-height:500px;padding-top:75px;position:relative}.contact .eyebrow{margin:24px 0}.contact h2{font-size:clamp(48px,6vw,76px)}.contact>p{font-size:12px;color:#68474a;max-width:440px;line-height:1.9;font-weight:600}
.contactActions{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin:22px 0 30px}.contactPhone{display:inline-flex;align-items:center;gap:9px;color:#542b34;font:700 11px 'DM Mono'}
.contactForm{max-width:670px;padding:24px;border-radius:24px;margin:28px 0 80px}.contactForm h3{font-size:16px;margin:0 0 20px}.contactForm label{display:flex;flex-direction:column;gap:8px;font:700 9px 'DM Mono';color:#663e45;flex:1}.formRow{display:flex;gap:14px;margin-bottom:15px}.contactForm input,.contactForm textarea{width:100%;border:1px solid #a875756b;background:rgba(255,247,237,.55);color:#35151c;padding:12px;font:600 11px Manrope;outline:none;border-radius:12px;resize:vertical}.contactForm button{border:0;cursor:pointer}.contactForm>small{display:block;color:#805c61;font:8px 'DM Mono';margin-top:13px}
.contactfoot{position:absolute;bottom:20px;left:30px;right:30px;border-top:1px solid #9b65634a;padding-top:18px;display:flex;justify-content:space-between;color:#70474b;font:700 8px 'DM Mono';flex-wrap:wrap;gap:12px}.contactfoot span,.contactfoot a{display:flex;align-items:center;gap:8px}.contactfoot svg{color:#bb1c42}
.footer{min-height:80px;border-top:1px solid #9b65634a;display:flex;align-items:center;justify-content:space-between;gap:15px;color:#70474b;font:700 8px 'DM Mono';letter-spacing:1px}.footerMascot{width:44px;height:44px;object-fit:cover;border-radius:50%}.footer div{display:flex;align-items:center;gap:18px}.footer a:hover{color:#c20e37}
.siteMusic{position:fixed;right:18px;bottom:18px;z-index:900;display:flex;align-items:center;gap:12px;padding:10px 14px;border:1px solid #fff0e2;border-radius:999px;background:rgba(35,12,20,.92);color:#fff0e7;box-shadow:0 12px 34px #35121f44;backdrop-filter:blur(18px);font:9px 'DM Mono'}.siteMusic button{display:flex;align-items:center;gap:8px;border:0;background:transparent;color:inherit;cursor:pointer;font:inherit}.siteMusic .musicState{font-size:8px;color:#e8bdb1}
.spark{position:absolute;color:#f6d58d;font-size:18px;pointer-events:none}.s1{top:4%;left:12%}.s2{top:16%;right:12%}.s3{top:44%;left:4%}.s4{top:70%;right:7%}.s5{top:88%;left:21%}
@keyframes float{0%,100%{transform:rotateY(-7deg) translateY(0)}50%{transform:rotateY(-4deg) translateY(-10px)}}@keyframes spin{to{transform:rotate(333deg)}}
@media(max-width:800px){
 .wrap{padding-left:22px;padding-right:22px}
 .header{height:70px;width:calc(100% - 24px);padding:5px 8px;margin:12px auto;top:8px;border-radius:22px}
 .header .brand{width:48px;height:48px;flex-basis:48px}
 .nav{gap:2px;flex:1;justify-content:space-around}.nav a{flex:1;min-width:0;padding:9px 4px;flex-direction:column;gap:4px;font-size:8px}.navIcon svg{width:16px;height:16px}.navContact{width:36px;height:36px;flex:0 0 36px}
 .hero{grid-template-columns:1fr;min-height:auto;padding-top:48px;padding-bottom:80px}.hero h1{font-size:clamp(48px,11vw,74px);letter-spacing:-3px}.visual{height:340px;margin-top:10px}.editor{width:100%}.f1{right:0;top:10px;width:180px}.f2{left:0;bottom:20px}
 .heading{display:block}.heading p{margin-top:20px}.cards{grid-template-columns:1fr 1fr}.cards article:first-child{grid-column:span 2}
 .project{grid-template-columns:1fr;gap:14px}.projectArt{height:190px}.projectInfo{padding:0}.projectArrow{display:none}
 .contact{min-height:630px}.contactfoot{position:static;margin-top:30px;flex-direction:column}.contactForm{margin-bottom:25px}.footer{flex-wrap:wrap;padding-top:16px;padding-bottom:16px}
 .siteMusic{right:12px;bottom:88px}
}
@media(max-width:480px){
 .wrap{padding-left:17px;padding-right:17px}
 .header{width:calc(100% - 16px);gap:3px}.header .brand{width:39px;height:39px;flex-basis:39px}.nav a{padding:8px 1px;font-size:7px}.navIcon svg{width:14px;height:14px}.navContact{width:30px;height:30px;flex-basis:30px}
 .hero h1{font-size:clamp(43px,12vw,62px);letter-spacing:-2.5px}.heroText>p{font-size:13px}.actions{gap:12px}.primary,.plain{padding:12px 14px;font-size:10px}.meta{gap:10px;margin-top:30px}.visual{height:300px;margin-inline:-8px}.code{padding:15px 10px;gap:10px}.code pre,.code aside{font-size:7px}.f1{width:155px}.f2{bottom:12px}.ticker{overflow:hidden;white-space:nowrap;font-size:7px}.section{padding-top:75px;padding-bottom:65px}.cards{grid-template-columns:1fr}.cards article:first-child{grid-column:auto}.aboutStats{grid-template-columns:1fr}.filters{flex-wrap:wrap}.projectArt{height:175px}.projectBrandMark{width:130px;height:130px}.formRow{flex-direction:column}.contactForm{padding:16px}.contact h2{font-size:47px}.contactfoot{left:17px;right:17px}.footer{font-size:7px}.footer div{gap:12px}.siteMusic{right:8px;bottom:86px}.siteMusic .musicState{display:none}
}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><style>{criticalStyles}</style>{children}</body></html>; }
