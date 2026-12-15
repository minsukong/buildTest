import{r,j as e}from"./iframe-BJCqelJP.js";import{B as Z}from"./button-CngJ0eIi.js";import{C as $}from"./calendar-DN3I7dCx.js";import{I as xe}from"./input-group-DRtLwFeB.js";import{L as he}from"./label-0hXfLlQz.js";import{c as Y}from"./utils-Bk382tBs.js";import{L as H,I as Ce,C as De}from"./icon-7KJnBoKV.js";import{P as J,a as Q,b as X,c as ee,d as ae}from"./PopoverPopup-CZxhTCgU.js";import{f as ye,a as b}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./createLucideIcon-C3odZqhd.js";import"./plus-CD7IFxFx.js";import"./heart-Kwl8QMjs.js";import"./FloatingRootStore-B9noKHSN.js";import"./useOpenChangeComplete-CpT4u-TJ.js";import"./useAnimationFrame-C2Icxz5i.js";import"./useOnMount-sYaq8gJn.js";import"./index-uvfdT90C.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./addEventListener-C7Nm7Zds.js";import"./useBaseUiId-BlPqLwYv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./shadowDom-DpNWXjHc.js";import"./composite-De4o7m88.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-00kWpzSG.js";import"./useTimeout-BwayySQm.js";import"./element-DcuAA43x.js";import"./index-CvoDTfn-.js";import"./usePopupHandleStore-BWHq1IZZ.js";import"./useTriggerFocusGuards-BJnk2ph8.js";import"./useOpenInteractionType-WR2AFzg5.js";import"./useValueAsRef-BGki1KDY.js";import"./useValueChanged-C012nA7l.js";import"./safePolygon-BMyZskql.js";import"./useClick-hcElD6ec.js";import"./inertValue-CwGC-wOa.js";import"./usePositioner-DrjzccFp.js";import"./DirectionContext-DxUlYV8O.js";import"./useAnchoredPopupScrollLock-Cycp0A7G.js";import"./composite-D2G6yDU8.js";import"./ToolbarRootContext-12cYoBw1.js";function te({value:i,defaultValue:o="",label:l,defaultMonth:p,defaultOpen:m=!1,locale:t="ko-KR",mode:c="single",range:f,defaultRange:v,onRangeChange:B,endName:R,timeLabel:T="시간",timeName:E,time:w,defaultTime:j,onTimeChange:se,captionLayout:oe,placeholder:L="날짜 선택",onChange:ie,className:le,min:_,max:M,disabled:N,readOnly:A,id:me,ref:ue,...n}){const de=r.useId(),U=me||de,k=r.useRef(null);r.useImperativeHandle(ue,()=>k.current,[]);const[pe,q]=r.useState(m),[ce,V]=r.useState(o),[fe,z]=r.useState(v),K=i??ce,s=f===void 0?fe:f,u=c==="range",S=c==="date-time";r.useEffect(()=>{const a=k.current?.form;function d(G){queueMicrotask(()=>{G.defaultPrevented||(V(o),z(v),q(!1))})}return a?.addEventListener("reset",d),()=>a?.removeEventListener("reset",d)},[o,v,n.form]);function F(a){const d=new Date(a+"T12:00:00");return Number.isNaN(d.getTime())?L:new Intl.DateTimeFormat(t,{dateStyle:"long"}).format(d)}let W=K?F(K):L;if(u){const a=t.startsWith("ko")?"~":"–";W=s?.from?F(s.from)+a+(s.to?F(s.to):""):L}function ge(a){if(u){const P=!s?.from||s.to||a<s.from?{from:a}:{from:s.from,to:a};z(P),B?.(P),P.to&&q(!1);return}const d=k.current;if(!d)return;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(d,a),d.dispatchEvent(new Event("change",{bubbles:!0})),q(!1)}return e.jsxs("div",{className:"flex max-w-full flex-wrap items-start gap-5",children:[e.jsxs("div",{className:"grid min-w-0 max-w-full gap-2",children:[l&&e.jsx("label",{htmlFor:U,className:"text-sm font-medium",children:l}),u?e.jsxs(e.Fragment,{children:[e.jsx("input",{ref:k,type:"hidden",name:n.name,form:n.form,value:s?.from||"",disabled:N}),e.jsx("input",{type:"hidden",name:R,form:n.form,value:s?.to||"",disabled:N})]}):e.jsx("input",{...n,ref:k,type:"date","aria-hidden":!0,tabIndex:-1,className:"sr-only",disabled:N,readOnly:A,value:i,defaultValue:i===void 0?o:void 0,min:_,max:M,onChange:a=>{V(a.currentTarget.value),ie?.(a)}}),e.jsxs(J,{open:pe,onOpenChange:q,children:[e.jsxs(Q,{id:U,"aria-label":n["aria-label"],"aria-labelledby":n["aria-labelledby"],"aria-describedby":n["aria-describedby"],"aria-invalid":n["aria-invalid"],disabled:N||A,render:e.jsx(Z,{type:"button",variant:"secondary"}),className:Y("flex max-w-full justify-start",u?"min-w-60":S?"w-[13.25rem] justify-between":"min-w-44",le),children:[u&&e.jsx(H,{name:"calendar-days",size:16,"aria-hidden":!0}),W,S&&e.jsx(H,{name:"chevron-down",size:16,"aria-hidden":!0})]}),e.jsx(X,{children:e.jsx(ee,{align:"start",sideOffset:3,className:"z-50",children:e.jsx(ae,{className:"tlds-popup block! min-w-0! max-w-(--available-width) border-0! bg-transparent! p-0! shadow-none!",children:e.jsx($,{minimumWeeks:S||u?5:4,months:u?2:1,captionLayout:oe??(S?"dropdown":"label"),value:u?void 0:K,range:u?s??void 0:void 0,min:_?.toString(),max:M?.toString(),defaultMonth:p,locale:t,onChange:ge})})})})]})]}),S&&e.jsxs("label",{className:"grid gap-2 text-sm font-medium",children:[T,e.jsx("input",{"aria-label":T,type:"time",step:n.step??1,name:E,form:n.form,value:w,defaultValue:w===void 0?j:void 0,disabled:N,readOnly:A,onChange:a=>se?.(a.currentTarget.value),className:"h-10 min-w-0 rounded-sm border bg-background px-2.5 text-sm font-normal"})]})]})}te.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},defaultMonth:{required:!1,tsType:{name:"string"},description:""},defaultOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},locale:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"ko-KR"',computed:!1}},mode:{required:!1,tsType:{name:"union",raw:'"single" | "range" | "date-time"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"range"'},{name:"literal",value:'"date-time"'}]},description:"",defaultValue:{value:'"single"',computed:!1}},range:{required:!1,tsType:{name:"union",raw:"CalendarRange | null",elements:[{name:"signature",type:"object",raw:"{ from: string; to?: string }",signature:{properties:[{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!1}}]}},{name:"null"}]},description:""},defaultRange:{required:!1,tsType:{name:"signature",type:"object",raw:"{ from: string; to?: string }",signature:{properties:[{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!1}}]}},description:""},onRangeChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(range: CalendarRange) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ from: string; to?: string }",signature:{properties:[{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!1}}]}},name:"range"}],return:{name:"void"}}},description:""},endName:{required:!1,tsType:{name:"string"},description:""},timeLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"시간"',computed:!1}},timeName:{required:!1,tsType:{name:"string"},description:""},time:{required:!1,tsType:{name:"string"},description:""},defaultTime:{required:!1,tsType:{name:"string"},description:""},onTimeChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(time: string) => void",signature:{arguments:[{type:{name:"string"},name:"time"}],return:{name:"void"}}},description:""},captionLayout:{required:!1,tsType:{name:"union",raw:'"label" | "dropdown"',elements:[{name:"literal",value:'"label"'},{name:"literal",value:'"dropdown"'}]},description:""},placeholder:{defaultValue:{value:'"날짜 선택"',computed:!1},required:!1}}};const{fn:re}=__STORYBOOK_MODULE_TEST__,Da={title:"Components/D–F/Date Picker",component:te,tags:["autodocs"],args:{label:"날짜",placeholder:"날짜 선택",defaultMonth:"2026-02-10",locale:"ko-KR"},parameters:{design:ye("5843-2902","Date Picker · 컴포넌트 가이드")}},O={},g={tags:["open-state"],args:{defaultOpen:!0,locale:"en-US",label:"Date",placeholder:"Pick a date"}},x={tags:["open-state"],args:{mode:"range",label:"날짜 범위 선택",placeholder:"기간 선택",locale:"ko-KR",defaultRange:{from:"2026-01-20",to:"2026-02-09"},name:"from",endName:"to",defaultOpen:!0,onRangeChange:re()}},h={tags:["open-state"],args:{mode:"date-time",label:"날짜",placeholder:"날짜 선택",defaultTime:"10:30:00",locale:"ko-KR",timeName:"time",defaultOpen:!0,onTimeChange:re()}},C={tags:["open-state"],args:{captionLayout:"dropdown",label:"날짜",placeholder:"날짜 선택",defaultMonth:"2026-05-01",locale:"ko-KR",min:"1900-01-01",defaultOpen:!0}},I=i=>new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(i+"T00:00:00Z"));function ne({label:i,text:o,onText:l,icon:p,iconLabel:m,date:t,onDate:c,hint:f,className:v,dropdown:B}){const R=r.useId(),T=r.useId(),[E,w]=r.useState(!0);return e.jsxs("div",{className:Y("grid gap-2",v),children:[e.jsx(he,{htmlFor:R,children:i}),e.jsxs(xe,{children:[e.jsx("input",{id:R,value:o,"aria-describedby":f?T:void 0,onChange:j=>l(j.currentTarget.value)}),e.jsxs(J,{open:E,onOpenChange:w,children:[e.jsx(Q,{render:e.jsx(Z,{type:"button",variant:"ghost",size:"icon-xs","aria-label":m,className:"text-muted-foreground data-popup-open:bg-transparent"}),children:p}),e.jsx(X,{children:e.jsx(ee,{align:"end",sideOffset:8,alignOffset:-10,className:"z-50",children:e.jsx(ae,{className:"tlds-popup block! min-w-0! border-0! bg-transparent! p-0! shadow-none!",children:e.jsx($,{today:"2026-02-23",value:t,defaultMonth:t.slice(0,8)+"01",minimumWeeks:5,captionLayout:B?"dropdown":"label",onChange:j=>{c(j),w(!1)}})})})})]})]}),f&&e.jsx("p",{id:T,className:"text-sm text-muted-foreground",children:f})]})}const D={tags:["open-state"],render:function(){const[o,l]=r.useState("2026-02-01"),[p,m]=r.useState(I("2026-02-01"));return e.jsx(ne,{className:"w-52",label:"구독 날짜",text:p,onText:m,date:o,onDate:t=>{l(t),m(I(t))},icon:e.jsx(Ce,{"aria-hidden":!0}),iconLabel:"달력 열기"})}},y={tags:["open-state"],render:function(){const[o,l]=r.useState("2일 후"),[p,m]=r.useState("2026-05-15");return e.jsx(ne,{dropdown:!0,className:"max-w-xs",label:"일정 날짜",text:o,date:p,onText:t=>{l(t);const c=/^(\d{1,3})일 후$/.exec(t);c&&m(new Date(Date.UTC(2026,4,13+Number(c[1]))).toISOString().slice(0,10))},onDate:t=>{m(t),l(I(t))},icon:e.jsx(De,{"aria-hidden":!0}),iconLabel:"달력에서 선택",hint:e.jsxs(e.Fragment,{children:["게시물이 ",I(p),"에 공개됩니다."]})})}};g.parameters={...g.parameters,design:b(["5843-2926","Group"])};x.parameters={...x.parameters,design:b(["5851-9618","범위 선택"])};h.parameters={...h.parameters,design:b(["5851-9833","시간 선택"])};C.parameters={...C.parameters,design:b(["5851-9723","생년월일"])};D.parameters={...D.parameters,design:b(["5851-9774","입력창"])};y.parameters={...y.parameters,design:b(["5851-9904","자연어 날짜 입력"])};const ya=["Default","Opened","Range","DateAndTime","Birthday","InputDate","NaturalLanguagePicker"];O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:"{}",...O.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    locale: "en-US",
    label: "Date",
    placeholder: "Pick a date"
  }
}`,...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    mode: "range",
    label: "날짜 범위 선택",
    placeholder: "기간 선택",
    locale: "ko-KR",
    defaultRange: {
      from: "2026-01-20",
      to: "2026-02-09"
    },
    name: "from",
    endName: "to",
    defaultOpen: true,
    onRangeChange: fn()
  }
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    mode: "date-time",
    label: "날짜",
    placeholder: "날짜 선택",
    defaultTime: "10:30:00",
    locale: "ko-KR",
    timeName: "time",
    defaultOpen: true,
    onTimeChange: fn()
  }
}`,...h.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    captionLayout: "dropdown",
    label: "날짜",
    placeholder: "날짜 선택",
    defaultMonth: "2026-05-01",
    locale: "ko-KR",
    min: "1900-01-01",
    defaultOpen: true
  }
}`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: function InputDateExample() {
    const [date, setDate] = useState("2026-02-01");
    const [text, setText] = useState(formatKo("2026-02-01"));
    return <CalendarField className="w-52" label="구독 날짜" text={text} onText={setText} date={date} onDate={next => {
      setDate(next);
      setText(formatKo(next));
    }} icon={<Info aria-hidden />} iconLabel="달력 열기" />;
  }
}`,...D.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: function RelativeDateExample() {
    const [phrase, setPhrase] = useState("2일 후");
    const [date, setDate] = useState("2026-05-15");
    return <CalendarField dropdown className="max-w-xs" label="일정 날짜" text={phrase} date={date} onText={next => {
      setPhrase(next);
      const days = /^(\\d{1,3})일 후$/.exec(next);
      if (days) setDate(new Date(Date.UTC(2026, 4, 13 + Number(days[1]))).toISOString().slice(0, 10));
    }} onDate={next => {
      setDate(next);
      setPhrase(formatKo(next));
    }} icon={<CalendarDays aria-hidden />} iconLabel="달력에서 선택" hint={<>게시물이 {formatKo(date)}에 공개됩니다.</>} />;
  }
}`,...y.parameters?.docs?.source}}};export{C as Birthday,h as DateAndTime,O as Default,D as InputDate,y as NaturalLanguagePicker,g as Opened,x as Range,ya as __namedExportsOrder,Da as default};
