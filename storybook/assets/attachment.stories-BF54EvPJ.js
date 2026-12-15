import{j as e,r as w}from"./iframe-BJCqelJP.js";import{n as f}from"./image-BLEzALVa.js";import{B as g}from"./button-CngJ0eIi.js";import{D as S,a as N,b,d as I,e as T}from"./dialog-THfXJFDd.js";import{A as c,a as M}from"./attachment-p7mZoe2a.js";import{f as P,a as p}from"./figma-design-gKpLZAP4.js";import{F as h}from"./file-text-TzgiZ4jo.js";import{c as x}from"./createLucideIcon-C3odZqhd.js";import{F as G}from"./file-code-5hl2BFoK.js";import{b as R,f as _,X as L,g as K}from"./icon-7KJnBoKV.js";import{R as U}from"./refresh-cw-uXIcbnIT.js";import{C as X}from"./copy-Dd3h92uJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./DialogRoot-BNAbFdWA.js";import"./FloatingRootStore-B9noKHSN.js";import"./useOpenChangeComplete-CpT4u-TJ.js";import"./useAnimationFrame-C2Icxz5i.js";import"./useOnMount-sYaq8gJn.js";import"./index-uvfdT90C.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./addEventListener-C7Nm7Zds.js";import"./useBaseUiId-BlPqLwYv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./shadowDom-DpNWXjHc.js";import"./composite-De4o7m88.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-00kWpzSG.js";import"./useTimeout-BwayySQm.js";import"./element-DcuAA43x.js";import"./index-CvoDTfn-.js";import"./DialogTrigger-CRDKFPiY.js";import"./useOpenInteractionType-WR2AFzg5.js";import"./useValueAsRef-BGki1KDY.js";import"./useValueChanged-C012nA7l.js";import"./usePopupHandleStore-BWHq1IZZ.js";import"./composite-D2G6yDU8.js";import"./inertValue-CwGC-wOa.js";import"./useClick-hcElD6ec.js";import"./scroll-area-j4zeneP7.js";/* empty css                  */import"./scrollEdges-Cy4xqD9v.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-yTbQ1Qb-.js";import"./DirectionContext-DxUlYV8O.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";const A={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};A.node;const O=x(A);const y={name:"file-search",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5",key:"1bq0ko"}],["path",{d:"M13.3 16.3 15 18",key:"2quom7"}]]};y.node;const V=x(y);const j={name:"table",size:24,node:[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]};j.node;const q=x(j),m=[["workspace.png","PNG · 820 KB",new URL(""+new URL("workspace-DXl2PsX3.png",import.meta.url).href,import.meta.url).href],["desk-reference.jpg","JPG · 1.1 MB",new URL(""+new URL("desk-cOvxn1wI.png",import.meta.url).href,import.meta.url).href],["office-reference.jpg","JPG · 940 KB",new URL(""+new URL("office-BSglOZWv.png",import.meta.url).href,import.meta.url).href]],B=a=>e.jsx(g,{variant:"outline",size:"icon-sm","aria-label":a+" 작업에 추가",children:e.jsx(K,{})}),D=(a,t=()=>{})=>e.jsx(g,{variant:"ghost",size:"icon-xs","aria-label":a+" 삭제",onClick:t,children:e.jsx(L,{className:"size-4"})}),We={title:"Components/A/Attachment",component:c,tags:["autodocs"],args:{name:m[0][0]},parameters:{design:P("5843-676","Attachment · 컴포넌트 가이드")}},i={render:()=>e.jsx("div",{className:"flex flex-wrap gap-3",children:m.map(([a,t,d])=>e.jsx(c,{orientation:"vertical",name:a,status:t,media:e.jsx(f,{alt:"",src:d,width:104,height:104,unoptimized:!0})},a))})},C={args:{name:m[0][0],status:m[0][1],media:e.jsx(f,{alt:"",src:m[0][2],width:40,height:40,unoptimized:!0})}},n={render:function(){const t=[{name:"selected-file.pdf",status:"업로드 준비 완료",Icon:O,state:"pending"},{name:"design-system.zip",status:"업로드 중 · 64%",Icon:R},{name:"market-research.pdf",status:"문서 처리 중",Icon:h},{name:"financial-model.xlsx",status:"업로드에 실패했습니다. 다시 시도해 주세요.",Icon:h,state:"error"},{name:"uploaded-report.pdf",status:"업로드 완료 · 1.8 MB",Icon:_}],[d,v]=w.useState(t.map(r=>r.name));return e.jsx("div",{className:"grid gap-2",children:t.filter(r=>d.includes(r.name)).map(({name:r,status:F,Icon:k,...l})=>e.jsx(c,{name:r,status:F,state:"state"in l?l.state:void 0,media:e.jsx(k,{"aria-hidden":!0}),actions:e.jsxs(e.Fragment,{children:["state"in l&&l.state==="error"&&e.jsx(g,{variant:"ghost",size:"icon-xs","aria-label":r+" 다시 올리기",children:e.jsx(U,{className:"size-4"})}),D(r,()=>v(z=>z.filter(E=>E!==r))),B(r)]})},r))})}},o={render:()=>e.jsx("div",{className:"grid gap-2",children:["default","small","xs"].map((a,t)=>e.jsx(c,{size:a,name:["기본 크기 첨부 파일","작은 크기 첨부 파일","가장 작은 크기 첨부 파일"][t],status:a==="xs"?void 0:"PDF · 2.4 MB",media:e.jsx(h,{"aria-hidden":!0}),actions:B(["기본 크기 첨부 파일","작은 크기 첨부 파일","가장 작은 크기 첨부 파일"][t])},a))})},s={decorators:[a=>e.jsx("div",{className:"max-w-[24rem]",children:e.jsx(a,{})})],render:()=>e.jsx(M,{children:[["briefing-notes.pdf","PDF · 1.4 MB",e.jsx(h,{"aria-hidden":!0},"i")],["workspace.png","PNG · 820 KB",e.jsx(f,{alt:"",src:m[0][2],width:40,height:40,unoptimized:!0},"i")],["customers.csv","CSV · 18 KB",e.jsx(q,{"aria-hidden":!0},"i")],["renderer.tsx","TSX · 12 KB",e.jsx(G,{"aria-hidden":!0},"i")]].map(([a,t,d])=>e.jsx(c,{name:a,status:t,media:d,actions:e.jsxs(e.Fragment,{children:[D(a),B(a)]})},a))})},u={render:()=>e.jsxs(S,{children:[e.jsx(c,{name:"research-summary.pdf",status:"미리보기 다이얼로그 열기",media:e.jsx(N,{render:e.jsx("button",{type:"button","aria-label":"research-summary.pdf 미리보기 열기",className:"grid size-full place-items-center"}),children:e.jsx(V,{"aria-hidden":!0})}),actions:e.jsxs(e.Fragment,{children:[e.jsx(g,{variant:"ghost",size:"icon-xs","aria-label":"research-summary.pdf 링크 복사",children:e.jsx(X,{className:"size-4"})}),D("research-summary.pdf"),B("research-summary.pdf")]})}),e.jsxs(b,{children:[e.jsx(I,{children:"research-summary.pdf"}),e.jsx(T,{children:"미리보기"})]})]})};i.parameters={...i.parameters,design:p(["5843-755","Attachment group"])};n.parameters={...n.parameters,design:p(["5851-4310","상태"])};o.parameters={...o.parameters,design:p(["5851-4319","크기"])};s.parameters={...s.parameters,design:p(["5851-4326","그룹"])};u.parameters={...u.parameters,design:p(["5851-4334","트리거"])};const Ze=["Default","Horizontal","States","Sizes","Group","Trigger"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-3">{files.map(([name, status, image]) => <Attachment key={name} orientation="vertical" name={name} status={status} media={<Image alt="" src={image} width={104} height={104} unoptimized />} />)}</div>
}`,...i.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    name: files[0][0],
    status: files[0][1],
    media: <Image alt="" src={files[0][2]} width={40} height={40} unoptimized />
  }
}`,...C.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function AttachmentStates() {
    const all = [{
      name: "selected-file.pdf",
      status: "업로드 준비 완료",
      Icon: Clock,
      state: "pending"
    }, {
      name: "design-system.zip",
      status: "업로드 중 · 64%",
      Icon: LoaderCircle
    }, {
      name: "market-research.pdf",
      status: "문서 처리 중",
      Icon: FileText
    }, {
      name: "financial-model.xlsx",
      status: "업로드에 실패했습니다. 다시 시도해 주세요.",
      Icon: FileText,
      state: "error"
    }, {
      name: "uploaded-report.pdf",
      status: "업로드 완료 · 1.8 MB",
      Icon: Check
    }] as const;
    const [names, setNames] = useState<string[]>(all.map(file => file.name));
    return <div className="grid gap-2">{all.filter(file => names.includes(file.name)).map(({
        name,
        status,
        Icon,
        ...file
      }) => <Attachment key={name} name={name} status={status} state={"state" in file ? file.state : undefined} media={<Icon aria-hidden />} actions={<>{"state" in file && file.state === "error" && <Button variant="ghost" size="icon-xs" aria-label={name + " 다시 올리기"}><RefreshCw className="size-4" /></Button>}
          {removeAction(name, () => setNames(current => current.filter(value => value !== name)))}{addAction(name)}</>} />)}
    </div>;
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid gap-2">{(["default", "small", "xs"] as const).map((size, index) => <Attachment key={size} size={size} name={["기본 크기 첨부 파일", "작은 크기 첨부 파일", "가장 작은 크기 첨부 파일"][index]} status={size === "xs" ? undefined : "PDF · 2.4 MB"} media={<FileText aria-hidden />} actions={addAction(["기본 크기 첨부 파일", "작은 크기 첨부 파일", "가장 작은 크기 첨부 파일"][index])} />)}</div>
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="max-w-[24rem]"><Story /></div>],
  render: () => <AttachmentGroup>{([["briefing-notes.pdf", "PDF · 1.4 MB", <FileText key="i" aria-hidden />], ["workspace.png", "PNG · 820 KB", <Image key="i" alt="" src={files[0][2]} width={40} height={40} unoptimized />], ["customers.csv", "CSV · 18 KB", <Table key="i" aria-hidden />], ["renderer.tsx", "TSX · 12 KB", <FileCode key="i" aria-hidden />]] as const).map(([name, status, media]) => <Attachment key={name} name={name} status={status} media={media} actions={<>{removeAction(name)}{addAction(name)}</>} />)}</AttachmentGroup>
}`,...s.parameters?.docs?.source},description:{story:"폭을 꽉 채우는 묶음입니다. 이 Story에서만 감싸는 폭을 24rem으로 줄여 넘칠 때의 가로 스크롤(끝 흐림, PC 끌기)을 확인합니다.",...s.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <Attachment name="research-summary.pdf" status="미리보기 다이얼로그 열기" media={<DialogTrigger render={<button type="button" aria-label="research-summary.pdf 미리보기 열기" className="grid size-full place-items-center" />}><FileSearch aria-hidden /></DialogTrigger>} actions={<><Button variant="ghost" size="icon-xs" aria-label="research-summary.pdf 링크 복사"><Copy className="size-4" /></Button>{removeAction("research-summary.pdf")}{addAction("research-summary.pdf")}</>} />
      <DialogContent><DialogTitle>research-summary.pdf</DialogTitle><DialogDescription>미리보기</DialogDescription></DialogContent>
    </Dialog>
}`,...u.parameters?.docs?.source}}};export{i as Default,s as Group,C as Horizontal,o as Sizes,n as States,u as Trigger,Ze as __namedExportsOrder,We as default};
